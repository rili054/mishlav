const { readDB, writeDB } = require('../config/db.config')
const { v4: uuid } = require('uuid')

const getAll = (req, res, next) => {
  try {
    res.json(readDB().wards)
  } catch (err) { next(err) }
}

const getOne = (req, res, next) => {
  try {
    const ward = readDB().wards.find(w => w.id === req.params.id)
    if (!ward) return res.status(404).json({ message: 'אשל"ת לא נמצאת' })
    res.json(ward)
  } catch (err) { next(err) }
}

const create = (req, res, next) => {
  try {
    const db = readDB()
    const ward = { id: uuid(), ...req.body }
    db.wards.push(ward)
    writeDB(db)
    res.status(201).json(ward)
  } catch (err) { next(err) }
}

const update = (req, res, next) => {
  try {
    const db = readDB()
    const idx = db.wards.findIndex(w => w.id === req.params.id)
    if (idx === -1) return res.status(404).json({ message: 'אשל"ת לא נמצאת' })
    db.wards[idx] = { ...db.wards[idx], ...req.body }
    writeDB(db)
    res.json(db.wards[idx])
  } catch (err) { next(err) }
}

const remove = (req, res, next) => {
  try {
    const db = readDB()
    db.wards = db.wards.filter(w => w.id !== req.params.id)
    writeDB(db)
    res.json({ message: 'נמחק' })
  } catch (err) { next(err) }
}

const uploadDocument = (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'לא הועלה קובץ' })
    const db = readDB()
    const doc = { id: uuid(), wardId: req.body.wardId, path: req.file.path, name: req.file.originalname, date: new Date().toISOString() }
    db.documents.push(doc)
    writeDB(db)
    res.status(201).json(doc)
  } catch (err) { next(err) }
}

module.exports = { getAll, getOne, create, update, remove, uploadDocument }
