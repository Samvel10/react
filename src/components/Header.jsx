import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/favorites', label: 'Favorites', icon: '♡' },
  { to: '/cart', label: 'Cart', icon: 'bag' },
  { to: '/account', label: 'Account' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cartItems = useSelector((state) => state.cart.items)
  const favoriteCount = useSelector((state) => state.favorites.length)
  const { isAuthenticated } = useAuth()
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="site-header">
      <div className="announcement">Small-batch baking, made fresh every morning <span>✦</span> Free local delivery over $35</div>
      <div className="header-inner container">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">GC</span>
          <span><strong>Golden Crust</strong><em>Bakery &amp; Pantry</em></span>
        </Link>
        <button className="mobile-toggle" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              {item.icon === 'bag' ? <span className="nav-icon">▱</span> : item.icon && <span className="nav-icon">{item.icon}</span>}
              {item.label}
              {item.label === 'Cart' && cartCount > 0 && <span className="nav-count">{cartCount}</span>}
              {item.label === 'Favorites' && favoriteCount > 0 && <span className="nav-count">{favoriteCount}</span>}
            </NavLink>
          ))}
          <Link to={isAuthenticated ? '/account' : '/login'} className="header-order-button" onClick={() => setMenuOpen(false)}>
            {isAuthenticated ? 'My account' : 'Sign in'} <span>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
