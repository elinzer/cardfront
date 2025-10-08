import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Cards from './pages/Cards'
import CardDetail from './pages/CardDetail'

type Page = 'home' | 'auth' | 'cards' | 'card-detail';

function App() {
  const [user, setUser] = useState<{ username: string; token: string } | null>(null)
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null)

  const handleAuthSuccess = (token: string, username: string) => {
    setUser({ username, token })
    setCurrentPage('home')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('authToken')
    setCurrentPage('home')
  }

  const handleLoginClick = () => {
    setCurrentPage('auth')
  }

  const handleHomeClick = () => {
    setCurrentPage('home')
  }

  const handleCardsClick = () => {
    setCurrentPage('cards')
  }

  const handleCardClick = (cardId: number) => {
    setSelectedCardId(cardId)
    setCurrentPage('card-detail')
  }

  const handleBackToCards = () => {
    setSelectedCardId(null)
    setCurrentPage('cards')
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

      {currentPage === 'home' && <Home onGetStarted={handleLoginClick} />}
      {currentPage === 'auth' && <Auth onAuthSuccess={handleAuthSuccess} />}
      {currentPage === 'cards' && <Cards onCardClick={handleCardClick} />}
      {currentPage === 'card-detail' && selectedCardId && (
        <CardDetail cardId={selectedCardId} onBack={handleBackToCards} />
      )}
    </div>
  )
}

export default App
