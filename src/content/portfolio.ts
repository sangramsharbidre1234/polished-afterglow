import resumeAsset from "@/assets/resume.pdf.asset.json";

// All portfolio content lives here. Leave a value empty ("") until the real one is known:
// components hide or disable anything that has no value, so nothing fake is ever shown.

export const profile = {
  name: "Sangram Sharbidre",
  role: "Software Engineer",
  location: "Mumbai, India",
  badge: "Software Engineer · Mumbai, India",
  // The hero sentence, with the middle part highlighted.
  introLead: "I'm a Software Engineer focused on ",
  introHighlight: "Frontend, Backend and Full Stack Development",
  introRest:
    ". I enjoy turning ideas into practical applications and building digital solutions that solve real-world problems.",
  email: "sharbidresangram@gmail.com",
  github: "https://github.com/sangramsharbidre1234",
  githubUsername: "sangramsharbidre1234",
  linkedin: "https://www.linkedin.com/in/sangram-sharbidre-9235ab261/",
  resumeUrl: resumeAsset.url,
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Learning Log", href: "#learning-log" },
  { label: "Contact", href: "#contact" },
];

export const about = [
  "I'm a Software Engineer based in Mumbai, India, focused on building modern web applications and scalable software solutions. I work across frontend and backend development, with an interest in creating clean, responsive, and user-friendly digital experiences.",
  "My academic journey includes a Diploma in Electronics and Telecommunication Engineering, followed by a B.E. in Electronics and Computer Science Engineering. This background helped me develop logical thinking, problem-solving abilities and an understanding of engineering systems.",
  "I've worked as a Full Stack Development Intern at Technoworld Software, a Software Developer at Kiara Jewellery, and contributed to website development and maintenance at VJ's Express.",
  "I enjoy solving real-world problems through technology and building applications that deliver practical value. One of my projects, CleanBharat, is a civic issue reporting platform designed to make reporting public cleanliness and infrastructure issues easier.",
  "I'm continuously learning, improving my development skills and exploring new technologies to build better software.",
];

export const aboutFacts = [
  { label: "Based in", value: "Mumbai, India" },
  { label: "Focus", value: "Frontend, Backend and Full Stack Development" },
  { label: "Degree", value: "B.E. Electronics and Computer Science Engineering" },
  { label: "Featured project", value: "CleanBharat" },
];

export const skillGroups = [
  {
    title: "Frontend Development",
    items: ["React.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend & Database",
    items: ["Node.js", "Express.js", "REST APIs", "MongoDB", "MySQL", "SQLite"],
  },
  { title: "Tools & Technologies", items: ["Git", "GitHub", "VS Code", "Postman", "Zed"] },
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
  // Left empty until the real address is known; the Live Demo button stays hidden.
  liveUrl: "",
};

// The Learning Log: education and work from the resume, newest first.
// Leave period empty when the resume gives no dates.
export const learningLog = [
  {
    kind: "Work",
    title: "Website Development and Maintenance",
    place: "VJ's Express",
    period: "April 2026 – June 2026",
    note: "Worked on the development and maintenance of the company's courier and logistics website: building pages and features, handling updates and content changes, and keeping the site running smoothly.",
  },
  {
    kind: "Work",
    title: "Software Developer",
    place: "Kiara Jewellery",
    period: "December 2024 – February 2026",
    note: "Developed and maintained internal business applications and management tools, including dashboards, QR-based item tracking and employee learning modules, working across application workflows, backend functionality and database operations.",
  },
  {
    kind: "Work",
    title: "Full Stack Development Intern",
    place: "Technoworld Software",
    period: "July 2024 – December 2024",
    note: "Contributed to web application development across frontend and backend tasks: UI components, forms, data validation, API integration, database operations, testing and debugging.",
  },
  {
    kind: "Education",
    title: "B.E. Electronics and Computer Science Engineering",
    place: "Shah & Anchor Kutchhi Engineering College",
    period: "2021 – 2024",
    note: "",
  },
  {
    kind: "Education",
    title: "Diploma in Electronics and Telecommunication Engineering",
    place: "St. Xavier's Technical Institute",
    period: "2018 – 2021",
    note: "",
  },
  { kind: "Education", title: "HSC – MCVC Electronics", place: "Higher Secondary Certificate", period: "", note: "" },
  { kind: "Education", title: "SSC", place: "Secondary School Certificate", period: "", note: "" },
];
