import type {
  PortfolioProject,
  ProjectFilterCategory,
  SkillCategory,
  SkillCategoryId,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
}

export type RepoSortMode = 'updated' | 'stars';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};

  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please add a short subject for your inquiry.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please share a few details about your project or idea.';
  } else if (trimmedMessage.length < 15) {
    errors.message = 'Message should be at least 15 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatContactDraft(values: ContactFormValues): string {
  return [
    `Subject: ${values.subject.trim()}`,
    `From: ${values.name.trim()} <${values.email.trim()}>`,
    '',
    values.message.trim(),
  ].join('\n');
}

export function filterProjectsByCategory(
  projects: PortfolioProject[],
  category: ProjectFilterCategory
): PortfolioProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.filterKey === category);
}

export function filterSkillCategories(
  categories: SkillCategory[],
  activeCategory: 'all' | SkillCategoryId
): SkillCategory[] {
  if (activeCategory === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === activeCategory);
}

export function prepareGitHubRepos(
  repos: GitHubRepoItem[],
  sortMode: RepoSortMode,
  languageFilter: string
): GitHubRepoItem[] {
  const filtered = repos.filter((repo) => {
    if (repo.fork) return false;
    if (languageFilter === 'all') return true;
    return (repo.language ?? 'Other') === languageFilter;
  });

  return [...filtered].sort((a, b) => {
    if (sortMode === 'stars') {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
    }
    const timeA = Date.parse(a.pushed_at || a.updated_at) || 0;
    const timeB = Date.parse(b.pushed_at || b.updated_at) || 0;
    return timeB - timeA;
  });
}

export function extractRepoLanguages(repos: GitHubRepoItem[]): string[] {
  const seen = new Set<string>();
  for (const repo of repos) {
    if (!repo.fork && repo.language) {
      seen.add(repo.language);
    }
  }
  return Array.from(seen).sort((a, b) => a.localeCompare(b));
}

export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return 'Unknown date';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}
