export const personalInfo = {
  name: "Your Name",
  title: "Full Stack Developer & AI/ML Engineer",
  tagline: "Building the Future with Code & Intelligence",
  email: "contact@academydsj.com",
  phone: "+1234567890",
  location: "Your Location",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  bio: "Passionate Full Stack Developer with expertise in AI/ML, MERN stack, and Python. Creating innovative solutions at the intersection of web development and artificial intelligence."
};

export const skills = {
  "AI/ML": {
    icon: "🤖",
    color: "from-purple-500 to-pink-500",
    items: [
      "TensorFlow", "PyTorch", "Scikit-learn", "Keras",
      "Computer Vision", "NLP", "Deep Learning", "Neural Networks",
      "Reinforcement Learning", "GANs", "Transformers", "MLOps"
    ],
    level: 95
  },
  "Frontend": {
    icon: "🎨",
    color: "from-cyan-500 to-blue-500",
    items: [
      "React.js", "Next.js", "TypeScript", "JavaScript",
      "Tailwind CSS", "Material-UI", "Framer Motion", "Three.js",
      "Redux", "GraphQL", "React Native", "Vue.js"
    ],
    level: 98
  },
  "Backend": {
    icon: "⚙️",
    color: "from-green-500 to-emerald-500",
    items: [
      "Node.js", "Express.js", "Python", "Django",
      "FastAPI", "MongoDB", "PostgreSQL", "MySQL",
      "Redis", "Docker", "Kubernetes", "AWS"
    ],
    level: 92
  },
  "DevOps": {
    icon: "🚀",
    color: "from-orange-500 to-red-500",
    items: [
      "CI/CD", "GitHub Actions", "Jenkins", "Docker",
      "Kubernetes", "AWS", "Azure", "GCP",
      "Terraform", "Ansible", "Nginx", "Linux"
    ],
    level: 88
  },
  "Data Science": {
    icon: "📊",
    color: "from-indigo-500 to-purple-500",
    items: [
      "Pandas", "NumPy", "Matplotlib", "Seaborn",
      "Jupyter", "SQL", "Big Data", "Spark",
      "Data Visualization", "Statistical Analysis", "ETL", "Power BI"
    ],
    level: 90
  },
  "Blockchain": {
    icon: "🔗",
    color: "from-yellow-500 to-amber-500",
    items: [
      "Solidity", "Web3.js", "Ethereum", "Smart Contracts",
      "DeFi", "NFTs", "IPFS", "Truffle"
    ],
    level: 75
  }
};

