// Portfolio Data for Satish Sharma

export const profileData = {
  id: '1',
  name: 'Satish Sharma',
  title: 'Full Stack Developer & GraphQL Specialist',
  bio: `Passionate full-stack developer with 8+ years of experience building scalable web applications. 
  Specialized in React, Next.js, Node.js, and GraphQL ecosystems. I love creating elegant solutions 
  to complex problems and am dedicated to writing clean, maintainable code. When I'm not coding, 
  you'll find me contributing to open-source projects or exploring new technologies.`,
  email: 'satish.sharma@example.com',
  location: 'Bangalore, India',
  avatarUrl: 'https://avatars.githubusercontent.com/u/default',
  socialLinks: {
    github: 'https://github.com/satish-sharma',
    linkedin: 'https://linkedin.com/in/satish-sharma',
    twitter: 'https://twitter.com/satish_sharma',
    website: 'https://satishsharma.dev',
  },
  resumeUrl: '/resume.pdf',
};

export const projectsData = [
  {
    id: 'proj_1',
    title: 'GraphQL Commerce Platform',
    description: 'A full-featured e-commerce platform built with Next.js 14, Apollo Server, and PostgreSQL. Features include real-time inventory updates, GraphQL subscriptions for order tracking, and a headless CMS integration.',
    technologies: ['Next.js', 'GraphQL', 'Apollo Server', 'PostgreSQL', 'Prisma', 'Stripe', 'Redis'],
    imageUrl: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    githubUrl: 'https://github.com/satish-sharma/graphql-commerce',
    liveUrl: 'https://graphql-commerce.demo.com',
    featured: true,
    category: 'FULLSTACK',
    createdAt: '2024-01-15',
  },
  {
    id: 'proj_2',
    title: 'Real-time Collaboration Dashboard',
    description: 'A Notion-like collaborative workspace with real-time editing, presence indicators, and GraphQL subscriptions. Built for teams to manage projects efficiently.',
    technologies: ['React', 'TypeScript', 'GraphQL Subscriptions', 'WebSocket', 'MongoDB', 'Docker'],
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
    githubUrl: 'https://github.com/satish-sharma/collab-dashboard',
    liveUrl: 'https://collab-dash.demo.com',
    featured: true,
    category: 'FULLSTACK',
    createdAt: '2023-11-20',
  },
  {
    id: 'proj_3',
    title: 'GraphQL Federation Gateway',
    description: 'A microservices architecture using Apollo Federation to compose multiple GraphQL services into a unified graph. Includes authentication, rate limiting, and caching.',
    technologies: ['Apollo Federation', 'Node.js', 'TypeScript', 'Redis', 'Kubernetes', 'Prometheus'],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    githubUrl: 'https://github.com/satish-sharma/federation-gateway',
    featured: true,
    category: 'BACKEND',
    createdAt: '2023-09-10',
  },
  {
    id: 'proj_4',
    title: 'AI-Powered Code Review Tool',
    description: 'An intelligent code review assistant that uses GPT-4 to analyze pull requests, suggest improvements, and detect potential bugs. Integrates with GitHub Actions.',
    technologies: ['Next.js', 'OpenAI API', 'GraphQL', 'GitHub API', 'Vercel', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
    githubUrl: 'https://github.com/satish-sharma/ai-code-review',
    liveUrl: 'https://ai-review.demo.com',
    featured: true,
    category: 'AI_ML',
    createdAt: '2024-02-01',
  },
  {
    id: 'proj_5',
    title: 'React Component Library',
    description: 'A comprehensive UI component library with 50+ accessible components, built with React, TypeScript, and Tailwind CSS. Includes Storybook documentation.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Jest', 'Chromatic'],
    imageUrl: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800',
    githubUrl: 'https://github.com/satish-sharma/react-ui-kit',
    liveUrl: 'https://ui-kit.demo.com',
    featured: false,
    category: 'FRONTEND',
    createdAt: '2023-06-15',
  },
  {
    id: 'proj_6',
    title: 'Serverless GraphQL API',
    description: 'A cost-effective serverless GraphQL API running on AWS Lambda with DynamoDB. Features automatic scaling, JWT authentication, and comprehensive monitoring.',
    technologies: ['AWS Lambda', 'DynamoDB', 'GraphQL', 'Serverless Framework', 'CloudWatch', 'API Gateway'],
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    githubUrl: 'https://github.com/satish-sharma/serverless-graphql',
    featured: false,
    category: 'DEVOPS',
    createdAt: '2023-04-20',
  },
];

