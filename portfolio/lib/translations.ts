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
    status: "Work-study until 08/2026",
    paragraphs: [
      "I'm an AI/ML engineer specialized in generative AI, multi-agent systems and MLOps. I like turning business needs into working prototypes, then making them reliable enough to ship.",
      "I'm finishing the Big Data and Machine Learning track at EFREI Paris, after preparatory classes (MPSI / MP*) at INP-HB in Yamoussoukro. I currently work at SNCF Voyageurs on a voice assistant for train dashboards, and I spent four months at Asia Pacific University in Kuala Lumpur.",
      "Outside work I follow AI news, compete in data challenges (IA PAU), and play guitar. I'm preparing the AWS Certified Generative AI Developer Professional certification.",
    ],
    labels: { name: "Name", email: "Email", location: "Location", availability: "Availability" },
    location: "Île-de-France / Le Mans, France",
    availability: "Open to opportunities from 09/2026",
    download: "Download Resume",
  },
  skills: {
    title: "My Skills",
    subtitle: "Tools I use to build AI systems",
    core: "core",
    coreSr: "Core skill:",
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
        title: "Voice Assistant for Train Dashboards",
        description:
          "SNCF PoC: control the on-board dashboard by voice, running locally under latency and connectivity constraints.",
      },
      {
        title: "GenAI / RAG Prototype",
        description:
          "InnovQube: a RAG assistant that gives quick access to information inside a business SaaS, with automated data ingestion.",
      },
      {
        title: "Market Research Studio",
        description:
          "Multi-agent market watch assistant. A Researcher, an Analyst and a Writer agent produce a synthesized report.",
      },
      {
        title: "Predictive Maintenance MLOps",
        description: "End-to-end MLOps pipeline for industrial predictive maintenance: tracking, packaging, API and UI.",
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
          "Designing a PoC of a voice AI assistant that gives access to train dashboard functions by voice. Defined the architecture and a local execution prototype under latency and connectivity constraints. Stack: Python, PyTorch, Ollama (Ministral 3-8B), Whisper Turbo, Tool Calling, Piper, Edge AI.",
      },
      {
        title: "AI Intern",
        company: "InnovQube, Noisy-Le-Grand",
        period: "07/2025 - 09/2025",
        description:
          "Built a GenAI/RAG prototype that makes information easier to reach inside the company's SaaS, and automated data collection (API calls) and ingestion. Stack: Python, Laravel, LangChain, RAG, LLMs, FastAPI, WebSockets, Prefect, PostgreSQL, Grist.",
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
    status: "Looking for a full-time AI/ML engineer role starting September 2026",
    form: {
      title: "Send Me a Message",
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
      send: "Send Message",
      sending: "Sending...",
      toastTitle: "Message sent!",
      toastDescription: "Thanks for reaching out. I'll get back to you soon.",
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
    status: "En alternance jusqu'en 08/2026",
    paragraphs: [
      "Ingénieur IA/ML spécialisé en IA générative, systèmes multi-agents et MLOps. J'aime transformer des besoins métier en prototypes fonctionnels, puis les rendre assez fiables pour la production.",
      "Je termine la majeure Big Data and Machine Learning à l'EFREI Paris, après des classes préparatoires (MPSI / MP*) à l'INP-HB de Yamoussoukro. Je travaille actuellement chez SNCF Voyageurs sur un assistant vocal pour le tableau de bord des trains, et j'ai passé quatre mois à l'Asia Pacific University de Kuala Lumpur.",
      "En dehors du travail, je fais de la veille IA, je participe à des compétitions data (IA PAU) et je joue de la guitare. Je prépare la certification AWS Certified Generative AI Developer – Professional.",
    ],
    labels: { name: "Nom", email: "E-mail", location: "Localisation", availability: "Disponibilité" },
    location: "Île-de-France / Le Mans, France",
    availability: "Disponible à partir de 09/2026",
    download: "Télécharger mon CV",
  },
  skills: {
    title: "Mes compétences",
    subtitle: "Les outils avec lesquels je construis des systèmes d'IA",
    core: "clé",
    coreSr: "Compétence clé :",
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
        title: "Assistant vocal pour tableau de bord train",
        description:
          "PoC SNCF : piloter le tableau de bord embarqué à la voix, en exécution locale sous contraintes de latence et de connectivité.",
      },
      {
        title: "Prototype GenAI / RAG",
        description:
          "InnovQube : un assistant RAG qui donne un accès rapide aux informations d'un SaaS métier, avec ingestion automatisée des données.",
      },
      {
        title: "Market Research Studio",
        description:
          "Assistant multi-agent de veille marché. Des agents Chercheur, Analyste et Rédacteur produisent un rapport de synthèse.",
      },
      {
        title: "Maintenance prédictive MLOps",
        description:
          "Pipeline MLOps de bout en bout pour la maintenance prédictive industrielle : suivi, packaging, API et interface.",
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
          "Conception d'un PoC d'assistant vocal IA qui donne accès aux fonctionnalités du tableau de bord train par la voix. Conception de l'architecture et d'une maquette d'exécution locale sous contraintes de latence et de connectivité. Stack : Python, PyTorch, Ollama (Ministral 3-8B), Whisper Turbo, Tool Calling, Piper, Edge AI.",
      },
      {
        title: "Stagiaire IA",
        company: "InnovQube, Noisy-Le-Grand",
        period: "07/2025 - 09/2025",
        description:
          "Conception d'un prototype GenAI/RAG qui facilite l'accès aux informations via le SaaS métier, et automatisation de la collecte (appels API) et de l'ingestion des données. Stack : Python, Laravel, LangChain, RAG, LLMs, FastAPI, WebSockets, Prefect, PostgreSQL, Grist.",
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
    status: "À la recherche d'un poste d'ingénieur IA/ML en CDI à partir de septembre 2026",
    form: {
      title: "M'envoyer un message",
      name: "Votre nom",
      email: "Votre e-mail",
      subject: "Objet",
      message: "Votre message",
      send: "Envoyer",
      sending: "Envoi...",
      toastTitle: "Message envoyé !",
      toastDescription: "Merci pour votre message. Je vous réponds rapidement.",
    },
  },
  footer: { rights: "Tous droits réservés." },
}

export const dictionaries: Record<Language, Dictionary> = { en, fr }
