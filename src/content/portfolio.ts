import resumeAsset from "@/assets/resume.pdf.asset.json";

// All portfolio content lives here. Leave a value empty ("") until the real one is known:
// components hide or disable anything that has no value, so nothing fake is ever shown.

export const profile = {
  name: "Sangram Sharbidre",
  role: "Software Engineer | React.js Developer",
  location: "Mumbai, Maharashtra, India",
  intro:
    "I build responsive, dependable web applications across the stack — clean React interfaces on the front, and Node.js services and well-structured databases behind them.",
  email: "sharbidresangram@gmail.com",
  github: "https://github.com/sangramsharbidre1234",
  githubUsername: "sangramsharbidre1234",
  linkedin: "https://www.linkedin.com/in/sangram-sharbidre-9235ab261/",
  resumeUrl: resumeAsset.url,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

export const about = [
  "I'm a software engineer based in Mumbai with a focus on frontend, backend and full stack development. My path into software started from an electronics background — a Diploma in Electronics and Telecommunication followed by a B.E. in Electronics Engineering — which taught me to think in systems and to care about how things work underneath.",
  "Since then I've worked hands-on with web applications: as a Full Stack Development Intern at Technoworld Software, as a Software Developer at Kiara Jewellery building internal business tools, and on website development and maintenance for VJ's Express.",
  "I enjoy building applications that are genuinely useful to people. CleanBharat, my civic issue reporting platform, comes from that interest: using software to make an everyday problem easier to report and resolve.",
];

export const skillGroups = [
  { title: "Frontend", items: ["React.js", "JavaScript", "TypeScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database", items: ["MongoDB", "MySQL", "PostgreSQL"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "Zed"] },
];

export const project = {
  name: "CleanBharat",
  tagline: "Citizen-Powered Civic Issue Reporting Platform",
  description:
    "A citizen-focused platform designed to help people report garbage, littering and civic infrastructure problems using photographs and location-based reporting.",
  built: [
    "Citizen garbage reporting with photo and location uploads",
    "Complaint tracking",
    "Automatic SLA-based escalation",
    "Municipal admin dashboard with a live map and ticket management",
  ],
  planned: ["AI-based waste classification", "IoT integration", "Recycling marketplace"],
  stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "SQLite", "Leaflet"],
  repoUrl: "https://github.com/sangramsharbidre1234/CleanBharat",
};

// Dates and responsibilities are taken from the resume.
export const experience = [
  {
    role: "Website Development and Maintenance",
    company: "VJ's Express",
    period: "April 2026 – June 2026",
    summary:
      "Worked on the development and maintenance of the company's courier and logistics website: building pages and features, handling updates and content changes, and keeping the site running smoothly.",
  },
  {
    role: "Software Developer",
    company: "Kiara Jewellery",
    period: "December 2024 – February 2026",
    summary:
      "Developed and maintained internal business applications and management tools, including dashboards, QR-based item tracking and employee learning modules, working across application workflows, backend functionality and database operations.",
  },
  {
    role: "Full Stack Development Intern",
    company: "Technoworld Software",
    period: "July 2024 – December 2024",
    summary:
      "Contributed to web application development across frontend and backend tasks: UI components, forms, data validation, API integration, database operations, testing and debugging.",
  },
];

export const education = [
  {
    title: "B.E. Electronics Engineering",
    detail: "Shah & Anchor Kutchhi Engineering College · 2021 – 2024",
  },
  {
    title: "Diploma in Electronics and Telecommunication",
    detail: "St. Xavier's Technical Institute · 2018 – 2021",
  },
  { title: "HSC – MCVC Electronics", detail: "Higher Secondary Certificate" },
  { title: "SSC", detail: "Secondary School Certificate" },
];

// Public repositories from the GitHub profile, with the descriptions GitHub shows.
export const repositories = [
  {
    name: "CleanBharat",
    description: "Citizen-powered civic platform for reporting garbage and civic issues.",
    language: "Python",
    url: "https://github.com/sangramsharbidre1234/CleanBharat",
  },
  {
    name: "MERN-Restaurant-Reservation",
    description: "Full Stack Restaurant Reservation System using MERN Stack",
    language: "",
    url: "https://github.com/sangramsharbidre1234/MERN-Restaurant-Reservation",
  },
  {
    name: "CropDiiseaseDetection",
    description: "",
    language: "Jupyter Notebook",
    url: "https://github.com/sangramsharbidre1234/CropDiiseaseDetection",
  },
];
