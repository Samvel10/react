import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../features/cart/cartSlice'
import { createOrderNumber, formatCurrency } from '../utils/formatters'
import { validateCheckout } from '../utils/validation'

export default function Checkout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const firstField = useRef(null)
  const { items, total } = useSelector((state) => state.cart)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', address: '', note: '' })
  const [errors, setErrors] = useState({})
  useEffect(() => { if (!items.length) navigate('/cart', { replace: true }) }, [items.length, navigate])
  const delivery = total >= 35 ? 0 : 5
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateCheckout(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) { firstField.current?.focus(); return } const orderNumber = createOrderNumber(); dispatch(clearCart()); navigate('/order-success', { replace: true, state: { orderNumber, fullName: form.fullName, total: total + delivery } }) }
  return <section className="container checkout-page"><div className="page-intro"><div><span className="eyebrow">Almost there</span><h1>Make it <em>yours.</em></h1></div><p>We’ll have your order boxed with care and ready for its journey.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><div className="form-section"><span className="eyebrow">01 · Your details</span><div className="form-grid"><label>Full name<input ref={firstField} name="fullName" value={form.fullName} onChange={updateField} placeholder="Your full name" />{errors.fullName && <small>{errors.fullName}</small>}</label><label>Email address<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{errors.email}</small>}</label><label>Phone number<input name="phone" value={form.phone} onChange={updateField} placeholder="(212) 555-0147" />{errors.phone && <small>{errors.phone}</small>}</label><label>Delivery address<input name="address" value={form.address} onChange={updateField} placeholder="Street, city, ZIP" />{errors.address && <small>{errors.address}</small>}</label></div></div><div className="form-section"><span className="eyebrow">02 · A note for the bakery <small>(optional)</small></span><textarea name="note" value={form.note} onChange={updateField} placeholder="Any delivery notes or special wishes?" rows="4" /></div><button className="button button-dark form-button" type="submit">Place demo order <span>↗</span></button></form><aside className="checkout-summary"><span className="eyebrow">Your order</span>{items.map((item) => <div className="checkout-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><span>Qty {item.quantity}</span></div><b>{formatCurrency(item.price * item.quantity)}</b></div>)}<div className="summary-line"><span>Subtotal</span><strong>{formatCurrency(total)}</strong></div><div className="summary-line"><span>Delivery</span><span>{delivery ? '$5.00' : 'Free'}</span></div><div className="summary-total"><span>Total</span><strong>{formatCurrency(total + delivery)}</strong></div><Link to="/cart" className="continue-link">← Edit basket</Link></aside></div></section>
}
