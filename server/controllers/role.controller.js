const roleService = require('../services/role.service')

const getAll = async (req, res, next) => {
  try { res.json(await roleService.getAllRoles()) }
  catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    const { name, access_all_wards, tab_permissions } = req.body
    const role = await roleService.createRole(name, access_all_wards, tab_permissions)
    res.status(201).json(role)
  } catch (err) {
    if (err.message.includes('חובה')) return res.status(400).json({ message: err.message })
    next(err)
  }
}

const update = async (req, res, next) => {
  try {
    const { name, access_all_wards, tab_permissions } = req.body
    const role = await roleService.updateRole(req.params.id, name, access_all_wards, tab_permissions)
    res.json(role)
  } catch (err) {
    if (err.message.includes('לא נמצא')) return res.status(404).json({ message: err.message })
    next(err)
  }
}

const remove = async (req, res, next) => {
  try { await roleService.deleteRole(req.params.id); res.json({ message: 'תפקיד נמחק' }) }
  catch (err) { next(err) }
}

const assignToUser = async (req, res, next) => {
  try {
    await roleService.assignRoleToUser(req.params.userId, req.body.roleId)
    res.json({ message: 'תפקיד הוקצה' })
  } catch (err) { next(err) }
}

const getMyRole = async (req, res, next) => {
  try { res.json(await roleService.getUserRole(req.user.id)) }
  catch (err) { next(err) }
}

module.exports = { getAll, create, update, remove, assignToUser, getMyRole }
