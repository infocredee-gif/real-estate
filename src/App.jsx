import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import PropertyListPage from './pages/PropertyListPage'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/properties"
        element={
          <ProtectedRoute>
            <PropertyListPage />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/properties" replace />} />
      <Route path="*" element={<Navigate to="/properties" replace />} />
    </Routes>
  )
}

export default App
