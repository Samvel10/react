import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { categories, products } from '../data/products'
import { useLanguage } from '../context/LanguageContext'

export default function Shop() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const searchRef = useRef(null)
  const { t, categoryLabel, localizeProduct } = useLanguage()
  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const searchTerm = search.toLowerCase().trim()
      const localized = localizeProduct(product)
      return matchesCategory && (!searchTerm || `${product.name} ${product.category} ${localized.name} ${localized.category} ${localized.description}`.toLowerCase().includes(searchTerm))
    })
    return [...result].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : Number(b.featured) - Number(a.featured))
  }, [category, search, sort])

  return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">{t('shop.eyebrow')}</span><h1>{t('shop.titleFirst')} <em>{t('shop.titleSecond')}</em></h1></div><p>{t('shop.intro')}</p></div><div className="shop-toolbar"><div className="search-box"><span>⌕</span><input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t('common.search')} aria-label={t('common.search')} /></div><div className="category-tabs">{categories.map((item) => <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{categoryLabel(item)}</button>)}</div><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={t('shop.sortFeatured')}><option value="featured">{t('shop.sortFeatured')}</option><option value="price-low">{t('shop.sortLow')}</option><option value="price-high">{t('shop.sortHigh')}</option></select></div><div className="shop-results"><span>{filteredProducts.length} {t('shop.bakes')}</span>{search && <button type="button" onClick={() => { setSearch(''); searchRef.current?.focus() }}>{t('common.clearSearch')} ×</button>}</div><ProductGrid products={filteredProducts} /></section>
}
