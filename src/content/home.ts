export type Locale = 'en' | 'de';

export const common = {
  name: 'Bastian Jakobi',
  github: 'https://github.com/bastianjakobi',
  linkedin: 'https://www.linkedin.com/in/bastian-jakobi-ba6792186/',
} as const;

export const skillGroups = {
  en: [
    {
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'TailwindCSS', 'TypeScript', 'Angular', 'React', 'Microfrontends'],
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Java', 'SQL', 'NoSQL', 'Firebase/Supabase', 'Docker', 'Microservices'],
    },
    {
      title: 'Generative AI',
      skills: [
        'Model Context Protocol (MCP)',
        'Context Engineering',
        'Agentic Coding',
        'AI Automation',
      ],
    },
    {
      title: 'Other',
      skills: ['Vite', 'Git', 'Storybook', 'CI/CD', 'Scrum', 'Kanban', 'Software Architecture'],
    },
    {
      title: 'Soft Skills',
      skills: ['Empathy', 'Team & Solution Orientation', 'Structured working style'],
    },
  ],
  de: [
    {
      title: 'Frontend Entwicklung',
      skills: ['HTML', 'CSS', 'TailwindCSS', 'TypeScript', 'Angular', 'React', 'Microfrontends'],
    },
    {
      title: 'Backend Entwicklung',
      skills: ['Node.js', 'Java', 'SQL', 'NoSQL', 'Firebase/Supabase', 'Docker', 'Microservices'],
    },
    {
      title: 'Generative KI',
      skills: [
        'Model Context Protocol (MCP)',
        'Context Engineering',
        'Agentic Coding',
        'KI Automatisierung',
      ],
    },
    {
      title: 'Sonstiges',
      skills: ['Vite', 'Git', 'Storybook', 'CI/CD', 'Scrum', 'Kanban', 'Softwarearchitektur'],
    },
    {
      title: 'Softskills',
      skills: ['Empathie', 'Team- & Lösungsorientierung', 'Strukturierte Arbeitsweise'],
    },
  ],
} as const satisfies Record<Locale, readonly { title: string; skills: readonly string[] }[]>;

