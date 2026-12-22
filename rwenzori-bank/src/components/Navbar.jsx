import { useState, useEffect } from 'react';
import './Navbar.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Personal Banking', href: '#personal' },
  { label: 'Business Banking', href: '#business' },
  { label: 'Loans', href: '#loans' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar__container">
        <a href="#home" className="navbar__logo">
          <img src="/images/logo.png" alt="Rwenzori Commercial Bank" />
        </a>

        <button
          type="button"
          className="navbar__menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="main-menu"
          className={menuOpen ? 'navbar__menu navbar__menu--open' : 'navbar__menu'}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <a href="/login" className="navbar__internet-banking">
            Internet Banking
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;