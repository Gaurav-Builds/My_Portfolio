export const PORTFOLIO_DATA = {
  brand: {
    name: 'BUILDSWITHGAURAV',
    seriesTag: 'GAURAV KUMAR • PORTFOLIO',
    seasonLabel: 'EDITION 2026 • 6 CHAPTERS',
  },

  profile: {
    name: 'Gaurav Kumar',
    handle: '@Gaurav-Builds',
    role: 'Aspiring Data Science, DevOps & Cloud, AI Prompt Engineer and Developer',
    currentCompany: 'ASPIRING DATA SCIENCE, DEVOPS & CLOUD, AI PROMPT ENGINEER AND DEVELOPER',
    heroTitle: 'BUILDING RELIABLE SOFTWARE, CLOUD & AI SYSTEMS',
    heroSubtitle:
      'Aspiring Data Science, DevOps & Cloud, AI Prompt Engineer and Developer with hands-on experience in Python data workflows, LLM prompt engineering, Docker, CI/CD pipelines, Nginx, and AWS deployment.',
    statusBadge: 'Aspiring Data Science, DevOps & Cloud, AI Prompt Engineer and Developer • Open to Roles',
    year: '2026',
    credentialTag: 'B.TECH CSE • 2026',
    location: 'Vadodara, Gujarat, India',
    email: 'gaurav.connect2003@gmail.com',
    // Optional: paste a Formspree / Web3Forms endpoint URL to enable direct POST submissions.
    // When empty, the contact form opens a pre-filled mailto: draft + copyable message so nothing is ever lost.
    contactEndpoint: '',
    resumeUrl: '/Gaurav_Kumar_Resume.pdf',
    resumeFileName: 'Gaurav_Kumar_Resume.pdf',
    images: {
      suit: '/images/gaurav-black-suit-red.webp',
      blazer: '/images/gaurav-blazer-red.webp',
      stage: '/images/gaurav-stage-red.webp',
    },
  },

  // Persona selector dynamically reorders projects & highlights relevant skills
  viewerProfiles: [
    {
      id: 'recruiter',
      label: 'Recruiter',
      color: '#E50914',
      focus: 'Production Experience, Cloud/DevOps & Leadership',
      pitch:
        'Currently a Junior Developer at Neptune Technolab Pvt Ltd (B.Tech CSE, 2026) with prior Data Science Internship experience, Cloud certification (CC/26/T8/TC-18734), and T&P leadership.',
      priorityProjectIds: [
        'prod-nodejs-cicd',
        'aws-cloud-deploy',
        'mern-code-compiler',
        'jarvis-ai-assistant',
        'gaurav-shopping-mart',
        'iot-arduino-systems',
      ],
      highlightSkills: [1, 2, 3, 6, 7],
    },
    {
      id: 'devops',
      label: 'Cloud & DevOps',
      color: '#0071EB',
      focus: 'Docker, Nginx, GitHub Actions CI/CD & AWS',
      pitch:
        'Focused on repeatable deployments: Docker containerization, Nginx reverse-proxy routing, automated GitHub Actions CI/CD pipelines, and AWS EC2/S3 provisioning.',
      priorityProjectIds: [
        'prod-nodejs-cicd',
        'aws-cloud-deploy',
        'mern-code-compiler',
        'jarvis-ai-assistant',
        'iot-arduino-systems',
        'gaurav-shopping-mart',
      ],
      highlightSkills: [1, 3, 4, 6, 8],
    },
    {
      id: 'ai',
      label: 'Data & AI',
      color: '#F59E0B',
      focus: 'Python EDA, ML Fundamentals & Prompt Engineering',
      pitch:
        'Hands-on Data Science Internship background in Python data cleaning, preprocessing, and EDA, paired with voice-driven AI desktop automation and structured LLM prompting.',
      priorityProjectIds: [
        'jarvis-ai-assistant',
        'prod-nodejs-cicd',
        'mern-code-compiler',
        'aws-cloud-deploy',
        'iot-arduino-systems',
        'gaurav-shopping-mart',
      ],
      highlightSkills: [2, 5, 9, 1, 7],
    },
    {
      id: 'techlead',
      label: 'Tech Lead',
      color: '#10B981',
      focus: 'System Architecture, Full-Stack & Reliability',
      pitch:
        'Full-lifecycle engineering from React/Node.js REST services and MERN execution flows to Linux shell ops, embedded GSM hardware alerts, and clean CI/CD delivery.',
      priorityProjectIds: [
        'mern-code-compiler',
        'prod-nodejs-cicd',
        'aws-cloud-deploy',
        'jarvis-ai-assistant',
        'iot-arduino-systems',
        'gaurav-shopping-mart',
      ],
      highlightSkills: [1, 6, 7, 4, 10],
    },
  ],

  socials: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/Gaurav-Builds', handle: 'github.com/Gaurav-Builds' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/gaurav-kumar-2688771b3',
      handle: 'linkedin.com/in/gaurav-kumar-2688771b3',
    },
    { id: 'twitter', label: 'X / Twitter', url: 'https://x.com/gauravkumaerz7?s=11', handle: '@gauravkumaerz7' },
    { id: 'email', label: 'Email', url: 'mailto:gaurav.connect2003@gmail.com', handle: 'gaurav.connect2003@gmail.com' },
  ],

  chapters: [
    { id: 'intro', label: '01 Intro', progress: 0.03 },
    { id: 'billboard', label: '02 Feature', progress: 0.19 },
    { id: 'projects', label: '03 Projects', progress: 0.28 },
    { id: 'stack', label: '04 Top 10', progress: 0.67 },
    { id: 'resume', label: '05 Resume', progress: 0.83 },
    { id: 'finale', label: '06 Contact', progress: 1.0 },
  ],

  // Tip: Set liveUrl to a verified deployed URL when live, and update repoUrl with each exact repository slug.
  projects: [
    {
      id: 'prod-nodejs-cicd',
      episode: 'EP 01',
      title: 'PRODUCTION NODE.JS CI/CD',
      subtitle: 'Docker + Nginx Reverse Proxy + GitHub Actions Pipeline',
      category: 'DevOps Architecture',
      year: '2026',
      stackBadge: 'Docker • CI/CD',
      statusBadge: 'CONTAINERIZED',
      accent: '#E50914',
      secondary: '#FF6B6B',
      tags: ['Docker', 'Nginx', 'GitHub Actions', 'Node.js'],
      architectureFlow: ['Git Push', 'Actions CI', 'Docker Image', 'Nginx Proxy', 'Node App'],
      summary:
        'Containerized a Node.js web service with Docker, placed Nginx in front as a reverse proxy, and automated build-and-deploy steps with GitHub Actions to eliminate manual SSH deployments.',
      highlights: [
        'Replaced manual multi-step server updates with a single push-triggered GitHub Actions pipeline',
        'Packaged runtime dependencies inside Docker for predictable environment parity',
        'Configured Nginx reverse-proxy routing for clean upstream traffic handling',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'pipeline',
    },
    {
      id: 'aws-cloud-deploy',
      episode: 'EP 02',
      title: 'AWS CLOUD DEPLOYMENT',
      subtitle: 'EC2 Compute Provisioning & Amazon S3 Storage Setup',
      category: 'Cloud Infrastructure',
      year: '2026',
      stackBadge: 'AWS EC2 + S3',
      statusBadge: 'CLOUD INFRA',
      accent: '#F43F5E',
      secondary: '#FB923C',
      tags: ['AWS EC2', 'Amazon S3', 'Linux SSH', 'Cloud'],
      architectureFlow: ['Client HTTPS', 'Security Group', 'EC2 Linux', 'Amazon S3'],
      summary:
        'Provisioned and deployed web workloads on AWS EC2 Linux instances using key-based SSH administration, paired with Amazon S3 buckets for decoupled asset and media storage.',
      highlights: [
        'Configured EC2 instances with key-pair SSH access and Linux shell deployment scripts',
        'Separated static/asset storage into Amazon S3 for scalable object management',
        'Reinforced with InternsElite Cloud Computing Training (IaaS/PaaS/SaaS & networking)',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'cloud',
    },
    {
      id: 'mern-code-compiler',
      episode: 'EP 03',
      title: 'MERN CODE COMPILER',
      subtitle: 'Browser Code Editor, REST API & Execution Workspace',
      category: 'Full-Stack Web',
      year: '2025',
      stackBadge: 'MERN Stack',
      statusBadge: 'FULL STACK',
      accent: '#EC4899',
      secondary: '#8B5CF6',
      tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      architectureFlow: ['React UI', 'Express REST', 'Node Runner', 'MongoDB'],
      summary:
        'Built an online browser code compiler backed by MongoDB, Express.js, React.js, and Node.js with structured REST endpoints for submitting code and returning execution output.',
      highlights: [
        'Designed React editor & output panes communicating with Express.js REST APIs',
        'Implemented Node.js backend request handling and MongoDB data persistence',
        'Built responsive layout for smooth testing across desktop and tablet screens',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'editor',
    },
    {
      id: 'jarvis-ai-assistant',
      episode: 'EP 04',
      title: 'J.A.R.V.I.S AI ASSISTANT',
      subtitle: 'Voice-Controlled Python Desktop & Prompt Automation',
      category: 'AI & Python',
      year: '2025',
      stackBadge: 'Python + AI',
      statusBadge: 'VOICE AI',
      accent: '#EF4444',
      secondary: '#F59E0B',
      tags: ['Python', 'Prompt Engineering', 'Speech AI', 'Automation'],
      architectureFlow: ['Voice Mic', 'Speech Parse', 'Prompt Logic', 'OS Task'],
      summary:
        'Developed a voice-controlled Python assistant that translates spoken commands into desktop automation workflows, application launches, and quick information lookups.',
      highlights: [
        'Parsed natural spoken intents into deterministic Python task handlers',
        'Automated local desktop actions and web information retrieval hands-free',
        'Applied structured output handling and iterative prompt refinement for reliability',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'waveform',
    },
    {
      id: 'gaurav-shopping-mart',
      episode: 'EP 05',
      title: 'GAURAV SHOPPING MART',
      subtitle: 'Responsive E-Commerce Storefront & Dynamic Cart State',
      category: 'Frontend Engineering',
      year: '2024',
      stackBadge: 'HTML • CSS • JS',
      statusBadge: 'STOREFRONT',
      accent: '#DC2626',
      secondary: '#38BDF8',
      tags: ['JavaScript', 'HTML5', 'CSS3', 'Responsive UI'],
      architectureFlow: ['Catalog UI', 'Filter State', 'Cart Engine', 'Checkout'],
      summary:
        'Designed and implemented a responsive e-commerce storefront in vanilla JavaScript, HTML5, and CSS3 with dynamic add/remove/quantity shopping cart calculations.',
      highlights: [
        'Implemented real-time cart quantity controls and live subtotal recalculation',
        'Built mobile-friendly responsive product grid and navigation layout',
        'Structured modular DOM state updates without heavy framework overhead',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'storefront',
    },
    {
      id: 'iot-arduino-systems',
      episode: 'EP 06',
      title: 'ARDUINO & GSM IOT SUITE',
      subtitle: 'Bluetooth Home Automation & GSM Transformer Fault Alert',
      category: 'Embedded & Android',
      year: '2024',
      stackBadge: 'Arduino + Android',
      statusBadge: 'IOT SYSTEMS',
      accent: '#E50914',
      secondary: '#A855F7',
      tags: ['Arduino', 'Android', 'GSM SMS', 'Bluetooth'],
      architectureFlow: ['Sensors', 'Arduino MCU', 'BT / GSM', 'Android / SMS'],
      summary:
        'Built two integrated hardware-software projects: a Bluetooth-controlled Android home appliance switchboard and an embedded GSM transformer monitor that dispatches fault SMS alerts.',
      highlights: [
        'Connected custom Android controller commands over Bluetooth to Arduino relay hardware',
        'Built automated GSM SMS alert triggering upon transformer fault detection',
        'Complemented by event-driven Android BroadcastReceiver system event handling',
      ],
      liveUrl: null,
      repoUrl: 'https://github.com/Gaurav-Builds?tab=repositories',
      repoLabel: 'Browse on GitHub',
      visualPattern: 'iot',
    },
  ],

  // Focused top 6 engineering projects in the Resume Dossier (quality over filler)
  allResumeProjects: [
    {
      title: 'Production Node.js Application — Docker + Nginx + CI/CD',
      desc: 'Containerized Node.js service with Docker, Nginx reverse proxy, and GitHub Actions CI/CD automation.',
    },
    {
      title: 'AWS Cloud Deployment Project',
      desc: 'Deployed web applications on AWS EC2 with key-based SSH access and Amazon S3 object storage.',
    },
    {
      title: 'MERN Code Compiler',
      desc: 'Online browser code compiler built with MongoDB, Express.js, React.js, Node.js, and REST APIs.',
    },
    {
      title: 'J.A.R.V.I.S AI Assistant',
      desc: 'Voice-controlled Python AI assistant automating desktop workflows and information retrieval.',
    },
    {
      title: 'Gaurav Shopping Mart (E-Commerce Website)',
      desc: 'Responsive storefront with dynamic JavaScript shopping cart state and live subtotal updates.',
    },
    {
      title: 'Arduino Home Automation & GSM Fault Detection Suite',
      desc: 'Bluetooth Android appliance automation and embedded GSM transformer fault SMS alert system.',
    },
  ],

  // Honest proficiency tiers consistent across portfolio & PDF (no arbitrary % claims)
  topSkills: [
    { rank: 1, name: 'Docker & CI/CD', category: 'DevOps', tier: 'Hands-On', desc: 'Containers, GitHub Actions, Jenkins' },
    { rank: 2, name: 'Python & EDA', category: 'Data Science', tier: 'Core', desc: 'Pandas, NumPy, Matplotlib, Data Cleaning' },
    { rank: 3, name: 'AWS (EC2 & S3)', category: 'Cloud', tier: 'Foundational', desc: 'EC2 Deployment, SSH, S3 Storage Basics' },
    { rank: 4, name: 'Linux & Shell', category: 'Systems', tier: 'Hands-On', desc: 'Linux Admin, Bash Scripting, Server Ops' },
    { rank: 5, name: 'Prompt Engineering', category: 'AI / LLMs', tier: 'Hands-On', desc: 'Structured Outputs & Iterative Refinement' },
    { rank: 6, name: 'Nginx & Git', category: 'Infra', tier: 'Hands-On', desc: 'Reverse Proxy, Git Workflows, Automation' },
    { rank: 7, name: 'React & Node.js', category: 'Web Stack', tier: 'Hands-On', desc: 'MERN Apps, REST APIs, JavaScript' },
    { rank: 8, name: 'MySQL & MongoDB', category: 'Database', tier: 'Foundational', desc: 'MySQL Queries & MongoDB Basics' },
    { rank: 9, name: 'ML Fundamentals', category: 'Analytics', tier: 'Foundational', desc: 'Data Preprocessing & Statistical Insights' },
    { rank: 10, name: 'Java, C & C++', category: 'Core CS', tier: 'Core', desc: 'OOP, Problem Solving & CLI Tools' },
  ],

  resume: {
    summary:
      'Junior Developer at Neptune Technolab Pvt Ltd with prior industry experience as a Data Science Intern at Brizitech Infotech Solutions Pvt. Ltd. Hands-on across Docker containerization, GitHub Actions CI/CD, Nginx reverse proxy setup, AWS EC2/S3 deployment, Python exploratory data analysis, and AI prompt workflows.',
    education: [
      {
        degree: 'B.Tech in Computer Engineering',
        school: 'Parul University, Vadodara, Gujarat',
        period: '2022 – 2026',
      },
      {
        degree: 'Diploma in Computer Science & Engineering',
        school: 'Usha Martin University, Jharkhand',
        period: '2021 – 2024',
      },
      {
        degree: '10th (CBSE)',
        school: 'Star International School, Basila, Jharkhand',
        period: '2021',
      },
    ],
    experiences: [
      {
        role: 'Junior Developer',
        company: 'Neptune Technolab Pvt Ltd',
        duration: 'Dec 2026 – Present',
        points: [
          'Contributing to full-stack application development, API integrations, and clean production code delivery.',
          'Collaborating with engineering teammates on feature builds, debugging, and deployment workflows.',
        ],
      },
      {
        role: 'Data Science Intern',
        company: 'Brizitech Infotech Solutions Pvt. Ltd.',
        duration: '4-Month Internship',
        points: [
          'Performed data analysis, preprocessing, cleaning, transformation, and exploratory data analysis (EDA) using Python.',
          'Applied statistical and machine learning fundamentals to derive insights and solve data-driven problems.',
          'Collaborated with the team to gather requirements and deliver assigned data science tasks on schedule.',
        ],
      },
    ],
    skillGroups: [
      { group: 'DevOps & Infra (Hands-On)', items: 'Docker, Git, GitHub, Jenkins, GitHub Actions, Nginx, CI/CD, Linux, Shell Scripting' },
      { group: 'Data & AI (Core / Hands-On)', items: 'Python, Pandas, NumPy, Matplotlib, EDA, Prompt Engineering, Structured LLM Outputs' },
      { group: 'Web & Languages (Core / Hands-On)', items: 'JavaScript, React, Node.js, HTML, CSS, Java, C, C++' },
      { group: 'Cloud & Databases (Foundational)', items: 'AWS (EC2, S3 – Basics), MySQL, MongoDB (Basics), ML Fundamentals' },
    ],
    certificationsAndLeadership: [
      'Cloud Computing Training, InternsElite (May – Jul 2026) — IaaS/PaaS/SaaS, virtualization, networking, security. Cert ID: CC/26/T8/TC-18734.',
      'Training & Placement Cell Coordinator & Team Lead — Coordinated campus recruitment drives, placement records, and event teams.',
      'University Technical & Cultural Event Organizer — Recognized for leadership, teamwork, and event management.',
    ],
    strengths: ['Problem Solving', 'Leadership', 'Quick Learner', 'Adaptability', 'Teamwork'],
  },

  timeline: [
    {
      season: 'DEC 2026 – PRESENT',
      role: 'Junior Developer',
      company: 'Neptune Technolab Pvt Ltd',
      summary: 'Contributing to application development, API workflows, and production software delivery.',
    },
    {
      season: '4-MO INTERNSHIP',
      role: 'Data Science Intern',
      company: 'Brizitech Infotech Solutions Pvt. Ltd.',
      summary: 'Python EDA, data preprocessing/cleaning, and ML fundamentals to solve data-driven problems.',
    },
    {
      season: 'TRAINING • 2026',
      role: 'Cloud Computing Trainee (CC/26/T8/TC-18734)',
      company: 'InternsElite (May – Jul 2026)',
      summary: 'Cloud fundamentals, IaaS/PaaS/SaaS, virtualization, networking, and cloud security.',
    },
    {
      season: '2022 – 2026',
      role: 'B.Tech Computer Engineering & T&P Coordinator',
      company: 'Parul University, Vadodara, Gujarat',
      summary: 'Pursuing B.Tech CE while leading Training & Placement Cell drives and campus tech events.',
    },
  ],
};
