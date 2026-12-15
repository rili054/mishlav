const db = require('../dal/database')

const findAll = async () => {
  return await db.query('SELECT id, name, email, role, custom_role_id, created_at FROM users')
}

const findById = async (userId) => {
  return await db.queryOne('SELECT id, name, email, role FROM users WHERE id = ?', [userId])
}

const findByEmailOrId = async (email, id) => {
  return await db.queryOne('SELECT id FROM users WHERE email = ? OR id = ?', [email, id])
}

const findWithPassword = async (userId) => {
  return await db.queryOne(
    'SELECT pt.hash_password FROM users u JOIN password_table pt ON u.id = pt.user_id WHERE u.id = ?',
    [userId]
  )
}

const insert = async (id, name, email, role, custom_role_id) => {
  await db.execute(
    'INSERT INTO users (id, name, email, role, custom_role_id) VALUES (?, ?, ?, ?, ?)',
    [id, name, email, role, custom_role_id || null]
  )
}

const insertPassword = async (userId, hashedPassword) => {
  await db.execute('INSERT INTO password_table (user_id, hash_password) VALUES (?, ?)', [userId, hashedPassword])
}

const updateById = async (userId, name, email) => {
  await db.execute('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, userId])
}

const updatePassword = async (userId, hashedPassword) => {
  await db.execute('UPDATE password_table SET hash_password = ? WHERE user_id = ?', [hashedPassword, userId])
}

const deleteById = async (userId) => {
  await db.execute('DELETE FROM users WHERE id = ?', [userId])
}

const findAccountingOrAdmin = async () => {
  const accounting = await db.queryOne(
    `SELECT u.id, u.name FROM users u
     JOIN roles r ON u.custom_role_id = r.id
     WHERE r.name LIKE '%חשבונאות%' OR r.name LIKE '%accounting%' LIMIT 1`
  )
  if (accounting) return accounting
  return await db.queryOne("SELECT id, name FROM users WHERE role = 'admin' LIMIT 1")
}

const findByName = async (name) => {
  return await db.queryOne('SELECT id, name FROM users WHERE name = ?', [name])
}

module.exports = { 
  findAll, 
  findById, 
  findByEmailOrId, 
  findWithPassword,
  insert, 
  insertPassword,
  updateById, 
  updatePassword,
  deleteById ,
  findAccountingOrAdmin,
  findByName
}
