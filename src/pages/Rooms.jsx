import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  getRoomCheckAvailabilityUrl, 
  getRoomBookNowUrl 
} from '../utils/whatsapp';

function Rooms() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Collection' },
    { id: 'standard', name: 'Standard Rooms' },
    { id: 'deluxe', name: 'Deluxe Rooms' },
    { id: 'premium', name: 'Premium Suites' },
    { id: 'luxury', name: 'Luxury Options' }
  ];

  const roomsList = [
    // Standard Rooms
    {
      id: 1,
      category: 'standard',
      title: "Standard Room",
      description: "A comfortable, elegantly styled room with custom mahogany furniture, writing desk, and premium bath accessories.",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
      price: "$220",
      size: "45 sqm",
      capacity: "2 Guests",
      amenities: ["King Bed", "Free Wi-Fi", "Coffee Maker", "Mini Bar"]
    },
    {
      id: 2,
      category: 'standard',
      title: "Economy Room",
      description: "Sleek and compact luxury. Designed for single travelers or short stays, featuring historic accents and quiet courtyard views.",
      image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80",
      price: "$180",
      size: "35 sqm",
      capacity: "1 Guest",
      amenities: ["Queen Bed", "Free Wi-Fi", "Work Desk", "Smart TV"]
    },
    // Deluxe Rooms
    {
      id: 3,
      category: 'deluxe',
      title: "Deluxe Room",
      description: "A beautiful blend of royal heritage and modern comfort. Features a Private Balcony, rainfall shower, and fully stocked bar.",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
      price: "$450",
      size: "65 sqm",
      capacity: "2 Guests",
      amenities: ["King Bed", "Balcony", "Rainfall Shower", "Mini Bar"]
    },
    {
      id: 4,
      category: 'deluxe',
      title: "Deluxe Sea View Room",
      description: "Overlook the palace lakes and Kyoto mountains. Includes a private wood deck, lounge seating, and hand-carved marble tub.",
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
      price: "$600",
      size: "70 sqm",
      capacity: "2 Guests",
      amenities: ["Ocean Vista", "Private Deck", "King Bed", "Bathtub"]
    },
    {
      id: 5,
      category: 'deluxe',
      title: "Deluxe King Room",
      description: "An grand room with an imperial king bed, high ceilings, silk curtains, and a high-end capsule espresso bar.",
      image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=800&q=80",
      price: "$550",
      size: "75 sqm",
      capacity: "2 Guests",
      amenities: ["Imperial King Bed", "Premium Lounge", "Espresso Machine", "Garden View"]
    },
    // Premium Suites
    {
      id: 6,
      category: 'premium',
      title: "Executive Suite",
      description: "A expansive suite with a separated luxury living room, writing desk, exclusive executive lounge access, and butler service.",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80",
      price: "$900",
      size: "95 sqm",
      capacity: "3 Guests",
      amenities: ["Private Living Area", "Butler Service", "Lounge Access", "King Bed"]
    },
    {
      id: 7,
      category: 'premium',
      title: "Royal Suite",
      description: "Our historic signature suite. Spans two levels with hand-painted ceilings, private dining room, and 24-hour butler assistance.",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      price: "$1,500",
      size: "180 sqm",
      capacity: "4 Guests",
      amenities: ["Palace Views", "Dining Table", "24/7 Butler", "Plunge Pool Access"]
    },
    {
      id: 8,
      category: 'premium',
      title: "Honeymoon Suite",
      description: "Curated romance. Private jacuzzi tub, custom canopy bed, champagne service on check-in, and private garden patio.",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
      price: "$1,100",
      size: "110 sqm",
      capacity: "2 Guests",
      amenities: ["Jacuzzi", "Champagne on Arrival", "Rose Petal Turndown", "Canopy King Bed"]
    },
    // Luxury Options
    {
      id: 9,
      category: 'luxury',
      title: "Family Suite",
      description: "Perfect for family getaways. Features two interconnected bedrooms, separate bathrooms, full kitchenette, and kids play area.",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      price: "$1,300",
      size: "160 sqm",
      capacity: "5 Guests",
      amenities: ["2 Connecting Rooms", "Kitchenette", "Kids Play Area", "Garden Deck"]
    },
    {
      id: 10,
      category: 'luxury',
      title: "Luxury Penthouse Suite",
      description: "The absolute height of Kyoto. Private rooftop heated pool, personal chef services, soundproof home cinema, and panoramic views.",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
      price: "$2,800",
      size: "350 sqm",
      capacity: "6 Guests",
      amenities: ["Rooftop Pool", "Private Chef", "Panoramic City Vista", "Cinema Room"]
    }
  ];

  const filteredRooms = activeCategory === 'all' 
    ? roomsList 
    : roomsList.filter(room => room.category === activeCategory);

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="page-banner">
        <div className="page-banner-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80" 
          alt="Palace Rooms Banner" 
          className="page-banner-img"
        />
        <div className="page-banner-content">
          <h1 className="page-banner-title">Rooms & Suites</h1>
          <div className="page-banner-crumbs">
            <Link to="/">Home</Link> <span className="sep">/</span> <span>Rooms & Suites</span>
          </div>
        </div>
      </section>

      {/* Intro section */}
      <section className="section-padding container text-center" style={{ maxWidth: '800px' }}>
        <div className="section-header">
          <span className="subtitle">Luxury Accommodations</span>
          <h2 className="title">The Complete Collection</h2>
          <div className="gold-divider"><span></span></div>
        </div>
        <p>
          Discover a standard of accommodation that transcends boundaries. Categorized from premium rooms to majestic private suites, our sanctuaries guarantee absolute tranquility and custom butler service.
        </p>
      </section>

      {/* Category Tabs Filter */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          flexWrap: 'wrap', 
          gap: '1rem',
          borderBottom: '1px solid var(--border-muted)',
          paddingBottom: '2.5rem'
        }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '0.6rem 1.8rem',
                border: '1px solid',
                borderColor: activeCategory === cat.id ? 'var(--accent-gold)' : 'var(--border-muted)',
                backgroundColor: activeCategory === cat.id ? 'var(--accent-gold)' : 'transparent',
                color: activeCategory === cat.id ? '#000' : 'var(--text-light)',
                textTransform: 'uppercase',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                transition: 'var(--transition-smooth)'
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Rooms Catalog */}
      <section className="section-padding" style={{ backgroundColor: 'var(--secondary-dark)', paddingTop: '2rem' }}>
        <div className="container">
          <div className="luxury-grid" style={{ marginTop: '2rem' }}>
            {filteredRooms.map((room) => (
              <div className="luxury-card" key={room.id}>
                <div className="card-img-wrapper">
                  <span className="card-badge" style={{ textTransform: 'uppercase' }}>{room.category}</span>
                  <img src={room.image} alt={room.title} className="card-img" />
                </div>
                <div className="card-content">
                  <h3 className="card-title">{room.title}</h3>
                  <p className="card-description" style={{ fontSize: '0.9rem', minHeight: '80px' }}>{room.description}</p>
                  
                  {/* Occupancy and Size */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    fontSize: '0.8rem', 
                    color: 'var(--text-muted)',
                    marginBottom: '1rem',
                    borderBottom: '1px solid var(--border-muted)',
                    paddingBottom: '0.8rem'
                  }}>
                    <span>📏 <strong>Size:</strong> {room.size}</span>
                    <span>👥 <strong>Capacity:</strong> {room.capacity}</span>
                  </div>

                  {/* Amenities List */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-gold)', display: 'block', marginBottom: '0.5rem' }}>Amenities</span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {room.amenities.map((am, i) => (
                        <span 
                          key={i} 
                          style={{ 
                            fontSize: '0.75rem', 
                            backgroundColor: 'var(--primary-dark)', 
                            border: '1px solid var(--border-muted)',
                            padding: '0.2rem 0.6rem',
                            color: 'var(--text-muted)' 
                          }}
                        >
                          {am}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="card-meta">
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Starting from</span>
                    <div className="card-price">
                      {room.price}<span>/night</span>
                    </div>
                  </div>

                  {/* Twin WhatsApp CTAs */}
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <a 
                      href={getRoomCheckAvailabilityUrl(room.title)}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-outline" 
                      style={{ 
                        flex: 1.2, 
                        textAlign: 'center', 
                        fontSize: '0.7rem', 
                        padding: '0.7rem 0',
                        letterSpacing: '0.05em'
                      }}
                    >
                      Check Dates
                    </a>
                    <a 
                      href={getRoomBookNowUrl(room.title, room.price, room.capacity)}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn-gold" 
                      style={{ 
                        flex: 1, 
                        textAlign: 'center', 
                        fontSize: '0.7rem', 
                        padding: '0.7rem 0',
                        letterSpacing: '0.05em'
                      }}
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Services */}
      <section className="section-padding container">
        <div className="section-header">
          <span className="subtitle">Included with Every Stay</span>
          <h2 className="title">Palace Amenities</h2>
          <div className="gold-divider"><span></span></div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem', marginTop: '3rem', textAlign: 'center' }}>
          <div style={{ padding: '1rem', border: '1px solid var(--border-muted)', backgroundColor: 'var(--secondary-dark)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🛎️</span>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem', fontSize: '1rem' }}>24/7 Butler Service</h4>
            <p style={{ fontSize: '0.85rem' }}>Personal assistance at any hour.</p>
          </div>
          <div style={{ padding: '1rem', border: '1px solid var(--border-muted)', backgroundColor: 'var(--secondary-dark)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🍷</span>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem', fontSize: '1rem' }}>In-Suite Dining</h4>
            <p style={{ fontSize: '0.85rem' }}>Curated menus by Michelin chefs.</p>
          </div>
          <div style={{ padding: '1rem', border: '1px solid var(--border-muted)', backgroundColor: 'var(--secondary-dark)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🚗</span>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem', fontSize: '1rem' }}>Airport Limousine</h4>
            <p style={{ fontSize: '0.85rem' }}>Rolls Royce luxury airport transfer.</p>
          </div>
          <div style={{ padding: '1rem', border: '1px solid var(--border-muted)', backgroundColor: 'var(--secondary-dark)' }}>
            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>📶</span>
            <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem', fontSize: '1rem' }}>High-Speed Wi-Fi</h4>
            <p style={{ fontSize: '0.85rem' }}>Secure and gigabit high-speed internet.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rooms;
