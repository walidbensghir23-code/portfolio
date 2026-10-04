import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Calendar, Building2, Clock } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const { ref, inView } = useInView(0.15);

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Expérience professionnelle</span>
            <h2 className="section-title">Mon parcours en entreprise</h2>
          </div>

          <div style={{ maxWidth: 700, margin: '0 auto' }}>
            <div className="timeline">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, delay: index * 0.15 + 0.2 }}
                >
                  <div className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-card">
                    {/* Period */}
                    <div className="timeline-period">
                      <Calendar size={13} />
                      {exp.period}
                      <span style={{ margin: '0 6px', opacity: 0.4 }}>·</span>
                      <Clock size={12} />
                      {exp.duration}
                    </div>

                    {/* Title */}
                    <h3 className="timeline-title">{exp.position}</h3>

                    {/* Company */}
                    <p className="timeline-subtitle">
                      <Building2 size={14} style={{ display: 'inline', marginRight: 5, verticalAlign: 'middle' }} />
                      {exp.company}
                    </p>

                    {/* Project */}
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Projet : </span>
                      {exp.project}
                    </p>

                    {/* Description */}
                    <p className="timeline-desc">{exp.description}</p>

                    {/* Tech tags */}
                    <div className="timeline-tags">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="tag">{tech}</span>
                      ))}
                    </div>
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
