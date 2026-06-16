// ============================================================
// auth.model.js - שאילתות SQL של התחברות
// שולף משתמש לפי אימייל כולל הסיסמה המוצפנת שלו
// ============================================================

const pool = require('../config/db.config')

const findByEmail = (email) =>
  pool.query(
    `SELECT u.*, pt.hash_password AS hash
     FROM users u
     LEFT JOIN password_table pt ON u.id = pt.user_id
     WHERE u.email = ?`,
    [email]
  ).then(([[row]]) => row) // שולף משתמש + סיסמה מוצפנת בשאילתה אחת (JOIN)

const findById = (id) =>
  pool.query('SELECT id, name, email, role FROM users WHERE id = ?', [id])
    .then(([[row]]) => row) // שולף משתמש לפי id (לאחר פענוח טוקן)

module.exports = { findByEmail, findById }
