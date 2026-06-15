# מבנה מפוצל של Wards

## מבנה קבצים

```
server/
├── controllers/wards/
│   ├── index.js                            # Controller מרכזי (שומר על תאימות לאחור)
│   ├── wardsBase.controller.js             # מידע בסיסי של אשל"א
│   ├── wardsLiving.controller.js           # מידע מגורים
│   ├── wardsOrdain.controller.js           # מידע מינוי
│   ├── wardsBank.controller.js             # חשבון בנק
│   ├── wardsNationalSecurity.controller.js # ביטוח לאומי
│   ├── controllerWards.controller.js       # הקצאות בקרים
│   └── documents.controller.js             # מסמכים
│
├── services/wards/
│   ├── index.js                            # Service מרכזי
│   ├── wardsBase.service.js                # wards_base
│   ├── wardsLiving.service.js              # wards_living
│   ├── wardsOrdain.service.js              # wards_ordain
│   ├── wardsBank.service.js                # wards_bank_acount
│   ├── wardsNationalSecurity.service.js    # wards_national_security
│   ├── controllerWards.service.js          # controller_wards
│   └── documents.service.js                # documents
│
└── routes/wards/
    ├── index.js                            # נתיבים ראשיים
    ├── wardsBase.routes.js                 # /api/wards/base
    ├── wardsLiving.routes.js               # /api/wards/living
    ├── wardsOrdain.routes.js               # /api/wards/ordain
    ├── wardsBank.routes.js                 # /api/wards/bank
    ├── wardsNationalSecurity.routes.js     # /api/wards/national-security
    ├── controllerWards.routes.js           # /api/wards/controller-wards
    └── documents.routes.js                 # /api/wards/documents-upload
```

## טבלאות במסד נתונים

| טבלה | Service | מטרה |
|------|---------|------|
| wards_base | wardsBase.service.js | מידע בסיסי: שם, ת.ז., מספר תיק |
| wards_living | wardsLiving.service.js | כתובת, עיר, סוג מגורים |
| wards_ordain | wardsOrdain.service.js | תאריך מינוי, סוג מינוי, פרקליט |
| wards_bank_acount | wardsBank.service.js | פרטי בנק וחשבון |
| wards_national_security | wardsNationalSecurity.service.js | קצבאות וביטוח לאומי |
| controller_wards | controllerWards.service.js | הקצאות אשל"ות לבקרים |
| documents | documents.service.js | מסמכים שהועלו |

## API Endpoints

### נתיבים ראשיים (תאימות לאחור)
- `GET /api/wards` - כל האשל"ות
- `GET /api/wards/:id` - אשל"א ספציפי (כולל כל הטבלאות)
- `POST /api/wards` - יצירת אשל"א חדש
- `PUT /api/wards/:id` - עדכון אשל"א (כל הטבלאות)
- `DELETE /api/wards/:id` - מחיקת אשל"א

### נתיבים מפוצלים
- `GET /api/wards/base/:id` - מידע בסיסי בלבד
- `PUT /api/wards/base/:id` - עדכון מידע בסיסי
- `GET /api/wards/living/:id` - מידע מגורים
- `PUT /api/wards/living/:id` - עדכון מגורים
- `GET /api/wards/ordain/:id` - מידע מינוי
- `PUT /api/wards/ordain/:id` - עדכון מינוי
- `GET /api/wards/bank/:id` - פרטי בנק
- `PUT /api/wards/bank/:id` - עדכון בנק
- `GET /api/wards/national-security/:id` - ביטוח לאומי
- `PUT /api/wards/national-security/:id` - עדכון ביטוח לאומי
- `GET /api/wards/controller-wards/ward/:wardId` - בקרים לפי אשל"א
- `POST /api/wards/controller-wards/assign` - הקצאת בקר
- `POST /api/wards/controller-wards/unassign` - ביטול הקצאה
- `POST /api/wards/documents-upload` - העלאת מסמך

## יתרונות המבנה

✅ **הפרדה לוגית** - כל טבלה בקובץ נפרד  
✅ **תחזוקה קלה** - שינויים בטבלה אחת לא משפיעים על האחרות  
✅ **קוד נקי** - קבצים קטנים וממוקדים  
✅ **תאימות לאחור** - הנתיבים הישנים ממשיכים לעבוד  
✅ **גמישות** - אפשר לגשת לטבלה ספציפית ישירות  

## שימוש בקוד

### דוגמה - עדכון רק מידע מגורים:
```javascript
// במקום לעדכן את כל האשל"א:
PUT /api/wards/:id

// אפשר לעדכן רק מגורים:
PUT /api/wards/living/:id
```

### דוגמה - הקצאת בקר:
```javascript
POST /api/wards/controller-wards/assign
{
  "wardId": 123456789,
  "controllerId": 1
}
```
