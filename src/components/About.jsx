import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { MapPin, Mail, Phone, GraduationCap } from 'lucide-react';
import { personalInfo, aboutText } from '../data/portfolioData';

// Inline LinkedIn SVG (lucide-react does not export a LinkedIn icon)
function LinkedinIcon({ size = 15 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function About() {
  const { ref, inView } = useInView(0.15);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
  };

  const paragraphs = aboutText.split('\n\n').filter(Boolean);

  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className="section-header">
            <motion.span variants={itemVariants} className="section-label">
              À propos de moi
            </motion.span>
            <motion.h2 variants={itemVariants} className="section-title">
              Qui suis-je ?
            </motion.h2>
          </div>

          <div className="about-grid">
            {/* Left — Avatar + info pills */}
            <motion.div variants={itemVariants} className="about-avatar-wrap">
              <div className="about-avatar" aria-label="Portrait de Walid Bensghir">
                {personalInfo.photo ? (
                  <img
                    src={personalInfo.photo}
                    alt={personalInfo.name}
                    className="about-avatar-img"
                  />
                ) : (
                  personalInfo.initials || 'WB'
                )}
              </div>

              <div className="about-info-pills">
                <div className="about-pill">
                  <MapPin size={15} />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="about-pill">
                  <GraduationCap size={15} />
                  <span>ISTA NTIC 2 SM</span>
                </div>
                <a href={`mailto:${personalInfo.email}`} className="about-pill">
                  <Mail size={15} />
                  <span>{personalInfo.email}</span>
                </a>
                <a href={`tel:${personalInfo.phone}`} className="about-pill">
                  <Phone size={15} />
                  <span>{personalInfo.phone}</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-pill"
                >
                  <LinkedinIcon size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>

            {/* Right — Text */}
            <motion.div variants={itemVariants} className="about-text-block">
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
