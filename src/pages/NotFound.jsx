import { Link } from 'react-router-dom'

export default function NotFound() { return <section className="container"><div className="empty-state page-empty"><span className="empty-icon">404</span><h2>Looks like a crumb trail</h2><p>This page is not on today’s menu.</p><Link className="button button-dark" to="/">Return home <span>↗</span></Link></div></section> }
