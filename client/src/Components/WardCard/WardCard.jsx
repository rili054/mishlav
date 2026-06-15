import { useState } from 'react'
import { useAuth } from '../../Hooks/useAuth'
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
import ControllerAssignment from './tabs/ControllerAssignment'
import styles from './WardCard.module.css'

const TABS = [
  { key: 'personal',  label: 'פרטים אישיים',    Component: PersonalDetails, roles: ['admin', 'controller'] },
  { key: 'residence', label: 'מגורים',           Component: Residence, roles: ['admin', 'controller'] },
  { key: 'guardian',  label: 'אפוטרופוס',        Component: Guardian, roles: ['admin', 'controller'] },
  { key: 'banking',   label: 'בנקים',            Component: Banking, roles: ['admin'] },
  { key: 'forms',     label: 'טפסים',            Component: Forms, roles: ['admin', 'controller'] },
  { key: 'ni',        label: 'ביטוח לאומי',      Component: NationalInsurance, roles: ['admin'] },
  { key: 'health',    label: 'בריאות',           Component: Health, roles: ['admin'] },
  { key: 'caregiver', label: 'מטפל',             Component: Caregiver, roles: ['admin', 'controller'] },
  { key: 'contacts',  label: 'אנשי קשר',         Component: Contacts, roles: ['admin', 'controller'] },
  { key: 'misc',      label: 'שונות',            Component: Miscellaneous, roles: ['admin', 'controller'] },
  { key: 'assignment', label: 'הקצאת בקרים',    Component: ControllerAssignment, roles: ['admin'] },
]

export default function WardCard({ ward, onChange, onSave }) {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('personal')
  
  const visibleTabs = TABS.filter(t => t.roles.includes(user?.role))
  const ActiveComponent = visibleTabs.find(t => t.key === activeTab)?.Component || visibleTabs[0]?.Component

  return (
    <div className={styles.card}>
      <div className={styles.tabBar}>
        {visibleTabs.map(t => (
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
