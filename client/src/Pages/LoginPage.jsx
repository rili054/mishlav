import LoginForm from '../Auth/LoginForm'
import styles from '../styles/pages/LoginPage.module.css'

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <LoginForm />
    </div>
  )
}
