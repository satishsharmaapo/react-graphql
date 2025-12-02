import { profileData, projectsData, skillsData, experiencesData, educationData, testimonialsData } from './data';

export const resolvers = {
  Query: {
    profile: () => profileData,
    
    projects: (_: unknown, args: { category?: string; featured?: boolean }) => {
      let filteredProjects = [...projectsData];
      
      if (args.category) {
        filteredProjects = filteredProjects.filter(p => p.category === args.category);
      }
      
      if (args.featured !== undefined) {
        filteredProjects = filteredProjects.filter(p => p.featured === args.featured);
      }
      
      return filteredProjects;
    },
    
    project: (_: unknown, args: { id: string }) => {
      return projectsData.find(p => p.id === args.id);
    },
    
    skills: (_: unknown, args: { category?: string }) => {
      if (args.category) {
        return skillsData.filter(s => s.category === args.category);
      }
      return skillsData;
    },
    
    experiences: () => experiencesData,
    
    education: () => educationData,
    
    testimonials: () => testimonialsData,
  },
  
  Mutation: {
    sendContactMessage: (_: unknown, args: { input: { name: string; email: string; subject: string; message: string } }) => {
      const newMessage = {
        id: `msg_${Date.now()}`,
        ...args.input,
        createdAt: new Date().toISOString(),
      };
      
      // In a real application, you would save this to a database
      console.log('New contact message:', newMessage);
      
      return newMessage;
    },
  },
};

