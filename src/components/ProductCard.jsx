import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'
import { toggleFavorite } from '../features/favorites/favoritesSlice'
import { formatCurrency } from '../utils/formatters'

export default function ProductCard({ product }) {
  const dispatch = useDispatch()
  const favorite = useSelector((state) => state.favorites.includes(product.id))

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}>
          <img src={product.image} alt={product.name} className="product-image" />
        </Link>
        <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} type="button" onClick={() => dispatch(toggleFavorite(product.id))} aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}>
          {favorite ? '♥' : '♡'}
        </button>
        {product.featured && <span className="product-ribbon">Baker’s pick</span>}
      </div>
      <div className="product-card-body">
        <div className="product-meta"><span>{product.category}</span><span>{formatCurrency(product.price)}</span></div>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <button type="button" className="text-action" onClick={() => dispatch(addToCart(product))}>Add to cart <span>+</span></button>
      </div>
    </article>
  )
}
