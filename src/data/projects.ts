export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'Full-Stack' | 'AI / ML' | 'Institutional' | 'Enterprise';
  description: string;
  detailedSpecs: string[];
  technologies: string[];
  thumbnail: string;
  githubUrl: string;
  liveDemoUrl?: string;
  featured: boolean;
  bentoSpan?: string; // tailwind col/row span
}

export const projectsData: Project[] = [
  {
    id: "zeniva-ayurvedic-ai",
    title: "ZENIVA — AYURVEDIC AI",
    tagline: "AI-Powered Ayurvedic Care Platform & Knowledge Retrieval",
    category: "AI / ML",
    description: "A full-stack AI wellness platform offering Dosha (Prakriti) analysis, intelligent symptom checker, personalised herbal and diet recommendations, Dinacharya lifestyle planner, and Pranayama studio — powered by Google Gemini API with a rule-based fallback.",
    detailedSpecs: [
      "Built a full-stack AI wellness platform offering Dosha (Prakriti) analysis, symptom checker, herbal/diet plans, Dinacharya planner, and Pranayama studio.",
      "Engineered a Node.js/Express backend with REST endpoints integrating Google Gemini API using structured prompts and a rule-based fallback.",
      "Implemented a camera-based tongue diagnostic module (WebRTC), voice-enabled AI assistant (Web Speech API), health dashboard, doctor-booking flow, and printable reports.",
      "Designed with 20+ reusable React 19 & TypeScript components styled with Tailwind CSS and built with Vite."
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "Gemini API"],
    thumbnail: "assets/images/project-thumbs/chatboot.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    liveDemoUrl: "https://zeniva-aryuvedic-ai.vercel.app",
    featured: true,
    bentoSpan: "col-span-1 md:col-span-2 row-span-1"
  },
  {
    id: "careerhub-pro",
    title: "CAREERHUB PRO",
    tagline: "Full-Stack Job Recruitment & Applicant Tracking Portal",
    category: "Full-Stack",
    description: "A production recruitment portal linking ambitious candidates with forward-thinking employers. Provides end-to-end applicant tracking, resume management, employer job listings, real-time application pipelines, and dynamic candidate search filters.",
    detailedSpecs: [
      "Architected complete MERN stack architecture with JWT credential authentication and secure password encryption.",
      "Engineered dedicated dashboards for job seekers (application status, resume upload) and employers (posting jobs, applicant evaluation).",
      "Implemented indexed MongoDB search filters for job domain, salary range, and candidate skills.",
      "Fully responsive and deployed live on Vercel with automated CI/CD pipeline."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    thumbnail: "assets/images/project-thumbs/careerhub.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    liveDemoUrl: "https://careerhub-portal-job.vercel.app",
    featured: true,
    bentoSpan: "col-span-1 row-span-1"
  },
  {
    id: "student-management-system",
    title: "STUDENT MANAGEMENT SYSTEM",
    tagline: "Academic Records, Enrollment & AI-Powered CA Evaluation",
    category: "Full-Stack",
    description: "Enterprise educational administration application designed to manage student enrollment, academic records, and coursework tracking. Features an innovative Class Assessment (CA) test module with automated AI-assisted evaluation of student answers.",
    detailedSpecs: [
      "Designed full CRUD architecture for student directories, marks tracking, and semester grading calculations.",
      "Built automated Class Assessment evaluation engine comparing student responses against rubric criteria.",
      "Secured REST endpoints with role-based authorization for administrative faculty and enrolled students.",
      "Connected React.js client interface with robust Node.js and MongoDB database schemas."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "AI Evaluation", "REST APIs"],
    thumbnail: "assets/images/project-thumbs/web-app.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    featured: true,
    bentoSpan: "col-span-1 row-span-1"
  },
  {
    id: "smart-classroom-management",
    title: "SMART CLASSROOM MANAGEMENT",
    tagline: "Classroom Workflow & Attendance System with SQLite",
    category: "Enterprise",
    description: "A desktop and web administration utility tailored for academic lecture environments. Tracks student attendance sessions, organizes subject timetables, monitors teacher assignments, and stores records in an optimized SQLite database.",
    detailedSpecs: [
      "Engineered Python application with SQLite relational database backend for reliable local data persistence.",
      "Implemented automated attendance percentage calculators and threshold alert notifications for low attendance.",
      "Created structured CSV/PDF attendance report generation for departmental faculty records.",
      "Designed clean graphical interface allowing teachers to record daily attendance in seconds."
    ],
    technologies: ["Python", "SQLite", "Data Analysis", "Desktop UI", "REST APIs"],
    thumbnail: "assets/images/project-thumbs/task-manager.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    featured: true,
    bentoSpan: "col-span-1 row-span-1"
  },
  {
    id: "energy-consumption-prediction",
    title: "ENERGY CONSUMPTION PREDICTION",
    tagline: "Machine Learning Regression & Efficiency Analysis",
    category: "AI / ML",
    description: "Predictive intelligence pipeline that models building and industrial energy load requirements based on environmental conditions, historical usage records, and peak load parameters using machine learning algorithms.",
    detailedSpecs: [
      "Cleaned, normalized, and preprocessed multi-dimensional sensor and smart-meter time series datasets.",
      "Trained and evaluated regression models (Random Forest, Gradient Boosting) to forecast kilowatt-hour consumption.",
      "Achieved high prediction accuracy (R2 > 0.91) to help optimize power distribution schedules.",
      "Built analytical charts and Python visualization workflows for comparative energy metrics."
    ],
    technologies: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib", "ML Regression"],
    thumbnail: "assets/images/project-thumbs/api-server.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    featured: true,
    bentoSpan: "col-span-1 row-span-1"
  },
  {
    id: "it-department-website",
    title: "IT DEPARTMENT WEBSITE",
    tagline: "Official Academic Department Portal & Dynamic Notices",
    category: "Institutional",
    description: "Official institutional web portal for the Information Technology Department at TGPCET. Serves faculty, prospective applicants, and current students with syllabus repositories, department highlights, event broadcasts, and integrated student queries.",
    detailedSpecs: [
      "Architected responsive institutional web application adhering to academic guidelines and mobile devices.",
      "Integrated departmental announcements, faculty biographies, and academic calendar schedules.",
      "Integrated student query assistant module for immediate routing of frequent academic inquiries.",
      "Deployed live on Vercel with high Lighthouse performance and search engine discoverability."
    ],
    technologies: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Vercel"],
    thumbnail: "assets/images/project-thumbs/tgpcet-it.png",
    githubUrl: "https://github.com/bhupeshindurkar",
    liveDemoUrl: "https://tgpcet-it-department.vercel.app",
    featured: true,
    bentoSpan: "col-span-1 md:col-span-2 row-span-1"
  }
];
