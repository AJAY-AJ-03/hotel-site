import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  getGeneralBookingUrl, 
  getSearchBookingUrl, 
  getRoomBookNowUrl 
} from '../utils/whatsapp';

function Home() {
  const [booking, setBooking] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2 Guests',
    roomType: 'Deluxe Room'
  });
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!booking.checkIn || !booking.checkOut) {
      alert('Please select check-in and check-out dates.');
      return;
    }
    setShowModal(true);
  };

  const featuredRooms = [
    {
      id: 1,
      title: "The Royal Emperor Suite",
      description: "Experience the pinnacle of imperial luxury. Spanning over 150 sqm with a private balcony overlooking the palace gardens.",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      price: "$1,200",
      size: "150 sqm",
      capacity: "2 Guests"
    },
    {
      id: 2,
      title: "Maharani Garden Villa",
      description: "A private sanctuary featuring its own plunge pool, traditional courtyard, and butler service available 24 hours a day.",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      price: "$1,800",
      size: "220 sqm",
      capacity: "4 Guests"
    },
    {
      id: 3,
      title: "Presidential Palace Wing",
      description: "The ultimate residence. Includes two grand bedrooms, a private dining room, and historic hand-crafted silk tapestries.",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80",
      price: "$3,500",
      size: "400 sqm",
      capacity: "6 Guests"
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Banner */}
      <section className="hero-container">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80" 
          alt="Hotel Nippon Palace Exterior" 
          className="hero-bg-img"
        />
        <div className="hero-content">
          <p className="hero-subtitle">A Symphony of Heritage & Luxury</p>
          <h1 className="hero-title">Hotel Nippon Palace</h1>
          <div className="gold-divider"><span></span></div>
          <div className="hero-cta">
            <Link to="/rooms" className="btn-gold">Explore Suites</Link>
            <a 
              href={getGeneralBookingUrl()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-outline"
            >
              Reserve Now
            </a>
          </div>
        </div>
      </section>

      {/* Booking Search Bar */}
      <section className="container">
        <div className="booking-bar">
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="booking-field">
              <label>Check In</label>
              <input 
                type="date" 
                value={booking.checkIn} 
                onChange={(e) => setBooking({...booking, checkIn: e.target.value})}
                required 
              />
            </div>
            <div className="booking-field">
              <label>Check Out</label>
              <input 
                type="date" 
                value={booking.checkOut} 
                onChange={(e) => setBooking({...booking, checkOut: e.target.value})}
                required 
              />
            </div>
            <div className="booking-field">
              <label>Guests</label>
              <select 
                value={booking.guests} 
                onChange={(e) => setBooking({...booking, guests: e.target.value + ' Guests'})}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5+">5+ Guests</option>
              </select>
            </div>
            <div className="booking-field">
              <label>Room Category</label>
              <select 
                value={booking.roomType} 
                onChange={(e) => setBooking({...booking, roomType: e.target.value})}
              >
                <option value="Royal Emperor Suite">Royal Emperor Suite</option>
                <option value="Maharani Garden Villa">Maharani Garden Villa</option>
                <option value="Presidential Palace Wing">Presidential Palace Wing</option>
                <option value="Deluxe Room">Deluxe Room</option>
              </select>
            </div>
            <button type="submit" className="btn-gold" style={{ width: '100%' }}>Check</button>
          </form>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding container text-center" style={{ maxWidth: '900px' }}>
        <div className="section-header">
          <span className="subtitle">The Legend</span>
          <h2 className="title">A Legacy of Royal Grandeur</h2>
          <div className="gold-divider"><span></span></div>
        </div>
        <p style={{ marginBottom: '2.5rem', fontSize: '1.2rem', fontStyle: 'italic', fontFamily: 'var(--font-serif)' }}>
          "Where history meets timeless elegance. Established in 1912, Hotel Nippon Palace has hosted emperors, dignitaries, and refined travelers from around the globe."
        </p>
        <p style={{ marginBottom: '3rem' }}>
          Nestled within acres of manicured botanical gardens, our palace captures the essence of classic architecture combined with contemporary ultra-luxury amenities. Every detail, from the hand-carved pillars to the personalized 24/7 butler service, is curated to offer an experience of unparalleled distinction.
        </p>
        <Link to="/about" className="btn-outline">Discover Our History</Link>
      </section>

      {/* Featured Rooms Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--secondary-dark)' }}>
        <div className="container">
          <div className="section-header">
            <span className="subtitle">Sanctuaries of Rest</span>
            <h2 className="title">Rooms & Suites</h2>
            <div className="gold-divider"><span></span></div>
          </div>
          
          <div className="luxury-grid">
            {featuredRooms.map((room) => (
              <div className="luxury-card" key={room.id}>
                <div className="card-img-wrapper">
                  <span className="card-badge">Featured</span>
                  <img src={room.image} alt={room.title} className="card-img" />
                </div>
                <div className="card-content">
                  <h3 className="card-title">{room.title}</h3>
                  <p className="card-description">{room.description}</p>
                  <div className="card-meta">
                    <div className="card-meta-item">
                      <span>📏 {room.size}</span>
                    </div>
                    <div className="card-meta-item">
                      <span>👥 {room.capacity}</span>
                    </div>
                    <div className="card-price">
                      {room.price}<span>/night</span>
                    </div>
                  </div>
                  <a 
                    href={getRoomBookNowUrl(room.title, room.price, room.capacity)}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-gold" 
                    style={{ marginTop: '1.5rem', display: 'block', textAlign: 'center', fontSize: '0.75rem', padding: '0.6rem 0' }}
                  >
                    Reserve Suite
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding container text-center" style={{ maxWidth: '850px' }}>
        <div className="section-header">
          <span className="subtitle">Client Whispers</span>
          <h2 className="title">Distinguished Reviews</h2>
          <div className="gold-divider"><span></span></div>
        </div>
        <div style={{ position: 'relative' }}>
          <p style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#fff', marginBottom: '1.5rem' }}>
            "To stay at Hotel Nippon Palace is to live inside a masterpiece. The hospitality was so warm, yet exceptionally professional. The spa is a sanctuary in itself."
          </p>
          <span style={{ fontFamily: 'var(--font-sans)', color: 'var(--accent-gold)', letterSpacing: '0.15em', fontSize: '0.85rem', textTransform: 'uppercase' }}>
            — Lady Genevieve, London
          </span>
        </div>
      </section>

      {/* Booking confirmation modal mockup */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          backdropFilter: 'blur(8px)',
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            background: 'var(--secondary-dark)',
            border: '1px solid var(--accent-gold)',
            padding: '3rem',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            position: 'relative'
          }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--accent-gold)' }}>Availability Search</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              We have found exclusive availability for your selected dates (<strong>{booking.checkIn}</strong> to <strong>{booking.checkOut}</strong>).
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-muted)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Room Category</span>
                <span style={{ textTransform: 'uppercase', color: '#fff', fontSize: '0.85rem' }}>{booking.roomType}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-muted)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-muted)' }}>Occupancy</span>
                <span style={{ color: '#fff' }}>{booking.guests}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={() => setShowModal(false)} 
                className="btn-outline" 
                style={{ flex: 1, padding: '0.75rem 0' }}
              >
                Close
              </button>
              <a 
                href={getSearchBookingUrl(booking.roomType, booking.checkIn, booking.checkOut, booking.guests)}
                target="_blank" 
                rel="noopener noreferrer"
                onClick={() => setShowModal(false)}
                className="btn-gold" 
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
