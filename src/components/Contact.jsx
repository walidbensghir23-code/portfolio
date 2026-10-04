import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Inline LinkedIn SVG (lucide-react does not export a LinkedIn icon)
function LinkedinIcon({ size = 18 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function validate(fields) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Le nom est requis.';
  if (!fields.email.trim()) {
    errors.email = "L'email est requis.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "L'adresse email n'est pas valide.";
  }
  if (!fields.message.trim()) {
    errors.message = 'Le message est requis.';
  } else if (fields.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères.';
  }
  return errors;
}

const INITIAL_STATE = { name: '', email: '', message: '' };

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const [fields, setFields] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // Form is valid — structure is ready to connect to a backend or email service.
    setSubmitted(true);
    setFields(INITIAL_STATE);
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Contact</span>
            <h2 className="section-title">Travaillons ensemble</h2>
            <p className="section-desc">
              N'hésitez pas à me contacter pour toute opportunité de stage, collaboration ou question.
            </p>
          </div>

          <div className="contact-grid">
            {/* Left — Info */}
            <div>
              <div className="contact-info-list">
                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true"><Mail size={18} /></div>
                  <div>
                    <p className="contact-info-label">Email</p>
                    <p className="contact-info-value">
                      <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true"><Phone size={18} /></div>
                  <div>
                    <p className="contact-info-label">Téléphone</p>
                    <p className="contact-info-value">
                      <a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a>
                    </p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true"><MapPin size={18} /></div>
                  <div>
                    <p className="contact-info-label">Localisation</p>
                    <p className="contact-info-value">{personalInfo.location}</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon" aria-hidden="true"><LinkedinIcon size={18} /></div>
                  <div>
                    <p className="contact-info-label">LinkedIn</p>
                    <p className="contact-info-value">
                      <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                        Voir le profil
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct action buttons */}
              <div className="contact-social-btns">
                <a href={`mailto:${personalInfo.email}`} className="btn btn-primary" id="contact-email-btn">
                  <Mail size={16} /> Envoyer un email
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                  id="contact-linkedin-btn"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Right — Form */}
            <div className="contact-form">
              <h3 className="form-title">Envoyer un message</h3>

              <form onSubmit={handleSubmit} noValidate aria-label="Formulaire de contact">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Nom complet</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className={`form-input${errors.name ? ' error' : ''}`}
                    placeholder="Votre nom"
                    value={fields.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.name && <p className="form-error" role="alert">{errors.name}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Adresse email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className={`form-input${errors.email ? ' error' : ''}`}
                    placeholder="votre@email.com"
                    value={fields.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <p className="form-error" role="alert">{errors.email}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-input${errors.message ? ' error' : ''}`}
                    placeholder="Votre message..."
                    value={fields.message}
                    onChange={handleChange}
                  />
                  {errors.message && <p className="form-error" role="alert">{errors.message}</p>}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} id="contact-submit-btn">
                  <Send size={16} /> Envoyer le message
                </button>

                {submitted && (
                  <motion.div
                    className="form-success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle size={18} />
                    Message préparé ! Connectez un service email pour l'envoyer.
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
