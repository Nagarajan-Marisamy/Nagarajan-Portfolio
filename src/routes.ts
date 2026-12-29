import { portfolio } from './data/portfolio';

export const DEFAULT_TITLE =
  'Nagarajan M — Cybersecurity, Python & Cloud | Co-Founder, Nexavanta Tech Solutions (Coimbatore)';
export const DEFAULT_DESCRIPTION =
  'Official portfolio of Nagarajan M, a B.Tech Information Technology student at KPRIET in Coimbatore, Tamil Nadu, and Co-Founder of Nexavanta Tech Solutions. Focused on cybersecurity, Python development, cloud engineering, and ISO/IEC 27701:2025 privacy auditing.';
export const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1';

export interface RouteMeta {
  title: string;
  description: string;
  robots: string;
}

export const routeLoaders = {
  experience: () => import('./pages/ExperiencePage'),
  certificates: () => import('./pages/CertificatesPage'),
  projectDetail: () => import('./pages/ProjectDetailPage'),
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
  const loader = path.startsWith('/projects/')
    ? routeLoaders.projectDetail
    : pathToLoader[path];
  if (!loader) return;
  prefetched.add(path);
  loader().catch(() => {
    prefetched.delete(path);
  });
}

export function getRouteMeta(pathname: string, certificateCount: number): RouteMeta {
  const clean = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (clean.startsWith('/projects/')) {
    const slug = clean.replace('/projects/', '');
    const match = portfolio.projects.find((p) => p.id === slug);
    if (match) {
      return {
        title: `${match.title} — Nagarajan M | Case Study`,
        description: `${match.title} by Nagarajan M (Coimbatore): ${match.solution}`,
        robots: DEFAULT_ROBOTS,
      };
    }
    return {
      title: 'Project Not Found — Nagarajan M',
      description: 'The requested project case study does not exist on Nagarajan M’s portfolio.',
      robots: 'noindex, follow',
    };
  }

  switch (clean) {
    case '/':
      return { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, robots: DEFAULT_ROBOTS };
    case '/about':
      return {
        title: 'About Nagarajan M — KPRIET IT Student & Nexavanta Co-Founder (Coimbatore)',
        description:
          'Learn who Nagarajan M is: B.Tech Information Technology student at KPRIET in Coimbatore, Diploma in ECE (8.75/10 CGPA) from CIT Sandwich Polytechnic College, and Co-Founder of Nexavanta Tech Solutions.',
        robots: DEFAULT_ROBOTS,
      };
    case '/skills':
      return {
        title: 'Technical Skills — Nagarajan M | Python, Java, Cloud & Embedded',
        description:
          'Technical toolkit of Nagarajan M in Coimbatore: Java, Python, C, SQL, MySQL, Linux, Git, AWS Foundations, Cisco Packet Tracer, ESP32, Arduino Uno, and PCB design.',
        robots: DEFAULT_ROBOTS,
      };
    case '/projects':
      return {
        title: 'Projects — Nagarajan M | Cybersecurity, Java & IoT Engineering',
        description:
          'Engineering projects built by Nagarajan M (Coimbatore): ArchiveGuard (Python security tool), Java Security Management System (RBAC/PBKDF2), IoT Wearable Health Monitor, and Ultrasonic Distance Meter.',
        robots: DEFAULT_ROBOTS,
      };
    case '/experience':
    case '/leadership':
      return {
        title: 'Experience & Leadership — Nagarajan M | Nexavanta Tech Solutions',
        description:
          'Experience of Nagarajan M: Co-Founder of Nexavanta Tech Solutions (MSME registered, Coimbatore), Industrial Intern at Salzer Electronics, and former ECE Placement Coordinator.',
        robots: DEFAULT_ROBOTS,
      };
    case '/certifications':
      return {
        title: 'Certifications — Nagarajan M | ISO/IEC 27701 Lead Auditor, Cisco & AWS',
        description:
          'Highlighted credentials of Nagarajan M: ISO/IEC 27701:2025 Lead Auditor, Cisco Networking Academy Cybersecurity & Packet Tracer, and AWS Training & Certification.',
        robots: DEFAULT_ROBOTS,
      };
    case '/certificates':
      return {
        title: `All Certifications (${certificateCount}) — Nagarajan M`,
        description: `Browse all ${certificateCount} verified certifications earned by Nagarajan M across privacy auditing, cybersecurity, AWS cloud, networking, and embedded electronics.`,
        robots: DEFAULT_ROBOTS,
      };
    case '/contact':
      return {
        title: 'Contact Nagarajan M — Coimbatore | Placements, Internships & Nexavanta',
        description:
          'Contact Nagarajan M in Coimbatore, Tamil Nadu for campus placement opportunities, cybersecurity or Python internships, and Nexavanta Tech Solutions inquiries.',
        robots: DEFAULT_ROBOTS,
      };
    case '/resume':
      return {
        title: 'Resume — Nagarajan M | Cybersecurity, Python & Cloud',
        description:
          'View and download the resume of Nagarajan M, B.Tech IT student at KPRIET (Coimbatore) and Co-Founder of Nexavanta Tech Solutions.',
        robots: DEFAULT_ROBOTS,
      };
    default:
      return {
        title: 'Page Not Found — Nagarajan M',
        description: 'The requested page does not exist on Nagarajan M’s portfolio.',
        robots: 'noindex, follow',
      };
  }
}

export function getRouteTitle(pathname: string, certificateCount: number): string {
  return getRouteMeta(pathname, certificateCount).title;
}
