import { useEffect, useState } from 'react'
import axios from 'axios'
import styles from '../styles/pages/AdminDashboard.module.css'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    axios.get('/api/admin/stats').then(r => setStats(r.data)).catch(() => {})
  }, [])

  const cards = [
    { label: 'סה"כ אשל"ות', value: stats?.wardsCount ?? '—', icon: '👤' },
    { label: 'בקרים פעילים', value: stats?.controllersCount ?? '—', icon: '🕵️' },
    { label: 'ביקורים החודש', value: stats?.visitsThisMonth ?? '—', icon: '📋' },
    { label: 'קבלות שהועלו', value: stats?.receiptsCount ?? '—', icon: '🧾' },
  ]

  return (
    <div className={styles.page}>
      <h1>לוח ניהול</h1>
      <div className={styles.grid}>
        {cards.map(c => (
          <div key={c.label} className={styles.card}>
            <div className={styles.icon}>{c.icon}</div>
            <div className={styles.value}>{c.value}</div>
            <div className={styles.label}>{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
