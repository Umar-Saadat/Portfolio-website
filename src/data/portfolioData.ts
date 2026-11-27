export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type SkillCategoryId =
  | 'programming'
  | 'ai-ml'
  | 'ai-engineering'
  | 'backend-db';

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  summary: string;
  accent: 'lime' | 'cyan';
  skills: string[];
}

export type ProjectFilterCategory =
  | 'all'
  | 'ai-ml'
  | 'ai-engineering'
  | 'python-desktop'
  | 'cpp-graphics';

export type ProjectStatus = 'Public Repository' | 'Active Development';

export interface PortfolioProject {
  id: string;
  index: string;
  name: string;
  category: string;
  filterKey: Exclude<ProjectFilterCategory, 'all'>;
  status: ProjectStatus;
  featured: boolean;
  shortDescription: string;
  detailedOverview: string;
  disclaimer?: string;
  features: string[];
  stack: string[];
  image?: string;
  visualType:
    | 'image'
    | 'ledgermate'
    | 'car-price'
    | 'gemini-chatbot'
    | 'racing-game';
  githubUrl?: string;
  liveUrl?: string;
}

export interface FreelanceService {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string;
  inquirySubject: string;
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  current?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const IDENTITY_MARQUEE_ITEMS: string[] = [
  'AI Developer',
  'Python Engineer',
  'Machine Learning Systems',
  'LLM & RAG Pipelines',
  'AI Automation',
  'Full-Stack Products',
  'COMSATS Wah BS AI',
  'Freelance on Fiverr',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming',
    summary:
      'Core systems, application logic, web interfaces, and structured querying.',
    accent: 'lime',
    skills: ['Python', 'C++', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI & Machine Learning',
    summary:
      'End-to-end tabular, classification, and natural language modeling workflows.',
    accent: 'cyan',
    skills: [
      'Machine Learning',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'NLP',
      'Natural Language Processing',
      'Model Training',
      'Data Preprocessing',
    ],
  },
  {
    id: 'ai-engineering',
    index: '03',
    title: 'AI Engineering',
    summary:
      'Production LLM integrations, retrieval architectures, autonomous agents, and workflow automation.',
    accent: 'lime',
    skills: [
      'Gemini API',
      'LLM Integration',
      'RAG',
      'LangChain',
      'LangGraph',
      'AI Chatbots',
      'AI Agents',
      'n8n Automation',
    ],
  },
  {
    id: 'backend-db',
    index: '04',
    title: 'Backend & Database',
    summary:
      'API services, interactive ML web apps, and relational data persistence.',
    accent: 'cyan',
    skills: [
      'FastAPI',
      'Streamlit',
      'REST APIs',
      'MySQL',
      'Database Integration',
    ],
  },
];

export const PROJECT_FILTERS: { id: ProjectFilterCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'ai-engineering', label: 'AI Engineering' },
  { id: 'python-desktop', label: 'Python & Desktop' },
  { id: 'cpp-graphics', label: 'C++ Graphics' },
];

