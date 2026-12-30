export interface ResumeEducation {
  university: string;
  city: string;
  degree: string;
  duration: string;
  cgpa: string;
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeProject {
  title: string;
  subtitle: string;
  technologiesLabel: string;
  technologies: string[];
  bullets: string[];
  liveLabel?: string;
  liveDisplay?: string;
  liveUrl?: string;
}

export interface ResumeCertification {
  title: string;
  organization: string;
  date: string;
}

export interface ResumeData {
  downloadFilename: string;
  sectionDescription: string;
  fullName: string;
  title: string;
  location: string;
  contact: {
    phone?: string;
    email: string;
    linkedinUrl: string;
    linkedinDisplay: string;
    githubUrl: string;
    githubDisplay: string;
    portfolioUrl?: string;
    portfolioDisplay?: string;
  };
  profile: string;
  education: ResumeEducation;
  skills: ResumeSkillGroup[];
  projects: ResumeProject[];
  certifications: ResumeCertification[];
  previewHighlights: string[];
}

/**
 * Single source of truth for both:
 * 1) The Resume section preview card in `src/components/portfolio.tsx`
 * 2) The generated ATS-friendly PDF at `public/resume.pdf` (via `npm run generate:resume`)
 *
 * Keep this file pure TypeScript (no `import.meta.env`) so Node.js can read it directly.
 */
export const resumeData: ResumeData = {
  downloadFilename: "Ayush_Agarwal_Resume.pdf",
  sectionDescription:
    "Explore my education, technical skills, projects and continuous learning journey as I work towards becoming a software developer.",
  fullName: "Ayush Agarwal",
  title: "B.Tech Computer Science Student | Aspiring Software Developer",
  location: "Greater Noida, Uttar Pradesh, India",
  contact: {
    phone: "+91 91292 79547",
    email: "ayush17536@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/ayush-agarwal17532",
    linkedinDisplay: "linkedin.com/in/ayush-agarwal17532",
    githubUrl: "https://github.com/Ayush912-pixel",
    githubDisplay: "github.com/Ayush912-pixel",
    portfolioUrl: "https://ayushag-portfolio.vercel.app/",
    portfolioDisplay: "Portfolio: ayushag-portfolio.vercel.app",
  },
  profile:
    "Second-year Computer Science student interested in software development and backend fundamentals. Building programming knowledge through C, C++, Java, Python fundamentals and MySQL, with experience working on a college web development project. Interested in strengthening practical software development skills.",
  education: {
    university: "Galgotias University",
    city: "Greater Noida, Uttar Pradesh",
    degree: "Bachelor of Technology in Computer Science",
    duration: "2025–2029",
    cgpa: "First-year CGPA: 8.9/10",
  },
  skills: [
    {
      category: "Programming",
      items: ["C", "C++", "Java", "Python fundamentals"],
    },
    {
      category: "Database",
      items: ["MySQL"],
    },
    {
      category: "Tools",
      items: ["GitHub", "MySQL Workbench", "Antigravity"],
    },
    {
      category: "Concepts",
      items: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
      ],
    },
  ],
  projects: [
    {
      title: "Online Stock Market Platform",
      subtitle: "College Web Development Project",
      technologiesLabel: "Technologies",
      technologies: ["Java", "Servlets", "JSP", "JDBC", "Apache Tomcat"],
      bullets: [
        "Developed as a college project focused on simulating stock market operations using Java-based web technologies.",
        "Source code is available on GitHub. The project is not currently deployed.",
      ],
    },
    {
      title: "Personal Portfolio Website",
      subtitle: "Completed / Live",
      technologiesLabel: "Technologies",
      technologies: ["React", "TypeScript", "Tailwind CSS", "TanStack Start"],
      bullets: [
        "Developed and deployed a responsive personal portfolio website using React, TypeScript, Tailwind CSS and TanStack Start.",
        "Showcased technical skills, projects, certificates and a downloadable resume.",
        "Used GitHub for version control and Vercel for deployment.",
      ],
      liveLabel: "Live Website",
      liveDisplay: "ayushag-portfolio.vercel.app",
      liveUrl: "https://ayushag-portfolio.vercel.app/",
    },
    {
      title: "Student Task Tracker",
      subtitle: "In Progress",
      technologiesLabel: "Technologies",
      technologies: ["Java", "HTML", "CSS", "JDBC (Java Database Connectivity)"],
      bullets: [
        "Developing a task management application using Java, HTML and CSS.",
        "Planning JDBC-based database integration to store and manage task information.",
      ],
    },
  ],
  certifications: [
    {
      title: "C Programming",
      organization: "GUVI",
      date: "December 2025",
    },
    {
      title: "OOPS using C++",
      organization: "GUVI",
      date: "March 2026",
    },
    {
      title: "Java for Beginners",
      organization: "GUVI",
      date: "September 2026",
    },
    {
      title: "Database Management System – Mastering MySQL",
      organization: "GUVI",
      date: "September 2026",
    },
  ],
  previewHighlights: ["Education", "Technical Skills", "Academic Projects", "Certifications"],
};
