import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitch from './LanguageSwitch'

const navItems = [
  { to: '/', key: 'home', end: true },
  { to: '/shop', key: 'shop' },
  { to: '/favorites', key: 'favorites', icon: '♡' },
  { to: '/cart', key: 'cart', icon: 'bag' },
  { to: '/account', key: 'account' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const cartItems = useSelector((state) => state.cart.items)
  const favoriteCount = useSelector((state) => state.favorites.length)
  const { isAuthenticated } = useAuth()
  const { t } = useLanguage()
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="site-header">
      <div className="announcement">{t('announcement')} <span>✦</span> {t('announcementDelivery')}</div>
      <div className="header-inner container">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">GC</span>
          <span><strong>Golden Crust</strong><em>{t('brandTagline')}</em></span>
        </Link>
        <button className="mobile-toggle" type="button" aria-label={t('common.toggleNavigation')} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'active' : ''}>
              {item.icon === 'bag' ? <span className="nav-icon">▱</span> : item.icon && <span className="nav-icon">{item.icon}</span>}
              {item.key === 'cart' && cartCount > 0 && <span className="nav-count">{cartCount}</span>}
              {item.key === 'favorites' && favoriteCount > 0 && <span className="nav-count">{favoriteCount}</span>}
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
          <LanguageSwitch />
          <Link to={isAuthenticated ? '/account' : '/login'} className="header-order-button" onClick={() => setMenuOpen(false)}>
            {isAuthenticated ? t('nav.myAccount') : t('nav.signIn')} <span>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
