import { useState } from 'react'
import { useWards } from '../Hooks/useWards'
import { useVisits } from '../Hooks/useVisits'
import VisitForm from '../Components/VisitReport/VisitForm'
import VisitsList from '../Components/VisitReport/VisitsList'
import styles from '../styles/pages/VisitsPage.module.css'

export default function VisitsPage() {
  const { wards } = useWards()
  const [selectedWardId, setSelectedWardId] = useState('')
  const [showForm, setShowForm] = useState(false)
  const { visits, addVisit } = useVisits(selectedWardId)

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <h1>ביקורים</h1>
        <select value={selectedWardId} onChange={e => setSelectedWardId(e.target.value)} style={{ maxWidth: 250 }}>
          <option value="">בחר אשל"א</option>
          {wards.map(w => <option key={w.id} value={w.id}>{w.firstName} {w.lastName}</option>)}
        </select>
        {selectedWardId && (
          <button className="btn-primary" onClick={() => setShowForm(v => !v)}>
            {showForm ? 'סגור' : '+ תיעוד ביקור'}
          </button>
        )}
      </div>
      {showForm && selectedWardId && (
        <VisitForm wardId={selectedWardId} onClose={() => setShowForm(false)} onSave={(v) => { setShowForm(false) }} />
      )}
      {selectedWardId && <VisitsList visits={visits} />}
    </div>
  )
}
