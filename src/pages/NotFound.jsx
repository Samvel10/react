import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function NotFound() { const { t } = useLanguage(); return <section className="container"><div className="empty-state page-empty"><span className="empty-icon">404</span><h2>{t('empty.pageTitle')}</h2><p>{t('empty.pageMessage')}</p><Link className="button button-dark" to="/">{t('empty.returnHome')} <span>↗</span></Link></div></section> }
