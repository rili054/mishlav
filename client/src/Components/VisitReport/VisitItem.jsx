import styles from '../../styles/components/VisitItem.module.css'

export default function VisitItem({ visit }) {
  const receiptFullUrl = visit.receiptUrl ? `http://localhost:5000${visit.receiptUrl}` : null
  
  return (
    <div className={styles.item}>
      <div className={styles.header}>
        <span>📅 {new Date(visit.date).toLocaleDateString('he-IL')}</span>
        <span className={styles.controller}>👤 {visit.controllerName}</span>
      </div>
      <p className={styles.notes}>{visit.notes}</p>
      {receiptFullUrl && (
        <a href={receiptFullUrl} target="_blank" rel="noreferrer" className={styles.receipt}>
          🧾 צפה בקבלה
        </a>
      )}
    </div>
  )
}
