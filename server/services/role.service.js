const roleModel = require('../models/role.model')

const getAllRoles = () => roleModel.findAll()

const createRole = async (name, access_all_wards, tab_permissions) => {
  if (!name) throw new Error('שם תפקיד חובה')
  return roleModel.insert(name, !!access_all_wards, tab_permissions || [])
}

const updateRole = async (id, name, access_all_wards, tab_permissions) => {
  if (!name) throw new Error('שם תפקיד חובה')
  const existing = await roleModel.findById(id)
  if (!existing) throw new Error('תפקיד לא נמצא')
  return roleModel.update(id, name, !!access_all_wards, tab_permissions || [])
}

const deleteRole = async (id) => roleModel.remove(id)

const assignRoleToUser = async (userId, roleId) => roleModel.assignToUser(userId, roleId)

const getUserRole = async (userId) => roleModel.getByUserId(userId)

module.exports = { getAllRoles, createRole, updateRole, deleteRole, assignRoleToUser, getUserRole }
