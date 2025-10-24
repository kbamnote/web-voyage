

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import AnimatedCursor from './components/common/AnimatedCursor'
import PageTransition from './components/common/PageTransition'
import Navbar from './components/common/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import Testimonials from './pages/Testimonials'
import NotFound from './pages/NotFound'

function AppContent() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  return (
    <>
      <AnimatedCursor />
      {!isHomePage && <Navbar />}
      
      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
