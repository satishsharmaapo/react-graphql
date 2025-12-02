import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
  });
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    FULLSTACK: 'bg-gradient-to-r from-purple-500 to-pink-500',
    FRONTEND: 'bg-gradient-to-r from-blue-500 to-cyan-500',
    BACKEND: 'bg-gradient-to-r from-green-500 to-emerald-500',
    MOBILE: 'bg-gradient-to-r from-orange-500 to-amber-500',
    DEVOPS: 'bg-gradient-to-r from-red-500 to-rose-500',
    AI_ML: 'bg-gradient-to-r from-indigo-500 to-violet-500',
  };
  return colors[category] || 'bg-gradient-to-r from-gray-500 to-slate-500';
}

export function getSkillCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    FRONTEND: 'Frontend Development',
    BACKEND: 'Backend Development',
    DATABASE: 'Databases & Storage',
    DEVOPS: 'DevOps & Cloud',
    TOOLS: 'Tools & Platforms',
    LANGUAGES: 'Programming Languages',
  };
  return labels[category] || category;
}

