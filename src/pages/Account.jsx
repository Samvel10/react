import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext'
import { formatCurrency } from '../utils/formatters'
import { useLanguage } from '../context/LanguageContext'

export default function Account() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const favoriteCount = useSelector((state) => state.favorites.length)
  const cart = useSelector((state) => state.cart)
  const { t } = useLanguage()
  const leave = () => { logout(); navigate('/') }
  return <section className="container account-page"><div className="account-heading"><div><span className="eyebrow">{t('account.eyebrow')}</span><h1>{t('account.hello', { name: user?.fullName?.split(' ')[0] })}</h1><p>{t('account.intro')}</p></div><button type="button" className="button button-outline" onClick={leave}>{t('account.signOut')}</button></div><div className="account-grid"><div className="account-panel"><span className="eyebrow">{t('account.snapshot')}</span><div className="account-stats"><div><strong>{favoriteCount}</strong><span>{t('account.saved')}</span></div><div><strong>{cart.items.length}</strong><span>{t('account.basket')}</span></div><div><strong>{formatCurrency(cart.total)}</strong><span>{t('account.basketTotal')}</span></div></div></div><div className="account-panel account-note"><span className="empty-icon">✦</span><h2>{t('account.keepTitle')}</h2><p>{t('account.keepText')}</p><button type="button" className="text-action" onClick={() => navigate('/favorites')}>{t('account.seeFavorites')} <span>↗</span></button></div></div><div className="account-disclaimer"><strong>{t('account.demoTitle')}</strong><span>{t('account.demoText')}</span></div></section>
}
