/**
 * SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT.
 * Replace the placeholder values below with your real information.
 * Nothing here is hardcoded inside components.
 */

export const profile = {
  name: "Srikaran",
  initials: "SK",
  headline: "Data Scientist · Python Developer · Cyber Security Enthusiast",
  roles: [
    "DATA SCIENTIST",
    "PYTHON DEVELOPER",
    "CYBER SECURITY ENTHUSIAST",
    "AI / ML DEVELOPER",
    "PROBLEM SOLVER",
  ],
  availability: "AVAILABLE FOR OPPORTUNITIES",
  intro: "I build practical AI-driven solutions and secure software using Python, machine learning, and cybersecurity fundamentals. I focus on turning real-world problems into scalable, reliable systems by combining data-driven thinking, strong engineering practices, and a security-first mindset to ensure both performance and trustworthiness.",
  bio: "A Computer Science Engineering graduate focused on building real-world solutions with Python, AI/ML, Data Analytics, and Cybersecurity. I enjoy solving practical problems through projects such as phishing detection, computer vision, recommendation systems, automation tools, and web applications. I learn by building and aim to turn ideas into reliable, user-focused products.",
  focus: "AI + SECURITY",
  mode: "BUILD",
  location: "Chennai,Tamilnadu",
  currentlyLearning: [
    "Deep Learning & model optimization",
    "Cybersecurity & threat detection",
    "MLOps & AI deployment",
  ],
  interests: ["Applied AI/ML", "Cybersecurity", "Automation", "Data Analytics"],
  goals:
    "Build intelligent and secure systems that solve real-world problems — combining strong engineering fundamentals, practical AI, and continuous learning.",
  email: "srikarancse@gmail.com",
  github: "https://github.com/DEMONALIZER",
  linkedin: "https://www.linkedin.com/in/srikaran-k-54954332b/",
  resumeUrl: "https://drive.google.com/file/d/1dDaH9-smkG4CreV1LzneThd1XcduutmA/view?usp=drive_link",
} as const;

export const navItems = [
  { label: "HOME", id: "home" },
  { label: "ABOUT", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "PROJECTS", id: "projects" },
  { label: "CERTIFICATIONS", id: "certifications" },
  { label: "EDUCATION", id: "education" },
  { label: "ACHIEVEMENTS", id: "achievements" },
  { label: "CONTACT", id: "contact" },
] as const;

export type Skill = {
  name: string;
  level: number; // 0-100 placeholder proficiency
  blurb: string;
  tools: string[];
};

