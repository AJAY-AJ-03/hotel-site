import React from 'react';
import { Link } from 'react-router-dom';

function Facilities() {
  const facilities = [
    {
      id: 1,
      title: "The Royal Wellness Spa",
      subtitle: "Sanctuary of Rejuvenation",
      description: "Reclaim balance of body and mind. Our wellness center features heritage-inspired Ayurvedic rituals, signature essential oils, and hot stone therapies conducted by master therapists.",
      hours: "08:00 AM — 09:00 PM",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Imperial Dining Room",
      subtitle: "A Culinary Expedition",
      description: "Awarded two Michelin stars, our culinary team specializes in combining local ingredients with traditional French technique. Featuring a private cellar containing over 5,000 vintage wines.",
      hours: "06:00 PM — 11:30 PM",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Palace Infinity Pool",
      subtitle: "Azure Relaxation",
      description: "Our temperature-controlled infinity pool merges seamlessly with the waters of the private palace lake. Private cabanas, towels, and champagne service are available for your comfort.",
      hours: "06:00 AM — 08:00 PM",
      image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "The Imperial Ballroom",
      subtitle: "Grand Historic Celebrations",
      description: "An extraordinary venue featuring crystal chandeliers, hand-painted ceiling frescoes, and seating for up to 500 guests. Ideal for luxury weddings, banquets, and summits.",
      hours: "Reservations Required",
      image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="page-banner">
        <div className="page-banner-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80" 
          alt="Palace Facilities Banner" 
          className="page-banner-img"
        />
        <div className="page-banner-content">
          <h1 className="page-banner-title">Facilities & Spa</h1>
          <div className="page-banner-crumbs">
            <Link to="/">Home</Link> <span className="sep">/</span> <span>Facilities</span>
          </div>
        </div>
      </section>

      {/* Overview Intro */}
      <section className="section-padding container text-center" style={{ maxWidth: '800px' }}>
        <div className="section-header">
          <span className="subtitle">Curated Experiences</span>
          <h2 className="title">Palace Highlights</h2>
          <div className="gold-divider"><span></span></div>
        </div>
        <p>
          At Hotel Nippon Palace, we curate spaces and moments designed to evoke luxury. Whether looking for wellness therapy, fine vintage wine, or the perfect sunset swim, our private facilities exceed all criteria.
        </p>
      </section>

      {/* Facilities Lists (Alternating Layout) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--secondary-dark)', paddingTop: '3rem' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {facilities.map((fac, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={fac.id} 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                  gap: '4rem', 
                  alignItems: 'center' 
                }}
              >
                {/* Image first on desktop if even, else text first */}
                <div style={{ 
                  order: isEven ? 1 : 2,
                  position: 'relative',
                  border: '1px solid var(--border-gold)',
                  padding: '0.8rem'
                }}>
                  <img 
                    src={fac.image} 
                    alt={fac.title} 
                    style={{ width: '100%', height: '350px', objectFit: 'cover' }}
                  />
                </div>
                
                <div style={{ order: isEven ? 2 : 1 }}>
                  <span style={{ 
                    fontFamily: 'var(--font-sans)', 
                    color: 'var(--accent-gold)', 
                    fontSize: '0.85rem', 
                    letterSpacing: '0.2em', 
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.5rem'
                  }}>{fac.subtitle}</span>
                  <h3 style={{ 
                    fontSize: '2.2rem', 
                    color: '#fff', 
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-serif)'
                  }}>{fac.title}</h3>
                  <p style={{ marginBottom: '1.5rem', fontSize: '1rem', lineHeight: '1.8' }}>
                    {fac.description}
                  </p>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    fontSize: '0.85rem', 
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-sans)',
                    borderTop: '1px solid var(--border-muted)',
                    paddingTop: '1rem'
                  }}>
                    <span>🕒</span>
                    <span><strong>Operating Hours:</strong> {fac.hours}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Leisure banner */}
      <section className="section-padding container text-center" style={{ maxWidth: '750px' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ready for an Unforgettable Day?</h2>
        <p style={{ marginBottom: '2.5rem' }}>
          Contact our 24/7 dedicated concierge desk to reserve spa treatments, book private dining tables, or organize bespoke local historic tours.
        </p>
        <Link to="/contact" className="btn-gold">Connect with Concierge</Link>
      </section>
    </div>
  );
}

export default Facilities;
