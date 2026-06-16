const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })
const mysql = require('mysql2/promise')
const bcrypt = require('bcrypt')

async function run() {
  const dbName = process.env.DB_NAME || 'mishlav'
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: dbName,
    port: parseInt(process.env.DB_PORT, 10) || 3306,
  })

  console.log('Connected to', dbName)
  const [tables] = await conn.query('SHOW TABLES')
  const tableNames = tables.map(r => Object.values(r)[0])
  console.log('Tables:', tableNames.join(', '))

  if (!tableNames.includes('users')) {
    console.error('No `users` table found in', dbName)
    await conn.end()
    process.exit(1)
  }

  const adminEmail = 'mishlav866@gmail.com'
  // 1) Ensure user exists and is admin
  const [found] = await conn.query('SELECT id,email,role FROM users WHERE email = ? LIMIT 1', [adminEmail])
  let userId
  if (found.length) {
    userId = found[0].id
    console.log('Found user:', found[0])
    if (found[0].role !== 'admin') {
      await conn.query('UPDATE users SET role = ? WHERE id = ?', ['admin', userId])
      console.log('Updated role to admin')
    }
  } else {
    // check if id is AUTO_INCREMENT
    const [colInfo] = await conn.query(
      "SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'users' AND COLUMN_NAME = 'id'",
      [dbName]
    )
    const extra = colInfo[0] && colInfo[0].EXTRA ? colInfo[0].EXTRA.toLowerCase() : ''
    if (extra.includes('auto_increment')) {
      const [res] = await conn.query('INSERT INTO users (name,email,role) VALUES (?,?,?)', ['מנהל ראשי', adminEmail, 'admin'])
      userId = res.insertId
      console.log('Inserted user id', userId)
    } else {
      const [maxRow] = await conn.query('SELECT MAX(id) AS maxId FROM users')
      const newId = (maxRow[0] && maxRow[0].maxId) ? maxRow[0].maxId + 1 : 1
      await conn.query('INSERT INTO users (id,name,email,role) VALUES (?,?,?,?)', [newId, 'מנהל ראשי', adminEmail, 'admin'])
      userId = newId
      console.log('Inserted user with manual id', userId)
    }
  }

  // 2) Determine which password table exists and upsert password
  let passTable = null
  if (tableNames.includes('password_table')) passTable = 'password_table'
  else if (tableNames.includes('user_passwords')) passTable = 'user_passwords'

  if (!passTable) {
    console.error('No password table found (password_table or user_passwords)')
    await conn.end()
    process.exit(1)
  }

  const plain = '580757037'
  const hash = await bcrypt.hash(plain, 10)

  if (passTable === 'password_table') {
    await conn.query(
      'INSERT INTO password_table (user_id, hash_password) VALUES (?, ?) ON DUPLICATE KEY UPDATE hash_password = VALUES(hash_password)',
      [userId, hash]
    )
    console.log('Password set in password_table')
  } else {
    // user_passwords may require id column
    const [col2] = await conn.query(
      "SELECT EXTRA FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'user_passwords' AND COLUMN_NAME = 'id'",
      [dbName]
    )
    const extra2 = col2[0] && col2[0].EXTRA ? col2[0].EXTRA.toLowerCase() : ''
    if (extra2.includes('auto_increment')) {
      await conn.query(
        'INSERT INTO user_passwords (user_id, password) VALUES (?, ?) ON DUPLICATE KEY UPDATE password = VALUES(password)',
        [userId, hash]
      )
      console.log('Password set in user_passwords (auto_increment id)')
    } else {
      const [maxRow2] = await conn.query('SELECT MAX(id) AS maxId FROM user_passwords')
      const nid = (maxRow2[0] && maxRow2[0].maxId) ? maxRow2[0].maxId + 1 : 1
      await conn.query(
        'INSERT INTO user_passwords (id, user_id, password) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE password = VALUES(password)',
        [nid, userId, hash]
      )
      console.log('Password set in user_passwords (manual id)')
    }
  }

  console.log(`✅ Admin ready — email: ${adminEmail} password: ${plain}`)
  await conn.end()
}

run().catch(err => { console.error(err); process.exit(1) })
