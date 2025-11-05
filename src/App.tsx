import { useState } from 'react'
import { Routes, Route, useNavigate, useParams, useLocation } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Cards from './pages/Cards'
import CardDetail from './pages/CardDetail'

function App() {
  const [user, setUser] = useState<{ username: string; token: string } | null>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const handleAuthSuccess = (token: string, username: string) => {
    setUser({ username, token })
    navigate('/')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('authToken')
    navigate('/')
  }

  const handleLoginClick = () => {
    navigate('/auth')
  }

  const handleHomeClick = () => {
    navigate('/')
  }

  const handleCardsClick = () => {
    navigate('/cards')
  }

  const handleCardClick = (cardId: number, currentPage: number) => {
    navigate(`/cards/${cardId}`, { state: { fromPage: currentPage } })
  }

  const handleBackToCards = () => {
    const fromPage = (location.state as { fromPage?: number })?.fromPage
    if (fromPage) {
      navigate(`/cards?page=${fromPage}`)
    } else {
      navigate('/cards')
    }
  }

  return (
    <div className="min-h-screen w-full">
      <Navbar
        user={user}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
        onHomeClick={handleHomeClick}
        onCardsClick={handleCardsClick}
      />

      <Routes>
        <Route path="/" element={<Home onGetStarted={handleLoginClick} />} />
        <Route path="/auth" element={<Auth onAuthSuccess={handleAuthSuccess} />} />
        <Route path="/cards" element={<Cards onCardClick={handleCardClick} />} />
        <Route path="/cards/:cardId" element={<CardDetailWrapper onBack={handleBackToCards} />} />
      </Routes>
    </div>
  )
}

// Wrapper component to handle URL params
function CardDetailWrapper({ onBack }: { onBack: () => void }) {
  const { cardId } = useParams<{ cardId: string }>()

  if (!cardId) {
    return <div>Card not found</div>
  }

  return <CardDetail cardId={parseInt(cardId, 10)} onBack={onBack} />
}

export default App
