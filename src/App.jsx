import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './services/auth.jsx'
import Layout from './components/Layout.jsx'
import Logo from './components/Logo.jsx'
import Login from './pages/Login.jsx'
import Home from './pages/Home.jsx'
import Focus from './pages/Focus.jsx'
import Quiz from './pages/Quiz.jsx'
import WrongNotes from './pages/WrongNotes.jsx'
import Impulse from './pages/Impulse.jsx'
import Records from './pages/Records.jsx'
import Settings from './pages/Settings.jsx'

export default function App() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="splash">
        <Logo size={56} />
      </div>
    )
  }

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/focus" element={<Focus />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/wrong-notes" element={<WrongNotes />} />
        <Route path="/impulse" element={<Impulse />} />
        <Route path="/records" element={<Records />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
