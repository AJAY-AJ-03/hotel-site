import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  const timeline = [
    { year: "1912", event: "The Foundation", desc: "Built as an imperial summer palace for visiting royalty, establishing the legendary architecture." },
    { year: "1955", event: "The Golden Era", desc: "Transformed into a boutique luxury hotel hosting global diplomats, writers, and dignitaries." },
    { year: "1998", event: "Heritage Landmark", desc: "Official designation as a protected national architectural heritage landmark." },
    { year: "2024", event: "Timeless Renaissance", desc: "Fully restored to blend classical craftsmanship with contemporary smart-automation suites." }
  ];

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="page-banner">
        <div className="page-banner-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80" 
          alt="Palace Heritage" 
          className="page-banner-img"
        />
        <div className="page-banner-content">
          <h1 className="page-banner-title">Our Heritage</h1>
          <div className="page-banner-crumbs">
            <Link to="/">Home</Link> <span className="sep">/</span> <span>About Us</span>
          </div>
        </div>
      </section>

      {/* Legacy section */}
      <section className="section-padding container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <span className="subtitle" style={{ display: 'inline-block' }}>Established 1912</span>
              <h2 className="title" style={{ fontSize: '2.5rem' }}>A Century of Elegance</h2>
              <div className="gold-divider" style={{ margin: '1rem 0', justifyContent: 'flex-start' }}><span></span></div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              For over a hundred years, Hotel Nippon Palace has stood as a majestic symbol of hospitality and heritage. What began as a royal residence has evolved into one of the world's most prestigious luxury resorts.
            </p>
            <p style={{ marginBottom: '2rem' }}>
              Our philosophy has remained unchanged: to provide an oasis of absolute calm, unparalleled service, and architectural brilliance. Here, every corridor whispers tales of historical significance, and every room is a masterpiece of fine art and high design.
            </p>
            <div style={{ borderLeft: '2px solid var(--accent-gold)', paddingLeft: '1.5rem', fontStyle: 'italic', fontFamily: 'var(--font-serif)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              "We do not merely offer a place to rest. We invite you to experience a chapter of imperial history."
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ border: '1px solid var(--border-gold)', padding: '1rem', position: 'relative' }}>
              <img 
                src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=800&q=80" 
                alt="Palace interior details" 
                style={{ width: '100%', height: '450px', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                bottom: '-2rem',
                left: '-2rem',
                backgroundColor: 'var(--accent-gold)',
                color: '#000',
                padding: '1.5rem 2rem',
                fontFamily: 'var(--font-serif)',
                fontSize: '1.8rem',
                fontWeight: 'bold',
                boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                zIndex: 5
              }}>
                <span>114</span>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-sans)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 'normal' }}>Years of Gold</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="section-padding" style={{ backgroundColor: 'var(--secondary-dark)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Our Timeline</span>
            <h2 className="title">Chronicles of Majesty</h2>
            <div className="gold-divider"><span></span></div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '4rem' }}>
            {timeline.map((item, idx) => (
              <div key={idx} style={{ 
                border: '1px solid var(--border-muted)', 
                padding: '2.5rem', 
                backgroundColor: 'var(--tertiary-dark)', 
                position: 'relative',
                transition: 'var(--transition-smooth)'
              }} className="timeline-item">
                <span style={{ 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '3rem', 
                  color: 'var(--accent-gold)', 
                  display: 'block', 
                  marginBottom: '1rem',
                  lineHeight: '1'
                }}>{item.year}</span>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>{item.event}</h3>
                <p style={{ fontSize: '0.9rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding container text-center">
        <div className="section-header">
          <span className="subtitle">Signature Services</span>
          <h2 className="title">Our Imperial Pillars</h2>
          <div className="gold-divider"><span></span></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', marginTop: '2rem' }}>
          <div style={{ padding: '1rem' }}>
            <span style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', display: 'block', marginBottom: '1rem' }}>✦</span>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1rem' }}>Heritage Preservation</h3>
            <p style={{ fontSize: '0.95rem' }}>We faithfully maintain the century-old craftsmanship, structural masonry, and cultural artifacts native to the palace grounds.</p>
          </div>
          <div style={{ padding: '1rem' }}>
            <span style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', display: 'block', marginBottom: '1rem' }}>✦</span>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1rem' }}>Bespoke Butlering</h3>
            <p style={{ fontSize: '0.95rem' }}>Every suite features a dedicated, professionally trained butler, accommodating your preferences from arrival to departure.</p>
          </div>
          <div style={{ padding: '1rem' }}>
            <span style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', display: 'block', marginBottom: '1rem' }}>✦</span>
            <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '1rem' }}>Timeless Sanctuary</h3>
            <p style={{ fontSize: '0.95rem' }}>We prioritize ultimate peace and discretion. Unwind within private, secure courtyards and soundproofed architectural designs.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
