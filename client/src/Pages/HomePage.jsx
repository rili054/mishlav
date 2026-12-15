import { Link } from 'react-router-dom'
import Header from '../Common/Header'
import Footer from '../Common/Footer'
import styles from '../styles/pages/HomePage.module.css'

export default function HomePage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <h1>עמותת אפוטרופסות</h1>
          <p>אנו פועלים למען רווחתם וזכויותיהם של אנשים הזקוקים לאפוטרופסות.</p>
          <div className={styles.heroActions}>
            <Link to="/login"><button className="btn-primary">כניסה למערכת</button></Link>
            <a href="#about"><button className="btn-ghost">קרא עוד</button></a>
          </div>
        </section>

        <section id="about" className={styles.section}>
          <h2>על העמותה</h2>
          <p>
            העמותה מספקת שירותי אפוטרופסות מקצועית לאנשים עם מוגבלות שכלית, נפשית ופיזית.
            צוות הבקרים שלנו מבצע ביקורים קבועים ומדווח על מצבם של האשל"ות.
          </p>
        </section>

        {/* <section className={styles.section}>
          <h2>תרומות</h2>
          <p>תרומתך תסייע לנו להמשיך בפעילותנו החשובה.</p>
          <button className="btn-primary">לתרומה</button>
        </section> */}
      </main>
      <Footer />
    </div>
  )
}