export type SkillCategory = {
  key: string;
  title: string;
  icon: "code" | "brain" | "shield" | "git";
  accent: "cyan" | "lime" | "violet" | "amber";
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    key: "programming",
    title: "Programming",
    icon: "code",
    accent: "cyan",
    skills: [
      { name: "Python", level: 90, blurb: "Primary language for data, automation and backend work.", tools: ["FastAPI", "Poetry", "pytest"] },
      { name: "JavaScript", level: 75, blurb: "Interactive interfaces and tooling for the web.", tools: ["ES2023", "Node", "Vite"] },
      { name: "SQL", level: 80, blurb: "Modelling and querying relational data at scale.", tools: ["PostgreSQL", "SQLite", "Window functions"] },
      { name: "HTML", level: 85, blurb: "Semantic, accessible document structure.", tools: ["ARIA", "SEO"] },
      { name: "CSS", level: 82, blurb: "Design systems, layout and motion in pure CSS.", tools: ["Tailwind", "Grid", "Animations"] },
    ],
  },
  {
    key: "data",
    title: "Data Science / AI",
    icon: "brain",
    accent: "lime",
    skills: [
      { name: "Machine Learning", level: 82, blurb: "Supervised & unsupervised modelling end to end.", tools: ["Regression", "Trees", "Ensembles"] },
      { name: "Data Analysis", level: 88, blurb: "Exploratory analysis, feature work and storytelling.", tools: ["EDA", "Statistics"] },
      { name: "Pandas", level: 90, blurb: "Wrangling, reshaping and cleaning real-world data.", tools: ["Pandas", "Polars"] },
      { name: "NumPy", level: 85, blurb: "Vectorised numeric computation.", tools: ["NumPy", "SciPy"] },
      { name: "Scikit-learn", level: 84, blurb: "Pipelines, model selection and evaluation.", tools: ["Pipelines", "GridSearch"] },
      { name: "Visualization", level: 80, blurb: "Charts that make findings obvious.", tools: ["Matplotlib", "Seaborn", "Plotly"] },
    ],
  },
  {
    key: "security",
    title: "Cyber Security",
    icon: "shield",
    accent: "violet",
    skills: [
      { name: "Network Security", level: 70, blurb: "Traffic analysis, segmentation and hardening basics.", tools: ["Wireshark", "nmap"] },
      { name: "Web Security", level: 74, blurb: "OWASP-oriented review of web applications.", tools: ["Burp", "OWASP Top 10"] },
      { name: "Linux", level: 80, blurb: "Shell-first workflows, permissions and services.", tools: ["Bash", "systemd"] },
      { name: "Security Fundamentals", level: 78, blurb: "Cryptography, auth and threat modelling concepts.", tools: ["TLS", "Hashing", "IAM"] },
      { name: "Vulnerability Analysis", level: 68, blurb: "Finding, triaging and documenting weaknesses.", tools: ["CVE", "Scanners"] },
    ],
  },
  {
    key: "dev",
    title: "Development",
    icon: "git",
    accent: "amber",
    skills: [
      { name: "Git", level: 85, blurb: "Clean history, branching and reviews.", tools: ["Git", "Conventional commits"] },
      { name: "GitHub", level: 85, blurb: "Collaboration, issues and CI automation.", tools: ["Actions", "PR reviews"] },
      { name: "APIs", level: 82, blurb: "Designing and consuming typed HTTP interfaces.", tools: ["REST", "OpenAPI"] },
      { name: "React", level: 78, blurb: "Component architecture and state management.", tools: ["React 19", "TanStack"] },
      { name: "Backend Development", level: 76, blurb: "Services, data layers and deployment.", tools: ["FastAPI", "Postgres", "Docker"] },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  short: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  image: string;
  liveUrl: string; // placeholder until real URL is provided
  githubUrl: string;
  metrics: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    id: "ml-insight-engine",
    title: "Insight Engine",
    category: "Data Science / ML",
    short: "End-to-end ML pipeline that turns raw tabular data into calibrated predictions and explanations.",
    description:
      "[PLACEHOLDER PROJECT] A machine learning system covering ingestion, feature engineering, model selection and explainability, with a reporting layer for non-technical stakeholders.",
    problem: "Teams had raw operational data but no reliable, repeatable way to predict outcomes or trust the results.",
    solution: "A reproducible scikit-learn pipeline with versioned features, cross-validated model selection and SHAP-based explanations surfaced in a simple dashboard.",
    features: [
      "Reproducible preprocessing pipeline",
      "Automated model comparison & tuning",
      "Explainability report per prediction",
      "Batch + single-record inference API",
    ],
    tech: ["Python", "Pandas", "Scikit-learn", "FastAPI", "Plotly"],
    image: "/images/project-ml.jpg",
    liveUrl: "#placeholder-live-url",
    githubUrl: "#placeholder-github-url",
    metrics: [
      { label: "MODELS", value: "07" },
      { label: "F1", value: "0.9x" },
      { label: "STATUS", value: "DEMO" },
    ],
  },
  {
    id: "automation-toolkit",
    title: "Automation Toolkit",
    category: "Python Application",
    short: "A modular Python CLI that automates repetitive data and reporting workflows.",
    description:
      "[PLACEHOLDER PROJECT] A command-line application with a plugin architecture for scheduling, transforming and delivering recurring reports.",
    problem: "Manual, error-prone routines consumed hours every week across spreadsheets and inboxes.",
    solution: "A typed CLI with composable tasks, config-driven runs, structured logging and scheduled execution.",
    features: [
      "Plugin-based task registry",
      "YAML-driven configuration",
      "Structured logging & retries",
      "Scheduled and one-off runs",
    ],
    tech: ["Python", "Typer", "Pandas", "SQLite", "Cron"],
    image: "/images/project-python.jpg",
    liveUrl: "#placeholder-live-url",
    githubUrl: "#placeholder-github-url",
    metrics: [
      { label: "TASKS", value: "12" },
      { label: "SAVED", value: "~8h/w" },
      { label: "STATUS", value: "DEMO" },
    ],
  },
  {
    id: "recon-dashboard",
    title: "Recon Dashboard",
    category: "Cyber Security",
    short: "Defensive reconnaissance dashboard that aggregates surface-area findings for a domain.",
    description:
      "[PLACEHOLDER PROJECT] A security tooling project that collects passive reconnaissance signals and presents prioritised hardening actions.",
    problem: "Attack-surface information was scattered across tools, making prioritisation slow.",
    solution: "A single dashboard normalising passive scan output into a scored, filterable findings view with remediation notes.",
    features: [
      "Asset & subdomain inventory",
      "Severity scoring & filters",
      "Remediation checklist",
      "Exportable findings report",
    ],
    tech: ["Python", "Linux", "Networking", "React", "PostgreSQL"],
    image: "/images/project-security.jpg",
    liveUrl: "#placeholder-live-url",
    githubUrl: "#placeholder-github-url",
    metrics: [
      { label: "CHECKS", value: "24" },
      { label: "SCOPE", value: "PASSIVE" },
      { label: "STATUS", value: "DEMO" },
    ],
  },
];

export type Certificate = {
  id: string;
  category: SkillCategory["key"];
  title: string;
  issuer: string;
  date: string;
  description: string;
  previewUrl: string; // image or PDF preview
  driveUrl: string; // public Google Drive link
};

