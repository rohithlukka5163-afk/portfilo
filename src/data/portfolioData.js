/**
 * Centralized Portfolio Data & Configuration
 * ------------------------------------------
 * Edit profile links, skill proficiency values, project URLs,
 * and contact endpoint settings from this single file.
 */

export const portfolioData = {
  profile: {
    name: 'Rohith Lukka',
    shortName: 'RL',
    role: '3rd Year B.Tech IT Student & Aspiring Full Stack Developer',
    heroHeading: "Hey, I'm Rohith Lukka.",
    heroSubtitle: 'Building Digital Experiences Through Code.',
    heroDescription:
      "I'm an Information Technology student passionate about web development, programming, and creating innovative solutions to real-world problems.",
    typingRoles: [
      'Full Stack Developer',
      'Web Developer',
      'Problem Solver',
      'Tech Enthusiast',
    ],
    email: 'rohithlukka5163@gmail.com',
    phone: '+91 73867 81956',
    location: 'Guntur, Andhra Pradesh, India',
    avatar: '/images/profile-avatar.jpg',
    resumeUrl: '/Rohith_Lukka_Resume.pdf',
    socials: {
      github: {
        label: 'GitHub',
        // Replace with your exact GitHub profile URL when ready
        url: 'https://github.com/rohithlukka',
        handle: '@rohithlukka',
      },
      linkedin: {
        label: 'LinkedIn',
        // Replace with your exact LinkedIn profile URL when ready
        url: 'https://www.linkedin.com/in/rohith-lukka',
        handle: 'Rohith Lukka',
      },
      email: {
        label: 'Email',
        url: 'mailto:rohithlukka5163@gmail.com',
        handle: 'rohithlukka5163@gmail.com',
      },
    },
  },

  about: {
    badge: 'About Me',
    heading: 'Turning curiosity into clean, functional software.',
    paragraphs: [
      "I'm Rohith Lukka, a 3rd-year B.Tech Information Technology student at R.V.R. & J.C. College of Engineering in Guntur, India. My journey into technology started with a desire to understand how everyday tools work—and quickly evolved into building web interfaces, backend logic, and practical hardware prototypes.",
      'I enjoy bridging core programming fundamentals in C, Java, and Python with modern web technologies like React.js, Node.js, Express.js, Firebase, and SQL. Whether designing responsive user interfaces or wiring sensor-driven Arduino circuits, I focus on clarity, reliability, and real-world usability.',
      'My goal is to grow into a versatile Full Stack Developer who contributes to high-impact engineering teams, ships thoughtful products, and continuously sharpens problem-solving skills.',
    ],
    education: {
      degree: 'B.Tech – Information Technology',
      year: '3rd Year Student',
      college: 'R.V.R. & J.C. College of Engineering',
      location: 'Guntur, India',
      languages: ['English', 'Telugu'],
      interests: ['Full Stack Web', 'System Problem Solving', 'Cricket', 'Music'],
    },
    stats: [
      {
        id: 'projects',
        value: 5,
        suffix: '+',
        label: 'Projects Built',
        detail: 'Web apps & IoT systems',
      },
      {
        id: 'technologies',
        value: 14,
        suffix: '+',
        label: 'Technologies Explored',
        detail: 'Languages, frameworks & tools',
      },
      {
        id: 'academic',
        value: 3,
        suffix: 'rd Yr',
        label: 'B.Tech IT Standing',
        detail: 'R.V.R. & J.C. College',
      },
      {
        id: 'learning',
        value: 100,
        suffix: '%',
        label: 'Growth Mindset',
        detail: 'Hands-on daily practice',
      },
    ],
  },

  // Skill levels are intentionally realistic and fully editable (0 - 100).
  skillCategories: [
    {
      id: 'programming',
      title: 'Programming',
      subtitle: 'Core logic, algorithms & problem solving',
      accent: 'from-blue-500 to-cyan-400',
      skills: [
        { name: 'C', level: 80, stage: 'Strong Foundation', note: 'Pointers, memory & structured logic' },
        { name: 'Python', level: 76, stage: 'Intermediate', note: 'Scripting & algorithmic problem solving' },
        { name: 'Java', level: 74, stage: 'Intermediate', note: 'OOP principles & core collections' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'Interactive, responsive & accessible interfaces',
      accent: 'from-cyan-400 to-blue-500',
      skills: [
        { name: 'HTML', level: 86, stage: 'Proficient', note: 'Semantic structure & accessibility' },
        { name: 'CSS', level: 82, stage: 'Proficient', note: 'Responsive layouts, Flexbox & Grid' },
        { name: 'JavaScript', level: 78, stage: 'Intermediate', note: 'ES6+, DOM APIs & async fetch' },
        { name: 'React.js', level: 72, stage: 'Building', note: 'Components, hooks & state flow' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Database',
      subtitle: 'APIs, persistence & data modeling',
      accent: 'from-violet-500 to-blue-500',
      skills: [
        { name: 'SQL', level: 75, stage: 'Intermediate', note: 'Relational queries, joins & schemas' },
        { name: 'Node.js', level: 68, stage: 'Building', note: 'Runtime fundamentals & REST services' },
        { name: 'Express.js', level: 65, stage: 'Building', note: 'Routing, middleware & API endpoints' },
        { name: 'Firebase', level: 64, stage: 'Building', note: 'Auth, Firestore & cloud hosting' },
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      subtitle: 'Version control & developer workflow',
      accent: 'from-blue-400 to-violet-500',
      skills: [
        { name: 'VS Code', level: 86, stage: 'Daily Driver', note: 'Extensions, debugging & shortcuts' },
        { name: 'Git', level: 74, stage: 'Intermediate', note: 'Branching, commits & merge workflows' },
        { name: 'GitHub', level: 76, stage: 'Intermediate', note: 'Repositories, collaboration & pages' },
      ],
    },
  ],

  projects: [
    {
      id: 'automatic-streetlight',
      title: 'Automatic Streetlight System',
      category: 'Hardware & IoT',
      featured: true,
      tagline: 'Smart energy-saving lighting automation driven by ambient light and motion detection.',
      description:
        'An embedded automation system built with Arduino UNO that combines an LDR (Light Dependent Resistor) sensor and a PIR motion sensor to dynamically control street illumination—keeping roads safe while minimizing power waste during low-traffic hours.',
      highlights: [
        'Ambient dusk-to-dawn threshold detection using LDR analog sensing',
        'PIR motion-triggered brightness boost for passing pedestrians and vehicles',
        'Automated relay/LED switching logic calibrated to cut unnecessary energy draw',
      ],
      technologies: ['Arduino UNO', 'LDR Sensor', 'PIR Sensor', 'Embedded C', 'Automatic Lighting Control'],
      image: '/images/project-streetlight.jpg',
      // Replace null with liveUrl or githubUrl strings when published
      liveUrl: null,
      githubUrl: null,
      placeholderRepoPath: 'https://github.com/rohithlukka/automatic-streetlight-system',
      demoType: 'streetlight',
    },
    {
      id: 'weather-dashboard',
      title: 'Weather Dashboard',
      category: 'Web Development',
      featured: true,
      tagline: 'Real-time meteorological dashboard with dynamic city search and atmospheric telemetry.',
      description:
        'A responsive web application built with HTML, CSS, and JavaScript that integrates live Weather API data to display current temperature, humidity, wind velocity, sky conditions, and multi-day outlook in a clean dark interface.',
      highlights: [
        'Asynchronous Weather API integration with loading and error states',
        'Dynamic metric cards for temperature, wind speed, and atmospheric conditions',
        'Responsive grid layout tailored for mobile and desktop viewports',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Weather API'],
      image: '/images/project-weather.jpg',
      liveUrl: null,
      githubUrl: null,
      placeholderRepoPath: 'https://github.com/rohithlukka/weather-dashboard',
      demoType: 'weather',
    },
    {
      id: 'todo-list-app',
      title: 'To-Do List Application',
      category: 'Web Development',
      featured: false,
      tagline: 'Fast, persistent task organizer powered by vanilla JavaScript and browser Local Storage.',
      description:
        'A clean productivity web app engineered with JavaScript and Local Storage persistence so tasks, completion states, and filters survive page reloads without requiring a backend database.',
      highlights: [
        'Zero-latency CRUD operations with instant Local Storage synchronization',
        'Filter tasks by Active, Completed, and All with completion tracking',
        'Keyboard-friendly input flow and clean state management',
      ],
      technologies: ['JavaScript', 'Local Storage', 'HTML5', 'CSS3'],
      image: '/images/project-todo.jpg',
      liveUrl: null,
      githubUrl: null,
      placeholderRepoPath: 'https://github.com/rohithlukka/todo-list-app',
      demoType: 'todo',
    },
    {
      id: 'personal-portfolio',
      title: 'Personal Portfolio Website',
      category: 'Web Development',
      featured: false,
      tagline: 'Modern responsive developer showcase highlighting skills, projects, and contact flow.',
      description:
        'A responsive personal portfolio crafted to present technical projects, academic background, and developer identity across mobile, tablet, and desktop screens with smooth navigation and clean visual hierarchy.',
      highlights: [
        'Fluid responsive architecture across breakpoints',
        'Accessible semantic markup and SEO-ready metadata',
        'Modular component layout with smooth interactive transitions',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
      image: '/images/project-portfolio.svg',
      liveUrl: null,
      githubUrl: null,
      placeholderRepoPath: 'https://github.com/rohithlukka/personal-portfolio',
      demoType: 'portfolio',
    },
    {
      id: 'smart-helmet',
      title: 'Smart Helmet with Spectacle Support & Anti-Fog Ventilation',
      category: 'Hardware & IoT',
      featured: false,
      tagline: 'Ergonomic rider safety concept solving temple pressure and visor fogging for eyeglass wearers.',
      description:
        'An engineering design solution focused on two-wheeler riders who wear spectacles—integrating recessed temple channels in interior helmet padding alongside targeted anti-fog micro-ventilation airflow to prevent moisture condensation on lenses.',
      highlights: [
        'Ergonomic temple-relief padding channels eliminating ear and frame compression',
        'Directed brow-to-visor airflow path reducing breathing moisture condensation',
        'Designed for everyday commuter comfort and uncompromised visibility',
      ],
      technologies: ['Ergonomic Design', 'Airflow Ventilation', 'Hardware Concept', 'Rider Safety'],
      image: '/images/project-smart-helmet.jpg',
      liveUrl: null,
      githubUrl: null,
      placeholderRepoPath: 'https://github.com/rohithlukka/smart-helmet-concept',
      demoType: 'helmet',
    },
  ],

  timeline: [
    {
      id: 'btech-it',
      period: '2024 – Present',
      type: 'Education',
      title: 'B.Tech in Information Technology (3rd Year)',
      organization: 'R.V.R. & J.C. College of Engineering',
      location: 'Guntur, India',
      description:
        'Pursuing undergraduate engineering in Information Technology with focus on Data Structures, Object-Oriented Programming, Database Management Systems (SQL), Computer Networks, and Web Engineering.',
      tags: ['Information Technology', '3rd Year', 'C / Java / Python', 'SQL'],
    },
    {
      id: 'fullstack-track',
      period: '2025 – Present',
      type: 'Development Focus',
      title: 'Full Stack Web Development Track',
      organization: 'Self-Directed Engineering & Project Builds',
      location: 'React, Node.js & Cloud',
      description:
        'Building end-to-end web interfaces and backend fundamentals using React.js, Tailwind CSS, Node.js, Express.js, and Firebase while practicing clean Git/GitHub version control workflows.',
      tags: ['React.js', 'Node.js', 'Express.js', 'Firebase', 'Git & GitHub'],
    },
    {
      id: 'iot-innovation',
      period: '2025',
      type: 'Project Milestone',
      title: 'Hardware & Embedded Systems Prototyping',
      organization: 'Academic & Practical Innovation',
      location: 'Arduino & Sensor Integration',
      description:
        'Designed and implemented an Automatic Streetlight System using Arduino UNO, LDR, and PIR sensors, and conceptualized a Smart Helmet with Spectacle Support and Anti-Fog Ventilation System.',
      tags: ['Arduino UNO', 'LDR & PIR Sensors', 'Problem Solving', 'Hardware Design'],
    },
    {
      id: 'frontend-foundations',
      period: '2024 – 2025',
      type: 'Certification & Practice',
      title: 'Core Programming & Web Foundations',
      organization: 'Continuous Learning & Hands-On Practice',
      location: 'Web & Algorithms',
      description:
        'Mastered semantic HTML, modern CSS layouts, JavaScript DOM & API integration by shipping a Weather Dashboard, Local Storage To-Do application, and responsive portfolio interfaces.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Weather API', 'Local Storage'],
    },
  ],

  contact: {
    // Real FormSubmit AJAX endpoint targeting Rohith's email address from his resume.
    // Override via VITE_CONTACT_ENDPOINT in .env if switching to Formspree/Web3Forms/custom backend.
    endpoint:
      import.meta.env.VITE_CONTACT_ENDPOINT ||
      'https://formsubmit.co/ajax/rohithlukka5163@gmail.com',
    providerName: 'FormSubmit',
  },
};
