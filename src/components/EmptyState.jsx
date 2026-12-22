import { Link } from 'react-router-dom'

export default function EmptyState({ icon = '♡', title, message, actionLabel = 'Browse the shop', actionTo = '/shop' }) {
  return <div className="empty-state page-empty"><span className="empty-icon">{icon}</span><h2>{title}</h2><p>{message}</p><Link className="button button-dark" to={actionTo}>{actionLabel} <span>↗</span></Link></div>
}
