import { useToast } from '../../Context/ToastContext'
import styles from '../../styles/components/ToastMessage.module.css'

export default function ToastMessage() {
  const { toast } = useToast()
  if (!toast) return null
  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      {toast.message}
    </div>
  )
}
