import { useDispatch, useSelector } from 'react-redux'
import ProductGrid from '../components/ProductGrid'
import EmptyState from '../components/EmptyState'
import { products } from '../data/products'
import { removeFavorite } from '../features/favorites/favoritesSlice'
import { useLanguage } from '../context/LanguageContext'

export default function Favorites() {
  const dispatch = useDispatch()
  const favoriteIds = useSelector((state) => state.favorites)
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))
  const { t } = useLanguage()
  return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">{t('favorites.eyebrow')}</span><h1>{t('favorites.titleFirst')} <em>{t('favorites.titleSecond')}</em></h1></div><p>{t('favorites.intro')}</p></div>{favoriteProducts.length ? <><div className="shop-results"><span>{favoriteProducts.length} {favoriteProducts.length === 1 ? t('favorites.savedOne') : t('favorites.savedMany')}</span><button type="button" onClick={() => favoriteIds.forEach((id) => dispatch(removeFavorite(id)))}>{t('favorites.clear')} ×</button></div><ProductGrid products={favoriteProducts} /></> : <EmptyState title={t('empty.favoritesTitle')} message={t('empty.favoritesMessage')} />}</section>
}
