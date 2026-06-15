# Wards Module - תיעוד

## 📁 מבנה התיקיה

```
wards/
├── controllers/  - לוגיקת הבקרים (8 קבצים)
├── services/     - לוגיקה עסקית וגישה ל-DB (8 קבצים)
└── routes/       - הגדרת נתיבים (8 קבצים)
```

## 🗂️ טבלאות במסד נתונים

| # | טבלה | Service | Controller | Routes |
|---|------|---------|------------|--------|
| 1 | wards_base | wardsBase.service.js | wardsBase.controller.js | wardsBase.routes.js |
| 2 | wards_living | wardsLiving.service.js | wardsLiving.controller.js | wardsLiving.routes.js |
| 3 | wards_ordain | wardsOrdain.service.js | wardsOrdain.controller.js | wardsOrdain.routes.js |
| 4 | wards_bank_acount | wardsBank.service.js | wardsBank.controller.js | wardsBank.routes.js |
| 5 | wards_national_security | wardsNationalSecurity.service.js | wardsNationalSecurity.controller.js | wardsNationalSecurity.routes.js |
| 6 | controller_wards | controllerWards.service.js | controllerWards.controller.js | controllerWards.routes.js |
| 7 | documents | documents.service.js | documents.controller.js | documents.routes.js |

## 🚀 API Endpoints

### נתיבים מרכזיים (Backward Compatible)
```
GET    /api/wards              - רשימת אשל"ות
GET    /api/wards/:id          - פרטי אשל"א מלאים (7 טבלאות)
POST   /api/wards              - יצירת אשל"א חדש
PUT    /api/wards/:id          - עדכון אשל"א (כל הטבלאות)
DELETE /api/wards/:id          - מחיקת אשל"א
```

### נתיבים מפוצלים (לפי טבלאות)
```
GET/PUT /api/wards/base/:id              - מידע בסיסי
GET/PUT /api/wards/living/:id            - מגורים
GET/PUT /api/wards/ordain/:id            - מינוי
GET/PUT /api/wards/bank/:id              - בנק
GET/PUT /api/wards/national-security/:id - ביטוח לאומי

GET     /api/wards/controller-wards/ward/:wardId - בקרים של אשל"א
POST    /api/wards/controller-wards/assign       - הקצאת בקר
POST    /api/wards/controller-wards/unassign     - ביטול הקצאה

POST    /api/wards/documents-upload              - העלאת מסמך
```

## 📖 קבצי תיעוד

| קובץ | תיאור |
|------|-------|
| [MIGRATION_COMPLETE.md](../MIGRATION_COMPLETE.md) | סיכום המעבר למבנה החדש |
| [WARDS_STRUCTURE.md](../WARDS_STRUCTURE.md) | תיעוד מפורט של המבנה |
| [WARDS_VISUAL_MAP.md](../WARDS_VISUAL_MAP.md) | תרשים ויזואלי של הזרימה |
| [WARDS_SPLIT_SUMMARY.md](../WARDS_SPLIT_SUMMARY.md) | סיכום מהיר |

## 💡 דוגמאות שימוש

### דוגמה 1: קבלת כל המידע על אשל"א
```javascript
GET /api/wards/123456789
// מחזיר את כל המידע מ-7 הטבלאות
```

### דוגמה 2: עדכון רק כתובת
```javascript
PUT /api/wards/living/123456789
{
  "address": "רחוב חדש 5",
  "city": "תל אביב"
}
// מעדכן רק את wards_living
```

### דוגמה 3: הקצאת בקר
```javascript
POST /api/wards/controller-wards/assign
{
  "wardId": 123456789,
  "controllerId": 42
}
// מוסיף רשומה ל-controller_wards
```

## 🔧 תחזוקה

### הוספת טבלה חדשה
1. צור `newTable.service.js` ב-`services/wards/`
2. צור `newTable.controller.js` ב-`controllers/wards/`
3. צור `newTable.routes.js` ב-`routes/wards/`
4. הוסף את הטבלה ל-`services/wards/index.js`
5. הוסף נתיב ב-`routes/wards/index.js`

### עדכון לוגיקה
- **DB Logic** → ערוך את ה-service המתאים
- **Validation** → ערוך את ה-controller המתאים
- **Routes** → ערוך את ה-routes המתאים

---

**תאריך יצירה**: ${new Date().toLocaleDateString('he-IL')}  
**גרסה**: 2.0 (מבנה מפוצל)
