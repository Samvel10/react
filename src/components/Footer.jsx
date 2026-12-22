import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand footer-brand-lockup"><span className="brand-mark">GC</span><span><strong>Golden Crust</strong><em>Bakery &amp; Pantry</em></span></div>
          <p>Slow mornings, warm loaves, and a little sweetness for every table.</p>
        </div>
        <div><h3>Explore</h3><Link to="/shop">Shop all</Link><Link to="/favorites">Your favorites</Link><Link to="/account">Your account</Link></div>
        <div><h3>Visit us</h3><p>24 Willow Lane<br />Brookside, NY 10012</p><p>Mon–Sat · 7am–6pm</p></div>
        <div><h3>Say hello</h3><p>hello@goldencrust.com</p><p>(212) 555-0147</p><div className="footer-socials"><span>ig</span><span>fb</span><span>in</span></div></div>
      </div>
      <div className="container footer-bottom"><span>© 2025 Golden Crust Bakery</span><span>Made with care, one batch at a time.</span></div>
    </footer>
  )
}
