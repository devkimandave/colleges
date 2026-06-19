import { useState } from 'react'
import Navbar from './components/Navbar'    // Navbar components मध्ये
import Home from './pages/Home'             // बाकीचे pages मध्ये
import About from './pages/About'
import Contact from './pages/Contact'
import Events from './pages/Events'
import Programs from './pages/Programs'
import './App.css'

function App() {
  const [page, setPage] = useState('home')

  return (
    <div>
      <Navbar setPage={setPage} />
      
      <div className="content">
        {page === 'home' && <Home />}
        {page === 'about' && <About />}
        {page === 'contact' && <Contact />}
        {page === 'events' && <Events />}
        {page === 'programs' && <Programs />}
      </div>
    </div>
  )
}

export default App