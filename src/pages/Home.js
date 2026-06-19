// src/pages/Home.js
import React, { useState, useEffect, useRef } from 'react';
import Button from '../components/Button';

const Home = () => {
  const [stats, setStats] = useState({
    transaksi: 0,
    pelanggan: 0,
    produk: 0,
    pendapatan: 0
  });
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  // Animasi stat counter
  useEffect(() => {
    const targetStats = {
      transaksi: 1234,
      pelanggan: 5678,
      produk: 234,
      pendapatan: 125000000
    };

    const duration = 2000;
    const startTime = Date.now();

    const animateStats = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOut = (t) => 1 - Math.pow(1 - t, 3);
      const easedProgress = easeOut(progress);

      setStats({
        transaksi: Math.floor(targetStats.transaksi * easedProgress),
        pelanggan: Math.floor(targetStats.pelanggan * easedProgress),
        produk: Math.floor(targetStats.produk * easedProgress),
        pendapatan: Math.floor(targetStats.pendapatan * easedProgress)
      });

      if (progress < 1) {
        requestAnimationFrame(animateStats);
      }
    };

    animateStats();
  }, []);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('features-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(number);
  };

  const features = [
    {
      icon: '⚡',
      title: 'Proses Super Cepat',
      description: 'Transaksi selesai dalam hitungan detik dengan antarmuka yang responsif',
      color: '#f97316',
      gradient: 'linear-gradient(135deg, #f97316, #ea580c)'
    },
    {
      icon: '📊',
      title: 'Analitik Real-time',
      description: 'Pantau performa bisnis Anda secara langsung dengan dashboard interaktif',
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)'
    },
    {
      icon: '🔒',
      title: 'Keamanan Enterprise',
      description: 'Data bisnis Anda dilindungi dengan enkripsi dan sistem keamanan berlapis',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      icon: '💳',
      title: 'Multi Payment Gateway',
      description: 'Terima pembayaran dari berbagai metode: Tunai, QRIS, E-Wallet, Transfer',
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      icon: '📱',
      title: 'Mobile-First Design',
      description: 'Akses dari mana saja via smartphone, tablet, atau desktop dengan pengalaman optimal',
      color: '#ec4899',
      gradient: 'linear-gradient(135deg, #ec4899, #db2777)'
    },
    {
      icon: '🎯',
      title: 'Smart Inventory',
      description: 'Manajemen stok otomatis dengan notifikasi stok menipis dan prediksi permintaan',
      color: '#14b8a6',
      gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)'
    }
  ];

  const testimonials = [
    {
      name: 'Budi Santoso',
      role: 'Pemilik Toko Sembako',
      text: 'Sejak menggunakan MakinLaris POS, omset saya naik 40%! Laporan keuangan jadi lebih rapi dan mudah dipahami.',
      rating: 5,
      avatar: '👨',
      company: 'Toko Sembako Jaya'
    },
    {
      name: 'Siti Nurhaliza',
      role: 'Owner Cafe',
      text: 'Fitur manajemen stok sangat membantu. Saya tidak pernah kehabisan bahan baku lagi karena ada notifikasi otomatis.',
      rating: 5,
      avatar: '👩',
      company: 'Cafe Indah'
    },
    {
      name: 'Ahmad Fauzi',
      role: 'Distributor',
      text: 'Sistem yang sangat powerful tapi mudah digunakan. Tim support juga responsif dan solutif. Highly recommended!',
      rating: 5,
      avatar: '👨',
      company: 'Distributor Makmur'
    }
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Rp 99.000',
      period: '/bulan',
      description: 'Cocok untuk usaha kecil yang baru mulai',
      features: ['1 User', '100 Transaksi/bulan', 'Laporan Dasar', 'Support Email'],
      popular: false,
      icon: '🌱'
    },
    {
      name: 'Business',
      price: 'Rp 299.000',
      period: '/bulan',
      description: 'Untuk bisnis yang sedang berkembang',
      features: ['5 User', '500 Transaksi/bulan', 'Laporan Lengkap', 'Support 24/7', 'Integrasi API'],
      popular: true,
      icon: '🚀'
    },
    {
      name: 'Enterprise',
      price: 'Rp 599.000',
      period: '/bulan',
      description: 'Untuk perusahaan besar dengan kebutuhan kompleks',
      features: ['Unlimited User', 'Transaksi Tak Terbatas', 'Analitik Lanjutan', 'Dedicated Support', 'Custom Integration'],
      popular: false,
      icon: '🏢'
    }
  ];

  const blogPosts = [
    {
      title: '5 Tips Meningkatkan Omset dengan Sistem POS',
      excerpt: 'Pelajari bagaimana sistem POS modern dapat membantu meningkatkan pendapatan bisnis Anda hingga 50%',
      date: '15 Des 2023',
      readTime: '5 min read',
      category: 'Tips Bisnis',
      image: '📈'
    },
    {
      title: 'Transformasi Digital UMKM di Era 2024',
      excerpt: 'Mengapa UMKM harus beralih ke sistem digital untuk bertahan dan berkembang di era modern',
      date: '10 Des 2023',
      readTime: '7 min read',
      category: 'Digitalisasi',
      image: '💻'
    },
    {
      title: 'Cara Efektif Mengelola Stok Barang',
      excerpt: 'Teknik manajemen stok yang terbukti efektif untuk mengurangi kerugian dan meningkatkan efisiensi',
      date: '5 Des 2023',
      readTime: '4 min read',
      category: 'Manajemen',
      image: '📦'
    }
  ];

  return (
    <div style={{
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
    }}>
      
      {/* ===== HERO SECTION ===== */}
      <div ref={heroRef} style={{
        position: 'relative',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
        padding: '80px 24px 120px',
        overflow: 'hidden',
      }}>
        {/* Animated Background Particles */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '4px',
                height: '4px',
                backgroundColor: 'rgba(249, 115, 22, 0.3)',
                borderRadius: '50%',
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 10}s infinite ease-in-out`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Gradient Orbs */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'pulse 4s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
          borderRadius: '50%',
          animation: 'pulse 6s ease-in-out infinite',
          animationDelay: '2s',
        }} />

        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
        }}>
          {/* Left Content */}
          <div>
            <div style={{
              display: 'inline-block',
              backgroundColor: 'rgba(249, 115, 22, 0.15)',
              padding: '6px 16px',
              borderRadius: '20px',
              color: '#f97316',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '24px',
              border: '1px solid rgba(249, 115, 22, 0.2)',
            }}>
              🚀 #1 POS System di Indonesia
            </div>
            
            <h1 style={{
              fontSize: '56px',
              fontWeight: '800',
              color: 'white',
              lineHeight: '1.1',
              marginBottom: '24px',
            }}>
              Tingkatkan 
              <span style={{
                background: 'linear-gradient(135deg, #f97316, #fb923c, #f97316)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradientShift 3s ease-in-out infinite',
                display: 'inline-block',
              }}>
                {' '}Efisiensi
              </span>
              <br />
              Bisnis Anda
            </h1>
            
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              lineHeight: '1.8',
              marginBottom: '32px',
              maxWidth: '500px',
            }}>
              Solusi POS modern dengan fitur lengkap untuk mengelola 
              transaksi, stok, dan laporan keuangan dalam satu platform terintegrasi.
            </p>

            <div style={{
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
            }}>
              <button style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #f97316, #ea580c)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 4px 20px rgba(249, 115, 22, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(249, 115, 22, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(249, 115, 22, 0.3)';
              }}>
                🚀 Mulai Sekarang
              </button>
              <button style={{
                padding: '14px 32px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                ▶️ Lihat Demo
              </button>
            </div>

            {/* Trust Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginTop: '32px',
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: '#fbbf24', fontSize: '18px' }}>★</span>
                ))}
              </div>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                <strong style={{ color: 'white' }}>500+</strong> bisnis percaya
              </span>
              <span style={{ color: '#475569' }}>•</span>
              <span style={{ color: '#94a3b8', fontSize: '14px' }}>
                💯 <strong style={{ color: 'white' }}>100%</strong> kepuasan
              </span>
            </div>
          </div>

          {/* Right Content - Interactive Dashboard Preview */}
          <div style={{
            position: 'relative',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
            }}>
              {/* Dashboard Mockup */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
                marginBottom: '16px',
              }}>
                <div style={{
                  background: 'rgba(255,255,255,0.05)',
                  padding: '16px',
                  borderRadius: '12px',
                }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>
                    Total Penjualan
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>
                    {formatRupiah(125000000)}
                  </div>
                  <div style={{ fontSize: '12px', color: '#10b981' }}>↑ 23.5%</div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.05)',
                  padding: '16px',
                  borderRadius: '12px',
                }}>
                  <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '4px' }}>
                    Total Transaksi
                  </div>
                  <div style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>
                    1,234
                  </div>
                  <div style={{ fontSize: '12px', color: '#10b981' }}>↑ 15.2%</div>
                </div>
              </div>
              
              {/* Chart Placeholder */}
              <div style={{
                background: 'rgba(255,255,255,0.05)',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '12px',
              }}>
                <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '12px' }}>
                  Grafik Penjualan
                </div>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '8px',
                  height: '80px',
                }}>
                  {[65, 80, 45, 90, 70, 85, 95].map((height, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${height}%`,
                        background: `linear-gradient(180deg, #f97316, #ea580c)`,
                        borderRadius: '4px 4px 0 0',
                        animation: `chartGrow 1s ease-out ${i * 0.1}s forwards`,
                        transform: 'scaleY(0)',
                        transformOrigin: 'bottom',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Activity */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: 'rgba(16, 185, 129, 0.1)',
                borderRadius: '12px',
              }}>
                <span style={{ fontSize: '20px' }}>🟢</span>
                <div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                    Transaksi terakhir
                  </div>
                  <div style={{ fontSize: '14px', color: 'white', fontWeight: '500' }}>
                    Pembelian: 3 item • Rp 245.000
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Badges */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '24px',
          backgroundColor: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(20px)',
          padding: '16px 32px',
          borderRadius: '16px',
          border: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>⭐</span>
            <span style={{ color: 'white', fontSize: '14px' }}>4.9/5 Rating</span>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🏆</span>
            <span style={{ color: 'white', fontSize: '14px' }}>Best POS 2023</span>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🔒</span>
            <span style={{ color: 'white', fontSize: '14px' }}>ISO 27001</span>
          </div>
        </div>
      </div>

      {/* ===== STATS SECTION ===== */}
      <div style={{
        maxWidth: '1280px',
        margin: '-60px auto 60px',
        padding: '0 24px',
        position: 'relative',
        zIndex: 3,
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
        }}>
          {[
            { icon: '🛒', label: 'Total Transaksi', value: stats.transaksi, color: '#f97316' },
            { icon: '👥', label: 'Pelanggan Aktif', value: stats.pelanggan, color: '#3b82f6' },
            { icon: '📦', label: 'Produk Terjual', value: stats.produk, color: '#10b981' },
            { icon: '💰', label: 'Pendapatan', value: formatRupiah(stats.pendapatan), color: '#8b5cf6' },
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                padding: '24px',
                borderRadius: '16px',
                textAlign: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                transition: 'all 0.3s',
                border: '1px solid #f1f5f9',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = stat.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
                e.currentTarget.style.borderColor = '#f1f5f9';
              }}
            >
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>{stat.icon}</div>
              <div style={{
                fontSize: '28px',
                fontWeight: 'bold',
                color: stat.color,
                marginBottom: '4px',
              }}>
                {stat.value}
              </div>
              <div style={{ color: '#64748b', fontSize: '14px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== FEATURES SECTION ===== */}
      <div id="features-section" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px 60px',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <span style={{
            display: 'inline-block',
            padding: '6px 16px',
            backgroundColor: 'rgba(249, 115, 22, 0.1)',
            color: '#f97316',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '16px',
          }}>
            ✨ Fitur Unggulan
          </span>
          <h2 style={{
            fontSize: '40px',
            fontWeight: '800',
            color: '#0f172a',
            marginBottom: '16px',
          }}>
            Semua yang Anda Butuhkan
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#64748b',
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            Didesain untuk membantu bisnis Anda berkembang dengan teknologi terkini
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '24px',
        }}>
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                backgroundColor: 'white',
                padding: '32px',
                borderRadius: '16px',
                border: '1px solid #f1f5f9',
                transition: 'all 0.4s',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${index * 100}ms`,
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)';
                e.currentTarget.style.borderColor = feature.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#f1f5f9';
              }}
            >
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: feature.gradient,
              }} />
              <div style={{
                fontSize: '48px',
                marginBottom: '16px',
                display: 'inline-block',
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#0f172a',
                marginBottom: '8px',
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#64748b',
                lineHeight: '1.7',
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <div style={{
        backgroundColor: '#0f172a',
        padding: '60px 24px',
        marginBottom: '60px',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '48px',
          }}>
            <span style={{
              display: 'inline-block',
              padding: '6px 16px',
              backgroundColor: 'rgba(249, 115, 22, 0.15)',
              color: '#f97316',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '16px',
            }}>
              💬 Testimoni
            </span>
            <h2 style={{
              fontSize: '40px',
              fontWeight: '800',
              color: 'white',
              marginBottom: '16px',
            }}>
              Apa Kata Pengguna Kami?
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              maxWidth: '600px',
              margin: '0 auto',
            }}>
              Ribuan bisnis telah merasakan manfaatnya
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: '#1e293b',
                  padding: '32px',
                  borderRadius: '16px',
                  border: '1px solid #334155',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = '#f97316';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(249, 115, 22, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#334155';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '16px',
                }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f97316, #ea580c)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                  }}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div style={{ color: 'white', fontWeight: '600' }}>
                      {testimonial.name}
                    </div>
                    <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                      {testimonial.role}
                    </div>
                    <div style={{ fontSize: '12px', color: '#f97316' }}>
                      {testimonial.company}
                    </div>
                  </div>
                </div>
                <p style={{
                  color: '#cbd5e1',
                  lineHeight: '1.7',
                  marginBottom: '16px',
                  fontSize: '15px',
                }}>
                  "{testimonial.text}"
                </p>
                <div style={{ color: '#fbbf24', fontSize: '16px' }}>
                  {'★'.repeat(testimonial.rating)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== PRICING SECTION ===== */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0 24px 60px',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <span style={{
            display: 'inline-block',
            padding: '6px 16px',
            backgroundColor: 'rgba(249, 115, 22, 0.1)',
            color: '#f97316',
            borderRadius: '20px',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '16px',
          }}>
            💰 Harga
          </span>
          <h2 style={{
            fontSize: '40px',
            fontWeight: '800',
            color: '#0f172a',
            marginBottom: '16px',
          }}>
            Pilih Paket yang Tepat
          </h2>
          <p style={{
            fontSize: '18px',
            color: '#64748b',
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            Mulai dari yang kecil, berkembang bersama kami
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
          alignItems: 'center',
        }}>
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              style={{
                backgroundColor: plan.popular ? 'white' : '#f8fafc',
                padding: '32px',
                borderRadius: '16px',
                border: plan.popular ? '2px solid #f97316' : '1px solid #e2e8f0',
                position: 'relative',
                transition: 'all 0.3s',
                transform: plan.popular ? 'scale(1.02)' : 'scale(1)',
                boxShadow: plan.popular ? '0 8px 30px rgba(249, 115, 22, 0.15)' : 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = `scale(${plan.popular ? 1.04 : 1.02})`;
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `scale(${plan.popular ? 1.02 : 1})`;
                e.currentTarget.style.boxShadow = plan.popular ? '0 8px 30px rgba(249, 115, 22, 0.15)' : 'none';
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '20px',
                  background: 'linear-gradient(135deg, #f97316, #ea580c)',
                  color: 'white',
                  padding: '4px 16px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                }}>
                  🔥 POPULER
                </div>
              )}
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>{plan.icon}</div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '700',
                color: '#0f172a',
                marginBottom: '4px',
              }}>
                {plan.name}
              </h3>
              <div style={{
                fontSize: '36px',
                fontWeight: '800',
                color: plan.popular ? '#f97316' : '#0f172a',
                marginBottom: '4px',
              }}>
                {plan.price}
                <span style={{
                  fontSize: '16px',
                  fontWeight: '400',
                  color: '#64748b',
                }}>
                  {plan.period}
                </span>
              </div>
              <p style={{
                color: '#64748b',
                marginBottom: '24px',
                fontSize: '14px',
              }}>
                {plan.description}
              </p>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                marginBottom: '24px',
              }}>
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    style={{
                      padding: '8px 0',
                      color: '#475569',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      borderBottom: idx < plan.features.length - 1 ? '1px solid #f1f5f9' : 'none',
                    }}
                  >
                    <span style={{ color: '#10b981' }}>✅</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button style={{
                width: '100%',
                padding: '14px',
                background: plan.popular
                  ? 'linear-gradient(135deg, #f97316, #ea580c)'
                  : 'transparent',
                color: plan.popular ? 'white' : '#f97316',
                border: plan.popular ? 'none' : '2px solid #f97316',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(249, 115, 22, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                {plan.popular ? '🚀 Mulai Sekarang' : 'Pilih Paket'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ===== BLOG SECTION ===== */}
      <div style={{
        backgroundColor: '#f8fafc',
        padding: '60px 24px',
        marginBottom: '60px',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div>
              <span style={{
                display: 'inline-block',
                padding: '6px 16px',
                backgroundColor: 'rgba(249, 115, 22, 0.1)',
                color: '#f97316',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '500',
                marginBottom: '12px',
              }}>
                📝 Blog
              </span>
              <h2 style={{
                fontSize: '32px',
                fontWeight: '800',
                color: '#0f172a',
              }}>
                Artikel Terbaru
              </h2>
            </div>
            <button style={{
              padding: '10px 24px',
              backgroundColor: 'white',
              color: '#f97316',
              border: '2px solid #f97316',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '600',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f97316';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.color = '#f97316';
            }}>
              Lihat Semua →
            </button>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {blogPosts.map((post, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: 'white',
                  padding: '24px',
                  borderRadius: '16px',
                  border: '1px solid #e2e8f0',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
                  e.currentTarget.style.borderColor = '#f97316';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }}
              >
                <div style={{
                  fontSize: '48px',
                  marginBottom: '16px',
                }}>
                  {post.image}
                </div>
                <div style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                }}>
                  <span style={{
                    padding: '2px 12px',
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    color: '#f97316',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                  }}>
                    {post.category}
                  </span>
                  <span style={{
                    color: '#94a3b8',
                    fontSize: '12px',
                  }}>
                    {post.date}
                  </span>
                  <span style={{
                    color: '#94a3b8',
                    fontSize: '12px',
                  }}>
                    • {post.readTime}
                  </span>
                </div>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: '#0f172a',
                  marginBottom: '8px',
                }}>
                  {post.title}
                </h3>
                <p style={{
                  color: '#64748b',
                  fontSize: '14px',
                  lineHeight: '1.6',
                }}>
                  {post.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== CTA SECTION ===== */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto 60px',
        padding: '0 24px',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          padding: '60px 40px',
          borderRadius: '24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Background decoration */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-40%',
            left: '-20%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
            borderRadius: '50%',
          }} />

          <div style={{ position: 'relative', zIndex: 2 }}>
            <span style={{
              fontSize: '48px',
              display: 'block',
              marginBottom: '16px',
            }}>
              🚀
            </span>
            <h2 style={{
              fontSize: '36px',
              fontWeight: '800',
              color: 'white',
              marginBottom: '16px',
            }}>
              Siap Meningkatkan Bisnis Anda?
            </h2>
            <p style={{
              fontSize: '18px',
              color: '#94a3b8',
              maxWidth: '500px',
              margin: '0 auto 32px',
            }}>
              Bergabunglah dengan 500+ bisnis yang telah mempercayakan 
              manajemen mereka pada MakinLaris POS
            </p>
            <div style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <button style={{
                padding: '16px 40px',
                background: 'linear-gradient(135deg, #f97316, #ea580c)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s',
                boxShadow: '0 4px 20px rgba(249, 115, 22, 0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(249, 115, 22, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(249, 115, 22, 0.3)';
              }}>
                🎯 Mulai Sekarang
              </button>
              <button style={{
                padding: '16px 40px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.3s',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                💬 Konsultasi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) scale(1.5);
            opacity: 0.6;
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes chartGrow {
          from {
            transform: scaleY(0);
          }
          to {
            transform: scaleY(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;