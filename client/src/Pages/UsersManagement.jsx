import { useState } from 'react'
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

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1>ניהול משתמשים</h1>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>+ הוסף משתמש</button>
      </div>

      <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr><th>שם</th><th>אימייל</th><th>תפקיד</th><th>פעולות</th></tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.role === 'admin' ? '🔑 מנהל' : '🕵️ בקר'}</td>
              <td>
                <button className="btn-danger" onClick={() => { setConfirmId(u.id); setConfirmUser(u) }}>מחק</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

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
    </div>
  )
}
