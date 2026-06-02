const bcrypt = require('bcrypt')
const fs = require('fs')
const path = require('path')

async function run() {
  const hash = await bcrypt.hash('Admin1234', 10)
  const db = {
    users: [
      {
        id: '1',
        name: 'מנהל ראשי',
        email: 'admin@guardian.org',
        password: hash,
        role: 'admin'
      }
    ],
    wards: [],
    visits: [],
    receipts: [],
    documents: []
  }
  fs.writeFileSync(path.join(__dirname, 'db/db.json'), JSON.stringify(db, null, 2))
  console.log('✅ db.json עודכן!')
  console.log('📧 אימייל: admin@guardian.org')
  console.log('🔑 סיסמה: Admin1234')
}

run()
