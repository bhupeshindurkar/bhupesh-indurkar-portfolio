export interface ProfileData {
  name: string;
  role: string;
  greeting: string;
  introduction: string;
  extendedBio: string[];
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  education: {
    degree: string;
    field: string;
    institution: string;
    university: string;
    graduationYear: string;
    sgpa: string;
    status: string;
  };
  interests: string[];
  resumeUrl: string;
}

export const profileData: ProfileData = {
  name: "Bhupesh Indurkar",
  role: "Full Stack Developer",
  greeting: "HELLO, I'M",
  introduction: "I am a passionate software developer focused on building modern, scalable and user-friendly web applications. I work with Python, React.js, Node.js, Flask/Django and modern database technologies. I enjoy developing full-stack applications and exploring AI-powered solutions.",
  extendedBio: [
    "I am an enthusiastic Information Technology undergraduate at Tulsiramji Gaikwad-Patil College of Engineering and Technology (TGPCET), Nagpur, holding an 8.58 SGPA in my 7th Semester (following 9.50 SGPA in 6th Semester).",
    "With 6+ verified internships and production-grade full-stack projects, I specialize in architecting resilient backend APIs with Node.js/Express and Python/Flask/Django, integrated with fluid, responsive user interfaces in React.js and Tailwind CSS.",
    "My engineering philosophy emphasizes clean code architecture, database normalization, system security (JWT authentication), and exploring cutting-edge AI integrations including Retrieval-Augmented Generation (RAG) and the Gemini API."
  ],
  location: "Pauni, Maharashtra, India",
  email: "bhupeshindurkar6@gmail.com",
  phone: "+91 8766903403",
  whatsapp: "https://wa.me/918766903403",
  github: "https://github.com/bhupeshindurkar",
  linkedin: "https://linkedin.com/in/bhupesh-indurkar-64865b321",
  education: {
    degree: "B.Tech",
    field: "Information Technology",
    institution: "Tulsiramji Gaikwad-Patil College of Engineering and Technology",
    university: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
    graduationYear: "2027",
    sgpa: "8.58 / 10.00",
    status: "Pursuing (7th Semester)"
  },
  interests: [
    "Full Stack Development",
    "Python & Flask/Django",
    "Node.js & Express.js",
    "Frontend Engineering",
    "Backend Development",
    "AI and RAG Applications",
    "Database Management"
  ],
  resumeUrl: "assets/resume.pdf"
};

export const personalProfile = {
  ...profileData,
  pinCode: "441910",
  socialLinks: {
    github: profileData.github,
    linkedin: profileData.linkedin,
    whatsapp: profileData.whatsapp
  }
};

