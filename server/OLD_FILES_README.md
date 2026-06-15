# ⚠️ קבצים ישנים - לא בשימוש

הקבצים הבאים הוחלפו במבנה החדש המפוצל:

## קבצים שהוחלפו:
- `/controllers/ward.controller.js` → `/controllers/wards/index.js`
- `/services/ward.service.js` → `/services/wards/index.js`
- `/routes/ward.routes.js` → `/routes/wards/index.js`

## מה לעשות איתם?

### אפשרות 1: מחיקה (מומלץ)
```bash
cd server
del controllers\ward.controller.js
del services\ward.service.js
del routes\ward.routes.js
```

### אפשרות 2: שמירה כגיבוי
אם אתה רוצה לשמור אותם לזמן מה, אפשר להזיז אותם לתיקיית `old`:
```bash
mkdir old
move controllers\ward.controller.js old\
move services\ward.service.js old\
move routes\ward.routes.js old\
```

## ✅ המערכת פועלת עם המבנה החדש

`server.js` כבר מצביע על `/routes/wards/` החדש
