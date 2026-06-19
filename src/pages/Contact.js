// src/pages/Contact.js
import React, { useState } from 'react';
import Button from '../components/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulasi pengiriman data
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Kantor Pusat',
      details: ['Jl. Sudirman No. 123', 'Jakarta Selatan, 12190', 'Indonesia']
    },
    {
      icon: '📞',
      title: 'Telepon',
      details: ['+62 21 1234 5678', '+62 812 3456 7890']
    },
    {
      icon: '✉️',
      title: 'Email',
      details: ['info@makinlaris.com', 'support@makinlaris.com']
    },
    {
      icon: '⏰',
      title: 'Jam Operasional',
      details: ['Senin - Jumat: 09:00 - 18:00', 'Sabtu: 09:00 - 13:00', 'Minggu: Tutup']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div style={{
        textAlign: 'center',
        marginBottom: '48px',
        padding: '48px 24px',
        background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
        borderRadius: '20px',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>
          Hubungi Kami
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
          Kami siap membantu Anda 24/7. Jangan ragu untuk menghubungi tim support kami
        </p>
      </div>

      {/* Contact Info Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {contactInfo.map((info, index) => (
          <div key={index} style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '12px',
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>{info.icon}</div>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>{info.title}</h3>
            {info.details.map((detail, idx) => (
              <p key={idx} style={{ color: '#6b7280', marginBottom: '4px', fontSize: '14px' }}>
                {detail}
              </p>
            ))}
          </div>
        ))}
      </div>

      {/* Contact Form & Map */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '32px',
        marginBottom: '48px'
      }}>
        {/* Form */}
        <div style={{
          backgroundColor: 'white',
          padding: '32px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>
            Kirim Pesan
          </h2>
          
          {isSubmitted && (
            <div style={{
              backgroundColor: '#d1fae5',
              color: '#065f46',
              padding: '12px',
              borderRadius: '8px',
              marginBottom: '20px',
              textAlign: 'center'
            }}>
              ✅ Pesan Anda telah terkirim! Kami akan segera merespon.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151'
              }}>
                Nama Lengkap *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none',
                  transition: 'border-color 0.2s'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#f97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151'
              }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#f97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151'
              }}>
                No. Telepon
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#f97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151'
              }}>
                Subjek *
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none'
                }}
              >
                <option value="">Pilih Subjek</option>
                <option value="general">Informasi Umum</option>
                <option value="support">Dukungan Teknis</option>
                <option value="sales">Penjualan & Kerjasama</option>
                <option value="billing">Pembayaran & Tagihan</option>
              </select>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: '500',
                color: '#374151'
              }}>
                Pesan *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'inherit'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#f97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#e5e7eb'}
              />
            </div>

            <Button type="submit" fullWidth>
              📤 Kirim Pesan
            </Button>
          </form>
        </div>

        {/* Map & Social Media */}
        <div>
          {/* Map */}
          <div style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            marginBottom: '24px'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              Lokasi Kami
            </h3>
            <div style={{
              backgroundColor: '#f3f4f6',
              height: '300px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              backgroundImage: 'url(https://via.placeholder.com/600x400?text=Google+Maps+Integration)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}>
              <div style={{
                backgroundColor: 'rgba(0,0,0,0.7)',
                padding: '16px',
                borderRadius: '8px',
                textAlign: 'center',
                color: 'white'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>🗺️</div>
                <p style={{ fontSize: '14px' }}>Jl. Sudirman No. 123</p>
                <p style={{ fontSize: '14px' }}>Jakarta Selatan</p>
              </div>
            </div>
            <Button variant="outline" fullWidth style={{ marginTop: '16px' }}>
              🗺️ Buka di Google Maps
            </Button>
          </div>

          {/* Social Media */}
          <div style={{
            backgroundColor: 'white',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              Ikuti Kami
            </h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px'
            }}>
              {[
                { name: 'Facebook', icon: '📘', color: '#1877f2' },
                { name: 'Instagram', icon: '📷', color: '#e4405f' },
                { name: 'Twitter', icon: '🐦', color: '#1da1f2' },
                { name: 'LinkedIn', icon: '🔗', color: '#0077b5' },
                { name: 'YouTube', icon: '📺', color: '#ff0000' },
                { name: 'TikTok', icon: '🎵', color: '#000000' }
              ].map((social, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  style={{
                    justifyContent: 'flex-start',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  <span style={{ marginRight: '8px' }}>{social.icon}</span>
                  {social.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div style={{
        backgroundColor: '#f9fafb',
        padding: '48px 24px',
        borderRadius: '20px'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
          Pertanyaan Umum (FAQ)
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {[
            {
              q: 'Apakah ada trial gratis?',
              a: 'Ya, kami menyediakan trial gratis selama 14 hari untuk semua paket.'
            },
            {
              q: 'Bagaimana cara migrasi data?',
              a: 'Tim support kami akan membantu proses migrasi data secara gratis.'
            },
            {
              q: 'Apakah support 24/7?',
              a: 'Ya, tim support kami tersedia 24 jam sehari, 7 hari seminggu.'
            },
            {
              q: 'Metode pembayaran apa saja?',
              a: 'Kami menerima transfer bank, kartu kredit, dan pembayaran digital.'
            }
          ].map((faq, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '8px'
            }}>
              <h4 style={{ fontWeight: 'bold', marginBottom: '8px', color: '#f97316' }}>
                ❓ {faq.q}
              </h4>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;