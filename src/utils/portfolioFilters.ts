import type { ProjectCategory, ProjectItem } from '../data/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  if (projects.length === 0) return null;
  const currentIndex = projects.findIndex((item) => item.id === currentId);
  if (currentIndex === -1) return projects[0].id;

  const offset = direction === 'next' ? 1 : -1;
  const targetIndex = (currentIndex + offset + projects.length) % projects.length;
  return projects[targetIndex].id;
}

export function validateContactForm(input: ContactFormInput): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
