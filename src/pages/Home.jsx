import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { products } from '../data/products'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  const featured = products.filter((product) => product.featured).slice(0, 4)
  const popular = products.filter((product) => product.popular).slice(0, 4)
  return (
    <>
      <section className="hero-section container">
        <div className="hero-copy"><span className="eyebrow">{t('home.eyebrow')}</span><h1>{t('home.titleFirst')}<br /><em>{t('home.titleSecond')}</em></h1><p>{t('home.subtitle')}</p><Link to="/shop" className="button button-dark">{t('home.shopNow')} <span>↗</span></Link><div className="hero-note"><span className="hero-note-icon">✦</span><span>{t('home.fresh')}<br /><strong>{t('home.everyMorning')}</strong></span></div></div>
        <div className="hero-art"><img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=90" alt={t('home.fresh')} /><div className="hero-sticker">{t('home.handmade')}<br /><strong>{t('home.daily')}</strong></div><div className="hero-caption"><span>01</span><span>{t('home.ovenFresh')}<br />{t('home.sinceSunrise')}</span></div></div>
      </section>
      <section className="home-section container"><div className="section-heading"><div><span className="eyebrow">{t('home.fromOven')}</span><h2>{t('home.favoritesTitle')}</h2></div><Link className="arrow-link" to="/shop">{t('common.viewAll')} <span>↗</span></Link></div><ProductGrid products={featured} /></section>
      <section className="marquee-band"><div>BAKED WITH PATIENCE <span>✦</span> SHARED WITH JOY <span>✦</span> BAKED WITH PATIENCE <span>✦</span> SHARED WITH JOY <span>✦</span></div></section>
      <section className="home-section container popular-section"><div className="section-heading"><div><span className="eyebrow">{t('home.forTable')}</span><h2>{t('home.popularTitle')}</h2></div><Link className="arrow-link" to="/shop">{t('common.seeFullMenu')} <span>↗</span></Link></div><ProductGrid products={popular} /></section>
      <section className="newsletter-section container"><div><span className="eyebrow">{t('home.news')}</span><h2>{t('home.warmNews')}<br /><em>{t('home.straight')}</em></h2></div><div><p>{t('home.newsletterText')}</p><form className="newsletter-form" onSubmit={(event) => event.preventDefault()}><input type="email" placeholder={t('home.emailPlaceholder')} aria-label={t('home.emailPlaceholder')} /><button type="submit">{t('home.join')} <span>↗</span></button></form></div></section>
    </>
  )
}
