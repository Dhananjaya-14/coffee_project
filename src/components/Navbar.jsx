import { useEffect, useState } from 'react';

const links = [
  ['Home', '#home'],
  ['Our Story', '#story'],
  ['Menu', '#menu'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 36);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${menuOpen ? 'navbar-menu-open' : ''}`}>
      <a className="brandmark" href="#home" aria-label="Maison Café home">Maison <span>Café.</span></a>
      <nav className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
      </nav>
      <a className="nav-visit" href="#contact" onClick={closeMenu}>Visit Us <span>↗</span></a>
      <button
        className={`nav-toggle ${menuOpen ? 'nav-toggle-open' : ''}`}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        <span /><span />
      </button>
    </header>
  );
}

export default Navbar;
