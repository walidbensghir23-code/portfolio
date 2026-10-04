import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import {
  Users, MessageSquare, RefreshCw, Zap, Clock,
  User, Lightbulb, BookOpen, CheckCircle,
} from 'lucide-react';
import { softSkills } from '../data/portfolioData';

const ICON_MAP = {
  users: Users,
  'message-square': MessageSquare,
  'refresh-cw': RefreshCw,
  zap: Zap,
  clock: Clock,
  user: User,
  lightbulb: Lightbulb,
  'book-open': BookOpen,
  'check-circle': CheckCircle,
};

export default function SoftSkills() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="soft-skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Soft Skills</span>
            <h2 className="section-title">Compétences humaines</h2>
            <p className="section-desc">
              Au-delà du code, ces qualités définissent ma façon de travailler et de collaborer.
            </p>
          </div>

          <div className="soft-skills-grid">
            {softSkills.map((skill, index) => {
              const IconComponent = ICON_MAP[skill.icon] || User;
              return (
                <motion.div
                  key={skill.name}
                  className="soft-skill-card"
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: index * 0.07 + 0.2 }}
                >
                  <div className="soft-skill-icon" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                  <span className="soft-skill-name">{skill.name}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
