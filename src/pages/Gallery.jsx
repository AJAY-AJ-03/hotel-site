import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Gallery() {
  const [filter, setFilter] = useState('all');
  const [activeImage, setActiveImage] = useState(null);

  const images = [
    {
      id: 1,
      category: 'suites',
      title: 'The Royal Emperor Suite',
      url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      category: 'suites',
      title: 'Maharani Garden Villa Plunge Pool',
      url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      category: 'wellness',
      title: 'Signature Ayurvedic Massage Rooms',
      url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 4,
      category: 'dining',
      title: 'Michelin Star Dining Experience',
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 5,
      category: 'wellness',
      title: 'Main Infinity Pool Overlooking Lake',
      url: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 6,
      category: 'exterior',
      title: 'Sunset Over The Palace Grounds',
      url: 'https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 7,
      category: 'exterior',
      title: 'Palace Main Gate & Lobby Entrance',
      url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 8,
      category: 'dining',
      title: 'The Onyx Lounge & Cocktail Bar',
      url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const filteredImages = filter === 'all' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="page-banner">
        <div className="page-banner-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&w=1200&q=80" 
          alt="Palace Gallery Banner" 
          className="page-banner-img"
        />
        <div className="page-banner-content">
          <h1 className="page-banner-title">Palace Gallery</h1>
          <div className="page-banner-crumbs">
            <Link to="/">Home</Link> <span className="sep">/</span> <span>Gallery</span>
          </div>
        </div>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding container">
        <div className="section-header">
          <span className="subtitle">Visual Splendor</span>
          <h2 className="title">A Glimpse of Grandeur</h2>
          <div className="gold-divider"><span></span></div>
        </div>

        {/* Filter Buttons */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap', 
          gap: '1rem', 
          marginBottom: '3.5rem' 
        }}>
          {['all', 'suites', 'wellness', 'dining', 'exterior'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.6rem 1.8rem',
                border: '1px solid',
                borderColor: filter === cat ? 'var(--accent-gold)' : 'var(--border-muted)',
                backgroundColor: filter === cat ? 'var(--accent-gold)' : 'transparent',
                color: filter === cat ? '#000' : 'var(--text-light)',
                textTransform: 'uppercase',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                transition: 'var(--transition-smooth)'
              }}
            >
              {cat === 'all' ? 'All Images' : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              onClick={() => setActiveImage(img)}
              style={{
                position: 'relative',
                height: '280px',
                cursor: 'pointer',
                overflow: 'hidden',
                border: '1px solid var(--border-muted)'
              }}
              className="gallery-item"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'cover',
                  transition: 'var(--transition-smooth)'
                }} 
                className="card-img"
              />
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(7, 9, 14, 0.75)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                padding: '1.5rem',
                opacity: 0,
                transition: 'var(--transition-smooth)',
                zIndex: 5
              }} className="gallery-overlay">
                <span style={{ 
                  color: 'var(--accent-gold)', 
                  textTransform: 'uppercase', 
                  fontSize: '0.7rem', 
                  letterSpacing: '0.2em',
                  marginBottom: '0.5rem'
                }}>{img.category}</span>
                <h4 style={{ 
                  color: '#fff', 
                  fontFamily: 'var(--font-serif)', 
                  fontSize: '1.3rem',
                  textAlign: 'center' 
                }}>{img.title}</h4>
                <span style={{ 
                  color: 'var(--text-light)', 
                  fontSize: '1.8rem',
                  marginTop: '1rem' 
                }}>🔍</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div 
          onClick={() => setActiveImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(5, 6, 8, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 99999,
            cursor: 'pointer',
            backdropFilter: 'blur(10px)',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <button 
            onClick={() => setActiveImage(null)}
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              color: '#fff',
              fontSize: '2.5rem',
              zIndex: 100000
            }}
          >
            ✕
          </button>
          <div 
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '90%',
              maxHeight: '80%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <img 
              src={activeImage.url} 
              alt={activeImage.title} 
              style={{
                maxWidth: '100%',
                maxHeight: '70vh',
                objectFit: 'contain',
                border: '1px solid var(--accent-gold)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.8)'
              }}
            />
            <span style={{
              color: 'var(--accent-gold)',
              textTransform: 'uppercase',
              fontSize: '0.8rem',
              letterSpacing: '0.25em',
              marginTop: '1.5rem',
              textAlign: 'center'
            }}>{activeImage.category}</span>
            <h3 style={{
              color: '#fff',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.8rem',
              marginTop: '0.5rem',
              textAlign: 'center'
            }}>{activeImage.title}</h3>
          </div>
        </div>
      )}

      {/* Styles for hover effect */}
      <style>{`
        .gallery-item:hover .gallery-overlay {
          opacity: 1 !important;
        }
        .gallery-item:hover .card-img {
          transform: scale(1.1) !important;
        }
      `}</style>
    </div>
  );
}

export default Gallery;
