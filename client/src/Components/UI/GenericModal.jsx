import styles from '../../styles/components/GenericModal.module.css'

export default function GenericModal({ title, children, onClose, wide }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={wide ? styles.modalWide : styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  )
}
