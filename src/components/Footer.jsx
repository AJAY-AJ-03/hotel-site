import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer style={{ 
      backgroundColor: '#050608', 
      borderTop: '1px solid var(--border-gold)', 
      paddingTop: '5rem',
      paddingBottom: '2.5rem',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-sans)',
      fontSize: '0.9rem'
    }}>
      <div className="container" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
        gap: '3rem',
        marginBottom: '4rem'
      }}>
        
        {/* Branding Column */}
        <div>
          <h3 style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: '1.6rem', 
            color: '#fff', 
            letterSpacing: '0.1em',
            marginBottom: '1.5rem',
            textTransform: 'uppercase'
          }}>
            NIPPON <span style={{ color: 'var(--accent-gold)' }}>PALACE</span>
          </h3>
          <p style={{ lineHeight: '1.8', fontSize: '0.85rem' }}>
            A symphony of heritage and hospitality since 1912. Experience absolute sanctuary and royal comfort in Kyoto's historical district.
          </p>
        </div>

        {/* Links Column */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            fontSize: '0.85rem', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em', 
            marginBottom: '1.5rem',
            fontWeight: '600'
          }}>
            Explore Palace
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <li><Link to="/" style={{ hover: 'color: var(--accent-gold)' }} className="footer-link">Home Page</Link></li>
            <li><Link to="/about" className="footer-link">Our Heritage</Link></li>
            <li><Link to="/rooms" className="footer-link">Rooms & Suites</Link></li>
            <li><Link to="/facilities" className="footer-link">Facilities & Spa</Link></li>
            <li><Link to="/gallery" className="footer-link">Visual Gallery</Link></li>
            <li><Link to="/contact" className="footer-link">Bookings & Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            fontSize: '0.85rem', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em', 
            marginBottom: '1.5rem',
            fontWeight: '600'
          }}>
            Reservations
          </h4>
          <p style={{ marginBottom: '0.8rem', fontSize: '0.85rem' }}>
            45 Royal Palace Boulevard,<br />
            Kyoto, 604-8001, Japan
          </p>
          <p style={{ marginBottom: '0.8rem', fontSize: '0.85rem' }}>
            <strong>Phone:</strong> +81 (75) 555-8888
          </p>
          <p style={{ fontSize: '0.85rem' }}>
            <strong>Email:</strong> reservations@nipponpalace.com
          </p>
        </div>

        {/* Newsletter Column */}
        <div>
          <h4 style={{ 
            color: '#fff', 
            fontSize: '0.85rem', 
            textTransform: 'uppercase', 
            letterSpacing: '0.15em', 
            marginBottom: '1.5rem',
            fontWeight: '600'
          }}>
            Newsletter
          </h4>
          <p style={{ marginBottom: '1.2rem', fontSize: '0.85rem' }}>
            Subscribe to receive private invitations to seasonal imperial dining events and packages.
          </p>
          
          {subscribed ? (
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem' }}>
              ✓ Thank you for subscribing.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{ display: 'flex', border: '1px solid var(--border-muted)' }}>
              <input 
                type="email" 
                placeholder="Your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ 
                  backgroundColor: 'var(--primary-dark)', 
                  border: 'none', 
                  padding: '0.6rem 0.8rem', 
                  color: '#fff', 
                  fontSize: '0.8rem',
                  outline: 'none',
                  flex: 1
                }}
                required 
              />
              <button 
                type="submit" 
                style={{ 
                  backgroundColor: 'var(--accent-gold)', 
                  color: '#000', 
                  padding: '0 1rem', 
                  fontSize: '0.75rem', 
                  textTransform: 'uppercase',
                  fontWeight: '600'
                }}
              >
                Join
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Copyright row */}
      <div className="container" style={{ 
        borderTop: '1px solid rgba(255,255,255,0.05)', 
        paddingTop: '2rem', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        fontSize: '0.75rem'
      }}>
        <span>&copy; {new Date().getFullYear()} Hotel Nippon Palace. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Sitemap</a>
        </div>
      </div>

      {/* Style overrides for footer links */}
      <style>{`
        .footer-link {
          transition: var(--transition-smooth);
        }
        .footer-link:hover {
          color: var(--accent-gold) !important;
          padding-left: 3px;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