/**
 * Portfolio Projects Catalog
 * Edit this array directly to add new projects, attach live demos, or update
 * development statuses without modifying UI components.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'cyberguard-ml',
    index: '01',
    name: 'CyberGuard ML',
    category: 'Machine Learning / Cybersecurity',
    filterKey: 'ai-ml',
    status: 'Public Repository',
    featured: true,
    shortDescription:
      'An ML-based network intrusion detection system designed to identify malicious network traffic and classify cyberattack categories.',
    detailedOverview:
      'Built to evaluate and compare machine learning pipelines for network security monitoring. Combines structured packet preprocessing, multi-class attack classification, regression-based confidence scoring, and a security-operations-center style analytical view.',
    features: [
      'Network traffic preprocessing and feature preparation',
      'Multi-category cyberattack classification',
      'Machine learning model comparison workflow',
      'Regression-based confidence scoring',
      'SOC-style monitoring dashboard concept',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning'],
    image: '/src/assets/images/project_cyberguard_ml_1795752996169.jpg',
    visualType: 'image',
    githubUrl: 'https://github.com/Umar-Saadat/Cyber-Gaurd-ML',
  },
  {
    id: 'ai-viral-clips-generator',
    index: '02',
    name: 'AI Viral Clips Generator',
    category: 'AI SaaS / Full-Stack Development',
    filterKey: 'ai-engineering',
    status: 'Active Development',
    featured: true,
    shortDescription:
      'An AI-powered video processing platform designed to identify compelling moments in long-form videos and produce vertical short-form clips.',
    detailedOverview:
      'Currently in active development as a full-stack AI SaaS system. Ingests long-form video URLs, runs content analysis to locate high-retention segments, extracts vertical clips, and pairs them with automated subtitles, hooks, and titles.',
    features: [
      'Video URL ingestion and media pipeline',
      'Automated video analysis and highlight detection',
      'Short-form vertical clip generation',
      'Automated subtitle generation',
      'AI-generated hooks and title suggestions',
    ],
    stack: ['Python', 'LLM Integration', 'FastAPI', 'Full-Stack AI'],
    image: '/src/assets/images/project_viral_clips_1795752997871.jpg',
    visualType: 'image',
  },
  {
    id: 'ai-code-analyzer',
    index: '03',
    name: 'AI Code Analyzer',
    category: 'AI Engineering / Developer Tools',
    filterKey: 'ai-engineering',
    status: 'Active Development',
    featured: true,
    shortDescription:
      'An intelligent developer assistant designed to inspect codebases, detect potential bugs, trace cross-file dependencies, and propose targeted fixes.',
    detailedOverview:
      'Under active engineering to move beyond single-file code review. Focuses on mapping cross-file impact paths, surfacing structural bugs early, and presenting actionable diffs inside a focused developer workspace.',
    features: [
      'Automated static and LLM-assisted code analysis',
      'Potential bug and edge-case detection',
      'Cross-file dependency and impact analysis',
      'Contextual AI-generated fix suggestions',
      'Developer-focused inspection interface',
    ],
    stack: ['Python', 'LLM Integration', 'RAG', 'AI Agents', 'Developer Tools'],
    image: '/src/assets/images/project_code_analyzer_1795752999254.jpg',
    visualType: 'image',
  },
  {
    id: 'sehat-ai',
    index: '04',
    name: 'Sehat-AI',
    category: 'AI Application / Healthcare Info',
    filterKey: 'ai-engineering',
    status: 'Public Repository',
    featured: true,
    shortDescription:
      'A multilingual (English, Urdu, Pashto) AI health-information chatbot featuring streaming replies and neural text-to-speech voice output.',
    detailedOverview:
      'Verified from the public Sehat-AI repository: built with a Flask backend and a custom HTML5, CSS3, and JavaScript chat UI with saved browser conversation history, dark mode, Server-Sent Events streaming via Groq LLM, emergency keyword checking, and Microsoft Edge TTS neural voices across English, Urdu, and native Pashto.',
    disclaimer:
      'General health information only — explicitly designed with safety notices stating it is not a substitute for a licensed physician.',
    features: [
      'Multilingual support in English, Urdu, and Pashto',
      'Natural neural voice replies via Microsoft Edge TTS (with gTTS fallback)',
      'Server-Sent Events streaming responses via Flask & Groq',
      'Emergency keyword safety detection in prompts',
      'Custom responsive chat UI with saved conversation history',
    ],
    stack: ['Python', 'Flask', 'Groq LLM', 'Edge TTS', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/src/assets/images/project_sehat_ai_1795752998970.jpg',
    visualType: 'image',
    githubUrl: 'https://github.com/Umar-Saadat/Sehat-AI',
  },
  {
    id: 'ledgermate',
    index: '05',
    name: 'LedgerMate',
    category: 'Python / Desktop Application',
    filterKey: 'python-desktop',
    status: 'Public Repository',
    featured: false,
    shortDescription:
      'A desktop banking and account management simulation built with Python and MySQL for structured financial tracking and reporting.',
    detailedOverview:
      'Published on GitHub as LedgerMage-Account-Manager. Provides structured account operations backed by MySQL, covering user authentication, balance tracking, transfers, bill payments, full transaction logs, and exportable PDF statements.',
    features: [
      'Secure user login and account registration',
      'Account management and real-time balance tracking',
      'Money transfers and utility bill payments',
      'Structured transaction history logs',
      'Automated PDF report generation',
    ],
    stack: ['Python', 'MySQL', 'Desktop GUI', 'PDF Reporting'],
    visualType: 'ledgermate',
    githubUrl: 'https://github.com/Umar-Saadat/LedgerMage-Account-Manager',
  },
  {
    id: 'car-price-prediction',
    index: '06',
    name: 'Car Price Prediction',
    category: 'Machine Learning',
    filterKey: 'ai-ml',
    status: 'Public Repository',
    featured: false,
    shortDescription:
      'A used-car price estimation application powered by Python, Scikit-learn Linear Regression, and an interactive Streamlit web interface.',
    detailedOverview:
      'Transforms raw automotive listings through structured data cleaning and encoding into a Linear Regression model served via Streamlit, estimating used car values in real time from brand, year, mileage, and engine specifications.',
    features: [
      'Structured data cleaning and feature preprocessing',
      'Scikit-learn Linear Regression training pipeline',
      'Interactive Streamlit parameter inputs',
      'Real-time estimated selling price output',
    ],
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Linear Regression', 'Streamlit'],
    visualType: 'car-price',
    githubUrl: 'https://github.com/Umar-Saadat/car-price-prediction-ml',
  },
  {
    id: 'gemini-ai-chatbot',
    index: '07',
    name: 'Gemini AI Chatbot',
    category: 'Generative AI',
    filterKey: 'ai-engineering',
    status: 'Public Repository',
    featured: false,
    shortDescription:
      'An interactive conversational AI chatbot developed with Google Gemini API and Streamlit featuring smooth typing-style responses.',
    detailedOverview:
      'Integrates Google Gemini API inside a responsive Streamlit interface for real-time multi-turn conversations with clean message state handling and animated response rendering.',
    features: [
      'Google Gemini API conversational integration',
      'Real-time multi-turn chat session management',
      'Smooth typing animation interface',
      'Lightweight Streamlit deployment architecture',
    ],
    stack: ['Python', 'Gemini API', 'Streamlit', 'Generative AI'],
    visualType: 'gemini-chatbot',
    githubUrl: 'https://github.com/Umar-Saadat/genai-chatbot-project',
  },
  {
    id: '2d-car-racing-game',
    index: '08',
    name: '2D Car Racing Game',
    category: 'C++ / Computer Graphics',
    filterKey: 'cpp-graphics',
    status: 'Public Repository',
    featured: false,
    shortDescription:
      'A real-time 2D car racing game engineered in C++ and OpenGL exploring custom rendering pipelines, game loops, and collision detection.',
    detailedOverview:
      'Developed to master low-level computer graphics fundamentals including 2D projection, frame-timed game loops, responsive keyboard controls, custom track rendering, and bounding-box collision logic.',
    features: [
      'Smooth OpenGL 2D rendering pipeline',
      'Responsive real-time keyboard steering controls',
      'Custom-designed racing track geometry',
      'Collision detection and game-loop state management',
    ],
    stack: ['C++', 'OpenGL', 'Computer Graphics'],
    visualType: 'racing-game',
    githubUrl: 'https://github.com/Umar-Saadat/2D-Car-Racing-Game',
  },
];

export const FREELANCE_SERVICES: FreelanceService[] = [
  {
    id: 'ai-chatbots',
    index: '01',
    title: 'AI Chatbot Development',
    description:
      'Custom AI chatbots, LLM integrations, conversational systems, and knowledge-based assistants tailored to your data and workflows.',
    deliverables: 'Gemini / LLM APIs · RAG Knowledge Bases · Web & Streamlit UI',
    inquirySubject: 'Inquiry: AI Chatbot Development',
  },
  {
    id: 'ai-agents-automation',
    index: '02',
    title: 'AI Agents & Automation',
    description:
      'Intelligent multi-step workflows, n8n automation pipelines, API integrations, and reliable business process automation.',
    deliverables: 'n8n Workflows · LangChain / LangGraph · Custom API Bridges',
    inquirySubject: 'Inquiry: AI Agents & Automation',
  },
  {
    id: 'python-development',
    index: '03',
    title: 'Python Development',
    description:
      'Clean, maintainable Python applications, FastAPI backend services, custom scripts, and modular software architecture.',
    deliverables: 'FastAPI Backends · REST APIs · Utility & Automation Systems',
    inquirySubject: 'Inquiry: Python Development',
  },
  {
    id: 'web-scraping',
    index: '04',
    title: 'Web Scraping & Data Extraction',
    description:
      'Automated web crawling, structured data extraction, dataset cleaning, and clean CSV or Excel delivery ready for analysis.',
    deliverables: 'Structured Crawlers · Data Cleaning · CSV / Excel Exports',
    inquirySubject: 'Inquiry: Web Scraping & Data Extraction',
  },
  {
    id: 'desktop-apps',
    index: '05',
    title: 'Desktop Application Development',
    description:
      'Python desktop GUI software integrated with MySQL databases, user authentication, financial records, and PDF reporting.',
    deliverables: 'Python GUI · MySQL Integration · Automated PDF Reports',
    inquirySubject: 'Inquiry: Desktop Application Development',
  },
  {
    id: 'ml-solutions',
    index: '06',
    title: 'Machine Learning Solutions',
    description:
      'End-to-end data preprocessing, predictive modeling, classification systems, and interactive model interfaces.',
    deliverables: 'Scikit-learn Pipelines · Regression & Classification · Streamlit Apps',
    inquirySubject: 'Inquiry: Machine Learning Solutions',
  },
];

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'bs-ai-start',
    period: '2024',
    title: 'Started BS Artificial Intelligence',
    organization: 'COMSATS University Islamabad, Wah Campus',
    description:
      'Began undergraduate studies in Artificial Intelligence (2024–2028), building core foundations in computer science, C++, algorithms, mathematics, and data structures.',
  },
  {
    id: 'academic-engineering',
    period: '2025–Present',
    title: 'Academic Projects, Python & Machine Learning',
    organization: 'Applied Software & ML Experimentation',
    description:
      'Developed practical systems across machine learning, desktop database applications, computer graphics, and generative AI—including CyberGuard ML, LedgerMate, Sehat-AI, and predictive ML models.',
    current: true,
  },
  {
    id: 'fiverr-freelance',
    period: '2025–Present',
    title: 'Freelance AI & Python Developer',
    organization: 'Fiverr (@umar_saadat)',
    description:
      'Working independently with clients on custom Python development, AI chatbot integration, web scraping pipelines, desktop applications, and process automation.',
    current: true,
  },
  {
    id: 'ai-engineering-focus',
    period: 'Present',
    title: 'Advancing in AI Engineering & Full-Stack AI',
    organization: 'Independent Research & Product Building',
    description:
      'Focused on LLM applications, Retrieval-Augmented Generation (RAG), LangChain, LangGraph, autonomous AI agents, n8n workflows, and shipping full-stack AI tools.',
    current: true,
  },
];