export const certificates: Certificate[] = [
  {
    id: "cert-1",
    category: "programming",
    title: "Python Development Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates practical proficiency in Python programming, including core concepts, data structures, and application development.",
    previewUrl: "/certificates/programming/1693916208613.jpg",
    driveUrl: "https://drive.google.com/file/d/16obh_cuh03ajOno_8kW098mmY1KHnyAb/view?usp=drive_link",
  },
  {
    id: "cert-2",
    category: "programming",
    title: "Javascript Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates foundational proficiency in JavaScript programming and its core concepts for modern web development.",
    previewUrl: "/certificates/programming/JavaScript_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/14gpyjsjOukgY5ZY1CI48JZ9bZMCPviXT/view?usp=drive_link",
  },
  {
    id: "cert-3",
    category: "programming",
    title: "Python-Intermediate Developer Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Validates intermediate-level Python development skills with a focus on programming concepts and practical implementation.",
    previewUrl: "/certificates/programming/Python Intermediate_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/16Cz3AwgjKsVg2nv9JsGKNPRPs53YXkZI/view?usp=drive_link",
  },
  {
    id: "cert-4",
    category: "programming",
    title: "Software Engineering job stimulation workshop Certificate",
    issuer: "Accenture",
    date: "2025",
    description: "Highlights practical exposure to software engineering workflows, professional practices, and industry-oriented problem solving.",
    previewUrl: "/certificates/programming/Screenshot_2025_0718_143048.webp",
    driveUrl: "https://drive.google.com/file/d/1hD3dGSnQsF0kPNfEUTIGVlnAwbprx6La/view?usp=drive_link",
  },
  {
    id: "cert-5",
    category: "programming",
    title: "SQL Intermediate Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates intermediate SQL proficiency for working with relational data, queries, and database-driven applications.",
    previewUrl: "/certificates/programming/SQL Intermediate_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/164en408rqlUbRJz4KsaRUd1-fJDnM91_/view?usp=drive_link",
  },
  {
    id: "cert-6",
    category: "data",
    title: "AI in Data Analysis Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates knowledge of applying artificial intelligence techniques to support data analysis and insight generation.",
    previewUrl: "/certificates/datascience-ai/AI in Data Analysis_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15Yqk8TtxiKMPMJVmODhUDid1U3KypJRo/view?usp=drive_link",
  },
  {
    id: "cert-7",
    category: "data",
    title: "AI Powered A/B Testing Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Highlights the application of AI concepts to A/B testing and data-driven evaluation of outcomes.",
    previewUrl: "/certificates/datascience-ai/AI-Powered A_B Testing_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15a_cR_GE5jQPwIUb4WBL2LMwi64ia52A/view?usp=drive_link",
  },
  {
    id: "cert-8",
    category: "data",
    title: "Brainstorm with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates practical use of AI for structured brainstorming, idea generation, and creative problem solving.",
    previewUrl: "/certificates/datascience-ai/Brainstorm with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/16AEB9cguiiSpdION2SYoVU9eotSTqN1t/view?usp=drive_link",
  },
  {
    id: "cert-9",
    category: "data",
    title: "AI fluency training on using ChatGPT Certificate",
    issuer: "Naan Mudhalvan",
    date: "2023",
    description: "Demonstrates practical AI fluency through the effective use of ChatGPT for productivity and problem solving.",
    previewUrl: "/certificates/datascience-ai/Certificate_1437964_228_px5n8.webp",
    driveUrl: "https://drive.google.com/file/d/16GcVAl4JDdAda9LMXZKYH8WUFvG5VoNy/view?usp=drive_link",
  },
  {
    id: "cert-10",
    category: "data",
    title: "AI fluency training on All about AI Certificate",
    issuer: "Naan Mudhalvan",
    date: "2023",
    description: "Builds foundational AI fluency through an overview of artificial intelligence concepts, applications, and capabilities.",
    previewUrl: "/certificates/datascience-ai/Certificate_1437964_229_vm409.webp",
    driveUrl: "https://drive.google.com/file/d/16HV6D7CmCM8uT5hbyncwLX66-gpLs7xU/view?usp=drive_link",
  },
  {
    id: "cert-11",
    category: "data",
    title: "AI fluency training on AI tools for design Certificate",
    issuer: "Naan Mudhalvan",
    date: "2023",
    description: "Demonstrates familiarity with AI-powered tools and their application in digital design and creative workflows.",
    previewUrl: "/certificates/datascience-ai/Certificate_1437964_230_jh3d0.webp",
    driveUrl: "https://drive.google.com/file/d/16KDKFd7EFyMj3OykQyCAlGhR_RWstHRt/view?usp=drive_link",
  },
  {
    id: "cert-12",
    category: "data",
    title: "AI fluency training on using AI in MS Word,excel,PowerPoint Certificate",
    issuer: "Naan Mudhalvan",
    date: "2023",
    description: "Demonstrates practical application of AI capabilities across Microsoft Word, Excel, and PowerPoint workflows.",
    previewUrl: "/certificates/datascience-ai/Certificate_1437964_231_w548t.webp",
    driveUrl: "https://drive.google.com/file/d/16RRD2pi44SOxqEppJh9v5FgdYZ8u7z5-/view?usp=drive_link",
  },
  {
    id: "cert-13",
    category: "data",
    title: "AI fluency training on other tools for social good Certificate",
    issuer: "Naan Mudhalvan",
    date: "2023",
    description: "Highlights the application of AI tools toward socially beneficial use cases and technology-driven impact.",
    previewUrl: "/certificates/datascience-ai/Certificate_1437964_233_pq4q3.webp",
    driveUrl: "https://drive.google.com/file/d/16YcSL67U3HzkUq7INoPbDEGG81xBx9iC/view?usp=drive_link",
  },
  {
    id: "cert-14",
    category: "data",
    title: "Data Analytics Certificate",
    issuer: "Warriors way",
    date: "2025",
    description: "Demonstrates foundational data analytics skills for interpreting information and supporting data-driven decision making.",
    previewUrl: "/certificates/datascience-ai/certificate-20250803200535.webp",
    driveUrl: "https://drive.google.com/file/d/1oz0HcTieta_nG0hKVSy3ATVe1u6ito3H/view?usp=drive_link",
  },
  {
    id: "cert-15",
    category: "data",
    title: "Data Analytics with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates the integration of AI techniques into data analytics for efficient analysis and insight generation.",
    previewUrl: "/certificates/datascience-ai/Data Analytics with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15HhqpGVwqcUmmkyd8KD1kpqRanT80hBq/view?usp=drive_link",
  },
  {
    id: "cert-16",
    category: "data",
    title: "Data Programming Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates programming concepts applied to data-focused tasks, supporting structured analysis and computational workflows.",
    previewUrl: "/certificates/datascience-ai/Data Programming_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/16ux-uR1FnBHlSa62XO0KOqxgLTfoQBWg/view?usp=drive_link",
  },
  {
    id: "cert-17",
    category: "data",
    title: "Ethical AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates awareness of ethical considerations, responsible practices, and key principles in artificial intelligence.",
    previewUrl: "/certificates/datascience-ai/Ethical AI Foundations_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15Wqlus1e0DW4rxy1ICgdP5AKLdOMaNGR/view?usp=drive_link",
  },
  {
    id: "cert-18",
    category: "data",
    title: "Generative AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates foundational knowledge of generative AI concepts and their practical applications.",
    previewUrl: "/certificates/datascience-ai/Generative AI in Practice_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/14yVV5oErUMZM5GN1Yxm2lb1mSgrTyFle/view?usp=drive_link",
  },
  {
    id: "cert-19",
    category: "data",
    title: "Data Science Job stimulation workshop Certificate",
    issuer: "Forage",
    date: "2025",
    description: "Highlights practical exposure to data science workflows, analytical thinking, and industry-oriented problem solving.",
    previewUrl: "/certificates/datascience-ai/IMG_20250718_135445.jpg",
    driveUrl: "https://drive.google.com/file/d/1h83AVBic7cCUELWJDUkLKskIvibzwVyb/view?usp=drive_link",
  },
  {
    id: "cert-20",
    category: "data",
    title: "Genertive AI Certificate",
    issuer: "IBM",
    date: "2025",
    description: "Demonstrates foundational understanding of generative AI technologies and their potential applications.",
    previewUrl: "/certificates/datascience-ai/IMG_20250831_095924.jpg",
    driveUrl: "https://drive.google.com/file/d/1Qx1BPmtpMedY3iZriforvQ33MT1KkdRU/view?usp=drive_link",
  },
  {
    id: "cert-21",
    category: "data",
    title: "LLM Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates foundational knowledge of large language models and their role in modern AI applications.",
    previewUrl: "/certificates/datascience-ai/Introduction to LLMs_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15zy0ooWO83rBWYXQCQ8THOBFq5Btb0DF/view?usp=drive_link",
  },
  {
    id: "cert-22",
    category: "data",
    title: "Machine Learning Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates foundational understanding of machine learning concepts, workflows, and practical model development.",
    previewUrl: "/certificates/datascience-ai/ML for Beginners_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15xTuUTt0f1dPCSOeyP2JrHC_OG4Xewrc/view?usp=drive_link",
  },
  {
    id: "cert-23",
    category: "data",
    title: "Datascience Intern offer letter",
    issuer: "Phoenix Softech",
    date: "2025",
    description: "Recognizes an internship opportunity providing professional exposure to data science and practical industry experience.",
    previewUrl: "/certificates/datascience-ai/Phoenix Softech_GU_POPE_cse_SRIKARAN.webp",
    driveUrl: "https://drive.google.com/file/d/1MB_lQKKCDeM5qoKrboo6VvzpHdl-0WvY/view?usp=drive_link",
  },
  {
    id: "cert-24",
    category: "data",
    title: "Project planning with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates AI-assisted approaches for organizing, planning, and managing project workflows.",
    previewUrl: "/certificates/datascience-ai/Project Planning with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15VaSmzbXyKO6DSGMTviUe9f3F0_L1je1/view?usp=drive_link",
  },
  {
    id: "cert-25",
    category: "data",
    title: "Research with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates practical use of AI to support research, information discovery, and structured problem solving.",
    previewUrl: "/certificates/datascience-ai/Research with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/1500xszrR0mXel3JttmX6slsz-8wwUzOz/view?usp=drive_link",
  },
  {
    id: "cert-26",
    category: "data",
    title: "GenAI Data Analytics job stimulation workshop Certificate",
    issuer: "Forage",
    date: "2025",
    description: "Highlights practical exposure to combining generative AI with data analytics in an industry-oriented workflow.",
    previewUrl: "/certificates/datascience-ai/Screenshot_2025_0718_140505.webp",
    driveUrl: "https://drive.google.com/file/d/1gvzkUKQskNYxMrtpB94IkvWSm7yDD6Y3/view?usp=drive_link",
  },
  {
    id: "cert-27",
    category: "data",
    title: "Gen AI job stimulation Certificate",
    issuer: "Forage",
    date: "2025",
    description: "Provides practical exposure to generative AI concepts, workflows, and industry-oriented problem solving.",
    previewUrl: "/certificates/datascience-ai/Screenshot_2025_0718_141012.webp",
    driveUrl: "https://drive.google.com/file/d/1hFqMKvYl2ncKRF-hB7U9LZpbLY37s-qT/view?usp=drive_link",
  },
  {
    id: "cert-28",
    category: "data",
    title: "SEO with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates AI-assisted techniques for search engine optimization and digital content workflows.",
    previewUrl: "/certificates/datascience-ai/SEO with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15P7AWzfdep1ktb8GXMnamDoE2hORQ2g1/view?usp=drive_link",
  },
  {
    id: "cert-29",
    category: "data",
    title: "Data Analytics Project Completion Certificate",
    issuer: "Simplilearn",
    date: "2025",
    description: "Recognizes successful completion of a data analytics project involving practical analytical problem solving.",
    previewUrl: "/certificates/datascience-ai/Simplilearn Certificate (2).webp",
    driveUrl: "https://drive.google.com/file/d/14kqGp0Rrpd1zlp8IrSvkU3U6UzF_UTUP/view?usp=drive_link",
  },
  {
    id: "cert-30",
    category: "data",
    title: "Data Analytics intro Certificate",
    issuer: "Simplilearn",
    date: "2025",
    description: "Introduces core data analytics concepts and foundational approaches to working with and interpreting data.",
    previewUrl: "/certificates/datascience-ai/Simplilearn Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/14kERJ0CnWogjswXIoqU820Y-zOCdlfUd/view?usp=drive_link",
  },
  {
    id: "cert-31",
    category: "data",
    title: "Social Media Marketing with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates the use of AI-assisted techniques in social media marketing and digital content workflows.",
    previewUrl: "/certificates/datascience-ai/Social Media Marketing with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15HjBNZPhxjAfSBp4wkFvboVxLqkXkfPJ/view?usp=drive_link",
  },
  {
    id: "cert-32",
    category: "data",
    title: "Artificial Inteligence Certificate",
    issuer: "Novitech",
    date: "2025",
    description: "Demonstrates foundational knowledge of artificial intelligence concepts, applications, and practical use cases.",
    previewUrl: "/certificates/datascience-ai/SRI KARAN K.webp",
    driveUrl: "https://drive.google.com/file/d/15P3GNdMd-GjwE0LUbGNrB5e-9idt8mgI/view?usp=drive_link",
  },
  {
    id: "cert-33",
    category: "data",
    title: "Machine Learning internship offer letter",
    issuer: "TechnoHacks",
    date: "2026",
    description: "Recognizes an internship opportunity focused on gaining practical exposure to machine learning and industry workflows.",
    previewUrl: "/certificates/datascience-ai/Srikaran k - Machine Learning.webp",
    driveUrl: "https://drive.google.com/file/d/1c38yMT4y84Lrlt5RSM8PqUPWffm4rWCs/view?usp=drive_link",
  },
  {
    id: "cert-34",
    category: "data",
    title: "Creative thinking with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates the use of AI to support creative thinking, idea development, and innovative problem solving.",
    previewUrl: "/certificates/datascience-ai/Think Creatively with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15RvWa0mlTF9mvT6oav5q_Vbe-udUqzBe/view?usp=drive_link",
  },
  {
    id: "cert-35",
    category: "data",
    title: "Data Visualization Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates foundational skills in presenting and communicating data through effective visualization techniques.",
    previewUrl: "/certificates/datascience-ai/Visualize Your Data_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15hdI7XGnge9fO6NXcQ1Rh2_TWT32ANmv/view?usp=drive_link",
  },
  {
    id: "cert-36",
    category: "data",
    title: "Write with AI Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates practical use of AI-assisted techniques for writing, content development, and communication.",
    previewUrl: "/certificates/datascience-ai/Write with AI_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15Yqk8TtxiKMPMJVmODhUDid1U3KypJRo/view?usp=drive_link",
  },
  {
    id: "cert-37",
    category: "security",
    title: "API pentesting & Bug boundry certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Demonstrates foundational knowledge of API penetration testing and security assessment practices.",
    previewUrl: "/certificates/cybersecurity/API-Pentesting-Bugbounty-101-Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1kzuA9gM3bZic8_g9p9SBzGCrukuM3zG-/view?usp=drive_link",
  },
  {
    id: "cert-38",
    category: "security",
    title: "Cyber Security & Ethical Hacking certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Demonstrates foundational knowledge of cybersecurity principles and ethical hacking practices.",
    previewUrl: "/certificates/cybersecurity/ceh-Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1-ksxhESQ9XKvkJ4UP-J3ZXXClB7IdJoE/view?usp=drive_link",
  },
  {
    id: "cert-39",
    category: "security",
    title: "Kali linux certificate",
    issuer: "Ajak cyberacademy",
    date: "2025",
    description: "Demonstrates practical familiarity with Kali Linux and its role in cybersecurity and security testing workflows.",
    previewUrl: "/certificates/cybersecurity/Certificate_for_Sri_karan_K.webp",
    driveUrl: "https://drive.google.com/file/d/14rM9jqwkpURkcyszc2_ZF_kBqlmncKaz/view?usp=drive_link",
  },
  {
    id: "cert-40",
    category: "security",
    title: "Mastering brup suite certificate",
    issuer: "Ajak cyberacademy",
    date: "2025",
    description: "Demonstrates practical familiarity with Burp Suite for web application security testing and analysis.",
    previewUrl: "/certificates/cybersecurity/Certificate_Sri_karan_K.webp",
    driveUrl: "https://drive.google.com/file/d/1RgbFzp3KNiHIIWMejY7Dz3xk7nOWz3tN/view?usp=drive_link",
  },
  {
    id: "cert-41",
    category: "security",
    title: "Cybersecurity Career Webinar Certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Recognizes participation in a cybersecurity-focused learning session covering career and industry perspectives.",
    previewUrl: "/certificates/cybersecurity/Cybersecurity-Career-Webinar-101-Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1Y5VAjjzdKKMtyhbxKwoJnbg72QqDQFZ_/view?usp=drive_link",
  },
  {
    id: "cert-42",
    category: "security",
    title: "Linux & web-bugbounty bootcamp certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Demonstrates foundational exposure to Linux environments and web application security testing concepts.",
    previewUrl: "/certificates/cybersecurity/linuxweb-Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1ZLFT1ghipdIYo4aKUAS9ax6ZmLDxXu68/view?usp=drive_link",
  },
  {
    id: "cert-43",
    category: "security",
    title: "Cyber Security Certificate",
    issuer: "Naan Mudhalvan",
    date: "2025",
    description: "Demonstrates foundational knowledge of cybersecurity principles, practices, and security awareness.",
    previewUrl: "/certificates/cybersecurity/NM_Certificate_Cyber_Security.webp",
    driveUrl: "https://drive.google.com/file/d/1s9hCxoV0s7radPWeQJfj6RflD7oLi2v-/view?usp=drive_link",
  },
  {
    id: "cert-44",
    category: "security",
    title: "Social Engineering & Ethical Hacking Certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Demonstrates foundational awareness of social engineering concepts and ethical hacking practices.",
    previewUrl: "/certificates/cybersecurity/Social-Engineering-Ethical-Hacking-101-Certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1sna4e0oTjQ-igmt9nxEJe35AnfcPksjR/view?usp=drive_link",
  },
  {
    id: "cert-45",
    category: "security",
    title: "WiFi Hacking Course Certificate",
    issuer: "Cappriciosec University",
    date: "2025",
    description: "Demonstrates foundational exposure to wireless security concepts and ethical security testing practices.",
    previewUrl: "/certificates/cybersecurity/Wifi-Hacker-course-Certificate.jpeg",
    driveUrl: "https://drive.google.com/file/d/1awfnCQMPb9T2_-g3psxaiBL1I2B7MEz2/view?usp=drive_link",
  },
  {
    id: "cert-46",
    category: "dev",
    title: "Tech for everyone Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates foundational technology awareness and understanding of essential digital and computing concepts.",
    previewUrl: "/certificates/development/1693916208596.jpg",
    driveUrl: "https://drive.google.com/file/d/16fOcfgnROcE3VxnWHqY0IkorxooJHVpi/view?usp=drive_link",
  },
  {
    id: "cert-47",
    category: "dev",
    title: "Angular developer certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates foundational Angular development knowledge for building structured and interactive web applications.",
    previewUrl: "/certificates/development/1693916208604.jpg",
    driveUrl: "https://drive.google.com/file/d/16kZAqB1WRLtDsOH6nqCbrl4yrZTYJ0ki/view?usp=drive_link",
  },
  {
    id: "cert-48",
    category: "dev",
    title: "Power BI Workshop certificate",
    issuer: "Dr.G.U.Pope College of Engineering",
    date: "2025",
    description: "Highlights practical exposure to Power BI for data visualization, reporting, and analytical presentation.",
    previewUrl: "/certificates/development/Certificate for Mr.K.SRI KARAN for _POWER BI WORKSHOP 25”_.webp",
    driveUrl: "https://drive.google.com/file/d/1USFtC0hPl-1U0nRfZWxtm5uT7zyWYh33/view?usp=drive_link",
  },
  {
    id: "cert-49",
    category: "dev",
    title: "React developer Certificate",
    issuer: "GreatStack",
    date: "2025",
    description: "Demonstrates foundational React development skills for building component-based and interactive web interfaces.",
    previewUrl: "/certificates/development/certificate.webp",
    driveUrl: "https://drive.google.com/file/d/1_q3ORAAc_td08cK8RplAi7K6Bq5o8wjE/view?usp=drive_link",
  },
  {
    id: "cert-50",
    category: "dev",
    title: "Automation testing Certificate",
    issuer: "HCL GUVI",
    date: "2025",
    description: "Demonstrates foundational knowledge of automated software testing and quality assurance workflows.",
    previewUrl: "/certificates/development/HCL GUVI Certification - 0973FZ810365666JXI.webp",
    driveUrl: "https://drive.google.com/file/d/1E173KC86KLPtDKmZ80XDRynU2t07ynFq/view?usp=drive_link",
  },
  {
    id: "cert-51",
    category: "dev",
    title: "DevOps on AWS Certificate",
    issuer: "Amazon",
    date: "2025",
    description: "Demonstrates foundational exposure to DevOps practices and cloud-based workflows using AWS.",
    previewUrl: "/certificates/development/IMG_20250706_094226.jpg",
    driveUrl: "https://drive.google.com/file/d/1_vY-mbLAiF_CQVfTk2oVOmlBbbevcxbf/view?usp=drive_link",
  },
  {
    id: "cert-52",
    category: "dev",
    title: "Cloud Security Certificate",
    issuer: "HCL GUVI",
    date: "2025",
    description: "Demonstrates foundational knowledge of security considerations and practices within cloud environments.",
    previewUrl: "/certificates/development/IMG_20250706_094243.jpg",
    driveUrl: "https://drive.google.com/file/d/1_qXJQEz0wOIyrlvkOhPAT187ILdKgGYv/view?usp=drive_link",
  },
  {
    id: "cert-53",
    category: "dev",
    title: "UX design job stimulation workshop Certificate",
    issuer: "Forage",
    date: "2025",
    description: "Highlights practical exposure to UX design workflows, user-focused thinking, and industry-oriented design practices.",
    previewUrl: "/certificates/development/IMG_20250718_133109.jpg",
    driveUrl: "https://drive.google.com/file/d/1h67p_PGLRC1kSu6SFHKvAFFRMF6JY8BT/view?usp=drive_link",
  },
  {
    id: "cert-54",
    category: "dev",
    title: "Experience based project learning workshop Certificate",
    issuer: "Naan Mudhalvan",
    date: "2025",
    description: "Recognizes hands-on learning through project-based experience and practical problem-solving activities.",
    previewUrl: "/certificates/development/NM_Certificate (2).webp",
    driveUrl: "https://drive.google.com/file/d/1sBuRaRL4kUmSnMuuodxIWg3Ljk7RGFlA/view?usp=drive_link",
  },
  {
    id: "cert-55",
    category: "dev",
    title: "Chatgpt essentials Certificate",
    issuer: "Naan Mudhalvan",
    date: "2025",
    description: "Demonstrates practical understanding of ChatGPT capabilities and its use for productivity and problem solving.",
    previewUrl: "/certificates/development/NM_Certificate(1).webp",
    driveUrl: "https://drive.google.com/file/d/1sAI1m6HCVyQWdjSfptX5ZfMHh7xrv49o/view?usp=drive_link",
  },
  {
    id: "cert-56",
    category: "dev",
    title: "Prompt engineering Certificate",
    issuer: "Sololearn",
    date: "2025",
    description: "Demonstrates foundational prompt engineering techniques for creating clear and effective AI interactions.",
    previewUrl: "/certificates/development/Prompt Engineering_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/15Ytdj5YOmrPczs-XNI3m9FJ-KyZ37asi/view?usp=drive_link",
  },
  {
    id: "cert-57",
    category: "dev",
    title: "Software testing Offer letter",
    issuer: "Technohacks",
    date: "2026",
    description: "Recognizes an internship opportunity focused on gaining practical exposure to software testing and quality assurance.",
    previewUrl: "/certificates/development/Srikaran k - Software Testing.webp",
    driveUrl: "https://drive.google.com/file/d/1ToSABjMkCEZA98tZZYoCPPCFvCFc0e70/view?usp=drive_link",
  },
  {
    id: "cert-58",
    category: "dev",
    title: "UI/UX design Certificate",
    issuer: "Novitech",
    date: "2025",
    description: "Demonstrates foundational knowledge of UI/UX principles focused on creating usable and user-centered digital experiences.",
    previewUrl: "/certificates/development/SRIKARAN K.webp",
    driveUrl: "https://drive.google.com/file/d/1sbGAdYHGI1qgLS-YNrc0o7KQzx0llA2m/view?usp=drive_link",
  },
  {
    id: "cert-59",
    category: "dev",
    title: "Vibe coder Certificate",
    issuer: "Sololearn",
    date: "2026",
    description: "Demonstrates exposure to AI-assisted coding practices and modern approaches to software development.",
    previewUrl: "/certificates/development/Vibe Coding_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/1embOlcSXP2mFZ9_9CpnRk-kIpyfqhBnS/view?usp=drive_link",
  },
  {
    id: "cert-60",
    category: "dev",
    title: "Web developer Certificate",
    issuer: "Sololearn",
    date: "2023",
    description: "Demonstrates foundational web development knowledge for building structured, functional, and responsive web experiences.",
    previewUrl: "/certificates/development/Web Development_certificate.jpg",
    driveUrl: "https://drive.google.com/file/d/16Bx6MPIOpaGkYWUuqEGchs27bnPIn3Zj/view?usp=drive_link",
  },
];

