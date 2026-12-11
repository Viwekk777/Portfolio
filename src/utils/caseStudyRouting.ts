import { PORTFOLIO_IDENTITY, PortfolioProject, SELECTED_PROJECTS } from '../data/portfolioData';

export function buildCaseStudyHash(projectId: string): string {
  return `#case-study/${encodeURIComponent(projectId)}`;
}

export function parseCaseStudySlug(hash: string): string | null {
  const normalized = hash.trim().replace(/^#\/?/, '');
  const prefix = 'case-study/';
  if (!normalized.startsWith(prefix)) {
    return null;
  }
  const slug = decodeURIComponent(normalized.slice(prefix.length)).trim();
  return slug || null;
}

export function findProjectBySlug(slug: string | null): PortfolioProject | null {
  if (!slug) return null;
  return SELECTED_PROJECTS.find((project) => project.id === slug) ?? null;
}

export function getDocumentTitleForView(project: PortfolioProject | null): string {
  if (project) {
    return `${project.title} — ${project.subtitle} Case Study | ${PORTFOLIO_IDENTITY.name}`;
  }
  return `${PORTFOLIO_IDENTITY.name} — ${PORTFOLIO_IDENTITY.roleSummary}`;
}
