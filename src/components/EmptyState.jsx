import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function EmptyState({ icon = '♡', title, message, actionLabel, actionTo = '/shop' }) {
  const { t } = useLanguage()
  return <div className="empty-state page-empty"><span className="empty-icon">{icon}</span><h2>{title}</h2><p>{message}</p><Link className="button button-dark" to={actionTo}>{actionLabel || t('empty.browse')} <span>↗</span></Link></div>
}
