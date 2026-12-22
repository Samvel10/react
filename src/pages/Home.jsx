import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'

export default function Home() {
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const popular = products.filter((product) => product.popular).slice(0, 4)
  return (
    <>
      <section className="hero-section container">
        <div className="hero-copy"><span className="eyebrow">Est. 2012 · Brookside, NY</span><h1>Good things<br /><em>take time.</em></h1><p>Small-batch breads, buttery pastries, and cakes made slowly with the very best ingredients.</p><Link to="/shop" className="button button-dark">Shop the bakery <span>↗</span></Link><div className="hero-note"><span className="hero-note-icon">✦</span><span>Fresh from the oven<br /><strong>every morning</strong></span></div></div>
        <div className="hero-art"><img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=90" alt="Fresh loaves of artisan bread" /><div className="hero-sticker">Handmade<br /><strong>daily</strong></div><div className="hero-caption"><span>01</span><span>Oven-fresh<br />since sunrise</span></div></div>
      </section>
      <section className="home-section container"><div className="section-heading"><div><span className="eyebrow">From our oven</span><h2>Meet the <em>favorites</em></h2></div><Link className="arrow-link" to="/shop">View all bakes <span>↗</span></Link></div><ProductGrid products={featured} /></section>
      <section className="marquee-band"><div>BAKED WITH PATIENCE <span>✦</span> SHARED WITH JOY <span>✦</span> BAKED WITH PATIENCE <span>✦</span> SHARED WITH JOY <span>✦</span></div></section>
      <section className="home-section container popular-section"><div className="section-heading"><div><span className="eyebrow">For the table</span><h2>Popular this <em>week</em></h2></div><Link className="arrow-link" to="/shop">See the full menu <span>↗</span></Link></div><ProductGrid products={popular} /></section>
      <section className="newsletter-section container"><div><span className="eyebrow">A little note from us</span><h2>Warm news,<br /><em>straight from the oven.</em></h2></div><div><p>Get a first taste of new bakes, seasonal boxes, and the occasional recipe from our kitchen.</p><form className="newsletter-form" onSubmit={(event) => event.preventDefault()}><input type="email" placeholder="Your email address" aria-label="Your email address" /><button type="submit">Join the list <span>↗</span></button></form></div></section>
    </>
  )
}
