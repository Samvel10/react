import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { categories, products } from '../data/products'

export default function Shop() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const searchRef = useRef(null)
  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const searchTerm = search.toLowerCase().trim()
      return matchesCategory && (!searchTerm || `${product.name} ${product.category}`.toLowerCase().includes(searchTerm))
    })
    return [...result].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : Number(b.featured) - Number(a.featured))
  }, [category, search, sort])

  return <section className="container shop-page"><div className="page-intro"><div><span className="eyebrow">The daily menu</span><h1>Find your <em>favorite.</em></h1></div><p>Everything is made in small batches, with real butter, local eggs, and plenty of time.</p></div><div className="shop-toolbar"><div className="search-box"><span>⌕</span><input ref={searchRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the bakery" aria-label="Search products" /></div><div className="category-tabs">{categories.map((item) => <button type="button" key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></div><div className="shop-results"><span>{filteredProducts.length} bakes</span>{search && <button type="button" onClick={() => { setSearch(''); searchRef.current?.focus() }}>Clear search ×</button>}</div><ProductGrid products={filteredProducts} /></section>
}
