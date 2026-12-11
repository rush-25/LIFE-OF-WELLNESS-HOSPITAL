import { RoutePath } from '../types/navigation';

export function parseHashToRoute(): RoutePath {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return '/';
  return raw as RoutePath;
}

export function isRouteActive(currentRoute: RoutePath, targetRoute: RoutePath): boolean {
  if (targetRoute === '/') return currentRoute === '/';
  return currentRoute === targetRoute || currentRoute.startsWith(`${targetRoute}/`);
}

export function scrollToElementById(sectionId: string, delayMs = 140): void {
  window.setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, delayMs);
}
