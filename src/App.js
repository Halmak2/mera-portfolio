import React, { useState, useEffect } from 'react';
import { db, auth } from './firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  X, Award, Mail, Phone, ExternalLink, ChevronRight, Zap, Code2, ShieldCheck, Sparkles, Globe
} from 'lucide-react';
import Admin from './Admin';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [selected, setSelected] = useState(null);
  const [user, setUser] = useState(null);
  const [view, setView] = useState('home');

  // Page Scroll Progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    // Monitor Auth Status for Admin Access
    onAuthStateChanged(auth, u => setUser(u));
    
    // Live Firestore Subscription
    const q = query(collection(db, "projects"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Safe Link Redirector
  const handleLaunch = (url) => {
    const validUrl = url.startsWith('http') ? url : `https://${url}`;
    window.open(validUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="App">
      <motion.div className="progress-bar" style={{ scaleX }} />
      
      <AnimatePresence mode="wait">
        {view === 'admin' ? (
          <motion.div key="admin" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
            <nav className="admin-exit-nav">
              <button onClick={() => setView('home')} className="exit-btn">
                <X size={20}/> Close Management
              </button>
            </nav>
            <Admin user={user} projects={projects} />
          </motion.div>
        ) : (
          <motion.main key="home" initial={{opacity:0}} animate={{opacity:1}}>
            
            {/* --- PREMIUM HERO SECTION --- */}
            <header className="hero-section">
              <div className="hero-glow-effect"></div>
              <div className="hero-content">
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0 }} 
                  animate={{ scale: 1, opacity: 1 }}
                  className="brand-box"
                >
                  <div className="main-logo">M.</div>
                  <h1 className="brand-text">M£RA<span>.DEV</span></h1>
                </motion.div>

                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="hero-h2"
                >
                  Architecting High-Performance <br/>Digital Applications.
                </motion.h2>

                <motion.p className="hero-p">
                  An <strong>Agile Development Collective</strong> founded in Dec 2025. 
                  We integrate front-end artistry with back-end precision, delivering fast, 
                  reliable, and secure software solutions worldwide.
                </motion.p>

                <div className="founder-badge">
                  <div className="avatar-mini">MU</div>
                  <span>
                    <strong>Muhammad Usman Mera</strong> • Co-Founder • Computer Science, Al-Qalam University
                  </span>
                </div>

                <div className="hero-actions">
                  <a href="mailto:MERA.DEV@outlook.com" className="btn-main primary">
                    Contact The Group <Sparkles size={16}/>
                  </a>
                  <a href="tel:+2349072810710" className="btn-main outline">
                    <Phone size={16}/> +234 907 281 0710
                  </a>
                </div>
              </div>
            </header>

            {/* --- BENTO SERVICE RIBBON --- */}
            <section className="bento-ribbon">
              <div className="bento-container">
                <div className="bento-tile"><Zap size={18}/> Agile Method</div>
                <div className="bento-tile"><Code2 size={18}/> Full-Stack Logic</div>
                <div className="bento-tile"><ShieldCheck size={18}/> Secure & Scalable</div>
                <div className="bento-tile active"><Globe size={18}/> 24/7 Availability</div>
              </div>
            </section>

            {/* --- PORTFOLIO GRID --- */}
            <section className="work-grid-section">
              <div className="container">
                <div className="work-header">
                  <span className="accent-label">PORTFOLIO</span>
                  <h2>Projects developed in a short period of time</h2>
                </div>

                <div className="modern-grid">
                  {projects.map((p, i) => (
                    <motion.div 
                      key={p.id} 
                      className="project-card-premium"
                      whileHover={{ y: -8 }}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => setSelected(p)}
                    >
                      <div className="card-visual-wrapper">
                        <img src={p.imageUrl} alt={p.name} />
                        <div className="card-hover-overlay">
                          <span className="expand-btn">View Specification</span>
                        </div>
                        <div className="card-tag-float">{p.tag}</div>
                      </div>
                      <div className="card-details-wrapper">
                        <h3>{p.name}</h3>
                        <div className="card-link-row">
                          Explore Engineering <ChevronRight size={14} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* --- THE GHOST FOOTER --- */}
            <footer className="ghost-footer">
              <div className="footer-line"></div>
              <div className="footer-info">
                <p>Katsina State, Nigeria • Al-Qalam University</p>
                {/* Hidden Portal: Click this text to open Admin Console */}
                <button 
                  className="secret-portal-btn" 
                  onClick={() => setView('admin')}
                >
                  DEVELOPED BY M£RA.DEV
                </button>
                <p className="copyright-text">© 2026 MUHAMMAD USMAN MERA. ALL RIGHTS RESERVED.</p>
              </div>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      {/* --- SPLIT-VIEW PREMIUM MODAL --- */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            className="modal-overlay" 
            initial={{opacity:0}} 
            animate={{opacity:1}} 
            exit={{opacity:0}} 
            onClick={() => setSelected(null)}
          >
            <motion.div 
              className="split-modal-container"
              initial={{ scale: 0.9, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 40, opacity: 0 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close-icon" onClick={() => setSelected(null)}>
                <X size={24} />
              </button>
              
              <div className="split-layout">
                {/* Visual Engineering Side (Left) */}
                <div className="layout-image">
                  <img src={selected.imageUrl} alt={selected.name} />
                  <div className="image-overlay-gradient"></div>
                </div>
                
                {/* Information Logic Side (Right) */}
                <div className="layout-info">
                  <div className="info-top">
                    <span className="info-category">{selected.tag}</span>
                    <h2 className="info-title">{selected.name}</h2>
                    <div className="info-description-box">
                      <p>{selected.description}</p>
                    </div>
                  </div>
                  
                  <button 
                    className="launch-deployment-btn"
                    onClick={() => handleLaunch(selected.link)}
                  >
                    Open Live Deployment <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;