const pool = require('../config/db.config')

/**
 * שכבת גישה לבסיס נתונים (DAL - Data Access Layer)
 * כל הגישה ל-DB עוברת דרך קובץ זה
 */

class Database {
  // שאילתת SELECT - מחזיר מערך של שורות
  async query(query, params = []) {
    const [rows] = await pool.query(query, params)
    return rows
  }

  // שאילתת SELECT - מחזיר שורה אחת בלבד
  async queryOne(query, params = []) {
    const [rows] = await pool.query(query, params)
    return rows[0] || null
  }

  // שאילתות INSERT/UPDATE/DELETE
  async execute(query, params = []) {
    const [result] = await pool.query(query, params)
    return result
  }

  // טרנזקציה - התחלה
  async beginTransaction() {
    const connection = await pool.getConnection()
    await connection.beginTransaction()
    return connection
  }

  // טרנזקציה - אישור
  async commit(connection) {
    await connection.commit()
    connection.release()
  }

  // טרנזקציה - ביטול
  async rollback(connection) {
    await connection.rollback()
    connection.release()
  }
}

module.exports = new Database()
