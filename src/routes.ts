export const DEFAULT_TITLE = 'Nagarajan M — Cybersecurity, Python & Cloud Portfolio';

export const routeLoaders = {
  experience: () => import('./pages/ExperiencePage'),
  certificates: () => import('./pages/CertificatesPage'),
  resume: () => import('./pages/ResumePage'),
  notFound: () => import('./pages/NotFoundPage'),
};

const prefetched = new Set<string>();

const pathToLoader: Record<string, () => Promise<unknown>> = {
  '/experience': routeLoaders.experience,
  '/leadership': routeLoaders.experience,
  '/certificates': routeLoaders.certificates,
  '/resume': routeLoaders.resume,
};

export function prefetchRoute(path: string): void {
  if (prefetched.has(path)) return;
  const loader = pathToLoader[path];
  if (!loader) return;
  prefetched.add(path);
  loader().catch(() => {
    prefetched.delete(path);
  });
}

export function getRouteTitle(pathname: string, certificateCount: number): string {
  switch (pathname) {
    case '/':
      return DEFAULT_TITLE;
    case '/about':
      return 'About — Nagarajan M';
    case '/skills':
      return 'Skills — Nagarajan M';
    case '/projects':
      return 'Projects — Nagarajan M';
    case '/experience':
    case '/leadership':
      return 'Experience & Leadership — Nagarajan M';
    case '/certifications':
      return 'Certifications — Nagarajan M';
    case '/certificates':
      return `All Certifications (${certificateCount}) — Nagarajan M`;
    case '/contact':
      return 'Contact — Nagarajan M';
    case '/resume':
      return 'Resume — Nagarajan M';
    default:
      return 'Page Not Found — Nagarajan M';
  }
}
