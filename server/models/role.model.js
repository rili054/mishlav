const db = require('../dal/database')

const findAll = async () => {
  const roles = await db.query('SELECT * FROM roles ORDER BY created_at DESC')
  for (const role of roles) {
    role.tab_permissions = await db.query(
      'SELECT tab_key FROM role_tab_permissions WHERE role_id = ?', [role.id]
    ).then(rows => rows.map(r => r.tab_key))
  }
  return roles
}

const findById = async (id) => {
  const role = await db.queryOne('SELECT * FROM roles WHERE id = ?', [id])
  if (!role) return null
  role.tab_permissions = await db.query(
    'SELECT tab_key FROM role_tab_permissions WHERE role_id = ?', [id]
  ).then(rows => rows.map(r => r.tab_key))
  return role
}

const insert = async (name, access_all_wards, tab_permissions) => {
  await db.execute('INSERT INTO roles (name, access_all_wards) VALUES (?, ?)', [name, access_all_wards])
  const role = await db.queryOne('SELECT * FROM roles WHERE name = ?', [name])
  if (tab_permissions?.length) {
    const values = tab_permissions.map(t => [role.id, t])
    await db.execute(
      `INSERT INTO role_tab_permissions (role_id, tab_key) VALUES ${values.map(() => '(?,?)').join(',')}`,
      values.flat()
    )
  }
  return findById(role.id)
}

const update = async (id, name, access_all_wards, tab_permissions) => {
  await db.execute('UPDATE roles SET name = ?, access_all_wards = ? WHERE id = ?', [name, access_all_wards, id])
  await db.execute('DELETE FROM role_tab_permissions WHERE role_id = ?', [id])
  if (tab_permissions?.length) {
    const values = tab_permissions.map(t => [id, t])
    await db.execute(
      `INSERT INTO role_tab_permissions (role_id, tab_key) VALUES ${values.map(() => '(?,?)').join(',')}`,
      values.flat()
    )
  }
  return findById(id)
}

const remove = async (id) => {
  await db.execute('DELETE FROM roles WHERE id = ?', [id])
}

const assignToUser = async (userId, roleId) => {
  await db.execute('UPDATE users SET custom_role_id = ? WHERE id = ?', [roleId, userId])
}

const getByUserId = async (userId) => {
  const row = await db.queryOne(
    `SELECT r.*, u.id as user_id FROM users u 
     LEFT JOIN roles r ON u.custom_role_id = r.id 
     WHERE u.id = ?`, [userId]
  )
  if (!row?.id) return null
  row.tab_permissions = await db.query(
    'SELECT tab_key FROM role_tab_permissions WHERE role_id = ?', [row.id]
  ).then(rows => rows.map(r => r.tab_key))
  return row
}

module.exports = { findAll, findById, insert, update, remove, assignToUser, getByUserId }
