import { Link } from 'react-router-dom'

export default function ForbiddenPage() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1rem' }}>
      <h1 style={{ fontSize: '5rem', color: '#fca5a5' }}>403</h1>
      <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>אין לך הרשאה לצפות בדף זה</p>
      <Link to="/"><button className="btn-primary">חזרה לדף הבית</button></Link>
    </div>
  )
}
