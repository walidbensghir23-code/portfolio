import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { skills } from '../data/portfolioData';

// Tech icon labels (emoji-based, no external SVG deps)
const TECH_ICONS = {
  html: { label: 'HTML', emoji: '🌐' },
  css: { label: 'CSS', emoji: '🎨' },
  javascript: { label: 'JS', emoji: '⚡' },
  react: { label: '⚛', emoji: null },
  bootstrap: { label: 'B', emoji: null },
  redux: { label: '⬡', emoji: null },
  php: { label: 'PHP', emoji: null },
  laravel: { label: 'L', emoji: null },
  python: { label: '🐍', emoji: null },
  java: { label: '☕', emoji: null },
  sql: { label: 'SQL', emoji: null },
  mongodb: { label: '🍃', emoji: null },
  git: { label: '⎇', emoji: null },
  github: { label: 'GH', emoji: null },
  api: { label: 'API', emoji: null },
};

const tabs = [
  { id: 'all', label: 'Toutes' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Base de données' },
  { id: 'tools', label: 'Outils' },
];

function SkillCard({ skill }) {
  const icon = TECH_ICONS[skill.icon] || { label: skill.name.slice(0, 3) };
  return (
    <motion.div
      className="skill-card"
      layout
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`skill-icon icon-${skill.icon}`}>
        <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>
          {icon.emoji || icon.label}
        </span>
      </div>
      <span className="skill-name">{skill.name}</span>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const { ref, inView } = useInView(0.1);

  const allSkills = [
    ...skills.frontend,
    ...skills.backend,
    ...skills.database,
    ...skills.tools,
  ];

  const displayed =
    activeTab === 'all'
      ? allSkills
      : skills[activeTab === 'database' ? 'database' : activeTab] || allSkills;

  // Map tab id to skills key
  const getSkills = () => {
    if (activeTab === 'all') return allSkills;
    if (activeTab === 'frontend') return skills.frontend;
    if (activeTab === 'backend') return skills.backend;
    if (activeTab === 'database') return skills.database;
    if (activeTab === 'tools') return skills.tools;
    return allSkills;
  };

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-header">
            <span className="section-label">Compétences techniques</span>
            <h2 className="section-title">Mon arsenal technologique</h2>
            <p className="section-desc">
              Des technologies frontend modernes aux backends robustes, voici les outils que j'utilise.
            </p>
          </div>

          {/* Tabs */}
          <div className="skills-tabs" role="tablist" aria-label="Catégories de compétences">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`skills-tab${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                id={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div className="skills-grid" layout>
            <AnimatePresence mode="popLayout">
              {getSkills().map((skill) => (
                <SkillCard key={skill.name} skill={skill} />
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
