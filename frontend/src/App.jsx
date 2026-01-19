import { Routes, Route, useLocation } from 'react-router-dom'
import { Toaster } from './components/ui/Toaster'
import HomePage from './components/pages/HomePage'
import UploadPage from './components/pages/UploadPage'
import ResultsPage from './components/pages/ResultsPage'
import AboutPage from './components/pages/AboutPage'
import { AnimatePresence } from 'framer-motion'

function App() {
  const location = useLocation()

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </AnimatePresence>
      <Toaster position="bottom-right" />
    </>
  )
}

export default App
