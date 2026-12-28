// Static, reviewed translations. Official certification names remain unchanged.
(() => {
  const english = {
  "text.1": "Skip to content",
  "text.2": "Profile",
  "text.3": "Projects",
  "text.4": "Certifications",
  "text.5": "Contact",
  "text.6": "Rafael Portillo García · Analyst at Accenture",
  "text.7": "I develop solutions across <strong>Software Engineering, Artificial Intelligence and DevOps &amp; Cloud</strong>, focusing on backend development, automation and maintainable systems.",
  "text.8": "View projects ↓",
  "text.9": "Download CV",
  "text.10": "Engineering is the starting point.",
  "text.11": "Connecting software development, applied AI and operations to design complete solutions, from business logic to delivery.",
  "text.12": "Backend development, APIs, data and the foundations of reliable software.",
  "text.13": "Predictive models, AI integration and exploration of LLM-based systems.",
  "text.14": "Containers, CI/CD and infrastructure as the foundation for repeatable delivery.",
  "text.15": "Technical curiosity. Product focus.",
  "text.16": "My education combines cross-platform application development with a Master’s in Artificial Intelligence and Big Data. I currently work as an Analyst at Accenture and continue to build my expertise in modern software, applied AI and automation.",
  "text.17": "I take a pragmatic approach: understand the problem, design a clear solution and automate repeatable work. Technology should add value without unnecessary complexity.",
  "text.18": "Education",
  "text.19": "Focus",
  "text.20": "Cross-platform development · AI & Big Data",
  "text.21": "Software, AI & automation",
  "text.22": "AI built on sound engineering.",
  "text.23": "AI Native describes the direction of my work: software where AI is useful, observable and well integrated. Demonstrated work is distinguished from areas I am still exploring.",
  "text.24": "Demonstrated work",
  "text.25": "Applied ML",
  "text.26": "Public vehicle price prediction project built with XGBoost, Flutter and Docker.",
  "text.27": "In progress",
  "text.28": "Exploring LLM integration, agentic workflows and intelligent automation; this is not presented as production experience.",
  "text.29": "Target design pattern",
  "text.30": "From intent to an operable service",
  "text.31": "A conceptual overview, rather than a specific deployed architecture.",
  "text.32": "Technology in context, beyond percentages.",
  "text.33": "A stack organized by work domain and technical context. Technologies are presented through their role in projects, professional experience and continuous learning, rather than proficiency percentages.",
  "text.34": "Building services, application logic and integrations.",
  "text.35": "Applied machine learning, generative AI, agents and intelligent automation.",
  "text.36": "Relational persistence, NoSQL and data technologies.",
  "text.37": "Automating software delivery and development operations.",
  "text.38": "Cloud environments, infrastructure and systems.",
  "text.39": "Model lifecycle, experimentation and delivery.",
  "text.40": "Cross-platform applications and service integration.",
  "text.41": "Development tools and environment.",
  "text.42": "Selected public projects.",
  "text.43": "Projects based on the information available in their public repositories, without undocumented metrics or demos.",
  "text.44": "Car price prediction",
  "text.45": "An application for estimating used car prices, combining XGBoost, a Flutter frontend and a Docker environment.",
  "text.46": "Problem",
  "text.47": "Solution",
  "text.48": "Decision",
  "text.49": "Estimating used car prices.",
  "text.50": "An XGBoost machine learning model and a Flutter application.",
  "text.51": "Docker for a reproducible environment.",
  "text.52": "View repository ↗",
  "text.53": "Visual KPI monitoring",
  "text.54": "A visual monitoring application with KPI charts, developed primarily in Dart.",
  "text.55": "Inventory management",
  "text.56": "An inventory management system for businesses, developed primarily in Dart.",
  "text.57": "Experience and education.",
  "text.58": "Professional experience in software, applied AI, automation and infrastructure, listed from most recent to oldest.",
  "text.59": "Professional experience",
  "text.60": "Nov. 2026<br>— Present",
  "text.61": "Accenture · Málaga, Spain · Hybrid",
  "text.62": "I work in teams focused on developing agentic solutions, combining software engineering, automation and AI operations practices.",
  "text.63": "Development and implementation of agent-based architectures using agentic harnesses.",
  "text.64": "Application of SDD practices and software development best practices to build structured, maintainable solutions.",
  "text.65": "Integration of automation, DevOps and LLMOps practices throughout the development and delivery of agentic solutions.",
  "text.66": "DevOps / AI Agent Developer",
  "text.67": "Roomdoo · Remote",
  "text.68": "Development of AI agents with LangChain and OpenAI, integrated into production workflows.",
  "text.69": "CI/CD pipelines and automation with AWS and GitHub Actions.",
  "text.70": "Infrastructure as code with Terraform and automated knowledge base vectorization.",
  "text.71": "DevOps / Full Stack Developer",
  "text.72": "Zaitec · Remote",
  "text.73": "Development and deployment of cross-platform mobile applications.",
  "text.74": "Integrations with Firebase and REST APIs.",
  "text.75": "CI/CD pipelines and development and deployment automation with GitHub Actions.",
  "text.76": "Education",
  "text.77": "Master’s in Big Data and Artificial Intelligence",
  "text.78": "UDIMA · Completed",
  "text.79": "Cross-Platform Application Development (DAM)",
  "text.80": "Certifications and credentials.",
  "text.81": "Credentials and badges earned through technical training and professional platforms. Official titles and available identifiers are preserved.",
  "text.82": "8 CREDENTIALS",
  "text.83": "3 CREDENTIALS",
  "text.84": "1 CREDENTIAL",
  "text.85": "4 CREDENTIALS",
  "text.86": "2 CREDENTIALS",
  "text.87": "View credential ↗",
  "text.88": "Let’s talk about what you want to build.",
  "text.89": "Find me on GitHub and LinkedIn, or get in touch by email.",
  "text.90": "Send an email",
  "text.91": "PDF résumé ↓",
  "text.92": "Designed and built for the open web",
  "email.close": "Close",
  "email.title": "Let’s talk by email.",
  "email.description": "Copy my address or open it in your email app.",
  "email.copy": "Copy address",
  "email.open": "Open email app"
};
  const elements = [...document.querySelectorAll('[data-i18n]')];
  const spanish = new Map(elements.map(element => [element, element.innerHTML]));
  const selector = document.querySelector('#language');
  const description = document.querySelector('meta[name="description"]');
  const spanishDescription = description.content;

  function setLanguage(language, announce = false) {
    const lang = language === 'en' ? 'en' : 'es';
    document.documentElement.lang = lang;
    selector.value = lang;
    elements.forEach(element => {
      element.innerHTML = lang === 'en' ? english[element.dataset.i18n] : spanish.get(element);
    });
    description.content = lang === 'en'
      ? 'Portfolio of Rafael Portillo García, AI Engineer and Analyst at Accenture.'
      : spanishDescription;
    document.querySelector('.hero-tags').setAttribute('aria-label', lang === 'en' ? 'Specialties' : 'Especialidades');
    const themeButton = document.querySelector('#theme');
    const dark = document.documentElement.dataset.theme === 'dark';
    themeButton.setAttribute('aria-label', lang === 'en'
      ? (dark ? 'Switch to light theme' : 'Switch to dark theme')
      : (dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'));
    const menuButton = document.querySelector('#menu-toggle');
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.textContent = lang === 'en' ? (open ? 'Close' : 'Menu') : (open ? 'Cerrar' : 'Menú');
    if (announce) document.querySelector('#language-status').textContent = lang === 'en' ? 'Language changed to English.' : 'Idioma cambiado a español.';
    try { localStorage.setItem('portfolio-language', lang); } catch { /* The selector also works without storage. */ }
  }

  let savedLanguage;
  try { savedLanguage = localStorage.getItem('portfolio-language'); } catch { /* Default to Spanish. */ }
  setLanguage(savedLanguage);
  selector.addEventListener('change', () => setLanguage(selector.value, true));
})();