export const homeContent = {
  en: {
    htmlLang: 'en',
    title: 'Bastian Jakobi – Solution Architect & Lead Software Engineer',
    description:
      'Bastian Jakobi is a Solution Architect and Lead Software Engineer specializing in web technologies and AI-enhanced software development.',
    socialDescription:
      'Bastian Jakobi is a Solution Architect and Lead Software Engineer specializing in web technologies and AI-enhanced software development.',
    canonical: 'https://bastianjakobi.com/',
    ogLocale: 'en_GB',
    alternateOgLocale: 'de_DE',
    jobTitle: 'Solution Architect and Lead Software Engineer',
    mainId: 'content',
    aboutId: 'about',
    aboutTitleId: 'about-title',
    projectsId: 'projects',
    projectsTitleId: 'projects-title',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    homeLabel: 'Bastian Jakobi – Home',
    aboutNav: 'About',
    projectsNav: 'Projects',
    blogNav: 'Blog',
    themeLabel: 'Toggle light and dark mode',
    languageLabel: 'Language selection',
    aboutTitle: 'From sketch to software',
    aboutLead:
      'I like to stay with a problem from the first sketch to the final release. At Capgemini, I design web applications and guide an international team of developers. I have over five years of professional experience and a master’s in Computer Science and Media.',
    fields: [
      {
        title: 'Web interfaces',
        body: 'I build interfaces with TypeScript, React and Angular. I’ve worked on complex microfrontend architectures where several frontends have to feel like one application.',
      },
      {
        title: 'AI agents',
        body: 'I build custom agents, skills and MCP servers for tools like Claude Code. I design multi-agent systems to take repetitive work out of software development.',
      },
      {
        title: 'Backend systems',
        body: 'I’ve built full-stack applications using Node.js, Java, PostgreSQL and Docker. I help plan new features and coordinate their implementation.',
      },
    ],
    resumeLabel: 'View CV',
    resumeHref:
      'https://bastianjakobi.notion.site/CV-3807b6fa26da803e95dccc7477989f8e?source=copy_link',
    projectsEmpty: 'No projects published yet.',
    viewProject: 'View project',
    viewCode: 'View code',
    blogId: 'blog',
    blogTitleId: 'blog-title',
    blogSeeAll: 'See all posts',
    blogPageTitle: 'Blog – Bastian Jakobi',
    blogPageDescription:
      'A collection of notes and thoughts, by Bastian Jakobi, on software development, software architecture, AI and technology as a whole.',
    blogPageSubtitle:
      'A collection of notes and thoughts on software development, software architecture, AI and technology as a whole.',
    blogEmpty: 'No posts published yet.',
    blogBack: 'All posts',
    emailHref: 'mailto:hello@bastianjakobi.com?subject=New%20contact%20request',
    legalLabel: 'Legal',
    legalNotice: 'Legal Notice',
    privacyPolicy: 'Privacy policy',
  },
  de: {
    htmlLang: 'de',
    title: 'Bastian Jakobi – Solution Architect & Lead Software Engineer',
    description:
      'Bastian Jakobi ist Solution Architect und Lead Software Engineer mit Schwerpunkt auf Webtechnologien und KI-gestützter Softwareentwicklung.',
    socialDescription:
      'Bastian Jakobi ist Solution Architect und Lead Software Engineer mit Schwerpunkt auf Webtechnologien und KI-gestützter Softwareentwicklung.',
    canonical: 'https://bastianjakobi.com/de/',
    ogLocale: 'de_DE',
    alternateOgLocale: 'en_GB',
    jobTitle: 'Solution Architect und Lead Software Engineer',
    mainId: 'inhalt',
    aboutId: 'ueber-mich',
    aboutTitleId: 'ueber-mich-titel',
    projectsId: 'projekte',
    projectsTitleId: 'projekte-titel',
    skip: 'Zum Inhalt springen',
    navLabel: 'Hauptnavigation',
    homeLabel: 'Bastian Jakobi – Startseite',
    aboutNav: 'Über mich',
    projectsNav: 'Projekte',
    blogNav: 'Blog',
    themeLabel: 'Zwischen hellem und dunklem Modus wechseln',
    languageLabel: 'Sprachauswahl',
    aboutTitle: 'Von der Skizze zur Software',
    aboutLead:
      'Ich begleite ein Vorhaben am liebsten von der ersten Skizze bis zum Release. Bei Capgemini entwerfe ich Webanwendungen und leite ein internationales Entwicklerteam fachlich an. Ich habe über fünf Jahre Berufserfahrung und einen Master in Computer Science and Media.',
    fields: [
      {
        title: 'Weboberflächen',
        body: 'Ich entwickle Benutzeroberflächen mit TypeScript, React und Angular. Bei komplexen Microfrontend-Architekturen ist mir wichtig, dass sich mehrere Frontends wie eine einzige Anwendung anfühlen.',
      },
      {
        title: 'KI-Agenten',
        body: 'Ich entwickle eigene Agenten, Skills und MCP-Server für Tools wie Claude Code. Mit Multi-Agenten-Systemen automatisiere ich Routineaufgaben in der Softwareentwicklung.',
      },
      {
        title: 'Backend-Systeme',
        body: 'Für meine Fullstack-Anwendungen habe ich unter anderem Node.js, Java, PostgreSQL und Docker eingesetzt. Ich plane neue Funktionen mit und koordiniere die Umsetzung.',
      },
    ],
    resumeLabel: 'Lebenslauf ansehen',
    resumeHref:
      'https://bastianjakobi.notion.site/Lebenslauf-db301666a84541db9661822977fe9da2?source=copy_link',
    projectsEmpty: 'Noch keine Projekte veröffentlicht.',
    viewProject: 'Projekt ansehen',
    viewCode: 'Code ansehen',
    blogId: 'blog',
    blogTitleId: 'blog-titel',
    blogSeeAll: 'Alle Beiträge',
    blogPageTitle: 'Blog – Bastian Jakobi',
    blogPageDescription:
      'Eine Sammlung von Notizen und Gedanken von Bastian Jakobi zu den Themen Softwareentwicklung, Softwarearchitektur, KI und Technologie im Allgemeinen.',
    blogPageSubtitle:
      'Eine Sammlung von Notizen und Gedanken zu den Themen Softwareentwicklung, Softwarearchitektur, KI und Technologie im Allgemeinen.',
    blogEmpty: 'Noch keine Beiträge veröffentlicht.',
    blogBack: 'Alle Beiträge',
    emailHref: 'mailto:hello@bastianjakobi.com?subject=Neue%20Kontaktanfrage',
    legalLabel: 'Rechtliches',
    legalNotice: 'Impressum',
    privacyPolicy: 'Datenschutzerklärung',
  },
} as const;
