// Navigation Component

import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { path: '/', label: '🛒 Blinkit', description: 'Location-based search' },
  { path: '/zepto', label: '⚡ Zepto', description: '10-min delivery' },
  { path: '/swiggy', label: '🟠 Swiggy Instamart', description: 'Quick grocery delivery' },
  { path: '/compare', label: '⚖️ Compare', description: 'Price comparison' }
]

export default function Navigation() {
  const location = useLocation()

  return (
    <nav className="main-navigation">
      <div className="nav-header">
        <h1 className="nav-title">🛒 Grocery Price Scraper</h1>
        <p className="nav-subtitle">Compare prices across delivery platforms</p>
      </div>
      
      <div className="nav-links">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-link-label">{item.label}</span>
            <span className="nav-link-description">{item.description}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}
