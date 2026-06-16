// ============================================================
// server.js - נקודת הכניסה הראשית של הסרבר
// כאן מאתחלים את האפליקציה, מגדירים middleware גלובלי,
// ומחברים את כל הנתיבים (routes) לכתובות ה-API שלהם
// ============================================================

require('dotenv').config()           // טוען משתני סביבה מקובץ .env (סיסמות, פורט וכו')
const express = require('express')   // פריימוורק הסרבר
const cors = require('cors')         // מאפשר לקליינט (פורט 5173) לדבר עם הסרבר (פורט 5000)
const cookieParser = require('cookie-parser') // מאפשר לקרוא עוגיות מהבקשה (שם token של JWT)
const path = require('path')         // עוזר לבנות נתיבי קבצים
const errorMiddleware = require('./middleware/error.middleware') // מטפל בשגיאות גלובלית

const app = express() // יוצר את אובייקט האפליקציה

app.use(cors({ origin: 'http://localhost:5173', credentials: true })) // מאשר בקשות רק מהקליינט שלנו, כולל עוגיות
app.use(express.json())       // מאפשר לקרוא JSON מתוך גוף הבקשה (req.body)
app.use(cookieParser())       // מאפשר לקרוא עוגיות (req.cookies)
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))) // חושף את תיקיית uploads כקבצים סטטיים (קבלות, מסמכים)

// חיבור כל הנתיבים - כל כתובת מועברת לקובץ routes המתאים
app.use('/api/auth',   require('./routes/auth.routes'))   // התחברות, התנתקות, מי אני
app.use('/api/wards',  require('./routes/wards'))         // ניהול אשל"ות
app.use('/api/visits', require('./routes/visit.routes')) // ניהול ביקורים
app.use('/api/users',  require('./routes/user.routes'))  // ניהול משתמשים
app.use('/api/admin',  require('./routes/admin.routes')) // סטטיסטיקות למנהל

app.use(errorMiddleware) // אם קרתה שגיאה שלא טופלה - הגיעה לכאן ומוחזרת תשובה מסודרת

const PORT = process.env.PORT || 5000 // פורט מ-.env או 5000 כברירת מחדל
app.listen(PORT, () => console.log(`Server running on port ${PORT}`)) // מפעיל את הסרבר
