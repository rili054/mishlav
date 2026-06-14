require('dotenv').config();
const pool = require('./config/db.config');

async function testLogin() {
  try {
    const email = 'mishlav866@gmail.com';
    
    console.log('Testing login for:', email);
    
    // Check if user exists
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    console.log('\nUser found:', users);
    
    // Check password table
    if (users.length > 0) {
      const userId = users[0].id;
      const [passwords] = await pool.query('SELECT * FROM password_table WHERE user_id = ?', [userId]);
      console.log('\nPassword entry:', passwords);
    }
    
    // Run the exact login query
    const [[result]] = await pool.query(
      `SELECT u.*, pt.hash_password AS hash
       FROM users u
       LEFT JOIN password_table pt ON u.id = pt.user_id
       WHERE u.email = ?`,
      [email]
    );
    console.log('\nLogin query result:', result);
    
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

testLogin();
