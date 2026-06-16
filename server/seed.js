const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env') })
const mysql = require('mysql2/promise')
const bcrypt = require('bcrypt')
const fs = require('fs')

async function run() {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true
  })

  const dbName = process.env.DB_NAME || 'mishlav1'
  await conn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`)
  await conn.query(`USE \`${dbName}\``)

  const sql = fs.readFileSync(path.join(__dirname, 'db/db.sql'), 'utf-8')
  await conn.query(sql)
  console.log('✅ Schema נוצר')

  const hash = await bcrypt.hash('mishlav580757037', 10)
  await conn.query(
    `INSERT INTO users (id, name, email, role) VALUES (1, ?, ?, 'admin')
     ON DUPLICATE KEY UPDATE name=VALUES(name)`,
    ['מנהל ראשי', 'mishlav866@gmail.com']
  )
  const [[admin]] = await conn.query('SELECT id FROM users WHERE email = ?', ['mishlav866@gmail.com'])
  if (!admin) throw new Error('המשתמש לא נוצר - בדוק שהטבלה users קיימת ומוגדרת נכון')
  await conn.query(
    `INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE hash_password=VALUES(hash_password)`,
    [admin.id, hash]
  )

  console.log('✅ Admin נוצר!')
  console.log('📧 אימייל: mishlav866@gmail.com')
  console.log('🔑 סיסמה: mishlav580757037')
  await conn.end()
}

run().catch(console.error)
