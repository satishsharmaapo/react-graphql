export const typeDefs = `#graphql
  type Project {
    id: ID!
    title: String!
    description: String!
    technologies: [String!]!
    imageUrl: String
    githubUrl: String
    liveUrl: String
    featured: Boolean!
    category: ProjectCategory!
    createdAt: String!
  }

  enum ProjectCategory {
    FULLSTACK
    FRONTEND
    BACKEND
    MOBILE
    DEVOPS
    AI_ML
  }

  type Skill {
    id: ID!
    name: String!
    category: SkillCategory!
    proficiency: Int!
    icon: String
    yearsOfExperience: Int!
  }

  enum SkillCategory {
    FRONTEND
    BACKEND
    DATABASE
    DEVOPS
    TOOLS
    LANGUAGES
  }

  type Experience {
    id: ID!
    company: String!
    role: String!
    description: String!
    startDate: String!
    endDate: String
    current: Boolean!
    technologies: [String!]!
    achievements: [String!]!
  }

  type Education {
    id: ID!
    institution: String!
    degree: String!
    field: String!
    startDate: String!
    endDate: String!
    description: String
  }

  type Profile {
    id: ID!
    name: String!
    title: String!
    bio: String!
    email: String!
    location: String!
    avatarUrl: String
    socialLinks: SocialLinks!
    resumeUrl: String
  }

  type SocialLinks {
    github: String
    linkedin: String
    twitter: String
    website: String
  }

  type Testimonial {
    id: ID!
    name: String!
    role: String!
    company: String!
    content: String!
    avatarUrl: String
  }

  type ContactMessage {
    id: ID!
    name: String!
    email: String!
    subject: String!
    message: String!
    createdAt: String!
  }

  type Query {
    profile: Profile!
    projects(category: ProjectCategory, featured: Boolean): [Project!]!
    project(id: ID!): Project
    skills(category: SkillCategory): [Skill!]!
    experiences: [Experience!]!
    education: [Education!]!
    testimonials: [Testimonial!]!
  }

  type Mutation {
    sendContactMessage(input: ContactMessageInput!): ContactMessage!
  }

  input ContactMessageInput {
    name: String!
    email: String!
    subject: String!
    message: String!
  }
`;

