import { Link, useLocation } from 'react-router-dom'
import { formatCurrency } from '../utils/formatters'
import { useLanguage } from '../context/LanguageContext'

export default function OrderSuccess() {
  const { state } = useLocation()
  const { t } = useLanguage()
  return <section className="container success-page"><div className="success-mark">✦</div><span className="eyebrow">{t('checkout.received')}</span><h1>{t('checkout.sweetest')}<br /><em>{t('checkout.part')}</em></h1><p className="success-lede">{t('checkout.thanks', { name: state?.fullName ? state.fullName.split(' ')[0] : '' })}</p><div className="order-ticket"><div><span>{t('checkout.orderNumber')}</span><strong>{state?.orderNumber || t('checkout.welcomeOrder')}</strong></div><div><span>{t('checkout.orderTotal')}</span><strong>{formatCurrency(state?.total || 0)}</strong></div><div><span>{t('checkout.next')}</span><strong>{t('checkout.seeSoon')}</strong></div></div><Link className="button button-dark" to="/shop">{t('checkout.keepBrowsing')} <span>↗</span></Link></section>
}