export const projects = [
  {
    id: 1,
    title: "Clear Vision Optical",
    description: "Advanced optical management system with inventory tracking and customer management",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    url: "https://clear-vision-optical.academydsj.com",
    category: "Full Stack",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "Multi-Hotel Event Booking",
    description: "Comprehensive hotel and event booking platform with real-time availability",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    url: "https://multi-hotel-event-booking.academydsj.com",
    category: "Full Stack",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    title: "PawCare Platform",
    description: "Pet care management system with appointment scheduling and health tracking",
    tech: ["React", "Node.js", "MongoDB", "Socket.io"],
    url: "https://pawcare.academydsj.com",
    category: "Full Stack",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-green-500 to-emerald-500"
  },
  {
    id: 4,
    title: "Jewellery Management System",
    description: "E-commerce platform for jewelry with inventory and order management",
    tech: ["React", "Express", "MySQL", "Payment Gateway"],
    url: "https://jewellery.academydsj.com",
    category: "E-commerce",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-yellow-500 to-amber-500"
  },
  {
    id: 5,
    title: "ParkPoint System",
    description: "Smart parking management solution with real-time space tracking",
    tech: ["React", "Node.js", "PostgreSQL", "IoT"],
    url: "https://parkpoint.academydsj.com",
    category: "IoT",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: 6,
    title: "SkillNex Platform",
    description: "Skill development and learning management system",
    tech: ["Next.js", "Python", "Django", "PostgreSQL"],
    url: "https://skillnex.academydsj.com",
    category: "EdTech",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-red-500 to-orange-500"
  },
  {
    id: 7,
    title: "Tuscony Restaurant",
    description: "Restaurant management and online ordering system",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    url: "https://tuscony.academydsj.com",
    category: "Full Stack",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 8,
    title: "PEX Food Platform",
    description: "Food delivery and restaurant management platform",
    tech: ["React Native", "Node.js", "MongoDB", "Redis"],
    url: "https://pex-food.academydsj.com",
    category: "Mobile App",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-teal-500 to-cyan-500"
  },
  {
    id: 9,
    title: "PEX Trace360",
    description: "Supply chain tracking and management system",
    tech: ["React", "Blockchain", "Node.js", "PostgreSQL"],
    url: "https://pex-trace360.academydsj.com",
    category: "Blockchain",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: 10,
    title: "Prasanna Payroll",
    description: "Comprehensive payroll management system",
    tech: ["React", "Python", "Django", "PostgreSQL"],
    url: "https://prasanna-payroll.academydsj.com",
    category: "Enterprise",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-blue-500 to-purple-500"
  },
  {
    id: 11,
    title: "CMS SUSL",
    description: "Content management system for educational institution",
    tech: ["Next.js", "Node.js", "MongoDB", "AWS"],
    url: "https://cms-susl.academydsj.com",
    category: "CMS",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-green-500 to-teal-500"
  },
  {
    id: 12,
    title: "CodeToday Platform",
    description: "Interactive coding education and practice platform",
    tech: ["React", "Node.js", "MongoDB", "Docker"],
    url: "https://codetoday.academydsj.com",
    category: "EdTech",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-orange-500 to-yellow-500"
  },
  {
    id: 13,
    title: "AI Resume Builder",
    description: "AI-powered resume builder with ATS optimization",
    tech: ["React", "Python", "FastAPI", "OpenAI"],
    url: "https://resume.firstfashionstore.com",
    category: "AI/ML",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-cyan-500 to-blue-500"
  },
  {
    id: 14,
    title: "First Fashion Store",
    description: "E-commerce platform for fashion with AI recommendations",
    tech: ["React", "Node.js", "MongoDB", "TensorFlow"],
    url: "https://admin.firstfashionstore.com",
    category: "E-commerce",
    featured: true,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-pink-500 to-purple-500"
  },
  {
    id: 15,
    title: "EV Charge Analysis",
    description: "Electric vehicle charging station analytics platform",
    tech: ["React", "Python", "Data Science", "ML"],
    url: "https://ev-charge-cost-analysis.firstfashionstore.com",
    category: "Data Science",
    featured: false,
    image: "/api/placeholder/800/600",
    github: "",
    color: "from-green-500 to-blue-500"
  }
];

export const experience = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovation Labs",
    period: "2022 - Present",
    description: "Leading development of AI-powered web applications and microservices architecture",
    tech: ["React", "Node.js", "Python", "AWS", "Docker"]
  },
  {
    title: "AI/ML Engineer",
    company: "Data Science Corp",
    period: "2020 - 2022",
    description: "Developed machine learning models for predictive analytics and computer vision applications",
    tech: ["TensorFlow", "PyTorch", "Python", "Kubernetes"]
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions Inc",
    period: "2018 - 2020",
    description: "Built scalable web applications using MERN stack and implemented CI/CD pipelines",
    tech: ["React", "MongoDB", "Express", "Node.js"]
  }
];

export const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Tech University",
    year: "2018",
    focus: "Artificial Intelligence & Machine Learning"
  },
  {
    degree: "Bachelor of Engineering in Software Engineering",
    institution: "Engineering College",
    year: "2016",
    focus: "Software Development & Data Structures"
  }
];

export const certifications = [
  "AWS Certified Solutions Architect",
  "Google Cloud Professional Data Engineer",
  "TensorFlow Developer Certificate",
  "MongoDB Certified Developer",
  "Docker Certified Associate",
  "Kubernetes Application Developer"
];