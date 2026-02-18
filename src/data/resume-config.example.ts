import type { ResumeConfig } from './types'

export const resumeConfig: ResumeConfig = {
  // ===== PERSONAL INFO =====
  personal: {
    name: 'Stéphane POSSAMAI',
    photo: '/images/photo.jpg',
    photoBackEmoji: '🎛️',
    title: {
      en: 'Product Owner',
      fr: 'Product Owner',
    },
    subtitle: {
      en: 'Product delivery in Agile environments, bridging users and tech teams',
      fr: 'Delivery produit en Agile, au contact des utilisateurs et des équipes techniques',
    },
    location: 'Antibes (06600), France',
  },

  // ===== SEO (used in <head> meta tags) =====
  seo: {
    title: 'Stéphane POSSAMAI — Product Owner',
    description: 'Interactive resume of Stéphane Possamai, Product Owner with experience in fintech, SaaS and large-scale deployments.',
  },

  // ===== LANGUAGES =====
  languages: {
    default: 'fr',
    available: ['fr', 'en'],
    labels: {
      en: 'EN',
      fr: 'FR',
    },
  },

  // ===== CONTACT =====
  contact: [
    { type: 'email', label: 'stefposs@gmail.com' },
    { type: 'phone', label: '+33 6 87 02 18 91' },
    { type: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { type: 'github', label: 'StefPoss', href: 'https://github.com/StefPoss' },
    { type: 'location', label: 'Antibes (06), France' },
  ],

  // ===== SKILLS =====
  skills: [
    {
      title: { en: 'Languages', fr: 'Langues' },
      type: 'languages',
      items: [
        { name: { en: 'French', fr: 'Français' }, level: { en: 'Native', fr: 'Natif' } },
        { name: { en: 'English', fr: 'Anglais' }, level: { en: 'C1', fr: 'C1' } },
        { name: { en: 'Italian', fr: 'Italien' }, level: { en: 'A2', fr: 'A2' } },
      ],
    },
    {
      title: { en: 'Product & Functional', fr: 'Produit & Fonctionnel' },
      type: 'text',
      items: [
        {
          name: {
            en: 'Requirements gathering, User Stories, prioritization, acceptance criteria, UAT, defect tracking, product lifecycle',
            fr: 'Recueil besoins, User Stories, priorisation, critères d’acceptation, recette (UAT), suivi anomalies, cycle de vie produit',
          },
        },
      ],
    },
    {
      title: { en: 'Methods & Tools', fr: 'Méthodes & Outils' },
      type: 'badges',
      items: [
        { name: 'Agile (Kanban)' },
        { name: 'Jira' },
        { name: 'Trello' },
        { name: 'Notion' },
        { name: 'Figma' },
        { name: 'Git / GitHub' },
        { name: 'Postman' },
      ],
    },
    {
      title: { en: 'Technical Culture', fr: 'Culture technique' },
      type: 'badges',
      items: [
        { name: 'Web' },
        { name: 'API' },
        { name: 'Databases' },
        { name: 'JavaScript' },
        { name: 'React' },
        { name: 'Node.js' },
        { name: 'Express' },
        { name: 'No-code (Zapier, Make, n8n)' },
        { name: 'AI-assisted prototyping' },
      ],
    },
    {
      title: { en: 'Soft skills', fr: 'Soft skills' },
      type: 'text',
      items: [
        {
          name: {
            en: 'Analysis & synthesis, cross-team communication, rigor, user experience focus, adaptability, knowledge sharing, systems thinking',
            fr: 'Analyse & synthèse, communication transverse, rigueur, sens UX, adaptabilité, transmission, vision systémique',
          },
        },
      ],
    },
  ],

  // ===== PROFESSIONAL EXPERIENCES =====
  experiences: [
    {
      id: 'izicap-po',
      company: { en: 'Izicap', fr: 'Izicap' },
      role: { en: 'Product Owner / Associate Product Manager', fr: 'Product Owner / Associate Product Manager' },
      type: { en: 'Permanent', fr: 'CDI' },
      period: { en: '2018 - 2024', fr: '2018 - 2024' },
      description: {
        en: 'Product ownership for applications deployed on 5,000+ payment terminals.',
        fr: 'Pilotage produit d’applications déployées sur plus de 5000 terminaux de paiement.',
      },
      techs: ['Agile', 'Kanban', 'User Stories', 'UAT', 'Payment terminals'],
      isHighlighted: true,
      details: {
        context: {
          en: 'Product role at the intersection of business needs, field constraints and R&D delivery.',
          fr: 'Rôle produit à l’interface entre besoins métiers, contraintes terrain et delivery R&D.',
        },
        tasks: {
          en: [
            'Gathered business requirements and translated them into prioritized user stories',
            'Validated user journeys and acceptance criteria',
            'Coordinated a 4-person R&D team in Agile (Kanban)',
            'Contributed to large-scale deployment quality and delivered value',
          ],
          fr: [
            'Recueil des besoins métiers et traduction en user stories priorisées',
            'Validation des parcours utilisateurs et critères d’acceptation',
            'Coordination d’une équipe R&D (4 pers.) en Agile (Kanban)',
            'Contribution à la qualité du déploiement et à la valeur réellement livrée',
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: 'Agile Kanban / Jira / Product discovery & delivery / Payment ecosystem',
          fr: 'Agile Kanban / Jira / Discovery & delivery / Écosystème monétique',
        },
      },
    },
    {
      id: 'izicap-support',
      company: { en: 'Izicap', fr: 'Izicap' },
      role: { en: 'Customer Success / Technical Support', fr: 'Customer Success / Support Technique' },
      type: { en: 'Permanent', fr: 'CDI' },
      period: { en: '2017 - 2018', fr: '2017 - 2018' },
      description: {
        en: 'Application support for payment, mobile and embedded systems with high incident volume.',
        fr: 'Support technique applicatif monétique, mobile et embarqué, avec forte volumétrie d’incidents.',
      },
      techs: ['Support', 'Incidents', 'Documentation'],
      details: {
        context: {
          en: 'Operational support role with a focus on qualification, documentation and continuous improvement.',
          fr: 'Support opérationnel centré sur qualification, documentation et amélioration continue.',
        },
        tasks: {
          en: [
            'Handled 20+ incidents per day and qualified functional pain points',
            'Structured user and support documentation',
            'Contributed to continuous improvement of user experience',
          ],
          fr: [
            'Gestion de plus de 20 incidents par jour et qualification des irritants fonctionnels',
            'Structuration de la documentation utilisateurs et support',
            'Contribution à l’amélioration continue de l’expérience utilisateur',
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: 'Support workflow / ticketing / payment & embedded constraints',
          fr: 'Support / ticketing / contraintes monétiques et embarquées',
        },
      },
    },
    {
      id: 'azameo',
      company: { en: 'Azameo', fr: 'Azameo' },
      role: { en: 'Affiliate & Traffic Manager', fr: 'Affiliate & Traffic Manager' },
      type: { en: 'Permanent', fr: 'CDI' },
      period: { en: '2017', fr: '2017' },
      description: {
        en: 'Managed 20 webmarketing campaigns, KPI tracking and optimization recommendations.',
        fr: 'Gestion de 20 campagnes webmarketing, suivi KPI et recommandations d’optimisation.',
      },
      techs: ['KPI', 'Acquisition', 'E-commerce'],
      details: {
        context: {
          en: 'Performance marketing role with reporting and cross-team coordination.',
          fr: 'Rôle marketing performance avec reporting et coordination transverse.',
        },
        tasks: {
          en: [
            'Managed campaigns and monitored KPIs',
            'Analyzed results and proposed optimization actions',
            'Coordinated e-commerce projects and contributed to customer support',
          ],
          fr: [
            'Gestion des campagnes et suivi des KPI',
            'Analyse des KPI et recommandations d’optimisation',
            'Coordination de projets e-commerce et support client',
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: 'Tracking / reporting / partner ecosystem',
          fr: 'Tracking / reporting / écosystème partenaires',
        },
      },
    },
    {
      id: 'weshoot',
      company: { en: 'WeShoot (Laporte Holding)', fr: 'WeShoot (Laporte Holding)' },
      role: { en: 'Assistant Product Manager (Mobile & Web)', fr: 'Assistant Chef de Produit Mobile & Web' },
      type: { en: 'Permanent', fr: 'CDI' },
      period: { en: '2014 - 2016', fr: '2014 - 2016' },
      description: {
        en: 'Specifications for a B2C mobile application used by 2,000 users in a sports context.',
        fr: 'Spécifications d’une application mobile B2C utilisée par 2000 utilisateurs dans le sport.',
      },
      techs: ['Specs', 'Agile', 'Support users'],
      details: {
        context: {
          en: 'Product support, specs and partner relations in a niche B2C app.',
          fr: 'Produit, specs et relation partenaires sur une appli B2C de niche.',
        },
        tasks: {
          en: [
            'Wrote functional specifications for mobile and web',
            'Coordinated teams in Agile (Kanban)',
            'Provided user support and managed partner relations',
          ],
          fr: [
            'Rédaction de spécifications mobile et web',
            'Coordination des équipes en Agile (Kanban)',
            'Support utilisateurs et relations partenaires (industriels, médias)',
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: 'Product coordination / user support / partner ecosystem',
          fr: 'Coordination produit / support / partenaires',
        },
      },
    },
    {
      id: 'navteq',
      company: { en: 'NAVTEQ & GéoRéférence', fr: 'NAVTEQ & GéoRéférence' },
      role: { en: 'GIS Analyst & Cartographer', fr: 'Analyste SIG & Cartographe' },
      type: { en: 'Permanent', fr: 'CDI' },
      period: { en: '1995 - 2014', fr: '1995 - 2014' },
      description: {
        en: 'Spatial data analysis on 25M+ addresses and POIs, database validation and releases, UAT on a proprietary tool.',
        fr: 'Analyse de données spatiales sur plus de 25 millions d’adresses et POI, validation et release de DB, UAT sur outil propriétaire.',
      },
      techs: ['Data quality', 'Validation', 'UAT', 'GIS'],
      details: {
        context: {
          en: 'Long-term data quality and validation work on large spatial datasets.',
          fr: 'Travail long terme de qualité et validation sur des volumes massifs de données spatiales.',
        },
        tasks: {
          en: [
            'Analyzed spatial datasets at very large scale',
            'Validated and released spatial databases',
            'Performed UAT for a proprietary application (Probe Data)',
          ],
          fr: [
            'Analyse de données spatiales à grande échelle',
            'Validation et release de bases de données spatiales',
            'Tests de conformité (UAT) pour application propriétaire (Probe Data)',
          ],
        },
        training: {
          en: [],
          fr: [],
        },
        env: {
          en: 'GIS workflows / data validation / release process',
          fr: 'Workflows SIG / validation / process de release',
        },
      },
    },
    {
      id: 'audio',
      company: { en: 'Freelance', fr: 'Freelance' },
      role: { en: 'Sound Engineer (Studio & Live)', fr: 'Ingénieur du son (Studio & Live)' },
      type: { en: 'Freelance', fr: 'Freelance' },
      period: { en: '1996 - 2004', fr: '1996 - 2004' },
      description: {
        en: 'Recording, mixing, editing, mastering and technical operations.',
        fr: 'Prise de son, mixage, montage, mastering, gestion technique.',
      },
      techs: ['Audio', 'Live', 'Studio'],
    },
    {
      id: 'webmaster',
      company: { en: 'Freelance', fr: 'Freelance' },
      role: { en: 'Webmaster & Web Project Manager', fr: 'Webmaster & Chef de Projet Web' },
      type: { en: 'Freelance', fr: 'Freelance' },
      period: { en: '1999 - 2004', fr: '1999 - 2004' },
      description: {
        en: 'Specifications and delivery follow-up for 50 web projects, user training and technical support.',
        fr: 'Spécifications et suivi de 50 projets web, formation utilisateurs et accompagnement technique.',
      },
      techs: ['Web', 'Specs', 'Support'],
    },
  ],

  // ===== PROJECTS (optional) =====
  projects: [],

  // ===== EDUCATION =====
  education: [
    {
      school: { en: 'La Capsule (Nice)', fr: 'La Capsule (Nice)' },
      degree: { en: 'Web & Mobile Application Developer Bootcamp', fr: 'Bootcamp Concepteur Développeur Applications Web & Mobile' },
      period: '2025',
    },
    {
      school: { en: 'APMG International', fr: 'APMG International' },
      degree: { en: 'AgilePM Foundation', fr: 'AgilePM Foundation' },
      period: '2017',
    },
    {
      school: { en: 'Skema Business School (Lille)', fr: 'Skema Business School (Lille)' },
      degree: { en: 'Advanced Master: Digital Marketing & E-commerce', fr: 'Mastère Spécialisé Marketing Digital & Commerce Électronique' },
      period: '2016 - 2017',
    },
    {
      school: { en: 'University of Orléans', fr: 'Université d’Orléans' },
      degree: { en: 'MSc in Geomatics (GIS)', fr: 'Maîtrise de Sciences et Techniques en Géomatique (Cartographie & SIG)' },
      period: '1992 - 1994',
    },
    {
      school: { en: 'STAFF (Carquefou)', fr: 'STAFF (Carquefou)' },
      degree: { en: 'Technical Stage Agent, Sound Capture Specialization', fr: 'Agent Technique du Spectacle, spécialisation captation sonore' },
      period: '1996',
    },
  ],

  // ===== HOBBIES (optional) =====
  hobbies: [
    {
      title: { en: 'Scuba diving', fr: 'Plongée sous-marine' },
      details: [
        { en: 'PADI Advanced Open Water + Nitrox', fr: 'PADI Advanced Open Water + Nitrox' },
        { en: '100+ dives (Mediterranean, Red Sea, Caribbean, Oceania)', fr: '100+ plongées (Méditerranée, Mer Rouge, Caraïbes, Océanie)' },
      ],
    },
    {
      title: { en: 'Photography', fr: 'Photographie' },
      details: [
        { en: 'Fuji X-T1, 23mm f/1.4, 16-80 f/4', fr: 'Fuji X-T1, 23mm f/1.4, 16-80 f/4' },
        { en: 'Street photography, workshops, exhibitions', fr: 'Street photo, workshops, participation à des expos' },
      ],
    },
    {
      title: { en: 'Modular synthesis', fr: 'Synthétiseurs modulaires' },
      details: [
        { en: 'Soma Lyra-8, Make Noise 0-Coast + 0-Ctrl, Instruō Arbhar', fr: 'Soma Lyra-8, Make Noise 0-Coast + 0-Ctrl, Instruō Arbhar' },
        { en: 'Learning Sound & Synthesis (Sarah Belle Reid)', fr: 'Learning Sound & Synthesis (Sarah Belle Reid)' },
      ],
    },
  ],

  // ===== THEME =====
  theme: {
    preset: 'warm',
  },

  // ===== UI LABELS =====
  labels: {
    sections: {
      contact: { en: 'CONTACT', fr: 'CONTACT' },
      skills: { en: 'SKILLS', fr: 'COMPÉTENCES' },
      experience: { en: 'PROFESSIONAL EXPERIENCE', fr: 'EXPÉRIENCES PROFESSIONNELLES' },
      education: { en: 'EDUCATION', fr: 'FORMATION' },
      projects: { en: 'PROJECTS', fr: 'PROJETS' },
      hobbies: { en: 'HOBBIES', fr: 'LOISIRS' },
    },
    experience: {
      mainTasks: { en: 'Main tasks:', fr: 'Tâches principales :' },
      moreTasks: { en: 'more tasks...', fr: 'autres tâches...' },
      training: { en: 'Training:', fr: 'Formations :' },
      techEnv: { en: 'Tech environment:', fr: 'Env. technique :' },
      technologies: { en: 'Technologies', fr: 'Technologies' },
    },
    actions: {
      clickHint: { en: 'Click on experiences to see more details', fr: 'Cliquez sur les expériences pour voir plus de détails' },
      switchTheme: { en: 'Toggle dark mode', fr: 'Changer le thème' },
      downloadPdf: { en: 'Download PDF', fr: 'Télécharger le PDF' },
    },
  },
}
