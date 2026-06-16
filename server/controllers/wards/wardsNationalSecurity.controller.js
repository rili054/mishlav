const wardsNationalSecurityService = require('../../services/wards/wardsNationalSecurity.service')

const getOne = async (req, res, next) => {
  try {
    const ni = await wardsNationalSecurityService.getById(req.params.id)
    if (!ni) return res.status(404).json({ message: 'מידע ביטוח לאומי לא נמצא' })
    res.json(ni)
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    await wardsNationalSecurityService.update(req.params.id, req.body)
    res.json({ message: 'מידע ביטוח לאומי עודכן' })
  } catch (err) { next(err) }
}

module.exports = { getOne, update }
