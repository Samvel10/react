import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '../features/cart/cartSlice'
import { createOrderNumber, formatCurrency } from '../utils/formatters'
import { validateCheckout } from '../utils/validation'
import { useLanguage } from '../context/LanguageContext'

export default function Checkout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const firstField = useRef(null)
  const { items, total } = useSelector((state) => state.cart)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', address: '', note: '' })
  const [errors, setErrors] = useState({})
  const { t, localizeProduct } = useLanguage()
  useEffect(() => { if (!items.length) navigate('/cart', { replace: true }) }, [items.length, navigate])
  const delivery = total >= 35 ? 0 : 5
  const updateField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  const submit = (event) => { event.preventDefault(); const nextErrors = validateCheckout(form); setErrors(nextErrors); if (Object.keys(nextErrors).length) { firstField.current?.focus(); return } const orderNumber = createOrderNumber(); dispatch(clearCart()); navigate('/order-success', { replace: true, state: { orderNumber, fullName: form.fullName, total: total + delivery } }) }
  return <section className="container checkout-page"><div className="page-intro"><div><span className="eyebrow">{t('checkout.eyebrow')}</span><h1>{t('checkout.titleFirst')} <em>{t('checkout.titleSecond')}</em></h1></div><p>{t('checkout.intro')}</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><div className="form-section"><span className="eyebrow">{t('checkout.details')}</span><div className="form-grid"><label>{t('auth.fullName')}<input ref={firstField} name="fullName" value={form.fullName} onChange={updateField} placeholder={t('auth.fullName')} />{errors.fullName && <small>{t(errors.fullName)}</small>}</label><label>{t('auth.email')}<input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" />{errors.email && <small>{t(errors.email)}</small>}</label><label>{t('auth.phone')}<input name="phone" value={form.phone} onChange={updateField} placeholder="(212) 555-0147" />{errors.phone && <small>{t(errors.phone)}</small>}</label><label>{t('auth.address')}<input name="address" value={form.address} onChange={updateField} placeholder={t('auth.address')} />{errors.address && <small>{t(errors.address)}</small>}</label></div></div><div className="form-section"><span className="eyebrow">{t('checkout.note')} <small>({t('checkout.optional')})</small></span><textarea name="note" value={form.note} onChange={updateField} placeholder={t('checkout.notePlaceholder')} rows="4" /></div><button className="button button-dark form-button" type="submit">{t('checkout.place')} <span>↗</span></button></form><aside className="checkout-summary"><span className="eyebrow">{t('checkout.order')}</span>{items.map((item) => { const localized = localizeProduct(item); return <div className="checkout-item" key={item.id}><img src={localized.image} alt="" /><div><strong>{localized.name}</strong><span>{t('checkout.qty')} {item.quantity}</span></div><b>{formatCurrency(item.price * item.quantity)}</b></div> })}<div className="summary-line"><span>{t('cart.subtotal')}</span><strong>{formatCurrency(total)}</strong></div><div className="summary-line"><span>{t('cart.delivery')}</span><span>{delivery ? '$5.00' : t('common.free')}</span></div><div className="summary-total"><span>{t('cart.total')}</span><strong>{formatCurrency(total + delivery)}</strong></div><Link to="/cart" className="continue-link">← {t('checkout.edit')}</Link></aside></div></section>
}
