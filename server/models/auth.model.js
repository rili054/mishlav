const db = require('../dal/database')

const findUserByEmail = async (email) => {
  return await db.queryOne(
    `SELECT u.*, pt.hash_password AS hash
     FROM users u
     LEFT JOIN password_table pt ON u.id = pt.user_id
     WHERE u.email = ?`,
    [email]
  )
}

const findUserById = async (userId) => {
  return await db.queryOne('SELECT id, name, email, role, custom_role_id FROM users WHERE id = ?', [userId])
}

module.exports = { findUserByEmail, findUserById }
