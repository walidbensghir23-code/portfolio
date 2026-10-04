import { Mail, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Inline LinkedIn SVG (lucide-react does not export a LinkedIn icon)
function LinkedinIcon({ size = 17 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-inner">
          <div>
            <p className="footer-name">{personalInfo.name}</p>
            <p className="footer-subtitle">{personalInfo.title}</p>
          </div>

          <div className="footer-location">
            <MapPin size={14} aria-hidden="true" />
            <span>{personalInfo.location}</span>
          </div>

          {/* Social links */}
          <div className="footer-social">
            <a
              href={`mailto:${personalInfo.email}`}
              className="footer-social-link"
              aria-label="Envoyer un email à Walid Bensghir"
              title={personalInfo.email}
            >
              <Mail size={17} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Profil LinkedIn de Walid Bensghir"
            >
              <LinkedinIcon size={17} />
            </a>
          </div>

          <div className="footer-divider" />

          <p className="footer-copy">
            © {year} {personalInfo.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
