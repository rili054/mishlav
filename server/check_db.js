require('dotenv').config();
const pool = require('./config/db.config');

async function checkConnection() {
  try {
    const connection = await pool.getConnection();
    
    // Check which database we're connected to
    const [dbResult] = await connection.query('SELECT DATABASE() as current_db');
    console.log('Connected to database:', dbResult[0].current_db);
    
    // List all tables
    const [tables] = await connection.query('SHOW TABLES');
    console.log('\nTables in this database:');
    tables.forEach(t => console.log('  -', Object.values(t)[0]));
    
    // Count users
    const [[countResult]] = await connection.query('SELECT COUNT(*) as count FROM users');
    console.log('\nTotal users in database:', countResult.count);
    
    // List all users
    const [users] = await connection.query('SELECT id, name, email, role FROM users');
    console.log('\nAll users:');
    users.forEach(u => console.log(`  ID: ${u.id}, Name: ${u.name}, Email: ${u.email}, Role: ${u.role}`));
    
    connection.release();
    process.exit(0);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}

checkConnection();
