import { useState } from 'react'
import { useVisits } from '../../Hooks/useVisits'
import { useToast } from '../../Context/ToastContext'
import styles from '../../styles/components/VisitForm.module.css'

export default function VisitForm({ wardId, onClose }) {
  const { addVisit } = useVisits(wardId)
  const { showToast } = useToast()
  const [form, setForm] = useState({ date: '', receipts: [] })

  const set = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('wardId', wardId)
    Object.entries(form).forEach(([key, val]) => {
      if (key === 'receipts') { val.forEach(f => fd.append('receipts', f)) }
      else if (val !== null && val !== undefined) fd.append(key, val)
    })
    try {
      await addVisit(fd)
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
        <input type="date" name="date" value={form.date || ''} onChange={set} required />
      </div>

      <div className="form-group">
        <label>משך הביקור</label>
        <div className={styles.radioRow}>
          {['חצי שעה', 'שעה', 'שעה וחצי'].map(opt => (
            <label key={opt} className={styles.radioLabel}>
              <input type="radio" name="visit_duration" value={opt} onChange={set} required />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>הביקור תואם עם העו"ס/ית</label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input type="radio" name="compatible" value="yes" onChange={set} required />
            <span>כן</span>
          </label>
          <label className={styles.radioLabel}>
            <input type="radio" name="compatible" value="no" onChange={set} required />
            <span>לא</span>
          </label>
          <div className={styles.otherGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" name="compatible" value="unsure" onChange={set} required />
              <span>אחר</span>
            </label>
            <input type="text" name="timeOther" value={form.timeOther || ''} onChange={set} placeholder="ציין" className={styles.otherInput} />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>מי עודכן בביקור</label>
        <textarea name="who_updated" value={form.who_updated || ''} onChange={set} rows={1} required />
      </div>

      <div className="form-group">
        <label>נוכחות האשל"א</label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input type="radio" name="ward_presence" value="yes" onChange={set} required />
            <span>כן</span>
          </label>
          <label className={styles.radioLabel}>
            <input type="radio" name="ward_presence" value="no" onChange={set} required />
            <span>לא</span>
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>נוכחות איש צוות/מטפל נוסף</label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input type="radio" name="more_care_presence" value="no" onChange={set} required />
            <span>לא</span>
          </label>
          <div className={styles.otherGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" name="more_care_presence" value="unsure" onChange={set} required />
              <span>אחר</span>
            </label>
            <input type="text" name="moreCareOther" value={form.moreCareOther || ''} onChange={set} placeholder="ציין" className={styles.otherInput} />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>האם קיבל כסף</label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input type="radio" name="money" value="no" onChange={set} required />
            <span>לא</span>
          </label>
          <div className={styles.otherGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" name="money" value="yes" onChange={set} required />
              <span>כן</span>
            </label>
            <input type="number" name="moneyAmount" value={form.moneyAmount || ''} onChange={set} placeholder="סכום" className={styles.otherInput} />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>אסמכתא לקבלת דמי כיס/מזומן (עד 5 קבצים, 2MB לקובץ)</label>
        <input
          type="file"
          accept="image/*,.pdf"
          multiple
          onChange={e => {
            const files = Array.from(e.target.files)
            if (files.length > 5) { showToast('ניתן לצרף עד 5 קבצים', 'error'); e.target.value = ''; return }
            const tooBig = files.find(f => f.size > 2 * 1024 * 1024)
            if (tooBig) { showToast('כל קובץ חייב להיות עד 2MB', 'error'); e.target.value = ''; return }
            setForm(p => ({ ...p, receipts: files }))
          }}
        />
      </div>

      <div className="form-group">
        <label>מצב ניקיון החדר והאיוורור</label>
        <div className={styles.radioGroup}>
          <label className={styles.radioLabel}>
            <input type="radio" name="cleanliness" value="yes" onChange={set} required />
            <span>כן</span>
          </label>
          <label className={styles.radioLabel}>
            <input type="radio" name="cleanliness" value="no" onChange={set} required />
            <span>לא</span>
          </label>
          <div className={styles.otherGroup}>
            <label className={styles.radioLabel}>
              <input type="radio" name="cleanliness" value="unsure" onChange={set} required />
              <span>אחר</span>
            </label>
            <input type="text" name="cleanlinessOther" value={form.cleanlinessOther || ''} onChange={set} placeholder="ציין" className={styles.otherInput} />
          </div>
        </div>
      </div>

      <div className={styles.tablesWrapper}>
        <div className={styles.tableCard}>
          <div className={styles.tableTitle}>בדיקת מלאי ביגוד</div>
          <div className={styles.tableHeader3}>
            <div className={styles.tableHeaderLabel}></div>
            <div>כן</div>
            <div>לא</div>
            <div>חסר</div>
          </div>
          {[
            ['clothing_name', 'בדיקת כיתוב שם על הבגדים'],
            ['clothing_condition', 'תקינות הביגוד'],
            ['clothing_quantity', 'כמות מלאי תקינה']
          ].map(([name, label]) => (
            <div key={name} className={styles.tableRow3}>
              <div className={styles.tableRowLabel}>{label}</div>
              <div><input type="radio" name={name} value="yes" onChange={set} required /></div>
              <div><input type="radio" name={name} value="no" onChange={set} required /></div>
              <div><input type="radio" name={name} value="missing" onChange={set} required /></div>
            </div>
          ))}
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableTitle}>מוצרי טיפוח האם יש או אין</div>
          <div className={styles.tableHeader2}>
            <div className={styles.tableHeaderLabel}></div>
            <div>כן</div>
            <div>לא</div>
          </div>
          {[
            ['deodorant', 'דאודורנט'],
            ['perfume', 'בושם'],
            ['shampoo', 'שמפו'],
            ['soap', 'סבון'],
            ['hairbrush', 'מברשת שיער'],
            ['comb', 'מסרק']
          ].map(([name, label], i, arr) => (
            <div key={name} className={`${styles.tableRow2} ${i === arr.length - 1 ? styles.tableRowLast : ''}`}>
              <div className={styles.tableRowLabel}>{label}</div>
              <div><input type="radio" name={name} value="yes" onChange={set} required /></div>
              <div><input type="radio" name={name} value="no" onChange={set} required /></div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>משימות לביצוע</label>
        <textarea name="tasks" value={form.tasks || ''} onChange={set} rows={2} required />
      </div>

      <div className={styles.buttons}>
        <button type="submit" className="btn-primary">שמור ביקור</button>
        {onClose && <button type="button" className="btn-ghost" onClick={onClose}>ביטול</button>}
      </div>
    </form>
  )
}
