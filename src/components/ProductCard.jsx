import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { formatCurrency } from '../utils/formatters'
import { useLanguage } from '../context/LanguageContext'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const favorite = useSelector((state) => state.favorites.includes(product.id))
  const { t, localizeProduct } = useLanguage()
  const localizedProduct = localizeProduct(product)

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`${localizedProduct.name}`}>
          <img src={localizedProduct.image} alt={localizedProduct.name} className="product-image" />
        </Link>
        <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} type="button" onClick={() => dispatch(toggleFavorite(product.id))} aria-label={favorite ? t('common.removeFavorite') : t('common.addFavorite')}>
          {favorite ? '♥' : '♡'}
        </button>
        {product.featured && <span className="product-ribbon">{t('product.bakerPick')}</span>}
      </div>
      <div className="product-card-body">
        <div className="product-meta"><span>{localizedProduct.category}</span><span>{formatCurrency(product.price)}</span></div>
        <Link to={`/product/${product.id}`} className="product-name">{localizedProduct.name}</Link>
        <button type="button" className="text-action" onClick={() => dispatch(addToCart(product))}>{t('common.addToCart')} <span>+</span></button>
      </div>
    </article>
  )
}
