export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming",
    iconName: "Code2",
    description: "Core algorithmic thinking and language syntax mastered for production environments.",
    skills: ["Python", "C++", "JavaScript (ES6+)", "SQL"]
  },
  {
    title: "Frontend Engineering",
    iconName: "Layout",
    description: "Responsive, fluid, accessible, and high-performance client interface development.",
    skills: ["React.js", "Tailwind CSS", "HTML5", "Modern CSS3", "State Management", "DOM APIs"]
  },
  {
    title: "Backend Development",
    iconName: "Server",
    description: "High-throughput APIs, microservice design, business logic, and security workflows.",
    skills: ["Node.js", "Express.js", "Flask", "Django", "RESTful APIs", "JWT Security"]
  },
  {
    title: "Database Management",
    iconName: "Database",
    description: "Relational modeling, NoSQL schema design, queries, and cloud database instances.",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Supabase", "SQLite"]
  },
  {
    title: "Tools & DevOps",
    iconName: "Wrench",
    description: "Version control, containerization, endpoint testing, and CI/CD hosting workflows.",
    skills: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Vercel", "Vite"]
  },
  {
    title: "AI & Innovation",
    iconName: "BrainCircuit",
    description: "Applied generative AI, Retrieval-Augmented Generation, and machine learning pipelines.",
    skills: ["Gemini API", "RAG Pipelines", "Prompt Engineering", "ML Regression", "Scikit-Learn"]
  }
];
