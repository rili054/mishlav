const bcrypt = require('bcryptjs')
const userModel = require('../models/user.model')

const getAllUsers = async () => {
  return await userModel.findAll()
}

const createUser = async (id, name, email, password, role, custom_role_id) => {
  if (!id) throw new Error('תעודת זהות חובה')
  
  const exists = await userModel.findByEmailOrId(email, id)
  if (exists) throw new Error('אימייל או תעודת זהות כבר קיימים')
  
  await userModel.insert(id, name, email, role || 'controller', custom_role_id)
  
  const hashed = await bcrypt.hash(password, 10)
  await userModel.insertPassword(id, hashed)
  
  return await userModel.findById(id)
}

const deleteUser = async (userId) => {
  await userModel.deleteById(userId)
}

const updateUserProfile = async (userId, name, email, currentPassword, newPassword) => {
  const emailOwner = await userModel.findByEmailOrId(email, -1)
  if (emailOwner && emailOwner.id !== userId) throw new Error('אימייל כבר קיים')

  if (newPassword) {
    const user = await userModel.findWithPassword(userId)
    if (!user) throw new Error('משתמש לא נמצא')

    const validPassword = await bcrypt.compare(currentPassword, user.hash_password)
    if (!validPassword) throw new Error('סיסמה נוכחית שגויה')

    const hashed = await bcrypt.hash(newPassword, 10)
    await userModel.updatePassword(userId, hashed)
  }

  await userModel.updateById(userId, name, email)
  
  return await userModel.findById(userId)
}

module.exports = { getAllUsers, createUser, deleteUser, updateUserProfile }
