import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { FolderOpen, ExternalLink, Calendar } from 'lucide-react';

// Inline GitHub SVG icon
function GithubIcon({ size = 16 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.236 1.84 1.236 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}
import { projects } from '../data/portfolioData';

/**
 * ProjectCard — reusable component. Pass a project object from portfolioData.js.
 * Conditionally renders GitHub and Live links only when URLs are provided.
 */
function ProjectCard({ project, index, inView }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.12 + 0.2 }}
      aria-label={`Projet : ${project.title}`}
    >
      <div className="project-header">
        <div className="project-icon" aria-hidden="true">
          <FolderOpen size={22} />
        </div>

        {/* Only render links if they exist */}
        <div className="project-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`Voir le code source de ${project.title} sur GitHub`}
            >
              <GithubIcon size={16} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`Voir la démo en direct de ${project.title}`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <div>
        <p className="project-context">{project.context}</p>
        <h3 className="project-title">{project.title}</h3>
      </div>

      <p className="project-desc">{project.description}</p>

      <div className="project-footer">
        <div className="timeline-tags" style={{ margin: 0 }}>
          {project.technologies.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
        <span className="project-period">
          <Calendar size={12} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
          {project.period}
        </span>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Projets</span>
            <h2 className="section-title">Ce que j'ai réalisé</h2>
            <p className="section-desc">
              Projets développés dans le cadre de ma formation et de mes expériences professionnelles.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                inView={inView}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
