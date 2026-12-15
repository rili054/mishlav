import { useState, useEffect } from 'react'
import axios from 'axios'
import { useUsers } from '../Hooks/useUsers'
import RegisterForm from '../Auth/RegisterForm'
import ConfirmDialog from '../Components/UI/ConfirmDialog'
import GenericModal from '../Components/UI/GenericModal'
import styles from '../styles/pages/UsersManagement.module.css'

export default function UsersManagement() {
  const { users, deleteUser } = useUsers()
  const [confirmId, setConfirmId] = useState(null)
  const [confirmUser, setConfirmUser] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [assignUser, setAssignUser] = useState(null)
  const [roles, setRoles] = useState([])
  const [selectedRole, setSelectedRole] = useState('')

  useEffect(() => {
    axios.get('/api/roles').then(r => setRoles(r.data)).catch(() => {})
  }, [])

  const openAssign = (u) => { setAssignUser(u); setSelectedRole(u.custom_role_id || '') }

  const handleAssign = async () => {
    await axios.put(`/api/roles/assign/${assignUser.id}`, { roleId: selectedRole || null })
    setAssignUser(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1>ניהול משתמשים</h1>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>+ הוסף משתמש</button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr><th>שם</th><th>אימייל</th><th>תפקיד</th><th>פעולות</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role }</td>
              <td style={{ display: 'flex', gap: '0.4rem' }}>
                {u.role !== 'admin' && (
                  <button className="btn-secondary" onClick={() => openAssign(u)}>הקצה תפקיד</button>
                )}
                <button className="btn-danger" onClick={() => { setConfirmId(u.id); setConfirmUser(u) }}>מחק</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {confirmId && confirmUser && (
        <ConfirmDialog
          message={`האם למחוק את ${confirmUser.name}?`}
          onConfirm={() => { deleteUser(confirmId); setConfirmId(null); setConfirmUser(null) }}
          onCancel={() => { setConfirmId(null); setConfirmUser(null) }}
        />
      )}

      {showAdd && (
        <GenericModal title="הוספת משתמש" onClose={() => setShowAdd(false)}>
          <RegisterForm onSuccess={() => setShowAdd(false)} />
        </GenericModal>
      )}

      {assignUser && (
        <GenericModal title={`הקצאת תפקיד ל-${assignUser.name}`} onClose={() => setAssignUser(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <select value={selectedRole} onChange={e => setSelectedRole(e.target.value)} style={{ padding: '0.5rem' }}>
              <option value="">ללא תפקיד מותאם</option>
              {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button className="btn-secondary" onClick={() => setAssignUser(null)}>ביטול</button>
              <button className="btn-primary" onClick={handleAssign}>שמור</button>
            </div>
          </div>
        </GenericModal>
      )}
    </div>
  )
}
