import styles from '../../styles/components/ConfirmDialog.module.css'

export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.dialog}>
        <p>{message}</p>
        <div className={styles.actions}>
          <button className="btn-danger" onClick={onConfirm}>אישור</button>
          <button className="btn-ghost" onClick={onCancel}>ביטול</button>
        </div>
      </div>
    </div>
  )
}
