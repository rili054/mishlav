const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })
const mysql = require('mysql2/promise')

async function run() {
  const cfg = {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'mishlav',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
  }
  console.log('Connecting to', cfg.database, '@', cfg.host + ':' + cfg.port)
  const conn = await mysql.createConnection(cfg)
  try {
    console.log('Altering `users.id` to AUTO_INCREMENT...')
    await conn.query("ALTER TABLE `users` MODIFY `id` INT NOT NULL AUTO_INCREMENT")
    console.log('users.id OK')
  } catch (e) {
    console.error('users alter error:', e.message)
  }
  try {
    const [found] = await conn.query("SHOW TABLES LIKE 'user_passwords'")
    if (found.length) {
      console.log('Altering `user_passwords.id` to AUTO_INCREMENT...')
      await conn.query("ALTER TABLE `user_passwords` MODIFY `id` INT NOT NULL AUTO_INCREMENT")
      console.log('user_passwords.id OK')
    } else {
      console.log('user_passwords table not found, skipping')
    }
  } catch (e) {
    console.error('user_passwords alter error:', e.message)
  }
  await conn.end()
}

run().catch(err => { console.error(err); process.exit(1) })
