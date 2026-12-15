const userService = require('../services/user.service')

const getAll = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers()
    res.json(users)
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const { id, name, email, password, role, custom_role_id } = req.body
    const user = await userService.createUser(id, name, email, password, role, custom_role_id)
    res.status(201).json(user)
  } catch (err) {
    if (err.message.includes('כבר קיימ')) {
      return res.status(409).json({ message: err.message })
    }
    if (err.message.includes('חובה')) {
      return res.status(400).json({ message: err.message })
    }
    next(err)
  }
}

const remove = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id)
    res.json({ message: 'משתמש נמחק' })
  } catch (err) { next(err) }
}

const updateProfile = async (req, res, next) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body
    const user = await userService.updateUserProfile(req.user.id, name, email, currentPassword, newPassword)
    res.json(user)
  } catch (err) {
    if (err.message.includes('שגויה')) {
      return res.status(401).json({ message: err.message })
    }
    if (err.message.includes('לא נמצא') || err.message.includes('כבר קיים')) {
      return res.status(409).json({ message: err.message })
    }
    next(err)
  }
}

module.exports = { getAll, create, remove, updateProfile }
 