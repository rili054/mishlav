# 💡 פתרון: עדכון חכם בשרת

## הרעיון
במקום לעדכן את כל 5 הטבלאות, נעדכן רק את מה שבאמת השתנה.

## קוד לדוגמה:

```javascript
// services/wards/index.js

const updateWard = async (id, data) => {
  const conn = await pool.getConnection()
  
  try {
    await conn.beginTransaction()
    
    // קבל את הנתונים הנוכחיים
    const current = await fetchWardDetails(id)
    
    // בדוק אילו שדות השתנו
    const updates = []
    
    // wards_base
    if (hasChanged(current, data, ['firstName', 'lastName', 'caseNumber', 'birthDate', 'status'])) {
      updates.push(wardsBaseService.update(id, data))
    }
    
    // wards_living
    if (hasChanged(current, data, ['address', 'city', 'typeResidence', 'nameInstitution'])) {
      updates.push(wardsLivingService.update(id, data))
    }
    
    // wards_ordain
    if (hasChanged(current, data, ['ordainDate', 'typeOrdain', 'isTemporary', 'inspector', 'attorney', 'courtCase'])) {
      updates.push(wardsOrdainService.update(id, data))
    }
    
    // wards_bank
    if (hasChanged(current, data, ['bankName', 'branchNumber', 'accountNumber', 'balanceDayAppointment'])) {
      updates.push(wardsBankService.update(id, data))
    }
    
    // wards_national_security
    if (hasChanged(current, data, ['branchCare', 'allowancesType', 'allowancesAmount'])) {
      updates.push(wardsNationalSecurityService.update(id, data))
    }
    
    // עדכן רק את מה שהשתנה
    await Promise.all(updates)
    
    await conn.commit()
    return { id, ...data }
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

// פונקציית עזר לבדיקת שינויים
function hasChanged(current, newData, fields) {
  return fields.some(field => current[field] !== newData[field])
}
```

## 📊 השוואה:

| תרחיש | לפני | אחרי (חכם) | חיסכון |
|-------|------|-----------|--------|
| שינוי כתובת בלבד | 5 UPDATEs | 1 UPDATE | 80% |
| שינוי שם + כתובת | 5 UPDATEs | 2 UPDATEs | 60% |
| שינוי הכל | 5 UPDATEs | 5 UPDATEs | 0% |

## ⚠️ הבעיה:

צריך לקרוא קודם את הנתונים הנוכחיים!
```javascript
const current = await fetchWardDetails(id)  // ← קריאה נוספת!
```

זה מוסיף **6 קריאות SELECT** לפני העדכון.

## ❌ לא משתלם!

במקרה הרע (שינוי הכל):
- לפני: 5 UPDATEs
- אחרי: 6 SELECTs + 5 UPDATEs = 11 queries!

## ✅ המסקנה:

**הפתרון הטוב ביותר: לשנות את הקליינט!**
כל טאב שומר את עצמו → 1 UPDATE בלבד.
