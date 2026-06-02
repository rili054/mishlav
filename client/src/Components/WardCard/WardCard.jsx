import { useState } from 'react'
import PersonalDetails from './tabs/PersonalDetails'
import Residence from './tabs/Residence'
import Guardian from './tabs/Guardian'
import Banking from './tabs/Banking'
import Forms from './tabs/Forms'
import NationalInsurance from './tabs/NationalInsurance'
import Health from './tabs/Health'
import Caregiver from './tabs/Caregiver'
import Contacts from './tabs/Contacts'
import Miscellaneous from './tabs/Miscellaneous'
import styles from './WardCard.module.css'

const TABS = [
  { key: 'personal',  label: 'פרטים אישיים',    Component: PersonalDetails },
  { key: 'residence', label: 'מגורים',           Component: Residence },
  { key: 'guardian',  label: 'אפוטרופוס',        Component: Guardian },
  { key: 'banking',   label: 'בנקים',            Component: Banking },
  { key: 'forms',     label: 'טפסים',            Component: Forms },
  { key: 'ni',        label: 'ביטוח לאומי',      Component: NationalInsurance },
  { key: 'health',    label: 'בריאות',           Component: Health },
  { key: 'caregiver', label: 'מטפל',             Component: Caregiver },
  { key: 'contacts',  label: 'אנשי קשר',         Component: Contacts },
  { key: 'misc',      label: 'שונות',            Component: Miscellaneous },
]

export default function WardCard({ ward, onChange, onSave }) {
  const [activeTab, setActiveTab] = useState('personal')
  const ActiveComponent = TABS.find(t => t.key === activeTab).Component

  return (
    <div className={styles.card}>
      <div className={styles.tabBar}>
        {TABS.map(t => (
          <button
            key={t.key}
            className={`${styles.tab} ${activeTab === t.key ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className={styles.tabContent}>
        <ActiveComponent ward={ward} onChange={onChange} wardId={ward.id} />
      </div>
      {onSave && (
        <div className={styles.actions}>
          <button className="btn-primary" onClick={onSave}>שמור שינויים</button>
        </div>
      )}
    </div>
  )
}
