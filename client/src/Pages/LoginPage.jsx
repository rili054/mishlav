import LoginForm from '../Auth/LoginForm'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <LoginForm />
    </div>
  )
}
