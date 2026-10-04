import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight, Download, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      {/* Background elements */}
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
      </div>

      <div className="container hero-content">
        {/* Badge */}
        <motion.div {...fadeUp(0.1)} className="hero-badge">
          <span className="hero-badge-dot" />
          <span>Disponible pour un stage / alternance</span>
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.2)} className="hero-name">
          <span className="hero-name-accent">Walid</span>
          <br />
          Bensghir
        </motion.h1>

        {/* Title */}
        <motion.p {...fadeUp(0.3)} className="hero-title">
          <span className="hero-title-prefix">&gt; </span>
          {personalInfo.title}
        </motion.p>

        {/* Description */}
        <motion.p {...fadeUp(0.4)} className="hero-desc">
          {personalInfo.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.5)} className="hero-cta">
          <button
            className="btn btn-primary"
            onClick={() => scrollTo('projects')}
            id="hero-btn-projects"
          >
            Voir mes projets <ChevronRight size={16} />
          </button>

          <button
            className="btn btn-outline"
            onClick={() => scrollTo('contact')}
            id="hero-btn-contact"
          >
            Me contacter <Mail size={16} />
          </button>

          {/* CV download — disabled until file is provided */}
          {personalInfo.cvPath ? (
            <a
              href={personalInfo.cvPath}
              download
              className="btn btn-ghost"
              id="hero-btn-cv"
            >
              <Download size={16} /> Télécharger mon CV
            </a>
          ) : (
            <button
              className="btn btn-ghost"
              disabled
              title="CV bientôt disponible"
              style={{ opacity: 0.5, cursor: 'not-allowed' }}
              id="hero-btn-cv"
            >
              <Download size={16} /> CV bientôt disponible
            </button>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div {...fadeUp(0.6)} className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-number">2+</span>
            <span className="hero-stat-label">Années de formation</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">14+</span>
            <span className="hero-stat-label">Technologies maîtrisées</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-number">1</span>
            <span className="hero-stat-label">Stage professionnel</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll" aria-hidden="true">
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em' }}>SCROLL</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
}
