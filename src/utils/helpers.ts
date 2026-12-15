import { RoutePath } from '../types/navigation';

function normalizeRoutePath(raw: string): RoutePath {
  const cleaned = raw.trim().replace(/\/+$/, '');
  if (!cleaned || cleaned === '/') return '/';
  return (cleaned.startsWith('/') ? cleaned : `/${cleaned}`) as RoutePath;
}

export function parseCurrentRoute(): RoutePath {
  const hash = window.location.hash;
  if (hash.startsWith('#/')) {
    return normalizeRoutePath(hash.slice(1));
  }
  return normalizeRoutePath(window.location.pathname);
}

export function parseHashToRoute(): RoutePath {
  return parseCurrentRoute();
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
