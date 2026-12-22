import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand footer-brand-lockup"><span className="brand-mark">GC</span><span><strong>Golden Crust</strong><em>{t('brandTagline')}</em></span></div>
          <p>{t('footer.description')}</p>
        </div>
        <div><h3>{t('footer.explore')}</h3><Link to="/shop">{t('footer.shopAll')}</Link><Link to="/favorites">{t('footer.saved')}</Link><Link to="/account">{t('footer.account')}</Link></div>
        <div><h3>{t('footer.visit')}</h3><p>{t('footer.address')}<br />{t('footer.city')}</p><p>{t('footer.hours')}</p></div>
        <div><h3>{t('footer.sayHello')}</h3><p>hello@goldencrust.com</p><p>(212) 555-0147</p><div className="footer-socials"><span>ig</span><span>fb</span><span>in</span></div></div>
      </div>
      <div className="container footer-bottom"><span>© 2025 Golden Crust Bakery</span><span>{t('footer.made')}</span></div>
    </footer>
  )
}
