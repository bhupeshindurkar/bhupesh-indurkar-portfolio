export interface Experience {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location: string;
  badge?: string;
  responsibilities: string[];
  technologies: string[];
  certificatePath?: string;
  certificateTitle?: string;
  certificateOrg?: string;
}

export const experienceData: Experience[] = [
  {
    id: "codec-technologies",
    organization: "Codec Technologies Pvt. Ltd.",
    role: "Full Stack Developer Intern",
    duration: "Jan 2026 (1 Month)",
    location: "AICTE & ICAC Approved • Remote",
    badge: "Google for Education Partner",
    responsibilities: [
      "Engineered responsive full-stack web features integrating frontend React UI components with structured backend APIs.",
      "Applied database schema design principles and clean REST endpoints across application workflows.",
      "Completed an AICTE & ICAC approved 1-month full-stack development internship program."
    ],
    technologies: ["React.js", "Node.js", "REST APIs", "Database Design", "Full Stack"],
    certificatePath: "assets/certificates/codetechnology-cert.jpg",
    certificateTitle: "Full Stack Developer Internship Certificate",
    certificateOrg: "Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)"
  },
  {
    id: "skillcraft",
    organization: "SkillCraft Technology",
    role: "Software Development Intern",
    duration: "Jan 2026 (1 Month)",
    location: "Remote, India",
    badge: "ID: SCT/JAN26/0369",
    responsibilities: [
      "Delivered production-oriented software development tasks under structured sprint milestones.",
      "Built modular web workflows, tested edge-case inputs, and maintained clean Git commit history.",
      "Demonstrated problem-solving consistency across full-stack engineering assignments."
    ],
    technologies: ["Software Engineering", "Web Development", "Git", "RESTful Services"],
    certificatePath: "assets/certificates/skillcraft-cert.jpg",
    certificateTitle: "SkillCraft Software Development Internship",
    certificateOrg: "SkillCraft Technology"
  },
  {
    id: "codealpha",
    organization: "CodeAlpha Technologies",
    role: "Artificial Intelligence Virtual Intern",
    duration: "Sep 2025 - Oct 2025",
    location: "MSME Verified • Remote",
    badge: "Student ID: CA/SE1/6516",
    responsibilities: [
      "Implemented practical Artificial Intelligence and Python-based automation workflows during the internship.",
      "Engineered clean text/data processing scripts and interactive conversational assistant prototypes.",
      "Collaborated using Git/GitHub repositories and documented reproducible execution steps."
    ],
    technologies: ["Python", "Artificial Intelligence", "NLP", "APIs", "Git"],
    certificatePath: "assets/certificates/codealpha-cert.jpg",
    certificateTitle: "CodeAlpha Artificial Intelligence Internship",
    certificateOrg: "CodeAlpha Technologies"
  },
  {
    id: "internpe",
    organization: "InternPe",
    role: "Web Development Intern",
    duration: "Sep 2025 - Oct 2025",
    location: "ISO 9001:2015 & MSME • Remote",
    badge: "CID: IPI#65969",
    responsibilities: [
      "Developed dynamic frontend web interfaces and interactive user experience workflows.",
      "Implemented CRUD features, client-side state logic, and responsive component styling.",
      "Delivered assigned web engineering modules cleanly within deadline schedules."
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "CRUD Logic"],
    certificatePath: "assets/certificates/internpe-cert.jpg",
    certificateTitle: "InternPe Web Development Internship",
    certificateOrg: "InternPe"
  },
  {
    id: "edunet-skills4future",
    organization: "Edunet Foundation × AICTE × Shell",
    role: "Green Skills & Artificial Intelligence Trainee",
    duration: "July 2025",
    location: "Skills4Future Program • TGPCET",
    badge: "ID: S4F25_183887",
    responsibilities: [
      "Completed foundation training on Green Skills and Artificial Intelligence under the Skills4Future program.",
      "Built awareness and practical modeling workflows around energy-conscious & AI-driven digital solutions.",
      "Earned joint certification endorsed by AICTE, Edunet Foundation, and Shell India Markets Pvt Ltd."
    ],
    technologies: ["Python", "AI Fundamentals", "Sustainable Tech", "Data Processing"],
    certificatePath: "assets/certificates/greenskills-cert.jpg",
    certificateTitle: "Green Skills & AI Foundation Certificate",
    certificateOrg: "Edunet Foundation / AICTE / Shell"
  },
  {
    id: "aicte-eduskills",
    organization: "AICTE – EduSkills (AWS Academy)",
    role: "Data Engineering Virtual Intern",
    duration: "Jan 2025 - Mar 2025 (10 Weeks)",
    location: "National Internship Portal • Remote",
    badge: "AWS Academy Curriculum",
    responsibilities: [
      "Completed an intensive 10-week Data Engineering virtual internship curriculum powered by AWS Academy.",
      "Gained practical exposure to data pipelines, relational/cloud data warehousing, and analytics concepts.",
      "Passed national technical evaluations accredited by NEAT Cell, AICTE, and EduSkills."
    ],
    technologies: ["AWS Academy", "Data Engineering", "SQL", "ETL Pipelines", "Cloud"],
    certificatePath: "assets/certificates/aicte-internship-cert.jpg",
    certificateTitle: "AICTE–EduSkills Data Engineering Internship",
    certificateOrg: "AICTE / EduSkills / AWS Academy"
  }
];
