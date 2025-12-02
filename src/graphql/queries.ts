import { gql } from '@apollo/client';

export const GET_PROFILE = gql`
  query GetProfile {
    profile {
      id
      name
      title
      bio
      email
      location
      avatarUrl
      socialLinks {
        github
        linkedin
        twitter
        website
      }
      resumeUrl
    }
  }
`;

export const GET_PROJECTS = gql`
  query GetProjects($category: ProjectCategory, $featured: Boolean) {
    projects(category: $category, featured: $featured) {
      id
      title
      description
      technologies
      imageUrl
      githubUrl
      liveUrl
      featured
      category
      createdAt
    }
  }
`;

export const GET_PROJECT = gql`
  query GetProject($id: ID!) {
    project(id: $id) {
      id
      title
      description
      technologies
      imageUrl
      githubUrl
      liveUrl
      featured
      category
      createdAt
    }
  }
`;

export const GET_SKILLS = gql`
  query GetSkills($category: SkillCategory) {
    skills(category: $category) {
      id
      name
      category
      proficiency
      icon
      yearsOfExperience
    }
  }
`;

export const GET_EXPERIENCES = gql`
  query GetExperiences {
    experiences {
      id
      company
      role
      description
      startDate
      endDate
      current
      technologies
      achievements
    }
  }
`;

export const GET_EDUCATION = gql`
  query GetEducation {
    education {
      id
      institution
      degree
      field
      startDate
      endDate
      description
    }
  }
`;

export const GET_TESTIMONIALS = gql`
  query GetTestimonials {
    testimonials {
      id
      name
      role
      company
      content
      avatarUrl
    }
  }
`;

export const GET_ALL_DATA = gql`
  query GetAllData {
    profile {
      id
      name
      title
      bio
      email
      location
      avatarUrl
      socialLinks {
        github
        linkedin
        twitter
        website
      }
      resumeUrl
    }
    projects(featured: true) {
      id
      title
      description
      technologies
      imageUrl
      githubUrl
      liveUrl
      featured
      category
      createdAt
    }
    skills {
      id
      name
      category
      proficiency
      icon
      yearsOfExperience
    }
    experiences {
      id
      company
      role
      description
      startDate
      endDate
      current
      technologies
      achievements
    }
    testimonials {
      id
      name
      role
      company
      content
      avatarUrl
    }
  }
`;

export const SEND_CONTACT_MESSAGE = gql`
  mutation SendContactMessage($input: ContactMessageInput!) {
    sendContactMessage(input: $input) {
      id
      name
      email
      subject
      message
      createdAt
    }
  }
`;

