// ============================================================
// wardsLiving.service.js - שכבת גישה לטבלת wards_living
// מכילה פרטי מגורים: סוג מגורים, שם מוסד, כתובת, עיר
// שכבה דקה - מעביר ישירות למודל
// ============================================================

const wardsLivingModel = require('../../models/wards/wardsLiving.model')

const getById = (idAshla) => wardsLivingModel.findById(idAshla)   // שולף פרטי מגורים לפי id אשל"א

const create = (idAshla, data) => wardsLivingModel.insert(idAshla, data) // יוצר רשומת מגורים (ברירות מחדל אם אין data)

const update = (idAshla, data) => wardsLivingModel.update(idAshla, data) // מעדכן פרטי מגורים

module.exports = { getById, create, update }
