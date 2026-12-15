import { useState, useEffect } from 'react'
import axios from 'axios'
import GenericModal from '../Components/UI/GenericModal'
import ConfirmDialog from '../Components/UI/ConfirmDialog'
import styles from '../styles/pages/UsersManagement.module.css'

const ALL_TABS = [
  { key: 'personal',   label: 'פרטים אישיים' },
  { key: 'residence',  label: 'מגורים' },
  { key: 'guardian',   label: 'אפוטרופוס' },
  { key: 'banking',    label: 'בנקים' },
  { key: 'forms',      label: 'טפסים' },
  { key: 'ni',         label: 'ביטוח לאומי' },
  { key: 'health',     label: 'בריאות' },
  { key: 'caregiver',  label: 'מטפל' },
  { key: 'contacts',   label: 'אנשי קשר' },
  { key: 'misc',       label: 'שונות' },
]

function RoleForm({ initial, onSave, onClose }) {
  const [name, setName] = useState(initial?.name || '')
  const [accessAll, setAccessAll] = useState(initial?.access_all_wards ?? false)
  const [tabs, setTabs] = useState(initial?.tab_permissions || [])

  const toggleTab = (key) =>
    setTabs(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])

  const submit = async (e) => {
    e.preventDefault()
    await onSave({ name, access_all_wards: accessAll, tab_permissions: tabs })
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <label>שם תפקיד</label>
        <input value={name} onChange={e => setName(e.target.value)} required style={{ width: '100%', padding: '0.4rem', marginTop: '0.3rem' }} />
      </div>
      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
        <input type="checkbox" checked={accessAll} onChange={e => setAccessAll(e.target.checked)} />
        גישה לכל החוסים
      </label>
      <div>
        <div style={{ marginBottom: '0.4rem', fontWeight: 600 }}>טאבים מורשים:</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
          {ALL_TABS.map(t => (
            <label key={t.key} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={tabs.includes(t.key)} onChange={() => toggleTab(t.key)} />
              {t.label}
            </label>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
        <button type="button" className="btn-secondary" onClick={onClose}>ביטול</button>
        <button type="submit" className="btn-primary">שמור</button>
      </div>
    </form>
  )
}

export default function RolesManagement() {
  const [roles, setRoles] = useState([])
  const [editing, setEditing] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [deleteId, setDeleteId] = useState(null)

  const load = () => axios.get('/api/roles').then(r => setRoles(r.data)).catch(() => {})

  useEffect(() => { load() }, [])

  const handleSave = async (data) => {
    if (editing) {
      await axios.put(`/api/roles/${editing.id}`, data)
    } else {
      await axios.post('/api/roles', data)
    }
    setEditing(null)
    setShowAdd(false)
    load()
  }

  const handleDelete = async () => {
    await axios.delete(`/api/roles/${deleteId}`)
    setDeleteId(null)
    load()
  }

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1>ניהול תפקידים</h1>
        <button className="btn-primary" onClick={() => setShowAdd(true)}>+ הוסף תפקיד</button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr><th>שם תפקיד</th><th>גישה לחוסים</th><th>טאבים</th><th>פעולות</th></tr>
        </thead>
        <tbody>
          {roles.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.access_all_wards ? '✅ כל החוסים' : '🔒 חוסים מוקצים בלבד'}</td>
              <td style={{ fontSize: '0.85rem', color: '#555' }}>
                {r.tab_permissions?.length
                  ? r.tab_permissions.map(k => ALL_TABS.find(t => t.key === k)?.label).filter(Boolean).join(', ')
                  : '—'}
              </td>
              <td style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn-secondary" onClick={() => setEditing(r)}>עריכה</button>
                <button className="btn-danger" onClick={() => setDeleteId(r.id)}>מחק</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {(showAdd || editing) && (
        <GenericModal title={editing ? 'עריכת תפקיד' : 'הוספת תפקיד'} onClose={() => { setShowAdd(false); setEditing(null) }}>
          <RoleForm initial={editing} onSave={handleSave} onClose={() => { setShowAdd(false); setEditing(null) }} />
        </GenericModal>
      )}

      {deleteId && (
        <ConfirmDialog
          message="האם למחוק תפקיד זה? משתמשים שמשויכים אליו יאבדו את ההרשאות המותאמות."
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}
    </div>
  )
}
