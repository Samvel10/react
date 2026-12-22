import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext'
import { formatCurrency } from '../utils/formatters'

export default function Account() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const favoriteCount = useSelector((state) => state.favorites.length)
  const cart = useSelector((state) => state.cart)
  const leave = () => { logout(); navigate('/') }
  return <section className="container account-page"><div className="account-heading"><div><span className="eyebrow">Your local account</span><h1>Hello, <em>{user?.fullName?.split(' ')[0]}.</em></h1><p>Welcome to your little corner of the bakery.</p></div><button type="button" className="button button-outline" onClick={leave}>Sign out</button></div><div className="account-grid"><div className="account-panel"><span className="eyebrow">Your bakery snapshot</span><div className="account-stats"><div><strong>{favoriteCount}</strong><span>Saved bakes</span></div><div><strong>{cart.items.length}</strong><span>In your basket</span></div><div><strong>{formatCurrency(cart.total)}</strong><span>Basket total</span></div></div></div><div className="account-panel account-note"><span className="empty-icon">✦</span><h2>Keep it close</h2><p>Save the things you love, and we’ll keep them here for your next visit.</p><button type="button" className="text-action" onClick={() => navigate('/favorites')}>See favorites <span>↗</span></button></div></div><div className="account-disclaimer"><strong>Educational demo account</strong><span>Your account is stored only in this browser. It is not connected to a server or a secure authentication system.</span></div></section>
}
