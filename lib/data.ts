export const personalInfo = {
  name: "Dimuthu Jayalath",
  title: "Senior React Developer & Technical Lead",
  tagline: "Building Scalable React Applications with 10+ Years of Experience",
  email: "jayalathdimuthu@gmail.com",
  phone: "+94 77 7 187 147",
  location: "Maharagama, Western Province, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/dimuthu-jayalath-9614abba/",
  github: "https://github.com/Dimuthu1234/",
  bio: "Accomplished Senior React Developer and Technical Lead with over 10 years of extensive experience in building scalable, high-performance web applications using React.js, Next.js, and modern JavaScript ecosystems. Expert in frontend architecture, server-side rendering (SSR), static site generation (SSG), and micro-frontend architectures."
};

export const skills = {
  "Frontend Development": {
    icon: "⚛️",
    color: "from-cyan-500 to-blue-500",
    items: [
      "React.js (v16-18)", "Next.js (v11-14)", "TypeScript", "JavaScript ES6+",
      "Redux Toolkit", "React Query", "Context API", "Custom Hooks",
      "HOCs", "Server Components", "Concurrent Features", "Suspense"
    ],
    level: 98
  },
  "UI/UX & Styling": {
    icon: "🎨",
    color: "from-purple-500 to-pink-500",
    items: [
      "Tailwind CSS", "Material-UI", "Ant Design", "Styled Components",
      "CSS-in-JS", "Sass/SCSS", "Responsive Design", "CSS Grid",
      "Flexbox", "Framer Motion", "Three.js", "Storybook"
    ],
    level: 95
  },
  "Testing & Quality": {
    icon: "🧪",
    color: "from-green-500 to-emerald-500",
    items: [
      "Jest", "React Testing Library", "Cypress", "E2E Testing",
      "Unit Testing", "Integration Testing", "TDD", "Code Coverage (90%+)",
      "Storybook", "Performance Testing"
    ],
    level: 92
  },
  "DevOps & Tools": {
    icon: "🚀",
    color: "from-orange-500 to-red-500",
    items: [
      "Git", "GitHub Actions", "Docker", "Kubernetes", "AWS Lambda",
      "S3", "EC2", "CloudFront", "Vercel", "Netlify",
      "CI/CD", "Webpack", "Vite", "Turbopack"
    ],
    level: 88
  },
  "Backend & Database": {
    icon: "⚙️",
    color: "from-indigo-500 to-purple-500",
    items: [
      "Node.js", "Express.js", "GraphQL", "Apollo Client", "MongoDB",
      "PostgreSQL", "MySQL", "Redis", "WebSockets", "RESTful APIs",
      "Server-Side Rendering", "Static Site Generation"
    ],
    level: 85
  },
  "Architecture & Leadership": {
    icon: "🏗️",
    color: "from-yellow-500 to-amber-500",
    items: [
      "Micro-frontend Architecture", "Module Federation", "Performance Optimization",
      "Code Splitting", "Tree Shaking", "Bundle Optimization", "Team Leadership",
      "Code Reviews", "Mentoring", "Best Practices"
    ],
    level: 90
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
    title: "Associate Technical Lead - React & Frontend Architecture",
    company: "Imperial Edutech base Global Edulink",
    location: "London, United Kingdom",
    period: "2023 - Present",
    description: "Leading frontend development initiatives and architecting React-based solutions for a global education platform serving 100,000+ active users. Managing a diverse team of 20+ professionals including UI/UX designers, React developers, mobile engineers, and QA engineers.",
    achievements: [
      "Architected and implemented Next.js 14 application with App Router, reducing initial load time by 60% through SSG and ISR",
      "Developed reusable React component library with 50+ components using TypeScript and Storybook",
      "Implemented advanced state management using Redux Toolkit and React Query for optimal data fetching",
      "Led migration from React 17 to React 18, leveraging concurrent features and Suspense",
      "Established CI/CD pipelines using GitHub Actions, Docker, and AWS services",
      "Conducted code reviews and mentored 8 junior React developers"
    ],
    tech: ["React 18", "Next.js 14", "TypeScript", "Redux Toolkit", "React Query", "Tailwind CSS", "AWS Lambda", "Vercel", "Jest", "RTL"]
  },
  {
    title: "Senior React Developer",
    company: "Adventus.io",
    location: "Victoria, Australia",
    period: "2021 - 2023",
    description: "Played a pivotal role in developing and scaling React-based applications for an EdTech platform, focusing on performance optimization and exceptional user experience.",
    achievements: [
      "Built complex React applications with Next.js for SEO optimization and improved Core Web Vitals",
      "Implemented micro-frontend architecture using Module Federation for independent deployments",
      "Developed 20+ custom React hooks and HOCs for authentication, error handling, and data fetching",
      "Integrated GraphQL with Apollo Client for efficient data management and real-time subscriptions",
      "Achieved 95% code coverage through comprehensive testing strategy",
      "Optimized bundle size by 40% through code splitting and tree shaking"
    ],
    tech: ["React", "Next.js", "TypeScript", "GraphQL", "Apollo Client", "Material-UI", "Docker", "Webpack 5", "Cypress"]
  },
  {
    title: "React Software Engineer",
    company: "Ceylon Solutions",
    location: "Denver, United States",
    period: "2019 - 2021",
    description: "Contributed to developing Symplifya, a comprehensive audit and document management system built with React and modern JavaScript technologies.",
    achievements: [
      "Developed 30+ responsive React components following atomic design principles and WCAG 2.1 standards",
      "Implemented complex form handling with React Hook Form and Yup validation",
      "Built real-time collaboration features using WebSockets and React Context API",
      "Created interactive data visualization dashboards using React and D3.js",
      "Applied Test-Driven Development (TDD) with 90% test coverage",
      "Optimized React rendering using useMemo, useCallback, and React.memo"
    ],
    tech: ["React", "Redux", "JavaScript ES6+", "D3.js", "WebSockets", "Jest", "Enzyme", "Webpack", "Node.js"]
  },
  {
    title: "React Developer (Progressive Roles)",
    company: "LemonGen | Swiss Advantage | Style Software",
    location: "Colombo, Sri Lanka",
    period: "2016 - 2019",
    description: "Progressive growth from junior to mid-level React developer across three companies, specializing in ERP systems, Quality Management Systems, and E-Commerce platforms.",
    achievements: [
      "Developed React components for enterprise resource planning (ERP) systems handling 10K+ transactions daily",
      "Built e-commerce frontend with React, implementing cart, catalog, and checkout flows",
      "Created QMS interfaces with complex data tables, filtering, and real-time updates",
      "Implemented responsive designs using CSS-in-JS and modern CSS frameworks",
      "Integrated RESTful APIs and handled asynchronous data flows with Redux-Saga"
    ],
    tech: ["React", "Redux", "JavaScript", "CSS3", "SASS", "Bootstrap", "REST APIs", "Git", "Agile/Scrum"]
  },
  {
    title: "Frontend Development Intern",
    company: "Various Projects & Freelance",
    location: "Sri Lanka",
    period: "2014 - 2016",
    description: "Started career with React during university, working on various projects and gaining foundational experience in modern web development.",
    achievements: [
      "Built 5+ university projects using React and modern JavaScript",
      "Developed responsive web applications for local businesses",
      "Contributed to open-source React projects on GitHub"
    ],
    tech: ["React", "JavaScript", "HTML5", "CSS3", "jQuery", "Bootstrap", "Responsive Design"]
  }
];

export const education = [
  {
    degree: "BSc (Hons) Software Engineering",
    institution: "University of Plymouth, UK",
    year: "2013 - 2016",
    focus: "Software Development, Programming Principles, and System Architecture"
  }
];

export const achievements = [
  "Led migration of legacy applications to React/Next.js, improving performance by 70%",
  "Mentored 15+ junior developers in React best practices",
  "Reduced application bundle size by 50% through optimization",
  "Achieved WCAG 2.1 AA accessibility compliance",
  "Published internal React component library used in 10+ projects",
  "Implemented SSR/SSG strategies reducing load times by 60%",
  "Leading teams of 20+ professionals across multiple disciplines",
  "Architected micro-frontend solutions using Module Federation",
  "Established comprehensive testing strategies with 95%+ code coverage"
];

export const certifications = [
  "React 18 Advanced Patterns & Performance",
  "Next.js Production Deployment",
  "TypeScript Advanced Concepts",
  "Redux Toolkit & State Management",
  "AWS Lambda & Serverless Architecture",
  "GitHub Actions CI/CD Specialist"
];