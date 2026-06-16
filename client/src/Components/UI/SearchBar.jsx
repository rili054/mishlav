import styles from '../../styles/components/SearchBar.module.css'

export default function SearchBar({ value, onChange, placeholder = 'חיפוש...' }) {
  return (
    <div className={styles.wrapper}>
      <span className={styles.icon}>🔍</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  )
}
