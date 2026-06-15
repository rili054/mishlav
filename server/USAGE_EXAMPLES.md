# 📘 דוגמאות שימוש - Wards API

## 🎯 מטרה
הקובץ הזה מראה איך להשתמש ב-API החדש המפוצל

---

## 1️⃣ קבלת כל פרטי האשל"א (7 טבלאות)

### קריאה:
```http
GET /api/wards/123456789
```

### תגובה:
```json
{
  "id": 123456789,
  "firstName": "יוסי",
  "lastName": "כהן",
  "caseNumber": 12345,
  "birthDate": "1950-01-01",
  "status": "פעיל",
  "typeResidence": "בית אבות",
  "address": "רחוב הרצל 1",
  "city": "תל אביב",
  "bankName": "לאומי",
  "accountNumber": "123456",
  "controllerName": "דני לוי",
  "controllerId": 5
}
```

---

## 2️⃣ עדכון רק כתובת (ללא שאר הפרטים)

### לפני - היינו צריכים לשלוח הכל:
```http
PUT /api/wards/123456789
{
  "firstName": "יוסי",
  "lastName": "כהן",
  "caseNumber": 12345,
  "address": "רחוב חדש 5",    ← רק את זה רציתי לשנות!
  "city": "תל אביב",
  "typeResidence": "בית אבות",
  ... עוד 10 שדות
}
```

### עכשיו - רק מה שהשתנה! 🎉
```http
PUT /api/wards/living/123456789
{
  "address": "רחוב חדש 5",
  "city": "תל אביב",
  "typeResidence": "בית אבות",
  "nameInstitution": "בית אבות השלום"
}
```

---

## 3️⃣ עדכון רק פרטי בנק

```http
PUT /api/wards/bank/123456789
{
  "bankName": "דיסקונט",
  "branchNumber": 123,
  "accountNumber": "789456",
  "balanceDayAppointment": 50000
}
```

---

## 4️⃣ קבלת רק מידע מגורים

```http
GET /api/wards/living/123456789
```

### תגובה:
```json
{
  "id_ashla": 123456789,
  "type_residence": "בית אבות",
  "name_institution": "בית אבות השלום",
  "address": "רחוב חדש 5",
  "city": "תל אביב"
}
```

---

## 5️⃣ הקצאת בקר לאשל"א

```http
POST /api/wards/controller-wards/assign
{
  "wardId": 123456789,
  "controllerId": 5
}
```

---

## 6️⃣ קבלת כל הבקרים של אשל"א

```http
GET /api/wards/controller-wards/ward/123456789
```

### תגובה:
```json
[
  {
    "id": 5,
    "name": "דני לוי",
    "email": "danny@example.com",
    "assignedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

---

## 7️⃣ ביטול הקצאת בקר

```http
POST /api/wards/controller-wards/unassign
{
  "wardId": 123456789,
  "controllerId": 5
}
```

---

## 8️⃣ העלאת מסמך

```http
POST /api/wards/documents-upload
Content-Type: multipart/form-data

wardId: 123456789
document: [FILE]
```

---

## 🎯 סיכום היתרונות

### ❌ לפני (API ישן):
```javascript
// צריך לשלוח את כל 30 השדות רק כדי לשנות כתובת!
PUT /api/wards/:id
{
  firstName: "...",
  lastName: "...",
  caseNumber: ...,
  birthDate: "...",
  address: "רחוב חדש 5",  ← רק את זה רציתי!
  city: "...",
  bankName: "...",
  accountNumber: "...",
  ... עוד 22 שדות
}
```

### ✅ עכשיו (API חדש):
```javascript
// רק את מה שצריך!
PUT /api/wards/living/:id
{
  address: "רחוב חדש 5",
  city: "תל אביב"
}
```

---

## 📊 השוואת ביצועים

| פעולה | API ישן | API חדש | חיסכון |
|-------|---------|---------|--------|
| עדכון כתובת | 7 טבלאות | 1 טבלה | 85% |
| עדכון בנק | 7 טבלאות | 1 טבלה | 85% |
| קריאת כל הנתונים | שווה | שווה | - |
| הקצאת בקר | בסדר | יותר ברור | - |

---

## 💡 טיפים

### 1. עדכון חלקי
אם אתה רוצה לעדכן רק חלק מהנתונים - השתמש ב-API המפוצל!

### 2. עדכון מלא
אם אתה רוצה לעדכן את כל האשל"א - השתמש ב-API הרגיל!

### 3. ביצועים
API המפוצל **מהיר יותר** כי הוא מעדכן פחות טבלאות.

---

**עצה**: תתחיל להשתמש ב-API החדש רק למקומות חדשים בקוד.  
הקוד הישן ימשיך לעבוד ללא בעיות! 🎉
