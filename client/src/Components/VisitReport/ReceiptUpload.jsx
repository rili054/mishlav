import { useRef } from 'react'
import axios from 'axios'
import { useToast } from '../../Context/ToastContext'

export default function ReceiptUpload({ visitId }) {
  const ref = useRef()
  const { showToast } = useToast()

  const upload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const fd = new FormData()
    fd.append('receipt', file)
    fd.append('visitId', visitId)
    try {
      await axios.post('/api/visits/receipt', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      showToast('קבלה הועלתה')
    } catch {
      showToast('שגיאה בהעלאת קבלה', 'error')
    }
  }

  return (
    <div>
      <label>העלאת קבלה</label>
      <input type="file" ref={ref} accept="image/*,.pdf" onChange={upload} />
    </div>
  )
}
