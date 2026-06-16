// ============================================================
// routes/wards/index.js - נתיבי אשל"ות ראשיים + מפנה לתת-נתיבים
// כתובות בבסיס: /api/wards
// ============================================================

const router = require('express').Router()
const auth = require('../../middleware/auth.middleware')              // בודק אם מחובר
const admin = require('../../middleware/role.middleware')             // בודק אם אדמין
const { documentUpload } = require('../../middleware/upload.middleware') // מטפל העלאת מסמכים
const { getAll, getOne, create, update, remove, uploadDocument, assignController, unassignController, getControllers } = require('../../controllers/wards')

router.get('/',              auth, getAll)                                      // GET    /api/wards              - כל אשל"ות (בקר רואה רק שלו)
router.post('/',             auth, admin, create)                               // POST   /api/wards              - יצירת אשל"א חדש (אדמין)
router.post('/documents',    auth, documentUpload.single('document'), uploadDocument) // POST /api/wards/documents - העלאת מסמך
router.post('/:id/assign',   auth, admin, assignController)                    // POST   /api/wards/:id/assign  - הקצאת בקר לאשל"א
router.post('/:id/unassign', auth, admin, unassignController)                  // POST   /api/wards/:id/unassign - ביטול הקצאה
router.get('/:id/controllers', auth, admin, getControllers)                    // GET    /api/wards/:id/controllers - בקרים מוקצים
router.delete('/:id',        auth, admin, remove)                              // DELETE /api/wards/:id          - מחיקת אשל"א

// תת-נתיבים לפרטי אשל"א לפי נושא
router.use('/base',              require('./wardsBase.routes'))             // פרטים בסיסיים
router.use('/living',            require('./wardsLiving.routes'))           // פרטי מגורים
router.use('/ordain',            require('./wardsOrdain.routes'))           // פרטי מינוי
router.use('/bank',              require('./wardsBank.routes'))             // פרטי בנק
router.use('/national-security', require('./wardsNationalSecurity.routes')) // פרטי ביטוח לאומי
router.use('/controller-wards',  require('./controllerWards.routes'))       // נתיבי הקצאות בקר-אשל"א
router.use('/documents-upload',  require('./documents.routes'))             // נתיבי מסמכים

module.exports = router
