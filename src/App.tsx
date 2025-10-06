import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Auth from './pages/Auth'

type Page = 'home' | 'auth';

function App() {
  const [user, setUser] = useState<{ username: string; token: string } | null>(null)
  const [currentPage, setCurrentPage] = useState<Page>('home')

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

  return (
    <div className="min-h-screen w-full">
      <Navbar
        user={user}
        onLoginClick={handleLoginClick}
        onLogout={handleLogout}
        onHomeClick={handleHomeClick}
      />

      {currentPage === 'home' && <Home onGetStarted={handleLoginClick} />}
      {currentPage === 'auth' && <Auth onAuthSuccess={handleAuthSuccess} />}
    </div>
  )
}

export default App
