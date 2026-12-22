import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { getProductById, products } from '../data/products'
import { formatCurrency } from '../utils/formatters'
import QuantityControl from '../components/QuantityControl'
import ProductGrid from '../components/ProductGrid'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const product = getProductById(id)
  const [quantity, setQuantity] = useState(1)
  const favorite = useSelector((state) => state.favorites.includes(id))
  if (!product) return <section className="container"><div className="empty-state page-empty"><span className="empty-icon">✦</span><h2>That bake has gone home</h2><p>We could not find the product you were looking for.</p><Link className="button button-dark" to="/shop">Back to shop <span>↗</span></Link></div></section>
  const addProduct = () => { for (let index = 0; index < quantity; index += 1) dispatch(addToCart(product)); navigate('/cart') }
  return <><section className="container product-detail"><Link to="/shop" className="back-link">← Back to the shop</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /><span className="detail-image-label">Made fresh today</span></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><p className="detail-price">{formatCurrency(product.price)}</p><p className="detail-description">{product.description}</p><div className="detail-rule" /><div className="detail-purchase"><QuantityControl quantity={quantity} onDecrease={() => setQuantity((value) => Math.max(1, value - 1))} onIncrease={() => setQuantity((value) => value + 1)} /><button type="button" className="button button-dark add-detail-button" onClick={addProduct}>Add to cart <span>↗</span></button></div><button type="button" className={`favorite-detail ${favorite ? 'is-favorite' : ''}`} onClick={() => dispatch(toggleFavorite(product.id))}>{favorite ? '♥' : '♡'} {favorite ? 'Saved to favorites' : 'Add to favorites'}</button><div className="detail-notes"><div><span>✦</span><strong>Ingredients</strong><small>Simple, honest, real</small></div><div><span>♧</span><strong>Pickup &amp; delivery</strong><small>Brookside, every day</small></div></div></div></div></section><section className="container detail-related"><div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>More from the <em>oven</em></h2></div></div><ProductGrid products={products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4)} /></section></>
}
