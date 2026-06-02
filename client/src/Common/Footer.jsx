import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} עמותת אפוטרופסות — כל הזכויות שמורות</p>
    </footer>
  )
}
