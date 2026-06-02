const bcrypt = require('bcrypt')
const { readDB, writeDB } = require('../config/db.config')
const { v4: uuid } = require('uuid')

const getAll = (req, res, next) => {
  try {
    const users = readDB().users.map(({ password: _, ...u }) => u)
    res.json(users)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body
    const db = readDB()
    if (db.users.find(u => u.email === email)) {
      return res.status(409).json({ message: 'אימייל כבר קיים' })
    }
    const hashed = await bcrypt.hash(password, 10)
    const user = { id: uuid(), name, email, password: hashed, role: role || 'controller' }
    db.users.push(user)
    writeDB(db)
    const { password: _, ...safe } = user
    res.status(201).json(safe)
  } catch (err) { next(err) }
}

const remove = (req, res, next) => {
  try {
    const db = readDB()
    db.users = db.users.filter(u => u.id !== req.params.id)
    writeDB(db)
    res.json({ message: 'משתמש נמחק' })
  } catch (err) { next(err) }
}

module.exports = { getAll, create, remove }
