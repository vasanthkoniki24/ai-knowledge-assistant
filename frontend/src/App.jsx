import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/layout'
import {
  ProtectedRoute,
  AdminRoute,
  GuestRoute,
} from './components/layout'
import AuthPage      from './pages/AuthPage'
import DashboardPage from './pages/DashboardPage'
import DocumentsPage from './pages/DocumentsPage'
import ChatPage      from './pages/ChatPage'
import AnalyticsPage from './pages/AnalyticsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root redirect */}
        <Route path='/' element={<Navigate to='/dashboard' replace />} />

        {/* Guest only — redirect to dashboard if logged in */}
        <Route
          path='/auth'
          element={
            <GuestRoute>
              <AuthPage />
            </GuestRoute>
          }
        />

        {/* Protected app shell */}
        <Route
          path='/'
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route path='dashboard' element={<DashboardPage />} />
          <Route path='documents' element={<DocumentsPage />} />
          <Route path='chat'      element={<ChatPage />} />
          <Route
            path='analytics'
            element={
              <AdminRoute>
                <AnalyticsPage />
              </AdminRoute>
            }
          />
        </Route>

        {/* Catch all */}
        <Route path='*' element={<Navigate to='/dashboard' replace />} />
      </Routes>
    </BrowserRouter>
  )
}