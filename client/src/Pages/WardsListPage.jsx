import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWards } from '../Hooks/useWards'
import { useSearch } from '../Hooks/useSearch'
import { useAuth } from '../Hooks/useAuth'
import { useIdValidation } from '../Hooks/useIdValidation'
import SearchBar from '../Components/UI/SearchBar'
import ConfirmDialog from '../Components/UI/ConfirmDialog'
import GenericModal from '../Components/UI/GenericModal'
import LoadingSpinner from '../Components/UI/LoadingSpinner'
import WardCard from '../Components/WardCard/WardCard'
import styles from '../styles/pages/WardsListPage.module.css'

export default function WardsListPage() {
  const { wards, add, remove } = useWards()
  const { isAdmin } = useAuth()
  const { validateIsraeliId } = useIdValidation()
  const { query, setQuery, filtered } = useSearch(wards, ['firstName', 'lastName', 'id'])
  const [confirmId, setConfirmId] = useState(null)
  const [confirmWard, setConfirmWard] = useState(null)
  const [showAdd, setShowAdd] = useState(false)
  const [newWard, setNewWard] = useState({ firstName: '', lastName: '', idAshla: '' })
  const [idError, setIdError] = useState('')
  const [previewWard, setPreviewWard] = useState(null)
  const loading = !wards

  const handleIdChange = (value) => {
    setNewWard(p => ({ ...p, idAshla: value }))
    if (value && !validateIsraeliId(value)) {
      setIdError('תעודת זהות לא תקינה')
    } else {
      setIdError('')
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!validateIsraeliId(newWard.idAshla)) {
      setIdError('תעודת זהות לא תקינה')
      return
    }
    try {
      await add(newWard)
      setShowAdd(false)
      setNewWard({ firstName: '', lastName: '', idAshla: '' })
      setIdError('')
    } catch { }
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
              <td>{ward.id}</td>
              <td>{ward.city || '—'}</td>
              <td>{ward.controllerName || '—'}</td>
              <td>
                <Link to={`/wards/${ward.id}`}><button className="btn-ghost" style={{ marginLeft: '0.5rem' }}>✏️</button></Link>
                <button className="btn-ghost" style={{ marginLeft: '0.5rem' }} onClick={() => setPreviewWard(ward)}>👁️</button>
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

      {previewWard && (
        <GenericModal wide title={`כרטיס אשל"א - ${previewWard.firstName} ${previewWard.lastName}`} onClose={() => setPreviewWard(null)}>
          <WardCard wardId={previewWard.id} />
        </GenericModal>
      )}

      {showAdd && (
        <GenericModal title='הוספת אשל"א' onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAdd}>
            {[['firstName', 'שם פרטי'], ['lastName', 'שם משפחה']].map(([key, label]) => (
              <div className="form-group" key={key}>
                <label>{label}</label>
                <input type="text" value={newWard[key]} onChange={e => setNewWard(p => ({ ...p, [key]: e.target.value }))} required />
              </div>
            ))}
            <div className="form-group">
              <label>ת.ז.</label>
              <input 
                type="text" 
                value={newWard.idAshla} 
                onChange={e => handleIdChange(e.target.value)} 
                required 
                maxLength="9"
                pattern="[0-9]*"
              />
              {idError && <span style={{ color: 'red', fontSize: '0.875rem' }}>{idError}</span>}
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={!!idError}>הוסף</button>
          </form>
        </GenericModal>
      )}
    </div>
  )
}
