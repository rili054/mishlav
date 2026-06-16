import { useState } from 'react'
import { useVisits } from '../../Hooks/useVisits'
import { useToast } from '../../Context/ToastContext'
import styles from '../../styles/components/VisitForm.module.css'

export default function VisitForm({ wardId, onClose, onSave }) {
  const { addVisit } = useVisits(wardId)
  const { showToast } = useToast()
  const [form, setForm] = useState({ date: '', notes: '', receipt: null })

  const set = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('wardId', wardId)
    fd.append('date', form.date)
    fd.append('notes', form.notes)
    if (form.receipt) fd.append('receipt', form.receipt)
    try {
      const visit = await addVisit(fd)
      onSave?.(visit)
      showToast('ביקור נשמר בהצלחה')
      onClose?.()
    } catch {
      showToast('שגיאה בשמירת ביקור', 'error')
    }
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <h3>תיעוד ביקור</h3>
      <div className="form-group">
        <label>תאריך ביקור</label>
        <input type="date" name="date" value={form.date} onChange={set} required />
      </div>
      <div className="form-group">
        <label>תיעוד / הערות</label>
        <textarea name="notes" value={form.notes} onChange={set} rows={4} required />
      </div>
      <div className="form-group">
        <label>קבלה (אופציונלי)</label>
        <input type="file" accept="image/*,.pdf" onChange={e => setForm(p => ({ ...p, receipt: e.target.files[0] }))} />
      </div>
      <div className={styles.buttons}>
        <button type="submit" className="btn-primary">שמור ביקור</button>
        {onClose && <button type="button" className="btn-ghost" onClick={onClose}>ביטול</button>}
      </div>
    </form>
  )
}
