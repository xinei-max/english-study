import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import PageLayout from './components/layout/PageLayout'
import HomePage from './pages/HomePage'
import WordStudyPage from './pages/WordStudyPage'
import ListenReadPage from './pages/ListenReadPage'
import SpeakPage from './pages/SpeakPage'
import QuizGrammarPage from './pages/QuizGrammarPage'
import ProfilePage from './pages/ProfilePage'
import { useAuthStore } from './stores/useAuthStore'

function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/word-study" element={<WordStudyPage />} />
        <Route path="/listen-read" element={<ListenReadPage />} />
        <Route path="/speak" element={<SpeakPage />} />
        <Route path="/quiz-grammar" element={<QuizGrammarPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </PageLayout>
  )
}

export default App
