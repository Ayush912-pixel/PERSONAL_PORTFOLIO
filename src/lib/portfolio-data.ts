export const profile = {
  name: "Ayush Agarwal",
  initials: "AA",
  role: "Aspiring Software Developer",
  intro:
    "I’m a second-year Computer Science student learning to turn ideas into practical, thoughtful software.",
  email: "ayush17536@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayush-agarwal17532",
  github: "https://github.com/Ayush912-pixel",
  resume: "/resume-placeholder.pdf",
};

export const skills = [
  { name: "C", group: "Programming", mark: "C" },
  { name: "C++", group: "Programming", mark: "C+" },
  { name: "Java", group: "Programming", mark: "J" },
  { name: "Python", group: "Programming", mark: "Py" },
  { name: "MySQL", group: "Database", mark: "SQL" },
  { name: "HTML", group: "Web", mark: "<>" },
  { name: "CSS", group: "Web", mark: "#" },
  { name: "JavaScript", group: "Web", mark: "JS" },
  { name: "Git", group: "Tools", mark: "Git" },
  { name: "GitHub", group: "Tools", mark: "GH" },
];

export const projects = [
  {
    number: "01",
    title: "Student Task Tracker",
    description: "A simple workspace concept for organizing assignments, priorities, and deadlines.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/your-username",
    demo: "#contact",
    visual: "terminal",
  },
  {
    number: "02",
    title: "Campus Library System",
    description: "A beginner database project concept for managing books, members, and issue records.",
    technologies: ["Java", "MySQL"],
    github: "https://github.com/your-username",
    demo: null,
    visual: "database",
  },
  {
    number: "03",
    title: "Personal Portfolio",
    description: "A responsive portfolio concept for presenting skills, learning, and future projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/your-username",
    demo: "#home",
    visual: "code",
  },
];

export interface Certificate {
  title: string;
  organization: string;
  date: string;
  url?: string;
  credentialId?: string;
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