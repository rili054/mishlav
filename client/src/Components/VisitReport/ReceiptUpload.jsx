import { useRef } from 'react'
import axios from 'axios'
import { useToast } from '../../Context/ToastContext'

export default function ReceiptUpload({ visitId }) {
  const ref = useRef()
  const { showToast } = useToast()

  const upload = async (e) => {
    const files = Array.from(e.target.files)
    if (!files.length) return
    if (files.length > 5) { showToast('ניתן לצרף עד 5 קבצים', 'error'); e.target.value = ''; return }
    const tooBig = files.find(f => f.size > 2 * 1024 * 1024)
    if (tooBig) { showToast('כל קובץ חייב להיות עד 2MB', 'error'); e.target.value = ''; return }
    const fd = new FormData()
    files.forEach(f => fd.append('receipts', f))
    fd.append('wardId', visitId)
    try {
      await axios.post('/api/visits', fd, { withCredentials: true, headers: { 'Content-Type': 'multipart/form-data' } })
      showToast('קבלה הועלתה')
    } catch {
      showToast('שגיאה בהעלאת קבלה', 'error')
    }
  }

  return (
    <div>
      <label>העלאת קבלה</label>
      <input type="file" ref={ref} accept="image/*,.pdf" multiple onChange={upload} />
    </div>
  )
}
