import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Calendar, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Formation</span>
            <h2 className="section-title">Mon parcours académique</h2>
          </div>

          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <div className="timeline">
              {education.map((item, index) => (
                <motion.div
                  key={item.id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: index * 0.15 + 0.2 }}
                >
                  <div className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-period">
                      <Calendar size={13} />
                      {item.period}
                    </div>

                    <h3 className="timeline-title">{item.institution}</h3>
                    <p className="timeline-subtitle">
                      <BookOpen size={14} style={{ display: 'inline', marginRight: 5, verticalAlign: 'middle' }} />
                      {item.field}
                    </p>

                    <span className="timeline-status">{item.status}</span>

                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
