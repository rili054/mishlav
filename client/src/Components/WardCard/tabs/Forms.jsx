import { useRef } from 'react'
import axios from 'axios'
import { useToast } from '../../../Context/ToastContext'

export default function Forms({ wardId }) {
  const fileRef = useRef()
  const { showToast } = useToast()

  const upload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const fd = new FormData()
    fd.append('document', file)
    fd.append('wardId', wardId)
    try {
      await axios.post('/api/wards/documents', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      showToast('מסמך הועלה בהצלחה')
    } catch {
      showToast('שגיאה בהעלאת מסמך', 'error')
    }
  }

  return (
    <div className="tab-grid">
      <div className="form-group">
        <label>העלאת טפסים ומסמכים</label>
        <input type="file" ref={fileRef} onChange={upload} accept=".pdf,.jpg,.png,.doc,.docx" />
      </div>
    </div>
  )
}
