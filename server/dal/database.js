const pool = require('../config/db.config')



class Database {
  async query(query, params = []) {
    const [rows] = await pool.query(query, params)
    return rows
  }

  async queryOne(query, params = []) {
    const [rows] = await pool.query(query, params)
    return rows[0] || null
  }

  async execute(query, params = []) {
    const [result] = await pool.query(query, params)
    return result
  }

  async beginTransaction() {
    const connection = await pool.getConnection()
    await connection.beginTransaction()
    return connection
  }


  async commit(connection) {
    await connection.commit()
    connection.release()
  }


  async rollback(connection) {
    await connection.rollback()
    connection.release()
  }
}

module.exports = new Database()
