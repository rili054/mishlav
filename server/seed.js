require('dotenv').config()
const mysql = require('mysql2/promise')
const bcrypt = require('bcrypt')
const fs = require('fs')
const path = require('path')

async function run() {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  })

  const sql = fs.readFileSync(path.join(__dirname, 'db/db.sql'), 'utf-8')
  await conn.query(sql)
  console.log('✅ Schema נוצר')

  await conn.query('USE guardianship_db')

  const hash = await bcrypt.hash('Admin1234', 10)
  await conn.query(
    `INSERT INTO users (name, email, role) VALUES (?, ?, 'admin')
     ON DUPLICATE KEY UPDATE id=id`,
    ['מנהל ראשי', 'admin@guardian.org']
  )
  const [[admin]] = await conn.query('SELECT id FROM users WHERE email = ?', ['admin@guardian.org'])
  await conn.query(
    `INSERT INTO user_passwords (user_id, password) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE password=VALUES(password)`,
    [admin.id, hash]
  )

  console.log('✅ Admin נוצר!')
  console.log('📧 אימייל: admin@guardian.org')
  console.log('🔑 סיסמה: Admin1234')
  await conn.end()
}

run().catch(console.error)
