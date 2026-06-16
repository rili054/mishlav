// ============================================================
// user.model.js - שאילתות SQL של משתמשים
// השכבה הכי נמוכה - רק שאילתות גולמיות, אפס לוגיקה
// ============================================================

const pool = require('../config/db.config')

const findAll = () =>
  pool.query('SELECT id, name, email, role, created_at FROM users') // שולף הכל חוץ מסיסמה
    .then(([rows]) => rows)

const findByEmailOrId = (email, id) =>
  pool.query('SELECT id FROM users WHERE email = ? OR id = ?', [email, id]) // לבדיקת כפילות לפני יצירה
    .then(([[row]]) => row)

const insert = (id, name, email, role) =>
  pool.query('INSERT INTO users (id, name, email, role) VALUES (?, ?, ?, ?)', [id, name, email, role]) // הוספת משתמש (בלי סיסמה - היא בטבלה נפרדת)

const insertPassword = (userId, hash) =>
  pool.query('INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)', [userId, hash]) // שמירת סיסמה מוצפנת בטבלה נפרדת

const findById = (id) =>
  pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [id]) // שולף משתמש ספציפי
    .then(([[row]]) => row)

const remove = (id) =>
  pool.query('DELETE FROM users WHERE id = ?', [id]) // מחיקה, CASCADE ימחק גם מ-password_table

const findPasswordById = (userId) =>
  pool.query(
    'SELECT pt.hash_password FROM users u JOIN password_table pt ON u.id = pt.user_id WHERE u.id = ?',
    [userId]
  ).then(([[row]]) => row) // שולף סיסמה מוצפנת לאימות

const updatePassword = (userId, hash) =>
  pool.query('UPDATE password_table SET hash_password = ? WHERE user_id = ?', [hash, userId]) // עדכון סיסמה מוצפנת

const update = (id, name, email) =>
  pool.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, id]) // עדכון שם ואימייל בלבד

module.exports = { findAll, findByEmailOrId, insert, insertPassword, findById, remove, findPasswordById, updatePassword, update }
