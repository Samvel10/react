import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import EmptyState from '../components/EmptyState'
import QuantityControl from '../components/QuantityControl'
import { clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from '../features/cart/cartSlice'
import { formatCurrency } from '../utils/formatters'

export default function Cart() {
  const dispatch = useDispatch()
  const { items, total } = useSelector((state) => state.cart)
  if (!items.length) return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">Your basket</span><h1>A little room for <em>more.</em></h1></div></div><EmptyState icon="▱" title="Your basket is empty" message="There is always room for one more warm loaf." /></section>
  return <section className="container cart-page"><div className="page-intro"><div><span className="eyebrow">Your basket</span><h1>Ready when <em>you are.</em></h1></div><button type="button" className="clear-cart" onClick={() => dispatch(clearCart())}>Clear basket ×</button></div><div className="cart-layout"><div className="cart-list">{items.map((item) => <article className="cart-row" key={item.id}><img src={item.image} alt={item.name} /><div className="cart-row-copy"><span className="eyebrow">{item.category}</span><Link to={`/product/${item.id}`}>{item.name}</Link><button type="button" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button></div><QuantityControl quantity={item.quantity} onDecrease={() => dispatch(decreaseQuantity(item.id))} onIncrease={() => dispatch(increaseQuantity(item.id))} /><strong>{formatCurrency(item.price * item.quantity)}</strong></article>)}</div><aside className="cart-summary"><span className="eyebrow">Order summary</span><h2>A good start.</h2><div className="summary-line"><span>Subtotal</span><strong>{formatCurrency(total)}</strong></div><div className="summary-line"><span>Local delivery</span><span>{total >= 35 ? 'Free' : '$5.00'}</span></div><div className="summary-total"><span>Total</span><strong>{formatCurrency(total >= 35 ? total : total + 5)}</strong></div><Link className="button button-dark checkout-button" to="/checkout">Checkout <span>↗</span></Link><Link className="continue-link" to="/shop">← Continue shopping</Link></aside></div></section>
}
