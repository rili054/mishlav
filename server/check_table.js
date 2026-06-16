require('dotenv').config();
const pool = require('./config/db.config');

async function checkTable() {
  try {
    const [result] = await pool.query('SHOW CREATE TABLE wards_base');
    console.log(result[0]['Create Table']);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

checkTable();
