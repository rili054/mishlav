const pool = require('../config/db.config')

/**
 * שכבת גישה לבסיס נתונים (DAL - Data Access Layer)
 * כל הגישה ל-DB עוברת דרך קובץ זה
 */

class Database {
  /**
   * מבצע SELECT query
   * @param {string} query - שאילתת SQL
   * @param {array} params - פרמטרים לשאילתה
   * @returns {array} תוצאות השאילתה
   */
  async query(query, params = []) {
    try {
      const [rows] = await pool.query(query, params)
      return rows
    } catch (error) {
      console.error('Database query error:', error.message)
      throw error
    }
  }

  /**
   * מבצע INSERT/UPDATE/DELETE query
   * @param {string} query - שאילתת SQL
   * @param {array} params - פרמטרים לשאילתה
   * @returns {object} תוצאת הפעולה (affectedRows, insertId וכו')
   */
  async execute(query, params = []) {
    try {
      const [result] = await pool.query(query, params)
      return result
    } catch (error) {
      console.error('Database execute error:', error.message)
      throw error
    }
  }

  /**
   * מבצע SELECT query ומחזיר שורה בודדת
   * @param {string} query - שאילתת SQL
   * @param {array} params - פרמטרים לשאילתה
   * @returns {object|null} שורה אחת או null
   */
  async queryOne(query, params = []) {
    try {
      const [[row]] = await pool.query(query, params)
      return row || null
    } catch (error) {
      console.error('Database queryOne error:', error.message)
      throw error
    }
  }

  /**
   * מתחיל transaction
   * @returns {Connection} connection object
   */
  async beginTransaction() {
    const connection = await pool.getConnection()
    await connection.beginTransaction()
    return connection
  }

  /**
   * מבצע commit ל-transaction
   * @param {Connection} connection
   */
  async commit(connection) {
    await connection.commit()
    connection.release()
  }

  /**
   * מבצע rollback ל-transaction
   * @param {Connection} connection
   */
  async rollback(connection) {
    await connection.rollback()
    connection.release()
  }

  /**
   * מבצע query בתוך transaction
   * @param {Connection} connection
   * @param {string} query
   * @param {array} params
   * @returns {array} rows
   */
  async transactionQuery(connection, query, params = []) {
    const [rows] = await connection.query(query, params)
    return rows
  }

  /**
   * מבצע execute בתוך transaction
   * @param {Connection} connection
   * @param {string} query
   * @param {array} params
   * @returns {object} result
   */
  async transactionExecute(connection, query, params = []) {
    const [result] = await connection.query(query, params)
    return result
  }
}

module.exports = new Database()
