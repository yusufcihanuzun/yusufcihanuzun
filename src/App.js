import React, { useState } from 'react';
import './App.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="App">
      {/* Mobile Menu Toggle */}
      <button 
        className="menu-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">YC</div>
            <div className="logo-text">Yusuf Cihan</div>
          </div>
          <div className="status-indicator">
            <div className="status-dot"></div>
            <span>İş için müsait</span>
          </div>
        </div>

        <nav className="nav-menu">
          <ul>
            <li className="nav-item">
              <a href="#home" className="nav-link active">
                <span className="nav-icon">🏠</span>
                <span>Ana Sayfa</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">
                <span className="nav-icon">👨‍💻</span>
                <span>Hakkımda</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#projects" className="nav-link">
                <span className="nav-icon">🚀</span>
                <span>Projelerim</span>
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">
                <span className="nav-icon">📧</span>
                <span>İletişim</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <div className="social-links">
            <a href="mailto:yusufcihanuzun@gmail.com" className="social-link">
              📧
            </a>
            <a href="https://www.linkedin.com/in/yusuf-cihan-uzun-60a620222/" className="social-link" target="_blank" rel="noopener noreferrer">
              💼
            </a>
            <a href="https://yemac.com.tr" className="social-link" target="_blank" rel="noopener noreferrer">
              🍽️
            </a>
          </div>
          <div className="copyright">
            © 2024 Yusuf Cihan Uzun
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="hero-badge">
              <span>👋</span>
              <span>Merhaba, ben</span>
            </div>
            <h1>Yusuf Cihan Uzun</h1>
            <p className="hero-subtitle">
              Yönetim Bilişim Sistemleri Öğrencisi & Mobil Uygulama Geliştiricisi
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Projelerimi Gör
                <span>→</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                İletişime Geç
                <span>📧</span>
              </a>
            </div>
          </div>
          <div className="hero-visual"></div>
        </section>

        {/* About Section */}
        <section id="about" className="content-section">
          <div className="section-header">
            <span className="section-number">01.</span>
            <h2 className="section-title">Hakkımda</h2>
            <div className="section-line"></div>
          </div>
          
          <div className="about-grid">
            <div className="about-text">
              <p>
                <strong>23 yaşında</strong> bir Yönetim Bilişim Sistemleri öğrencisiyim ve 
                <span className="highlight"> Trakya Üniversitesi</span>'nde eğitim alıyorum. 
                Yenilikçi dijital çözümler yaratma konusunda tutkulu biriyim.
              </p>
              <p>
                Şu anda <strong>3.23 GPA</strong> ile eğitimimi sürdürüyor ve 
                <span className="highlight"> 2025</span> yılında mezun olmayı planlıyorum. 
                Ana odak noktam mobil uygulama geliştirme ve kullanıcı odaklı dijital deneyimler yaratmak.
              </p>
              <p>
                <span className="highlight">Yemac</span> adlı sosyal tarif paylaşım mobil uygulamasının 
                yaratıcısıyım. Bu uygulama yemek tutkunlarını bir araya getiriyor ve yeni mutfak 
                deneyimleri keşfetmelerine yardımcı oluyor.
              </p>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-value">23</span>
                <span className="stat-label">Yaş</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">3.23</span>
                <span className="stat-label">GPA</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">2025</span>
                <span className="stat-label">Mezuniyet</span>
              </div>
              <div className="stat-card">
                <span className="stat-value">1</span>
                <span className="stat-label">Ana Proje</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="content-section">
          <div className="section-header">
            <span className="section-number">02.</span>
            <h2 className="section-title">Öne Çıkan Proje</h2>
            <div className="section-line"></div>
          </div>
          
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-header">
                <div className="project-meta">
                  <span className="project-type">Mobil Uygulama</span>
                  <span className="project-status">Canlı</span>
                </div>
                <h3 className="project-title">Yemac - Sosyal Tarif Platformu</h3>
                <p className="project-description">
                  Yemek tutkunlarını bir araya getiren kapsamlı bir mobil uygulama. 
                  Kullanıcılar favori tariflerini paylaşabilir, yeni yemekler keşfedebilir 
                  ve canlı bir sosyal ortamda diğer yemek severleriyle bağlantı kurabilir.
                </p>
              </div>
              <div className="project-footer">
                <div className="tech-stack">
                  <span className="tech-tag">Mobil</span>
                  <span className="tech-tag">Sosyal</span>
                  <span className="tech-tag">Tarifler</span>
                </div>
                <a href="https://yemac.com.tr" className="project-link" target="_blank" rel="noopener noreferrer">
                  Siteyi Ziyaret Et
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="content-section">
          <div className="section-header">
            <span className="section-number">03.</span>
            <h2 className="section-title">İletişime Geç</h2>
            <div className="section-line"></div>
          </div>
          
          <div className="contact-grid">
            <div className="contact-info">
              <h3>Bağlantı Kuralım</h3>
              
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h4>E-posta</h4>
                  <p>yusufcihanuzun@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">💼</div>
                <div className="contact-details">
                  <h4>LinkedIn</h4>
                  <p>Profesyonel olarak bağlantı kur</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">🎓</div>
                <div className="contact-details">
                  <h4>Üniversite</h4>
                  <p>Trakya Üniversitesi</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">🚀</div>
                <div className="contact-details">
                  <h4>Durum</h4>
                  <p>Fırsatlar için müsait</p>
                </div>
              </div>
            </div>
            
            <div className="contact-form">
              <form>
                <div className="form-group">
                  <label htmlFor="name">İsim</label>
                  <input type="text" id="name" name="name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">E-posta</label>
                  <input type="email" id="email" name="email" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Mesaj</label>
                  <textarea id="message" name="message" required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary">
                  Mesaj Gönder
                  <span>→</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App; 