export type TimelineEntry = {
  title: string;
  org: string;
  period: string;
  location: string;
  description: string;
  bullets: string[];
};

export const education: TimelineEntry[] = [
  {
    title: "B.E / CSE",
    org: "Dr.G.U.Pope College",
    period: "[20222 — 2026]",
    location: "Sawyerpuram,Thoothukudi",
    description: "Focused on software development, data science, and cybersecurity.",
    bullets: [
      "Built practical skills through technical projects.",
      "Explored Python, web development, and cybersecurity."
    ],
  },
  {
    title: "XII / HSC",
    org: "Govt.higer secondary school",
    period: "[YYYY — YYYY]",
    location: "[LOCATION]",
    description: "[Short description.]",
    bullets: ["[ACHIEVEMENT]"],
  },
  {
    title: "[SCHOOL]",
    org: "[INSTITUTION]",
    period: "[YYYY — YYYY]",
    location: "[LOCATION]",
    description: "[Short description.]",
    bullets: ["[ACHIEVEMENT]"],
  },
];

export const journey: TimelineEntry[] = [
  {
    title: "[INTERNSHIP ROLE]",
    org: "[ORGANIZATION]",
    period: "[YYYY]",
    location: "[LOCATION / REMOTE]",
    description: "[What you worked on. Replace this placeholder with real experience.]",
    bullets: ["[KEY CONTRIBUTION]", "[TOOLS USED]"],
  },
  {
    title: "[FREELANCE / PROJECT WORK]",
    org: "[CLIENT / SELF]",
    period: "[YYYY]",
    location: "[REMOTE]",
    description: "[Describe the engagement.]",
    bullets: ["[DELIVERABLE]"],
  },
  {
    title: "[LEARNING MILESTONE]",
    org: "[PLATFORM / COURSE]",
    period: "[YYYY]",
    location: "[ONLINE]",
    description: "[Describe the milestone.]",
    bullets: ["[OUTCOME]"],
  },
];

