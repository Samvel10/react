import ProductCard from './ProductCard'

export default function ProductGrid({ products, emptyMessage = 'No bakes match that search.' }) {
  if (!products.length) return <div className="empty-state"><span className="empty-icon">✦</span><h2>Nothing on the cooling rack</h2><p>{emptyMessage}</p></div>
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
}
