import { useDispatch, useSelector } from 'react-redux'
import ProductGrid from '../components/ProductGrid'
import EmptyState from '../components/EmptyState'
import { products } from '../data/products'
import { removeFavorite } from '../features/favorites/favoritesSlice'

export default function Favorites() {
  const dispatch = useDispatch()
  const favoriteIds = useSelector((state) => state.favorites)
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))
  return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">Your saved bakes</span><h1>Made to be <em>loved.</em></h1></div><p>Keep the treats you want to come back to close at hand.</p></div>{favoriteProducts.length ? <><div className="shop-results"><span>{favoriteProducts.length} saved {favoriteProducts.length === 1 ? 'bake' : 'bakes'}</span><button type="button" onClick={() => favoriteIds.forEach((id) => dispatch(removeFavorite(id)))}>Clear favorites ×</button></div><ProductGrid products={favoriteProducts} /></> : <EmptyState title="Your shelf is waiting" message="Tap the heart on any bake to save it here for later." />}</section>
}