export type Achievement = {
  label: string;
  value: number;
  suffix?: string;
  note: string;
  icon: "trophy" | "flag" | "medal" | "layers" | "users" | "sparkles";
};

export const achievements: Achievement[] = [
  { label: "Hackathons", value: 15, suffix: "+", note: "Innovation under pressure", icon: "flag" },
  { label: "Competitions", value: 10, suffix: "+", note: "Technical challenges conquered", icon: "trophy" },
  { label: "Awards", value: 3, suffix: "+", note: "Excellence recognized", icon: "medal" },
  { label: "Certifications", value: 60, suffix: "+", note: "Verified technical expertise", icon: "sparkles" },
  { label: "Projects Done", value: 6, suffix: "+", note: "Solutions engineered", icon: "layers" },
  { label: "Freelance Projects", value: 4, suffix: "+", note: "Client solutions delivered", icon: "users" },
];

export type Specialization = {
  title: string;
  description: string;
  tools: string[];
  icon: "database" | "terminal" | "shield" | "cpu" | "brain" | "workflow";
};

export const specializations: Specialization[] = [
  { title: "Data Science", description: "Turning raw data into decisions with rigorous analysis.", tools: ["Pandas", "SQL", "Statistics"], icon: "database" },
  { title: "Python Development", description: "Clean, tested Python for tools, services and pipelines.", tools: ["FastAPI", "Typer", "pytest"], icon: "terminal" },
  { title: "Cyber Security", description: "Security fundamentals applied to real applications.", tools: ["Linux", "OWASP", "Networking"], icon: "shield" },
  { title: "Machine Learning", description: "Modelling, evaluation and honest performance reporting.", tools: ["Scikit-learn", "XGBoost"], icon: "cpu" },
  { title: "Artificial Intelligence", description: "Applied AI features integrated into real products.", tools: ["LLM APIs", "Embeddings"], icon: "brain" },
  { title: "Automation", description: "Removing repetitive work with reliable pipelines.", tools: ["Cron", "Actions", "Scripting"], icon: "workflow" },
];

export const socials = [
  { label: "GitHub", href: profile.github, icon: "github" as const },
  { label: "LinkedIn", href: profile.linkedin, icon: "linkedin" as const },
  { label: "Email", href: `mailto:${profile.email}`, icon: "mail" as const },
];

export const footerTagline = "Building intelligent systems. Securing digital futures.";
