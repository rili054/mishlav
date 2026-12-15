const visitModel = require('../models/visit.model')
const userModel = require('../models/user.model')
const chatModel = require('../models/chat.model')
const db = require('../dal/database')

let _io = null
const setIo = (io) => { _io = io }

const mapVisit = (v) => ({
  wardId: v.wardId,
  controllerId: v.controllerId,
  controllerName: v.controllerName,
  date: v.date,
  receiptUrl: v.receiptUrl,
  createdAt: v.createdAt,
  visit_duration: v.visit_duration,
  compatible: v.compatible,
  compatible_other: v.compatible_other,
  who_updated: v.who_updated,
  ward_presence: v.ward_presence,
  more_care_presence: v.more_care_presence,
  got_money: v.got_money,
  money_amount: v.money_amount,
  cleanliness: v.cleanliness,
  cleanliness_other: v.cleanliness_other,
  clothing_condition: v.clothing_condition,
  clothing_condition_missing: v.clothing_condition_missing,
  clothing_name: v.clothing_name,
  clothing_name_missing: v.clothing_name_missing,
  clothing_quantity: v.clothing_quantity,
  clothing_quantity_missing: v.clothing_quantity_missing,
  deodorant: v.deodorant,
  perfume: v.perfume,
  shampoo: v.shampoo,
  soap: v.soap,
  hairbrush: v.hairbrush,
  comb: v.comb,
  tasks: v.tasks
})

const getVisitsByWard = async (wardId) => {
  const visits = await visitModel.findByWardId(wardId)
  return visits.map(mapVisit)
}

const createVisit = async (wardId, controllerId, controllerName, date, receiptFilename, body) => {
  const receiptUrl = receiptFilename || null

  const fields = {
    visit_duration:            body.visit_duration || null,
    compatible:                body.compatible === 'yes' ? 1 : 0,
    compatible_other:          body.compatible === 'unsure' ? body.timeOther : null,
    who_updated:               body.who_updated || null,
    ward_presence:             body.ward_presence === 'yes' ? 1 : 0,
    more_care_presence:        body.more_care_presence === 'no' ? null : body.moreCareOther || null,
    got_money:                 body.money === 'yes' ? 1 : 0,
    money_amount:              body.money === 'yes' ? body.moneyAmount || null : null,
    cleanliness:               body.cleanliness === 'yes' ? 1 : 0,
    cleanliness_other:         body.cleanliness === 'unsure' ? body.cleanlinessOther : null,
    clothing_condition:        body.clothing_condition === 'yes' ? 1 : 0,
    clothing_condition_missing:body.clothing_condition === 'missing' ? 1 : 0,
    clothing_name:             body.clothing_name === 'yes' ? 1 : 0,
    clothing_name_missing:     body.clothing_name === 'missing' ? 1 : 0,
    clothing_quantity:         body.clothing_quantity === 'yes' ? 1 : 0,
    clothing_quantity_missing: body.clothing_quantity === 'missing' ? 1 : 0,
    deodorant:                 body.deodorant === 'yes' ? 1 : 0,
    perfume:                   body.perfume === 'yes' ? 1 : 0,
    shampoo:                   body.shampoo === 'yes' ? 1 : 0,
    soap:                      body.soap === 'yes' ? 1 : 0,
    hairbrush:                 body.hairbrush === 'yes' ? 1 : 0,
    comb:                      body.comb === 'yes' ? 1 : 0,
    tasks:                     body.tasks || null
  }

  await visitModel.insert(wardId, controllerId, controllerName, date, receiptUrl, fields)
  const visit = await visitModel.findByDetails(wardId, controllerId, date)

  try {
    const ward = await db.queryOne('SELECT first_name, last_name FROM wards_base WHERE id_ashla = ?', [wardId])
    const wardName = ward ? `${ward.first_name} ${ward.last_name}` : `חוסה ${wardId}`
    const recipient = await userModel.findAccountingOrAdmin()
    const sender = await userModel.findByName('הודעה כללית מישלב') ||
                   await db.queryOne("SELECT id, name FROM users WHERE role = 'admin' LIMIT 1")
    if (recipient && sender && recipient.id !== sender.id) {
      const convId = await chatModel.getOrCreateConversation(sender.id, recipient.id)
      const { id: msgId } = await chatModel.insertMessage(convId, sender.id, `${controllerName} ביצע ביקור אצל ${wardName}`)
      if (_io) {
        const message = {
          id: msgId,
          conversation_id: convId,
          sender_id: sender.id,
          sender_name: sender.name,
          content: `${controllerName} ביצע ביקור אצל ${wardName}`,
          is_read: false,
          needs_followup: false,
          created_at: new Date()
        }
        _io.to(`user_${recipient.id}`).emit('new_message', message)
      }
    }
  } catch (e) { console.error('שגיאה בשליחת הודעת ביקור:', e.message) }

  return mapVisit(visit)
}

module.exports = { getVisitsByWard, createVisit, setIo }
