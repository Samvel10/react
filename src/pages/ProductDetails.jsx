import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { getProductById, products } from '../data/products'
import { formatCurrency } from '../utils/formatters'
import QuantityControl from '../components/QuantityControl'
import ProductGrid from '../components/ProductGrid'
import { useLanguage } from '../context/LanguageContext'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const product = getProductById(id)
  const [quantity, setQuantity] = useState(1)
  const { t, localizeProduct } = useLanguage()
  const favorite = useSelector((state) => state.favorites.includes(id))
  if (!product) return <section className="container"><div className="empty-state page-empty"><span className="empty-icon">✦</span><h2>{t('product.goneTitle')}</h2><p>{t('product.missing')}</p><Link className="button button-dark" to="/shop">{t('common.backToShop')} <span>↗</span></Link></div></section>
  const localizedProduct = localizeProduct(product)
  const addProduct = () => { for (let index = 0; index < quantity; index += 1) dispatch(addToCart(product)); navigate('/cart') }
  return <><section className="container product-detail"><Link to="/shop" className="back-link">← {t('common.backToShop')}</Link><div className="detail-layout"><div className="detail-image"><img src={localizedProduct.image} alt={localizedProduct.name} /><span className="detail-image-label">{t('common.madeFresh')}</span></div><div className="detail-copy"><span className="eyebrow">{localizedProduct.category}</span><h1>{localizedProduct.name}</h1><p className="detail-price">{formatCurrency(product.price)}</p><p className="detail-description">{localizedProduct.description}</p><div className="detail-rule" /><div className="detail-purchase"><QuantityControl quantity={quantity} onDecrease={() => setQuantity((value) => Math.max(1, value - 1))} onIncrease={() => setQuantity((value) => value + 1)} /><button type="button" className="button button-dark add-detail-button" onClick={addProduct}>{t('common.addToCart')} <span>↗</span></button></div><button type="button" className={`favorite-detail ${favorite ? 'is-favorite' : ''}`} onClick={() => dispatch(toggleFavorite(product.id))}>{favorite ? '♥' : '♡'} {favorite ? t('product.saved') : t('product.addFavorite')}</button><div className="detail-notes"><div><span>✦</span><strong>{t('detailNotes.ingredients')}</strong><small>{t('common.simpleHonest')}</small></div><div><span>♧</span><strong>{t('detailNotes.pickup')}</strong><small>{t('common.brookside')}</small></div></div></div></div></section><section className="container detail-related"><div className="section-heading"><div><span className="eyebrow">{t('product.relatedEyebrow')}</span><h2>{t('product.relatedTitle')}</h2></div></div><ProductGrid products={products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4)} /></section></>
}
