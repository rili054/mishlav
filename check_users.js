const pool = require('./server/config/db.config');

async function checkUsers() {
  try {
    const [users] = await pool.query('SELECT * FROM users');
    console.log('Users in database:');
    console.log(users);
    
    const [passwords] = await pool.query('SELECT * FROM password_table');
    console.log('\nPasswords in database:');
    console.log(passwords);
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

checkUsers();
