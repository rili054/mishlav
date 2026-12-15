import styles from '../../styles/components/VisitItem.module.css'

export default function VisitItem({ visit }) {
  const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
  const receiptUrls = visit.receiptUrl
    ? visit.receiptUrl.split(',').map(f => `${BASE_URL}/uploads/receipts/${f}`)
    : []

  return (
    <div className={styles.item}>
      <div className={styles.header}>
        <span>📅 {new Date(visit.date).toLocaleDateString('he-IL')}</span>
        <span className={styles.controller}>👤 {visit.controllerName}</span>
      </div>
      <p className={styles.notes}>{visit.notes}</p>
      {receiptUrls.map((url, i) => (
        <a key={i} href={url} target="_blank" rel="noreferrer" className={styles.receipt}>
          🧾 קבלה {receiptUrls.length > 1 ? i + 1 : ''}
        </a>
      ))}
    </div>
  )
}
