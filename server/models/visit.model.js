const db = require('../dal/database')

const findByWardId = async (wardId) => {
  return await db.query(
    'SELECT * FROM visits WHERE wardId = ? ORDER BY date DESC',
    [wardId]
  )
}

const insert = async (wardId, controllerId, controllerName, date, receiptUrl, fields) => {
  await db.execute(
    `INSERT INTO visits (
      wardId, controllerId, controllerName, date, receiptUrl,
      visit_duration, compatible, compatible_other, who_updated,
      ward_presence, more_care_presence, got_money, money_amount,
      cleanliness, cleanliness_other,
      clothing_condition, clothing_condition_missing,
      clothing_name, clothing_name_missing,
      clothing_quantity, clothing_quantity_missing,
      deodorant, perfume, shampoo, soap, hairbrush, comb, tasks
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      wardId, controllerId, controllerName, date, receiptUrl,
      fields.visit_duration, fields.compatible, fields.compatible_other, fields.who_updated,
      fields.ward_presence, fields.more_care_presence, fields.got_money, fields.money_amount,
      fields.cleanliness, fields.cleanliness_other,
      fields.clothing_condition, fields.clothing_condition_missing,
      fields.clothing_name, fields.clothing_name_missing,
      fields.clothing_quantity, fields.clothing_quantity_missing,
      fields.deodorant, fields.perfume, fields.shampoo, fields.soap, fields.hairbrush, fields.comb,
      fields.tasks
    ]
  )
}

const findByDetails = async (wardId, controllerId, date) => {
  return await db.queryOne(
    'SELECT * FROM visits WHERE wardId = ? AND controllerId = ? AND date = ?',
    [wardId, controllerId, date]
  )
}

module.exports = { findByWardId, insert, findByDetails }
