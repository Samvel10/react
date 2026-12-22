import ProductCard from './ProductCard'
import { useLanguage } from '../context/LanguageContext'

export default function ProductGrid({ products, emptyMessage }) {
  const { t } = useLanguage()
  if (!products.length) return <div className="empty-state"><span className="empty-icon">✦</span><h2>{t('shop.noResultsTitle')}</h2><p>{emptyMessage || t('shop.noResults')}</p></div>
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
}
