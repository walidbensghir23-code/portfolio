// ──────────────────────────────────────────────
// Portfolio Data — Walid Bensghir
// Update this file to modify personal information
// ──────────────────────────────────────────────

export const personalInfo = {
  name: "Walid Bensghir",
  initials: "W.B.",
  photo: "/walid-bensghir.jpg",
  title: "Stagiaire en Développement Digital",
  subtitle:
    "Étudiant en développement digital à ISTA NTIC 2 SM, passionné par le développement web et la création d'applications modernes.",
  location: "Casablanca, Maroc",
  email: "walidbensghir23@gmail.com",
  phone: "0634714691",
  linkedin: "https://www.linkedin.com/in/walid-bensghir-5229bb383",
  cvPath: "/cv/walid-bensghir-cv.pdf",
};

export const aboutText = `Étudiant en développement digital à l'ISTA NTIC 2 SM à Casablanca, je suis passionné par le développement web et la création d'applications modernes. Je maîtrise des technologies frontend et backend variées, ce qui me permet d'aborder les projets sous plusieurs angles.

En février 2025, j'ai effectué un stage de développement chez Attijariwafa Bank, où j'ai contribué au développement d'une application de gestion des assemblées générales. Cette expérience m'a permis de renforcer mes compétences techniques tout en travaillant dans un environnement professionnel exigeant.

Je suis constamment à la recherche de nouvelles opportunités pour apprendre, évoluer et mettre mes compétences au service de projets concrets.`;

export const skills = {
  frontend: [
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Bootstrap", icon: "bootstrap" },
    { name: "Redux", icon: "redux" },
  ],
  backend: [
    { name: "PHP", icon: "php" },
    { name: "Laravel", icon: "laravel" },
    { name: "Python", icon: "python" },
  ],
  database: [
    { name: "SQL", icon: "sql" },
    { name: "MongoDB", icon: "mongodb" },
  ],
  tools: [
    { name: "GitHub", icon: "github" },
    { name: "APIs", icon: "api" },
  ],
};

export const education = [
  {
    id: 1,
    institution: "ISTA NTIC 2 SM",
    field: "Développement Digital",
    period: "2024 – 2027",
    status: "En cours",
    description:
      "Formation en développement digital couvrant les technologies web frontend et backend, les bases de données, et les méthodes de développement modernes.",
  },
];

export const experiences = [
  {
    id: 1,
    company: "Attijariwafa Bank",
    position: "Stagiaire en développement",
    period: "Février 2025",
    duration: "1 mois",
    project: "Application de gestion des assemblées générales",
    technologies: ["Java", "React"],
    description:
      "Durant ce stage d'un mois au sein d'Attijariwafa Bank, j'ai participé au développement d'une application de gestion des assemblées générales, en utilisant Java pour le backend et React pour le frontend.",
  },
];

export const projects = [
  {
    id: 1,
    title: "Application de gestion des assemblées générales",
    context: "Stage – Attijariwafa Bank",
    period: "Février 2025",
    technologies: ["Java", "React"],
    description:
      "Application développée lors du stage chez Attijariwafa Bank, dédiée à la gestion des assemblées générales. Le projet a été réalisé avec Java côté backend et React côté frontend.",
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 2,
    title: "Application Météo",
    context: "Projet personnel",
    period: "2025",
    technologies: ["React", "JavaScript", "CSS", "API REST"],
    description:
      "Application web météo développée avec React, permettant de consulter la météo en temps réel par ville. Intègre l'API OpenWeatherMap et affiche la température, l'humidité, la vitesse du vent et les prévisions sur 5 jours. Interface responsive et moderne.",
    githubUrl: "https://github.com/walidbensghir23-code/weather-app",
    liveUrl: null,
  },
  {
    id: 3,
    title: "Gestionnaire de Tâches",
    context: "Projet personnel",
    period: "2024",
    technologies: ["React", "JavaScript", "CSS", "localStorage"],
    description:
      "Application de gestion de tâches réalisée avec React. Permet d'ajouter, modifier, supprimer et filtrer des tâches par statut (à faire, en cours, terminées). Les données sont persistées via le localStorage du navigateur, sans besoin de backend.",
    githubUrl: "https://github.com/walidbensghir23-code/task-manager",
    liveUrl: "https://task-manager-gc3l-dmp8oprne-walidbensghir23-7928s-projects.vercel.app/",
  },
];

export const languages = [
  { name: "Arabe", level: "Langue maternelle", percent: 100 },
  { name: "Français", level: "Intermédiaire", percent: 65 },
  { name: "Anglais", level: "Intermédiaire", percent: 60 },
];

export const softSkills = [
  { name: "Travail en équipe", icon: "users" },
  { name: "Communication", icon: "message-square" },
  { name: "Adaptabilité", icon: "refresh-cw" },
  { name: "Résolution de problèmes", icon: "zap" },
  { name: "Gestion du temps", icon: "clock" },
  { name: "Autonomie", icon: "user" },
  { name: "Créativité", icon: "lightbulb" },
  { name: "Esprit d'apprentissage", icon: "book-open" },
  { name: "Ponctualité", icon: "check-circle" },
];

export const navLinks = [
  { label: "Accueil", href: "#home" },
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Formation", href: "#education" },
  { label: "Expérience", href: "#experience" },
  { label: "Projets", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
