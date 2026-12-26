export const LANGUAGES = ["en", "fr"] as const
export type Language = (typeof LANGUAGES)[number]

const en = {
  toggle: { label: "Change language" },
  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    experience: "Experience",
    contact: "Contact",
    resume: "Resume",
    menu: "Open menu",
  },
  hero: {
    badge: "AI/ML Engineer · GenAI & Multi-Agent Systems",
    greeting: "Hi, I'm",
    tagline: "I design and ship generative AI, multi-agent and MLOps solutions, from prototype to production.",
    viewProjects: "View Projects",
    contactMe: "Contact Me",
  },
  about: {
    title: "About Me",
    subtitle: "My background and journey",
    status: "Graduated engineer · Open to work",
    paragraphs: [
      "I'm an AI/ML engineer specialized in generative AI, multi-agent systems and MLOps. I like turning business needs into working prototypes, then making them reliable enough to ship.",
      "I graduated from EFREI Paris in Big Data and Machine Learning, after preparatory classes (MPSI / MP*) at INP-HB in Yamoussoukro. I just completed my work-study at SNCF Voyageurs, where I built a local voice assistant for train dashboards, and I spent four months at Asia Pacific University in Kuala Lumpur.",
      "Outside work I follow AI news, compete in data challenges (IA PAU), and play guitar. I'm preparing the AWS Certified Generative AI Developer Professional certification.",
    ],
    labels: { name: "Name", email: "Email", location: "Location", availability: "Availability" },
    location: "Île-de-France / Le Mans, France",
    availability: "Looking for a CDD or CDI from 09/2027, flexible on start date",
    download: "Download Resume",
  },
  skills: {
    title: "My Skills",
    subtitle: "Tools I use to build AI systems",
    core: "core",
    coreSr: "Core skill:",
    levels: ["Basics", "Working", "Proficient"] as [string, string, string],
    listLabel: "skills",
    categories: [
      { title: "GenAI & Autonomous Agents", subtitle: "Orchestration, RAG & LLM pipelines" },
      { title: "Cloud & Infrastructure as Code", subtitle: "Serverless, deployment & observability" },
      { title: "Machine Learning & MLOps", subtitle: "Modeling, training & tracking" },
      { title: "Backend & Data", subtitle: "High-performance APIs & persistence" },
    ],
  },
  projects: {
    title: "Featured Projects",
    subtitle: "Work-study, internship and personal projects",
    code: "Code",
    demo: "Live Demo",
    items: [
      {
        title: "Multi-Agent Decision & Orchestration System",
        description:
          "Automated market research assistant. Three specialized CrewAI agents (Researcher, Analyst, Writer) collaborate to turn a topic into a structured executive report, hosted on Azure AI Foundry.",
      },
      {
        title: "Advanced Chatbot on AWS",
        description:
          "Production-grade assistant with Guardrails, prompt management and prompt caching, deployed with AWS CDK and traced with CloudWatch and X-Ray.",
      },
      {
        title: "Pathforge: AI CV Tailoring",
        description:
          "Full-stack SaaS that generates and tailors a CV to a job offer with an LLM.",
      },
      {
        title: "Predictive Maintenance MLOps",
        description:
          "Fault detection and diagnosis for industrial machines, exposed through a REST API and a web interface, with ML experiment tracking in MLflow.",
      },
      {
        title: "Finger Count & Face Blur",
        description:
          "Interactive Streamlit app that counts raised fingers in a video and blurs faces to protect privacy, built with MediaPipe and OpenCV.",
      },
      {
        title: "This Portfolio on AWS",
        description:
          "Next.js portfolio deployed on AWS Amplify, with infrastructure as code in AWS CDK (Python) and CI/CD.",
      },
    ],
  },
  experience: {
    title: "Experience & Education",
    subtitle: "My professional and academic journey",
    items: [
      {
        title: "AI Engineer (work-study)",
        company: "SNCF Voyageurs, CIM, Le Mans",
        period: "10/2025 - 08/2026",
        description:
          "Designed and built a PoC of a local voice AI assistant on an industrial PC terminal to drive business interfaces by voice. Edge AI architecture reaching 300 to 500 ms overall latency and about 90% command success, with a fully offline voice chain (Whisper Turbo STT, Ministral 3-8B LLM with Tool Calling, Piper TTS). Stack: Python, PyTorch, Ollama (Ministral 3-8B), Whisper Turbo, Tool Calling, Piper, Edge AI.",
      },
      {
        title: "AI Intern",
        company: "InnovQube, Noisy-Le-Grand",
        period: "07/2025 - 09/2025",
        description:
          "Designed a GenAI/RAG assistant prototype to integrate into the company's business SaaS (Laravel), and built an automated API-based pipeline that collected and prepared about 1,000 documents. Stack: Python, FastAPI, LangChain, RAG, ChromaDB, Prefect, PostgreSQL, Laravel.",
      },
      {
        title: "Engineering Degree, Big Data and Machine Learning",
        company: "EFREI Paris, Villejuif",
        period: "08/2023 - 08/2026",
        description:
          "Machine Learning, Deep Learning, Cloud and real-time data engineering, Generative AI and MLOps. International exchange of 4 months at Asia Pacific University, Kuala Lumpur, Malaysia.",
      },
      {
        title: "Preparatory Classes (MPSI / MP*)",
        company: "INP-HB, Yamoussoukro, Côte d'Ivoire",
        period: "09/2021 - 06/2023",
        description:
          "Scientific program in mathematics, probability, statistics and computer science. Honorable mention at the Pan-African Mathematics Olympiad (PAMO, 2021).",
      },
    ],
  },
  contact: {
    title: "Get In Touch",
    subtitle: "Let's work together",
    infoTitle: "Contact Information",
    statusTitle: "Current Status",
    status: "Looking for an AI/ML engineer role (CDD or CDI) starting September 2027, flexible on timing",
    form: {
      title: "Send Me a Message",
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
      send: "Send Message",
      sending: "Sending...",
      toastTitle: "Opening your email app",
      toastDescription: "Review the draft and press send in your email app.",
      fallback: "Nothing opened? Write to me directly at",
      copy: "Copy address",
      copied: "Address copied",
      mailBodyFrom: "From",
    },
  },
  footer: { rights: "All rights reserved." },
}

