// src/pages/About.js
import React from 'react';
import Button from '../components/Button';

const About = () => {
  const team = [
    {
      name: 'John Doe',
      position: 'CEO & Founder',
      bio: 'Praktisi bisnis dengan pengalaman 15+ tahun di industri retail',
      avatar: '👨‍💼',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Jane Smith',
      position: 'CTO',
      bio: 'Expert dalam pengembangan software POS dan sistem terintegrasi',
      avatar: '👩‍💻',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    },
    {
      name: 'Mike Johnson',
      position: 'Head of Sales',
      bio: 'Berpengalaman membantu ribuan bisnis sukses dengan POS system',
      avatar: '👨‍💼',
      social: {
        linkedin: '#',
        twitter: '#'
      }
    }
  ];

  const milestones = [
    { year: 2020, title: 'Awal Berdiri', description: 'MakinLaris POS didirikan dengan misi membantu UMKM' },
    { year: 2021, title: '1000+ Pengguna', description: 'Dipercaya oleh lebih dari 1000 bisnis di Indonesia' },
    { year: 2022, title: 'Fitur Mobile', description: 'Meluncurkan aplikasi mobile untuk iOS & Android' },
    { year: 2023, title: 'Ekspansi', description: 'Hadir di 25 kota besar di Indonesia' }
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
          Tentang MakinLaris POS
        </h1>
        <p style={{ fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
          Kami berkomitmen untuk memberikan solusi POS terbaik bagi bisnis di Indonesia
        </p>
      </div>

      {/* Vision & Mission */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '32px',
        marginBottom: '48px'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '32px',
          borderRadius: '12px',
          textAlign: 'center',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎯</div>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>Visi</h3>
          <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
            Menjadi platform POS terdepan di Indonesia yang membantu UMKM go digital dan meningkatkan efisiensi bisnis.
          </p>
        </div>
        <div style={{
          backgroundColor: 'white',
          padding: '32px',
          borderRadius: '12px',
          textAlign: 'center',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💡</div>
          <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>Misi</h3>
          <p style={{ color: '#6b7280', lineHeight: '1.6', textAlign: 'left' }}>
            • Menyediakan software POS yang mudah digunakan dan terjangkau<br />
            • Memberikan fitur inovatif untuk mendukung pertumbuhan bisnis<br />
            • Memberikan customer support terbaik 24/7
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        marginBottom: '48px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '40px',
          alignItems: 'center'
        }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '16px' }}>
              Cerita Kami
            </h2>
            <p style={{ color: '#6b7280', lineHeight: '1.8', marginBottom: '16px' }}>
              Berawal dari keprihatinan melihat banyak UMKM di Indonesia yang masih menggunakan sistem manual 
              dalam mengelola bisnis mereka, kami terinspirasi untuk menciptakan solusi POS yang sederhana, 
              terjangkau, dan powerful.
            </p>
            <p style={{ color: '#6b7280', lineHeight: '1.8', marginBottom: '16px' }}>
              Sejak berdiri pada tahun 2020, MakinLaris POS telah membantu ribuan bisnis di berbagai industri 
              untuk bertransformasi digital dan meningkatkan efisiensi operasional mereka.
            </p>
            <p style={{ color: '#6b7280', lineHeight: '1.8' }}>
              Kami percaya bahwa teknologi harus accessible untuk semua orang, dan itulah mengapa kami terus 
              berinovasi untuk memberikan yang terbaik bagi pelanggan kami.
            </p>
          </div>
          <div style={{
            backgroundColor: '#fef2e8',
            padding: '40px',
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '80px', marginBottom: '16px' }}>📈</div>
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>1,000+</h3>
            <p style={{ color: '#6b7280' }}>Business Partners</p>
            <div style={{ fontSize: '48px', marginTop: '32px', marginBottom: '16px' }}>⭐ 4.9</div>
            <p style={{ color: '#6b7280' }}>Rating dari 500+ ulasan</p>
          </div>
        </div>
      </div>

      {/* Milestones */}
      <div style={{ marginBottom: '48px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
          Perjalanan Kami
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '24px'
        }}>
          {milestones.map((item, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '24px',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              borderTop: `4px solid #f97316`
            }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#f97316', marginBottom: '12px' }}>
                {item.year}
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>{item.title}</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div style={{
        backgroundColor: '#f9fafb',
        padding: '48px 24px',
        borderRadius: '20px',
        marginBottom: '48px'
      }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px' }}>
          Tim Kami
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px'
        }}>
          {team.map((member, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '32px',
              borderRadius: '12px',
              textAlign: 'center',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                width: '100px',
                height: '100px',
                backgroundColor: '#fef2e8',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '48px',
                margin: '0 auto 16px'
              }}>
                {member.avatar}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '4px' }}>{member.name}</h3>
              <p style={{ color: '#f97316', marginBottom: '12px' }}>{member.position}</p>
              <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '16px' }}>{member.bio}</p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <Button variant="ghost" size="small">🔗 LinkedIn</Button>
                <Button variant="ghost" size="small">🐦 Twitter</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values Section */}
      <div>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', textAlign: 'center', marginBottom: '32px' }}>
          Nilai-nilai Kami
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px'
        }}>
          {[
            { icon: '🎯', title: 'Inovasi', desc: 'Selalu berinovasi untuk solusi terbaik' },
            { icon: '🤝', title: 'Integritas', desc: 'Jujur dan transparan dalam setiap tindakan' },
            { icon: '⭐', title: 'Kualitas', desc: 'Komitmen pada kualitas terbaik' },
            { icon: '💚', title: 'Peduli', desc: 'Mendukung pertumbuhan UMKM Indonesia' }
          ].map((value, index) => (
            <div key={index} style={{
              textAlign: 'center',
              padding: '24px'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>{value.icon}</div>
              <h3 style={{ fontWeight: 'bold', marginBottom: '8px' }}>{value.title}</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;