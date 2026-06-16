// ============================================================
// upload.middleware.js - מטפל בהעלאת קבצים
// משתמש בספריית multer כדי לקבל קבצים מהקליינט ולשמור אותם בדיסק
// ============================================================

const multer = require('multer')
const path = require('path')

// פונקציה שיוצרת הגדרת אחסון לפי התיקייה המבוקשת
const storage = (folder) => multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, `../uploads/${folder}`)), // תיקיית יעד לשמירת הקבצ
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`) // שם הקובץ = זמן+שם מקורי (מונע התנגשויות)
})

const receiptUpload  = multer({ storage: storage('receipts') })   // העלאת קבלות לתיקיית receipts
const documentUpload = multer({ storage: storage('documents') })  // העלאת מסמכים לתיקיית documents

module.exports = { receiptUpload, documentUpload }
