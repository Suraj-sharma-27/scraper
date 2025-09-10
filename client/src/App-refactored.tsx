// Main App Component with Routing

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import BlinkitPage from './pages/BlinkitPage'
import ZeptoPage from './pages/ZeptoPage'
import ComparePage from './pages/ComparePage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<BlinkitPage />} />
            <Route path="/zepto" element={<ZeptoPage />} />
            <Route path="/compare" element={<ComparePage />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>🛒 Grocery Price Scraper | Built with React + TypeScript</p>
          <p>Supports Blinkit & Zepto delivery platforms</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
