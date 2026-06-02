import styles from './VisitItem.module.css'

export default function VisitItem({ visit }) {
  return (
    <div className={styles.item}>
      <div className={styles.header}>
        <span>📅 {new Date(visit.date).toLocaleDateString('he-IL')}</span>
        <span className={styles.controller}>👤 {visit.controllerName}</span>
      </div>
      <p className={styles.notes}>{visit.notes}</p>
      {visit.receiptUrl && (
        <a href={visit.receiptUrl} target="_blank" rel="noreferrer" className={styles.receipt}>
          🧾 צפה בקבלה
        </a>
      )}
    </div>
  )
}
