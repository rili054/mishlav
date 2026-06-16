// ============================================================
// user.service.js - לוגיקת ניהול משתמשים
// כאן יושבות הכללים: בדיקת כפילות, הצפנת סיסמה, אימות לפני שינוי
// ============================================================

const bcrypt = require('bcrypt')
const pool = require('../config/db.config')

const getAllUsers = async () => {
  const [users] = await pool.query('SELECT id, name, email, role, created_at FROM users') // לא מחזיר סיסמה!
  return users
}

const createUser = async (id, name, email, password, role) => {
  if (!id) throw new Error('תעודת זהות חובה') // ולידציה לפני כל דבר

  // בודק שאין כבר משתמש עם אותו אימייל או ת.ז.
  const [[exists]] = await pool.query('SELECT id FROM users WHERE email = ? OR id = ?', [email, id])
  if (exists) throw new Error('אימייל או תעודת זהות כבר קיימים')

  const hashed = await bcrypt.hash(password, 10) // מצפין לפני ה-transaction (פעולה יקרה - מחוץ לtransaction)

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction() // כתיבה ל-2 טבלאות - חייב transaction

    await conn.query(
      `INSERT INTO users (id, name, email, role) VALUES (?, ?, ?, ?)`,
      [id, name, email, role || 'controller']
    )
    await conn.query('INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)', [id, hashed])

    await conn.commit()
  } catch (err) {
    await conn.rollback() // אם אחת נכשלה - מבטל את שתיהן
    throw err
  } finally {
    conn.release()
  }

  const [[user]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [id])
  return user // מחזיר את המשתמש החדש (בלי סיסמה)
}

const deleteUser = async (userId) => {
  await pool.query('DELETE FROM users WHERE id = ?', [userId]) // CASCADE ימחק גם מ-password_table
}

const updateUserProfile = async (userId, name, email, currentPassword, newPassword) => {
  // אימות סיסמה נוכחית לפני ה-transaction (קריאה בלבד - לא צריך להיות בפנים)
  if (newPassword) {
    const [[user]] = await pool.query(
      'SELECT pt.hash_password FROM users u JOIN password_table pt ON u.id = pt.user_id WHERE u.id = ?',
      [userId]
    )
    if (!user) throw new Error('משתמש לא נמצא')
    const validPassword = await bcrypt.compare(currentPassword, user.hash_password)
    if (!validPassword) throw new Error('סיסמה נוכחית שגויה')
  }

  const hasPasswordChange = !!newPassword
  const hasProfileChange = name !== undefined || email !== undefined

  if (hasPasswordChange && hasProfileChange) {
    // כתיבה ל-2 טבלאות - עוטפים ב-transaction
    const hashed = await bcrypt.hash(newPassword, 10)
    const conn = await pool.getConnection()
    try {
      await conn.beginTransaction()
      await conn.query('UPDATE password_table SET hash_password = ? WHERE user_id = ?', [hashed, userId])
      await conn.query('UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email) WHERE id = ?', [name ?? null, email ?? null, userId])
      await conn.commit()
    } catch (err) {
      await conn.rollback()
      throw err
    } finally {
      conn.release()
    }
  } else if (hasPasswordChange) {
    // כתיבה לטבלה אחת בלבד - לא צריך transaction
    const hashed = await bcrypt.hash(newPassword, 10)
    await pool.query('UPDATE password_table SET hash_password = ? WHERE user_id = ?', [hashed, userId])
  } else if (hasProfileChange) {
    // כתיבה לטבלה אחת בלבד - לא צריך transaction
    await pool.query('UPDATE users SET name = COALESCE(?, name), email = COALESCE(?, email) WHERE id = ?', [name ?? null, email ?? null, userId])
  }

  const [[updated]] = await pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [userId])
  return updated // מחזיר פרטים מעודכנים לקליינט
}

module.exports = { getAllUsers, createUser, deleteUser, updateUserProfile }
