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
  resumeUrl: "[YOUR RESUME URL]",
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
    description: "This certificate demonstrates proficiency in Python programming, covering fundamental concepts, data structures, and practical applications.",
    previewUrl: "/certificates/programming/1693916208613.jpg",
    driveUrl: "#placeholder-drive-url",
  },
  {
    id: "cert-2",
    category: "data",
    title: "[CERTIFICATE TITLE]",
    issuer: "[ISSUING ORGANIZATION]",
    date: "[YYYY]",
    description: "[Short description of what this certification covered.]",
    previewUrl: "/certificates/datascience-ai/certificate.pdf",
    driveUrl: "#placeholder-drive-url",
  },
  {
    id: "cert-3",
    category: "security",
    title: "[CERTIFICATE TITLE]",
    issuer: "[ISSUING ORGANIZATION]",
    date: "[YYYY]",
    description: "[Short description of what this certification covered.]",
    previewUrl: "/certificates/cybersecurity/certificate.pdf",
    driveUrl: "#placeholder-drive-url",
  },
  {
    id: "cert-4",
    category: "dev",
    title: "[CERTIFICATE TITLE]",
    issuer: "[ISSUING ORGANIZATION]",
    date: "[YYYY]",
    description: "[Short description of what this certification covered.]",
    previewUrl: "/certificates/development/certificate.pdf",
    driveUrl: "#placeholder-drive-url",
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
    title: "[DEGREE / PROGRAM]",
    org: "[INSTITUTION]",
    period: "[YYYY — YYYY]",
    location: "[LOCATION]",
    description: "[Short description of your coursework and focus areas.]",
    bullets: ["[ACHIEVEMENT]", "[RELEVANT COURSEWORK]"],
  },
  {
    title: "[HIGHER SECONDARY / DIPLOMA]",
    org: "[INSTITUTION]",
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
  { label: "Hackathons", value: 0, suffix: "+", note: "[ADD ACHIEVEMENT]", icon: "flag" },
  { label: "Competitions", value: 0, suffix: "+", note: "[ADD ACHIEVEMENT]", icon: "trophy" },
  { label: "Awards", value: 0, suffix: "+", note: "[ADD ACHIEVEMENT]", icon: "medal" },
  { label: "Certifications", value: 0, suffix: "+", note: "[ADD ACHIEVEMENT]", icon: "sparkles" },
  { label: "Projects Shipped", value: 3, suffix: "+", note: "Placeholder project set", icon: "layers" },
  { label: "Community & Leadership", value: 0, suffix: "+", note: "[ADD ACHIEVEMENT]", icon: "users" },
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
