import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'reservation',
    room: 'The Royal Emperor Suite',
    checkIn: '',
    checkOut: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(null);

  const copyToClipboard = (email) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => {
      setCopiedEmail(null);
    }, 3000);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    
    const mailTo = "reservations@nipponpalace.com";
    const subjectLine = `Inquiry from ${formData.name} - ${formData.subject === 'reservation' ? 'Room Booking' : formData.subject}`;
    
    let bodyText = `Hello Hotel Nippon Palace,\n\n`;
    bodyText += `I would like to submit a formal inquiry.\n\n`;
    bodyText += `Name: ${formData.name}\n`;
    bodyText += `Email: ${formData.email}\n`;
    bodyText += `Inquiry Type: ${formData.subject === 'reservation' ? 'Room Reservation' : formData.subject}\n`;
    
    if (formData.subject === 'reservation') {
      bodyText += `Room Type: ${formData.room}\n`;
      bodyText += `Check-in Date: ${formData.checkIn || 'Not specified'}\n`;
      bodyText += `Check-out Date: ${formData.checkOut || 'Not specified'}\n`;
    }
    
    bodyText += `\nMessage / Special Requests:\n${formData.message}\n\n`;
    bodyText += `Please let me know the availability and booking process.\n\n`;
    bodyText += `Best regards,\n${formData.name}`;
    
    const mailtoUrl = `mailto:${mailTo}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    
    // Trigger local email client
    window.location.href = mailtoUrl;
    
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setFormData({
        name: '',
        email: '',
        subject: 'reservation',
        room: 'The Royal Emperor Suite',
        checkIn: '',
        checkOut: '',
        message: ''
      });
    }, 4000);
  };

  const formalEmails = [
    {
      role: "Reservations Desk",
      email: "reservations@nipponpalace.com",
      description: "For formal booking submissions, invoices, and stay modifications."
    },
    {
      role: "Corporate Booking & Events",
      email: "corporate@nipponpalace.com",
      description: "For corporate retreats, banquet reservations, and private summits."
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Banner */}
      <section className="page-banner">
        <div className="page-banner-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80" 
          alt="Palace Contact Banner" 
          className="page-banner-img"
        />
        <div className="page-banner-content">
          <h1 className="page-banner-title">Contact & Reservations</h1>
          <div className="page-banner-crumbs">
            <Link to="/">Home</Link> <span className="sep">/</span> <span>Contact</span>
          </div>
        </div>
      </section>

      {/* Grid Content */}
      <section className="section-padding container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '5rem', alignItems: 'start' }}>
          
          {/* Details Column */}
          <div>
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
              <span className="subtitle">Location Details</span>
              <h2 className="title" style={{ fontSize: '2.5rem' }}>The Palace Grounds</h2>
              <div className="gold-divider" style={{ margin: '1rem 0', justifyContent: 'flex-start' }}><span></span></div>
            </div>
            
            <p style={{ marginBottom: '2rem' }}>
              Our historic resort is situated within the tranquil Kyoto Royal Gardens District. You may find our coordinates and formal email departments below.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.5rem', color: 'var(--accent-gold)' }}>📍</span>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '0.3rem' }}>Address</h4>
                  <p style={{ fontSize: '0.95rem' }}>45 Royal Palace Boulevard, Kyoto, 604-8001, Japan</p>
                </div>
              </div>
            </div>

            {/* Department Emails */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: '#fff', marginBottom: '0.5rem' }}>Direct Departments</h3>
              {formalEmails.map((item, idx) => (
                <div key={idx} style={{ 
                  borderBottom: '1px solid var(--border-muted)', 
                  paddingBottom: '1rem' 
                }}>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    textTransform: 'uppercase', 
                    color: 'var(--accent-gold)', 
                    letterSpacing: '0.10em',
                    display: 'block',
                    marginBottom: '0.2rem'
                  }}>{item.role}</span>
                  
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                    <a 
                      href={`mailto:${item.email}`} 
                      style={{ fontSize: '1rem', color: '#fff', fontWeight: '500', transition: 'var(--transition-smooth)' }}
                      onMouseEnter={(e) => e.target.style.color = 'var(--accent-gold)'}
                      onMouseLeave={(e) => e.target.style.color = '#fff'}
                    >
                      {item.email}
                    </a>
                    
                    <button 
                      onClick={() => copyToClipboard(item.email)}
                      style={{ 
                        fontSize: '0.7rem', 
                        border: '1px solid var(--border-muted)',
                        padding: '0.1rem 0.4rem',
                        color: copiedEmail === item.email ? 'var(--accent-gold)' : 'var(--text-muted)',
                        borderColor: copiedEmail === item.email ? 'var(--accent-gold)' : 'var(--border-muted)'
                      }}
                    >
                      {copiedEmail === item.email ? 'Copied ✓' : 'Copy'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Map Placeholder */}
            <div style={{ 
              border: '1px solid var(--border-gold)',
              padding: '1rem',
              backgroundColor: 'var(--secondary-dark)'
            }}>
              <div style={{ 
                height: '220px', 
                backgroundColor: 'var(--primary-dark)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '1rem',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ position: 'absolute', opacity: 0.15, fontSize: '8rem' }}>🗺️</div>
                <span style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.2em', zIndex: 1 }}>Interactive Location Map</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', zIndex: 1 }}>Kyoto Royal Gardens District</span>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-outline" 
                  style={{ fontSize: '0.7rem', padding: '0.5rem 1.2rem', zIndex: 1 }}
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div>
            <div className="contact-form-wrapper">
              <h3 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>Email Booking & Inquiry</h3>
              
              {success && (
                <div style={{
                  backgroundColor: 'rgba(201, 162, 78, 0.1)',
                  border: '1px solid var(--accent-gold)',
                  color: 'var(--accent-gold)',
                  padding: '1rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.9rem',
                  lineHeight: '1.5',
                  textAlign: 'center'
                }}>
                  Your email client has been triggered. Please review and send the drafted email.
                </div>
              )}

              <form onSubmit={handleEmailSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="Enter your email" 
                    required 
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <select 
                    className="form-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  >
                    <option value="reservation">Room Booking Request</option>
                    <option value="corporate">Corporate Event Booking</option>
                    <option value="general">General Administrative Query</option>
                  </select>
                </div>

                {formData.subject === 'reservation' && (
                  <>
                    <div className="form-group">
                      <label>Desired Suite</label>
                      <select 
                        className="form-input"
                        value={formData.room}
                        onChange={(e) => setFormData({...formData, room: e.target.value})}
                      >
                        <option value="Standard Room">Standard Room ($220)</option>
                        <option value="Economy Room">Economy Room ($180)</option>
                        <option value="Deluxe Room">Deluxe Room ($450)</option>
                        <option value="Deluxe Sea View Room">Deluxe Sea View Room ($600)</option>
                        <option value="Deluxe King Room">Deluxe King Room ($550)</option>
                        <option value="Executive Suite">Executive Suite ($900)</option>
                        <option value="Royal Suite">Royal Suite ($1,500)</option>
                        <option value="Honeymoon Suite">Honeymoon Suite ($1,100)</option>
                        <option value="Family Suite">Family Suite ($1,300)</option>
                        <option value="Luxury Penthouse Suite">Luxury Penthouse Suite ($2,800)</option>
                      </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label>Check In</label>
                        <input 
                          type="date" 
                          className="form-input" 
                          value={formData.checkIn}
                          onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label>Check Out</label>
                        <input 
                          type="date" 
                          className="form-input" 
                          value={formData.checkOut}
                          onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                          required 
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label>Special Requests / Message Body</label>
                  <textarea 
                    className="form-input" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Provide details about your query or booking preferences..."
                    required
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-gold" 
                  style={{ width: '100%', marginTop: '1rem', padding: '1rem 0' }}
                >
                  Send Email Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
