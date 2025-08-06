import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <div className="App">
      <motion.header 
        className="App-header"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="profile-circle"
        >
          <span className="profile-emoji">👨‍💻</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Yusuf Cihan Uzun
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="subtitle"
        >
          Yönetim Bilişim Sistemleri Mezunu | Full Stack Developer
        </motion.p>
      </motion.header>

      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.section className="about" variants={itemVariants}>
          <div className="section-header">
            <span className="section-icon">🎓</span>
            <h2>Hakkımda</h2>
          </div>
          <div className="about-content">
            <motion.div 
              className="about-text"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <p>
                Merhaba! Ben <strong>Yusuf Cihan Uzun</strong>, 23 yaşındayım. 
                Trakya Üniversitesi Yönetim Bilişim Sistemleri bölümünden 
                <strong> 3.23 GPA</strong> ile mezun oldum.
              </p>
              <p>
                Teknoloji ve yazılım geliştirme konularında tutkulu bir geliştiriciyim. 
                Modern web teknolojileri ile kullanıcı dostu ve etkili çözümler üretmeyi seviyorum.
              </p>
            </motion.div>
            <motion.div 
              className="stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <div className="stat-item">
                <span className="stat-number">23</span>
                <span className="stat-label">Yaş</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3.23</span>
                <span className="stat-label">GPA</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">2025</span>
                <span className="stat-label">Mezuniyet</span>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="projects" variants={itemVariants}>
          <div className="section-header">
            <span className="section-icon">🚀</span>
            <h2>Projelerim</h2>
          </div>
          <div className="project-grid">
            <motion.div 
              className="project-card"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="project-icon">
                <span className="project-emoji">💻</span>
              </div>
              <h3>Yemac Sosyal Tarifi Projesi</h3>
              <p>
                Sosyal tarif paylaşım platformu. Kullanıcıların tarif paylaşabileceği, 
                beğenebileceği ve yorumlayabileceği modern bir mobil uygulama.
              </p>
              <div className="project-tech">
                <span className="tech-tag">React</span>
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">MongoDB</span>
              </div>
              <motion.a 
                href="https://yemac.com.tr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="project-link"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Projeyi Görüntüle
              </motion.a>
            </motion.div>
          </div>
        </motion.section>

        <motion.section className="contact" variants={itemVariants}>
          <div className="section-header">
            <span className="section-icon">📧</span>
            <h2>İletişim</h2>
          </div>
          <p>Benimle iletişime geçmek için aşağıdaki kanalları kullanabilirsiniz:</p>
          <motion.div 
            className="contact-links"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <motion.a 
              href="mailto:yusufcihanuzun@gmail.com"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="contact-link email"
            >
              <span className="contact-emoji">📧</span>
              <span>Email</span>
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/yusuf-cihan-uzun-60a620222/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="contact-link linkedin"
            >
              <span className="contact-emoji">💼</span>
              <span>LinkedIn</span>
            </motion.a>
            <motion.a 
              href="https://github.com/yusufcihanuzun"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="contact-link github"
            >
              <span className="contact-emoji">🐙</span>
              <span>GitHub</span>
            </motion.a>
          </motion.div>
        </motion.section>
      </motion.main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <p>&copy; 2024 Yusuf Cihan Uzun. Tüm hakları saklıdır.</p>
      </motion.footer>
    </div>
  );
}

export default App;
