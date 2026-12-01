function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="footer-wordmark" href="#home">Maison <em>Café.</em></a>
          <p>A little pause in the everyday.<br />Thoughtfully made, always.</p>
          <span className="footer-tagline">Good coffee. Good moments. Always.</span>
        </div>
        <div className="footer-column">
          <span className="footer-label">EXPLORE</span>
          <a href="#story">Our Story</a>
          <a href="#menu">The Menu</a>
          <a href="#experience">Experience</a>
          <a href="#gallery">Gallery</a>
        </div>
        <div className="footer-column">
          <span className="footer-label">FIND US</span>
          <a href="https://maps.google.com/?q=Colombo,+Sri+Lanka" target="_blank" rel="noreferrer">Colombo, Sri Lanka ↗</a>
          <a href="tel:+94112345678">+94 11 234 5678</a>
          <a href="mailto:hello@maisoncafe.lk">hello@maisoncafe.lk</a>
        </div>
        <div className="footer-column">
          <span className="footer-label">FOLLOW ALONG</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook ↗</a>
          <a href="#contact">Visit Maison ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} MAISON CAFÉ. ALL RIGHTS RESERVED.</span>
        <span>COLOMBO, SRI LANKA</span>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default Footer;
