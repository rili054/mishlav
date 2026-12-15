import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from '../Common/Header'
import Sidebar from '../Common/Sidebar'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'
import styles from './AppRouter.module.css'

import HomePage from '../Pages/HomePage'
import LoginPage from '../Pages/LoginPage'
import ProfilePage from '../Pages/ProfilePage'
import WardsListPage from '../Pages/WardsListPage'
import WardProfilePage from '../Pages/WardProfilePage'
import VisitsPage from '../Pages/VisitsPage'
import AdminDashboard from '../Pages/AdminDashboard'
import UsersManagement from '../Pages/UsersManagement'
import RolesManagement from '../Pages/RolesManagement'
import NotFoundPage from '../Pages/NotFoundPage'
import ForbiddenPage from '../Pages/ForbiddenPage'
import { useAuth } from '../Hooks/useAuth'

function AppLayout({ children }) {
  const { user } = useAuth()
  console.log('AppLayout user:', user)
  return (
    <>
      <Header />
      <div className={styles.appLayout}>
        {user && <Sidebar />}
        <main className={styles.mainContent}>{children}</main>
      </div>
    </>
  )
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forbidden" element={<ForbiddenPage />} />

        <Route path="/wards" element={
          <ProtectedRoute>
            <AppLayout><WardsListPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/wards/:id" element={
          <ProtectedRoute>
            <AppLayout><WardProfilePage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/visits" element={
          <ProtectedRoute>
            <AppLayout><VisitsPage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <AppLayout><ProfilePage /></AppLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin" element={
          <AdminRoute>
            <AppLayout><AdminDashboard /></AppLayout>
          </AdminRoute>
        } />
        <Route path="/admin/users" element={
          <AdminRoute>
            <AppLayout><UsersManagement /></AppLayout>
          </AdminRoute>
        } />
        <Route path="/admin/roles" element={
          <AdminRoute>
            <AppLayout><RolesManagement /></AppLayout>
          </AdminRoute>
        } />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
