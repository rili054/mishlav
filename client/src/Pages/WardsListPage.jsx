import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWards } from '../Hooks/useWards'
import { useSearch } from '../Hooks/useSearch'
import { useAuth } from '../Hooks/useAuth'
import SearchBar from '../Components/UI/SearchBar'
import ConfirmDialog from '../Components/UI/ConfirmDialog'
import GenericModal from '../Components/UI/GenericModal'
import LoadingSpinner from '../Components/UI/LoadingSpinner'
import styles from './WardsListPage.module.css'

export default function WardsListPage() {
  const { wards, add, remove } = useWards()
  const { isAdmin } = useAuth()
  const { query, setQuery, filtered } = useSearch(wards, ['firstName', 'lastName', 'idNumber'])
  const [confirmId, setConfirmId] = useState(null)
  const [confirmWard, setConfirmWard] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newWard, setNewWard] = useState({ firstName: '', lastName: '', idAshla: '' })
  const loading = !wards

  const handleAdd = async (e) => {
    e.preventDefault()
    await add(newWard)
    setShowAdd(false)
    setNewWard({ firstName: '', lastName: '', idAshla: '' })
  }

  if (!wards) return <LoadingSpinner />

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1>רשימת אשל"ות</h1>
        <div className={styles.right}>
          <SearchBar value={query} onChange={setQuery} placeholder="חיפוש לפי שם / ת.ז." />
          {isAdmin && <button className="btn-primary" onClick={() => setShowAdd(true)}>+ הוסף אשל"א</button>}
        </div>
      </div>

      <table className={styles.table}>
        <thead>
          <tr><th>שם</th><th>ת.ז.</th><th>עיר</th><th>בקר</th><th>פעולות</th></tr>
        </thead>
        <tbody>
          {filtered.map(ward => (
            <tr key={ward.id}>
              <td><Link to={`/wards/${ward.id}`}>{ward.firstName} {ward.lastName}</Link></td>
              <td>{ward.idNumber}</td>
              <td>{ward.city || '—'}</td>
              <td>{ward.controllerName || '—'}</td>
              <td>
                <Link to={`/wards/${ward.id}`}><button className="btn-ghost" style={{ marginLeft: '0.5rem' }}>✏️</button></Link>
                {isAdmin && <button className="btn-danger" onClick={() => { setConfirmId(ward.id); setConfirmWard(ward) }}>🗑️</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {confirmId && confirmWard && (
        <ConfirmDialog
          message={`האם למחוק את ${confirmWard.firstName} ${confirmWard.lastName}?`}
          onConfirm={() => { remove(confirmId); setConfirmId(null); setConfirmWard(null) }}
          onCancel={() => { setConfirmId(null); setConfirmWard(null) }}
        />
      )}

      {showAdd && (
        <GenericModal title='הוספת אשל"א' onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAdd}>
            {[['firstName', 'שם פרטי'], ['lastName', 'שם משפחה'], ['idAshla', 'ת.ז.']].map(([key, label]) => (
              <div className="form-group" key={key}>
                <label>{label}</label>
                <input type="text" value={newWard[key]} onChange={e => setNewWard(p => ({ ...p, [key]: e.target.value }))} required />
              </div>
            ))}
            <button type="submit" className="btn-primary" style={{ width: '100%' }}>הוסף</button>
          </form>
        </GenericModal>
      )}
    </div>
  )
}
