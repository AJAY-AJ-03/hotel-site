import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { getGeneralBookingUrl } from '../utils/whatsapp';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms & Suites', path: '/rooms' },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className={`navbar-container ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Left Side Logo */}
        <Link to="/" className="nav-logo">
          NIPPON <span className="gold-text">PALACE</span>
        </Link>

        {/* Center Links */}
        <nav>
          <ul className="nav-links-wrapper">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path}
                  className={({ isActive }) => isActive ? 'nav-item-link active' : 'nav-item-link'}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side CTA */}
        <div className="nav-actions">
          <a 
            href={getGeneralBookingUrl()} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-gold btn-book"
          >
            Book Now
          </a>

          {/* Mobile Hamburg Icon */}
          <button 
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            <span className="hamburger-line line-1"></span>
            <span className="hamburger-line line-2"></span>
            <span className="hamburger-line line-3"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-drawer-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink 
                to={link.path}
                className={({ isActive }) => isActive ? 'mobile-drawer-link active' : 'mobile-drawer-link'}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
        <a 
          href={getGeneralBookingUrl()} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-gold" 
          style={{ width: '200px', textAlign: 'center' }}
        >
          Book Now
        </a>
      </div>
    </header>
  );
}

export default Navbar;