export const skillsData = [
  // Frontend
  { id: 'skill_1', name: 'React', category: 'FRONTEND', proficiency: 95, icon: 'react', yearsOfExperience: 7 },
  { id: 'skill_2', name: 'Next.js', category: 'FRONTEND', proficiency: 92, icon: 'nextjs', yearsOfExperience: 5 },
  { id: 'skill_3', name: 'TypeScript', category: 'FRONTEND', proficiency: 90, icon: 'typescript', yearsOfExperience: 6 },
  { id: 'skill_4', name: 'Tailwind CSS', category: 'FRONTEND', proficiency: 88, icon: 'tailwind', yearsOfExperience: 4 },
  { id: 'skill_5', name: 'Vue.js', category: 'FRONTEND', proficiency: 75, icon: 'vue', yearsOfExperience: 3 },
  
  // Backend
  { id: 'skill_6', name: 'Node.js', category: 'BACKEND', proficiency: 92, icon: 'nodejs', yearsOfExperience: 8 },
  { id: 'skill_7', name: 'GraphQL', category: 'BACKEND', proficiency: 95, icon: 'graphql', yearsOfExperience: 5 },
  { id: 'skill_8', name: 'Apollo Server', category: 'BACKEND', proficiency: 90, icon: 'apollo', yearsOfExperience: 5 },
  { id: 'skill_9', name: 'Express.js', category: 'BACKEND', proficiency: 88, icon: 'express', yearsOfExperience: 7 },
  { id: 'skill_10', name: 'Python', category: 'BACKEND', proficiency: 78, icon: 'python', yearsOfExperience: 4 },
  
  // Database
  { id: 'skill_11', name: 'PostgreSQL', category: 'DATABASE', proficiency: 88, icon: 'postgresql', yearsOfExperience: 6 },
  { id: 'skill_12', name: 'MongoDB', category: 'DATABASE', proficiency: 85, icon: 'mongodb', yearsOfExperience: 5 },
  { id: 'skill_13', name: 'Redis', category: 'DATABASE', proficiency: 82, icon: 'redis', yearsOfExperience: 4 },
  { id: 'skill_14', name: 'Prisma', category: 'DATABASE', proficiency: 90, icon: 'prisma', yearsOfExperience: 3 },
  
  // DevOps
  { id: 'skill_15', name: 'Docker', category: 'DEVOPS', proficiency: 85, icon: 'docker', yearsOfExperience: 5 },
  { id: 'skill_16', name: 'Kubernetes', category: 'DEVOPS', proficiency: 75, icon: 'kubernetes', yearsOfExperience: 3 },
  { id: 'skill_17', name: 'AWS', category: 'DEVOPS', proficiency: 82, icon: 'aws', yearsOfExperience: 5 },
  { id: 'skill_18', name: 'CI/CD', category: 'DEVOPS', proficiency: 88, icon: 'github-actions', yearsOfExperience: 6 },
  
  // Tools
  { id: 'skill_19', name: 'Git', category: 'TOOLS', proficiency: 95, icon: 'git', yearsOfExperience: 8 },
  { id: 'skill_20', name: 'VS Code', category: 'TOOLS', proficiency: 92, icon: 'vscode', yearsOfExperience: 6 },
  { id: 'skill_21', name: 'Figma', category: 'TOOLS', proficiency: 70, icon: 'figma', yearsOfExperience: 3 },
];

export const experiencesData = [
  {
    id: 'exp_1',
    company: 'TechCorp Solutions',
    role: 'Senior Full Stack Developer',
    description: 'Leading the development of enterprise-scale applications using React, Next.js, and GraphQL. Mentoring junior developers and establishing best practices.',
    startDate: '2022-01',
    endDate: null,
    current: true,
    technologies: ['React', 'Next.js', 'GraphQL', 'Node.js', 'PostgreSQL', 'AWS'],
    achievements: [
      'Architected a GraphQL federation system serving 10M+ requests daily',
      'Reduced page load times by 60% through optimization techniques',
      'Led migration from REST to GraphQL, improving developer productivity by 40%',
      'Implemented CI/CD pipelines reducing deployment time by 70%',
    ],
  },
  {
    id: 'exp_2',
    company: 'StartupXYZ',
    role: 'Full Stack Developer',
    description: 'Built and maintained multiple web applications for clients across various industries. Focused on React ecosystem and API development.',
    startDate: '2019-06',
    endDate: '2021-12',
    current: false,
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'GraphQL', 'Docker'],
    achievements: [
      'Developed a real-time collaboration platform used by 50K+ users',
      'Created a reusable component library saving 200+ development hours',
      'Integrated payment systems processing $2M+ monthly transactions',
    ],
  },
  {
    id: 'exp_3',
    company: 'Digital Agency Pro',
    role: 'Frontend Developer',
    description: 'Developed responsive web applications and contributed to UX improvements. Collaborated with designers to implement pixel-perfect interfaces.',
    startDate: '2017-03',
    endDate: '2019-05',
    current: false,
    technologies: ['React', 'JavaScript', 'SCSS', 'Redux', 'REST APIs'],
    achievements: [
      'Built 20+ client websites with 99% customer satisfaction',
      'Improved website performance scores by average of 35%',
      'Introduced React to the team, modernizing the tech stack',
    ],
  },
];

export const educationData = [
  {
    id: 'edu_1',
    institution: 'Indian Institute of Technology (IIT)',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    startDate: '2013',
    endDate: '2017',
    description: 'Graduated with honors. Focus on algorithms, data structures, and software engineering principles.',
  },
  {
    id: 'edu_2',
    institution: 'Coursera & Udemy',
    degree: 'Professional Certifications',
    field: 'Cloud Computing & DevOps',
    startDate: '2020',
    endDate: '2023',
    description: 'AWS Certified Solutions Architect, GraphQL Professional Certificate, Docker & Kubernetes Certification.',
  },
];

export const testimonialsData = [
  {
    id: 'test_1',
    name: 'Priya Patel',
    role: 'CTO',
    company: 'TechCorp Solutions',
    content: 'Satish is an exceptional developer who consistently delivers high-quality code. His expertise in GraphQL and React has been instrumental in our product success. He\'s not just a great coder but also an excellent team player.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    id: 'test_2',
    name: 'Rahul Gupta',
    role: 'Product Manager',
    company: 'StartupXYZ',
    content: 'Working with Satish was a pleasure. He understood our requirements perfectly and delivered beyond expectations. His attention to detail and problem-solving skills are remarkable.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    id: 'test_3',
    name: 'Sarah Johnson',
    role: 'Engineering Lead',
    company: 'Global Tech Inc',
    content: 'Satish\'s deep knowledge of GraphQL architecture helped us scale our platform efficiently. His code is clean, well-documented, and easy to maintain. Highly recommend!',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
  },
];

