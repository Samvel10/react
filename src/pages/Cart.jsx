import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import EmptyState from '../components/EmptyState'
import QuantityControl from '../components/QuantityControl'
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../features/cart/cartSlice'
import { formatCurrency } from '../utils/formatters'
import { useLanguage } from '../context/LanguageContext'

export default function Cart() {
  const dispatch = useDispatch()
  const { items, total } = useSelector((state) => state.cart)
  const { t, localizeProduct } = useLanguage()
  if (!items.length) return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">{t('cart.eyebrow')}</span><h1>{t('cart.emptyFirst')} <em>{t('cart.emptySecond')}</em></h1></div></div><EmptyState icon="▱" title={t('empty.basketTitle')} message={t('empty.basketMessage')} /></section>
  return <section className="container cart-page"><div className="page-intro"><div><span className="eyebrow">{t('cart.eyebrow')}</span><h1>{t('cart.titleFirst')} <em>{t('cart.titleSecond')}</em></h1></div><button type="button" className="clear-cart" onClick={() => dispatch(clearCart())}>{t('cart.clear')} ×</button></div><div className="cart-layout"><div className="cart-list">{items.map((item) => { const localized = localizeProduct(item); return <article className="cart-row" key={item.id}><img src={localized.image} alt={localized.name} /><div className="cart-row-copy"><span className="eyebrow">{localized.category}</span><Link to={`/product/${item.id}`}>{localized.name}</Link><button type="button" onClick={() => dispatch(removeFromCart(item.id))}>{t('common.remove')}</button></div><QuantityControl quantity={item.quantity} onDecrease={() => dispatch(decreaseQuantity(item.id))} onIncrease={() => dispatch(increaseQuantity(item.id))} /><strong>{formatCurrency(item.price * item.quantity)}</strong></article> })}</div><aside className="cart-summary"><span className="eyebrow">{t('cart.summary')}</span><h2>{t('cart.summaryTitle')}</h2><div className="summary-line"><span>{t('cart.subtotal')}</span><strong>{formatCurrency(total)}</strong></div><div className="summary-line"><span>{t('cart.delivery')}</span><span>{total >= 35 ? t('common.free') : '$5.00'}</span></div><div className="summary-total"><span>{t('cart.total')}</span><strong>{formatCurrency(total >= 35 ? total : total + 5)}</strong></div><Link className="button button-dark checkout-button" to="/checkout">{t('cart.checkout')} <span>↗</span></Link><Link className="continue-link" to="/shop">← {t('common.continueShopping')}</Link></aside></div></section>
}
