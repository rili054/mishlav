const wardsBankService = require('../../services/wards/wardsBank.service')

const getOne = async (req, res, next) => {
  try {
    const bank = await wardsBankService.getById(req.params.id)
    if (!bank) return res.status(404).json({ message: 'מידע בנק לא נמצא' })
    res.json(bank)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    await wardsBankService.update(req.params.id, req.body)
    res.json({ message: 'מידע בנק עודכן' })
  } catch (err) { next(err) }
}

module.exports = { getOne, update }
