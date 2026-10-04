import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { languages } from '../data/portfolioData';

export default function Languages() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="languages" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Langues</span>
            <h2 className="section-title">Compétences linguistiques</h2>
          </div>

          <div className="languages-grid">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                className="language-card"
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.12 + 0.2 }}
              >
                <div className="lang-header">
                  <span className="lang-name">{lang.name}</span>
                  <span className="lang-level">{lang.level}</span>
                </div>

                <div className="lang-bar-bg" role="progressbar" aria-valuenow={lang.percent} aria-valuemin={0} aria-valuemax={100} aria-label={`${lang.name} — ${lang.level}`}>
                  <motion.div
                    className="lang-bar-fill"
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${lang.percent}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: index * 0.12 + 0.4, ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
