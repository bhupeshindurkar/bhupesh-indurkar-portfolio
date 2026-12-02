export interface Certificate {
  id: string;
  title: string;
  issuingAuthority: string;
  description: string;
  date: string;
  credentialId?: string;
  imagePath: string;
  downloadPath: string;
  category: 'National / Academic' | 'Internship' | 'Assessment';
}

export const certificatesData: Certificate[] = [
  {
    id: "nptel-cert",
    title: "Elite NPTEL: Technical Communication for Engineers",
    issuingAuthority: "IIT Roorkee • NPTEL (MoE, Govt. of India)",
    description: "Achieved Elite certification with a consolidated 73% score (Online Assignments 23.33/25, Proctored Exam 49.5/75) in IIT Roorkee's 4-week national course.",
    date: "Jul - Aug 2025",
    credentialId: "NPTEL25GE42S542900474",
    imagePath: "assets/certificates/nptel-cert.jpg",
    downloadPath: "assets/certificates/nptel-cert.jpg",
    category: "National / Academic"
  },
  {
    id: "codetechnology-cert",
    title: "Full Stack Developer Intern",
    issuingAuthority: "Codec Technologies Pvt. Ltd. (AICTE & ICAC)",
    description: "Completed 1-month AICTE & ICAC approved Full Stack Developer internship program backed by Google for Education Partner.",
    date: "Jan 2026",
    credentialId: "CORPORATE6759d549ce59e1733940555",
    imagePath: "assets/certificates/codetechnology-cert.jpg",
    downloadPath: "assets/certificates/codetechnology-cert.jpg",
    category: "Internship"
  },
  {
    id: "skillcraft-cert",
    title: "Software Development Intern",
    issuingAuthority: "SkillCraft Technology (MSME Verified)",
    description: "Completed 1-month Software Development internship building and shipping responsive engineering deliverables and backend tasks.",
    date: "Jan 2026",
    credentialId: "SCT/JAN26/0369",
    imagePath: "assets/certificates/skillcraft-cert.jpg",
    downloadPath: "assets/certificates/SkillCrapft.pdf",
    category: "Internship"
  },
  {
    id: "codealpha-cert",
    title: "Artificial Intelligence Virtual Internship",
    issuingAuthority: "CodeAlpha Technologies (MSME)",
    description: "Completed dedicated Artificial Intelligence virtual internship building applied Python AI prototypes and automation pipelines.",
    date: "Sep - Oct 2025",
    credentialId: "CA/SE1/6516",
    imagePath: "assets/certificates/codealpha-cert.jpg",
    downloadPath: "assets/certificates/codealpha-cert.jpg",
    category: "Internship"
  },
  {
    id: "internpe-cert",
    title: "Web Development Internship",
    issuingAuthority: "InternPe (ISO 9001:2015 & AICTE)",
    description: "Verified completion of Web Development internship delivering interactive web modules, authentication forms, and CRUD workflows.",
    date: "Sep - Oct 2025",
    credentialId: "IPI#65969",
    imagePath: "assets/certificates/internpe-cert.jpg",
    downloadPath: "assets/certificates/internpe-cert.jpg",
    category: "Internship"
  },
  {
    id: "aicte-cert",
    title: "Data Engineering Virtual Internship (AWS Academy)",
    issuingAuthority: "AICTE × EduSkills × AWS Academy",
    description: "Completed 10-week Data Engineering virtual internship with official curriculum provided by AWS Academy on NEAT National Internship Portal.",
    date: "Jan - Mar 2025",
    credentialId: "STU6787af6a1c6d81736945514",
    imagePath: "assets/certificates/aicte-internship-cert.jpg",
    downloadPath: "assets/certificates/aicte-internship-cert.jpg",
    category: "National / Academic"
  },
  {
    id: "greenskills-cert",
    title: "Green Skills & Artificial Intelligence",
    issuingAuthority: "Edunet Foundation × AICTE × Shell",
    description: "Completed foundation coursework on Green Skills & Artificial Intelligence under the Skills4Future program.",
    date: "Jul 2025",
    credentialId: "S4F25_183887",
    imagePath: "assets/certificates/greenskills-cert.jpg",
    downloadPath: "assets/certificates/greenskills-cert.jpg",
    category: "Assessment"
  },
  {
    id: "matpo-cert",
    title: "MaTPO Aptitude Idol – 2025",
    issuingAuthority: "Maharashtra Association of TPOs (MaTPO)",
    description: "State-level technical & analytical aptitude participation credential organized by MaTPO across engineering institutions.",
    date: "Sep 2025",
    credentialId: "MaTPO/MAI-2025/7833",
    imagePath: "assets/certificates/matpo-cert.jpg",
    downloadPath: "assets/certificates/matpo-cert.jpg",
    category: "Assessment"
  }
];
