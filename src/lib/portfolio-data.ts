export const profile = {
  name: "Ayush Agarwal",
  initials: "AA",
  role: "B.Tech Computer Science Student · Aspiring Software Developer",
  intro:
    "I’m a second-year Computer Science student focused on programming fundamentals, backend development, and building practical software.",
  email: "ayush17536@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayush-agarwal17532",
  github: "https://github.com/Ayush912-pixel",
  resume: "/resume.pdf",
};

export const resume = {
  fileUrl: profile.resume,
  downloadFilename: "Ayush_Agarwal_Resume.pdf",
  description:
    "Explore my education, technical skills, projects and continuous learning journey as I work towards becoming a software developer.",
  preview: {
    name: profile.name,
    role: "B.Tech Computer Science Student | Aspiring Software Developer",
    education: "Galgotias University",
    degree: "Bachelor of Technology in Computer Science",
    duration: "2025–2029",
    location: "Greater Noida, Uttar Pradesh, India",
    highlights: ["Education", "Technical Skills", "Academic Projects", "Certifications"],
  },
};

export const about = {
  paragraphs: [
    "I'm a second-year B.Tech student interested in software development and building practical solutions. My learning journey has introduced me to programming, object-oriented concepts, data structures and databases.",
    "I'm currently strengthening my programming fundamentals while exploring backend development. My goal is to understand how software works behind the scenes and gradually build reliable, practical applications.",
  ],
};

export const education = {
  university: "Galgotias University",
  degree: "Bachelor of Technology (B.Tech)",
  specialization: "Computer Science",
  duration: "2025–2029",
  expectedGraduation: "2029",
  status: "Second year, Semester 3",
  location: "Greater Noida, Uttar Pradesh, India",
};

export type SkillCategoryId =
  | "languages"
  | "database"
  | "tools"
  | "core"
  | "learning";

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    items: ["C", "C++", "Java", "Python Fundamentals"],
  },
  {
    id: "database",
    title: "Database",
    items: ["MySQL"],
  },
  {
    id: "tools",
    title: "Development Tools",
    items: ["GitHub", "MySQL Workbench", "Antigravity"],
  },
  {
    id: "core",
    title: "Core Computer Science",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
    ],
  },
  {
    id: "learning",
    title: "Currently Learning",
    items: ["Java Fundamentals", "Backend Development Fundamentals"],
  },
];

export type ProjectStatus = "Completed" | "In Progress" | "Planned";
export type ProjectVisualId = "stocks" | "portfolio" | "tasks";

export interface Project {
  title: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  deploymentNote?: string;
  visual: ProjectVisualId;
}

export const projects: Project[] = [
  {
    title: "Online Stock Market Platform",
    status: "Completed",
    description:
      "A college web development project focused on simulating stock market operations using Java-based web technologies.",
    technologies: ["Java", "Servlets", "JSP", "JDBC", "Apache Tomcat"],
    github: "https://github.com/Ayush912-pixel/online-stock-market-platform",
    deploymentNote: "Not publicly deployed",
    visual: "stocks",
  },
  {
    title: "Personal Portfolio",
    status: "In Progress",
    description:
      "A responsive personal portfolio website showcasing my education, technical skills, projects and software development learning journey.",
    technologies: ["TypeScript", "Lovable", "Antigravity"],
    github: "https://github.com/Ayush912-pixel/PERSONAL_PORTFOLIO",
    visual: "portfolio",
  },
  {
    title: "Student Task Tracker",
    status: "Planned",
    description:
      "A planned beginner-friendly project for organizing student assignments, priorities and deadlines.",
    technologies: ["HTML", "CSS", "JavaScript"],
    deploymentNote: "Coming soon",
    visual: "tasks",
  },
];

export interface Certificate {
  title: string;
  organization: string;
  date: string;
  /** Local file path inside /public/certificates/ (e.g. "/certificates/c-programming.pdf") or external URL. */
  url?: string;
  credentialId?: string;
  /** Official verification URL. Leave omitted/empty to hide the "Verify Credential" link. */
  credentialUrl?: string;
}

export const certificates: Certificate[] = [
  {
    title: "C Programming",
    organization: "GUVI",
    date: "December 2025",
    url: "https://www.guvi.in/share-certificate/670VquJ601x10Q9R44",
    credentialId: "670VquJ601x10Q9R44",
    credentialUrl: "https://www.guvi.in/verify-certificate?id=670VquJ601x10Q9R44",
  },
  {
    title: "OOPS using C++",
    organization: "GUVI",
    date: "March 2026",
    url: "https://www.guvi.in/share-certificate/10B450c46473oEdt57",
    credentialId: "10B450c46473oEdt57",
    credentialUrl: "https://www.guvi.in/verify-certificate?id=10B450c46473oEdt57",
  },
  {
    title: "Java for Beginners",
    organization: "GUVI",
    date: "September 2026",
    url: "https://www.guvi.in/share-certificate/40fd700o1611lC9c3M",
    credentialId: "40fd700o1611lC9c3M",
    credentialUrl: "https://www.guvi.in/verify-certificate?id=40fd700o1611lC9c3M",
  },
  {
    title: "Database Management System - Mastering MySQL",
    organization: "GUVI",
    date: "September 2026",
    url: "https://www.guvi.in/share-certificate/e791d08I1N9AVH3140",
    credentialId: "e791d08I1N9AVH3140",
    credentialUrl: "https://www.guvi.in/verify-certificate?id=e791d08I1N9AVH3140",
  },
];