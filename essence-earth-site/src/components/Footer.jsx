export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div className="footer-grid">
          <div className="footer-intro">
            <p className="footer-kicker">Essence of Earth</p>
            <p className="footer-tagline">Pure by Nature,<br />Crafted by hand.</p>
          </div>
          <div className="footer-column">
            <p className="footer-label">Explore</p>
            <a href="/#/shop">Shop</a>
            <a href="/#/about">Our story</a>
            <a href="/#/contact">Contact</a>
          </div>
          <div className="footer-column">
            <p className="footer-label">Contact</p>
            <a href="tel:+918618906384">+91 86189 06384</a>
            <a href="tel:+918088769366">+91 80887 69366</a>
            <a href="mailto:shammisham888@gmail.com">Email us</a>
            <p className="footer-location">Udupi, Karnataka</p>
          </div>
          <div className="footer-column footer-social">
            <p className="footer-label">Social</p>
            <a href="https://instagram.com/essence_of_earth_by_yasmin" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          </div>
        </div>
        <div className="footer-utility">
          <p>© {new Date().getFullYear()} Essence of Earth</p>
          <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <span aria-hidden="true">↑</span></button>
        </div>
      </div>
      <div className="footer-wordmark" data-text="Essence of Earth">Essence of Earth</div>
    </footer>
  )
}
