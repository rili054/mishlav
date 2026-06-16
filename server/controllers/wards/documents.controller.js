const documentsService = require('../../services/wards/documents.service')

const upload = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' })
    const doc = await documentsService.create(req.body.wardId, req.file.originalname)
    res.status(201).json(doc)
  } catch (err) { next(err) }
}

module.exports = { upload }