export type Dictionary = typeof en

const fr: Dictionary = {
  toggle: { label: "Changer de langue" },
  nav: {
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    experience: "Parcours",
    contact: "Contact",
    resume: "CV",
    menu: "Ouvrir le menu",
  },
  hero: {
    badge: "Ingénieur IA/ML · IA générative & systèmes multi-agents",
    greeting: "Bonjour, je suis",
    tagline:
      "Je conçois et déploie des solutions d'IA générative, multi-agents et MLOps, du prototype à la production.",
    viewProjects: "Voir mes projets",
    contactMe: "Me contacter",
  },
  about: {
    title: "À propos",
    subtitle: "Mon parcours",
    status: "Ingénieur diplômé · Disponible",
    paragraphs: [
      "Ingénieur IA/ML spécialisé en IA générative, systèmes multi-agents et MLOps. J'aime transformer des besoins métier en prototypes fonctionnels, puis les rendre assez fiables pour la production.",
      "Diplômé de l'EFREI Paris (majeure Big Data and Machine Learning), après des classes préparatoires (MPSI / MP*) à l'INP-HB de Yamoussoukro. Je viens de terminer mon alternance chez SNCF Voyageurs, où j'ai développé un assistant vocal local pour le tableau de bord des trains, et j'ai passé quatre mois à l'Asia Pacific University de Kuala Lumpur.",
      "En dehors du travail, je fais de la veille IA, je participe à des compétitions data (IA PAU) et je joue de la guitare. Je prépare la certification AWS Certified Generative AI Developer – Professional.",
    ],
    labels: { name: "Nom", email: "E-mail", location: "Localisation", availability: "Disponibilité" },
    location: "Île-de-France / Le Mans, France",
    availability: "Recherche CDD ou CDI pour 09/2027, flexible sur la date",
    download: "Télécharger mon CV",
  },
  skills: {
    title: "Mes compétences",
    subtitle: "Les outils avec lesquels je construis des systèmes d'IA",
    core: "clé",
    coreSr: "Compétence clé :",
    levels: ["Notions", "Pratique", "Maîtrise"] as [string, string, string],
    listLabel: "compétences",
    categories: [
      { title: "IA générative & agents autonomes", subtitle: "Orchestration, RAG & pipelines LLM" },
      { title: "Cloud & Infrastructure as Code", subtitle: "Serverless, déploiement & observabilité" },
      { title: "Machine Learning & MLOps", subtitle: "Modélisation, entraînement & suivi" },
      { title: "Backend & Data", subtitle: "API hautes performances & persistance" },
    ],
  },
  projects: {
    title: "Projets phares",
    subtitle: "Alternance, stage et projets personnels",
    code: "Code",
    demo: "Démo",
    items: [
      {
        title: "Système multi-agent de décision et d'orchestration",
        description:
          "Assistant d'études de marché automatisées. Trois agents CrewAI spécialisés (Chercheur, Analyste, Rédacteur) collaborent pour produire un rapport exécutif structuré à partir d'un sujet, hébergé sur Azure AI Foundry.",
      },
      {
        title: "Advanced Chatbot sur AWS",
        description:
          "Assistant de niveau production avec Guardrails, gestion et cache de prompts, déployé avec AWS CDK et tracé avec CloudWatch et X-Ray.",
      },
      {
        title: "Pathforge : adaptation de CV par IA",
        description:
          "SaaS full-stack qui génère et adapte un CV à une offre d'emploi grâce à un LLM.",
      },
      {
        title: "Maintenance prédictive MLOps",
        description:
          "Détection et diagnostic de pannes de machines industrielles, exposés via une API REST et une interface web, avec suivi des expériences ML dans MLflow.",
      },
      {
        title: "Comptage de doigts et floutage de visages",
        description:
          "Application Streamlit interactive qui compte les doigts levés dans une vidéo et floute les visages pour protéger la vie privée, avec MediaPipe et OpenCV.",
      },
      {
        title: "Ce portfolio sur AWS",
        description:
          "Portfolio Next.js déployé sur AWS Amplify, avec l'infrastructure as code en AWS CDK (Python) et une CI/CD.",
      },
    ],
  },
  experience: {
    title: "Expérience & formation",
    subtitle: "Mon parcours professionnel et académique",
    items: [
      {
        title: "Alternant Ingénieur IA",
        company: "SNCF Voyageurs, CIM, Le Mans",
        period: "10/2025 - 08/2026",
        description:
          "Conception et développement d'un PoC d'assistant vocal IA local sur terminal PC industriel pour piloter des interfaces métier à la voix. Architecture Edge AI atteignant 300 à 500 ms de latence globale et environ 90 % de commandes réussies, avec une chaîne vocale 100 % hors ligne (STT Whisper Turbo, LLM Ministral 3-8B avec Tool Calling, TTS Piper). Stack : Python, PyTorch, Ollama (Ministral 3-8B), Whisper Turbo, Tool Calling, Piper, Edge AI.",
      },
      {
        title: "Stagiaire IA",
        company: "InnovQube, Noisy-Le-Grand",
        period: "07/2025 - 09/2025",
        description:
          "Conception d'un prototype d'assistant GenAI/RAG à intégrer au SaaS métier (Laravel), et d'un pipeline automatisé par appels API qui a collecté et préparé environ 1 000 documents. Stack : Python, FastAPI, LangChain, RAG, ChromaDB, Prefect, PostgreSQL, Laravel.",
      },
      {
        title: "École d'ingénieur, majeure Big Data and Machine Learning",
        company: "EFREI Paris, Villejuif",
        period: "08/2023 - 08/2026",
        description:
          "Machine Learning, Deep Learning, Cloud & Real-time Data Engineering, IA générative et MLOps. Mobilité internationale de 4 mois à l'Asia Pacific University, Kuala Lumpur, Malaisie.",
      },
      {
        title: "Classes préparatoires (MPSI / MP*)",
        company: "INP-HB, Yamoussoukro, Côte d'Ivoire",
        period: "09/2021 - 06/2023",
        description:
          "Programme scientifique : mathématiques, probabilités, statistiques et informatique. Mention honorable aux olympiades panafricaines de mathématiques (PAMO, 2021).",
      },
    ],
  },
  contact: {
    title: "Me contacter",
    subtitle: "Travaillons ensemble",
    infoTitle: "Coordonnées",
    statusTitle: "Situation actuelle",
    status: "À la recherche d'un poste d'ingénieur IA/ML (CDD ou CDI) à partir de septembre 2027, flexible sur le calendrier",
    form: {
      title: "M'envoyer un message",
      name: "Votre nom",
      email: "Votre e-mail",
      subject: "Objet",
      message: "Votre message",
      send: "Envoyer",
      sending: "Envoi...",
      toastTitle: "Ouverture de votre messagerie",
      toastDescription: "Relisez le brouillon et envoyez-le depuis votre messagerie.",
      fallback: "Rien ne s'est ouvert ? Écrivez-moi directement à",
      copy: "Copier l'adresse",
      copied: "Adresse copiée",
      mailBodyFrom: "De la part de",
    },
  },
  footer: { rights: "Tous droits réservés." },
}

export const dictionaries: Record<Language, Dictionary> = { en, fr }
