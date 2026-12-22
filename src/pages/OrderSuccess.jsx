import { Link, useLocation } from 'react-router-dom'
import { formatCurrency } from '../utils/formatters'

export default function OrderSuccess() {
  const { state } = useLocation()
  return <section className="container success-page"><div className="success-mark">✦</div><span className="eyebrow">Order received</span><h1>That’s the <em>sweetest</em><br />part.</h1><p className="success-lede">Thanks{state?.fullName ? `, ${state.fullName.split(' ')[0]}` : ''}. We’re getting your bakes ready with plenty of care.</p><div className="order-ticket"><div><span>Order number</span><strong>{state?.orderNumber || 'GC-WELCOME'}</strong></div><div><span>Order total</span><strong>{formatCurrency(state?.total || 0)}</strong></div><div><span>Next step</span><strong>We’ll see you soon</strong></div></div><Link className="button button-dark" to="/shop">Keep browsing <span>↗</span></Link></section>
}
