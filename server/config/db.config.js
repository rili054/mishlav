// ============================================================
// db.config.js - הגדרת חיבור למסד הנתונים MySQL
// יוצר pool של חיבורים - במקום לפתוח חיבור חדש בכל בקשה,
// משתמשים בחיבור קיים מתוך ה-pool - הרבה יותר מהיר
// ============================================================

const mysql = require('mysql2/promise') // גרסה התומכת async/await

const pool = mysql.createPool({
  host:     process.env.DB_HOST     || '127.0.0.1', // כתובת השרת MySQL
  user:     process.env.DB_USER     || 'root',      // שם משתמש MySQL
  password: process.env.DB_PASSWORD || '',          // סיסמא MySQL
  database: process.env.DB_NAME     || 'mishlav',   // שם בסיס הנתונים
  port:     parseInt(process.env.DB_PORT, 10) || 3306, // פורט MySQL
  waitForConnections: true, // אם ה-pool מלא - חכה במקום להחזיר שגיאה
  connectionLimit: 10       // מקסימום 10 חיבורים בוזמנית
})

module.exports = pool // מייצא את ה-pool שישתמשו בו בכל קובץ שצריך DB
