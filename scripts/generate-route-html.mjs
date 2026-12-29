import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, '..', 'dist');
const templatePath = join(distDir, 'index.html');
const ORIGIN = 'https://nagarajan.nexavanta.me';

const routes = [
  {
    path: '/about',
    title: 'About Nagarajan M — KPRIET IT Student & Nexavanta Co-Founder (Coimbatore)',
    description:
      'Learn who Nagarajan M is: B.Tech Information Technology student at KPRIET in Coimbatore, Diploma in ECE (8.75/10 CGPA) from CIT Sandwich Polytechnic College, and Co-Founder of Nexavanta Tech Solutions.',
    heading: 'About Nagarajan M',
    summary:
      'Nagarajan M (Nagarajan Marisamy) is a B.Tech Information Technology student (2026–2029) at KPR Institute of Engineering and Technology in Coimbatore, Tamil Nadu, India, and Co-Founder of Nexavanta Tech Solutions. He holds a Diploma in Electronics and Communication Engineering (8.75/10 CGPA) from CIT Sandwich Polytechnic College.',
  },
  {
    path: '/skills',
    title: 'Technical Skills — Nagarajan M | Python, Java, Cloud & Embedded',
    description:
      'Technical toolkit of Nagarajan M in Coimbatore: Java, Python, C, SQL, MySQL, Linux, Git, AWS Foundations, Cisco Packet Tracer, ESP32, Arduino Uno, and PCB design.',
    heading: 'Technical Skills of Nagarajan M',
    summary:
      'Languages: Java, Python, C, SQL. Database: MySQL. Tools & Cloud: Git, GitHub, Linux, VS Code, AWS Foundations, Cisco Packet Tracer. Embedded: ESP32, Arduino Uno, Raspberry Pi Pico, ThingSpeak. Hardware: KiCad, OrCAD, Multisim, PCB Design.',
  },
  {
    path: '/projects',
    title: 'Projects — Nagarajan M | Cybersecurity, Java & IoT Engineering',
    description:
      'Engineering projects built by Nagarajan M (Coimbatore): ArchiveGuard (Python security tool), Java Security Management System (RBAC/PBKDF2), IoT Wearable Health Monitor, and Ultrasonic Distance Meter.',
    heading: 'Projects by Nagarajan M',
    summary:
      'Selected projects spanning defensive Python tooling (ArchiveGuard), Java security architecture (Security Management System), ESP32 IoT telemetry (Wearable Health Monitor), and Arduino embedded hardware (Ultrasonic Distance Meter).',
  },
  {
    path: '/projects/archiveguard',
    title: 'ArchiveGuard — Nagarajan M | Case Study',
    description:
      'ArchiveGuard by Nagarajan M (Coimbatore): Built a Python security utility using only the standard library that inspects archives before extraction, blocks ZIP Slip traversal and ZIP Bombs, and exports SHA-256 JSON audit reports.',
    heading: 'ArchiveGuard — Python ZIP Slip & ZIP Bomb Defense Utility',
    summary:
      'Built by Nagarajan M using only the Python standard library. Enforces 100:1 compression ratio cap, 500 MB total uncompressed ceiling, 10,000 file limit, 100 MB single-file limit, depth 5, CLI + Tkinter GUI, and SHA-256 JSON audit reports.',
  },
  {
    path: '/projects/security-management-system',
    title: 'Security Management System — Nagarajan M | Case Study',
    description:
      'Security Management System by Nagarajan M (Coimbatore): Java (JDK 17+) console app implementing RBAC (ADMIN, OFFICER, USER), salted PBKDF2 password hashing, disk audit logs, and deadlock prevention via consistent lock ordering.',
    heading: 'Security Management System — Java RBAC & PBKDF2 Case Study',
    summary:
      'Engineered by Nagarajan M in Java (JDK 17+) with role-based access control, salted PBKDF2 password hashing, timestamped disk audit logs, multithreaded monitoring, and deadlock prevention via strict lock ordering.',
  },
  {
    path: '/projects/iot-wearable-health-monitor',
    title: 'IoT Wearable Health Monitoring System — Nagarajan M | Case Study',
    description:
      'IoT Wearable Health Monitoring System by Nagarajan M (Coimbatore): Li-ion powered ESP32 + MAX30102 wearable streaming live heart-rate telemetry to ThingSpeak and a companion Vercel web dashboard.',
    heading: 'IoT Wearable Health Monitoring System — ESP32 Case Study',
    summary:
      'Diploma capstone by Nagarajan M combining an ESP32 microcontroller, MAX30102 pulse sensor, Li-ion power, ThingSpeak cloud ingestion, and a Vercel companion web UI.',
  },
  {
    path: '/projects/ultrasonic-distance-meter',
    title: 'Ultrasonic Distance Measurement Device — Nagarajan M | Case Study',
    description:
      'Ultrasonic Distance Measurement Device by Nagarajan M (Coimbatore): Enclosed Arduino Uno + HC-SR04 + I2C 128x64 OLED meter with push-button switching across cm, in, m, and ft (2–400 cm range).',
    heading: 'Ultrasonic Distance Measurement Device — Arduino Case Study',
    summary:
      'Enclosed tabletop measurement tool built by Nagarajan M using Arduino Uno, HC-SR04 sensor (D9/D10), I2C 128x64 OLED (A4/A5), and unit button (D2) supporting cm, in, m, and ft.',
  },
  {
    path: '/experience',
    title: 'Experience & Leadership — Nagarajan M | Nexavanta Tech Solutions',
    description:
      'Experience of Nagarajan M: Co-Founder of Nexavanta Tech Solutions (MSME registered, Coimbatore), Industrial Intern at Salzer Electronics, and former ECE Placement Coordinator.',
    heading: 'Experience & Leadership — Nagarajan M',
    summary:
      'Co-Founder of Nexavanta Tech Solutions (MSME registered, Coimbatore, Oct 2026–Present), Industrial Intern at Salzer Electronics Limited (May–Jun 2025), ECE Placement Coordinator (2025–2026), and ECE Association Treasurer (2023–2026).',
  },
  {
    path: '/certifications',
    title: 'Certifications — Nagarajan M | ISO/IEC 27701 Lead Auditor, Claude, Cisco & AWS',
    description:
      'Highlighted credentials of Nagarajan M: ISO/IEC 27701:2025 Lead Auditor, Claude Academy AI Fluency, Cisco Networking Academy Cybersecurity & Packet Tracer, and AWS Training & Certification.',
    heading: 'Certifications — Nagarajan M',
    summary:
      '12 verified credentials led by ISO/IEC 27701:2025 Lead Auditor (Mastermind Assurance), Claude Academy (AI Fluency: Framework and foundations), Cisco Networking Academy, and AWS Training & Certification.',
  },
  {
    path: '/certificates',
    title: 'All Certifications (12) — Nagarajan M',
    description:
      'Browse all 12 verified certifications earned by Nagarajan M across privacy auditing, AI fluency, cybersecurity, AWS cloud, networking, and embedded electronics.',
    heading: 'All 12 Certifications — Nagarajan M',
    summary:
      'Complete archive of 12 verified credentials including ISO/IEC 27701:2025 Lead Auditor, Claude Academy AI Fluency, Cisco Cybersecurity & Packet Tracer, AWS Foundations, PCB Design, Microsoft Digital Skills, and IBM SkillsBuild.',
  },
  {
    path: '/contact',
    title: 'Contact Nagarajan M — Coimbatore | Placements, Internships & Nexavanta',
    description:
      'Contact Nagarajan M in Coimbatore, Tamil Nadu for campus placement opportunities, cybersecurity or Python internships, and Nexavanta Tech Solutions inquiries.',
    heading: 'Contact Nagarajan M',
    summary:
      'Based in Coimbatore, Tamil Nadu, India. Reach Nagarajan M via email (nagarajanmmarisamy@gmail.com), LinkedIn (linkedin.com/in/naga-rajan-m), GitHub (github.com/Nagarajan-Marisamy), or Nexavanta Tech Solutions (nexavanta.me).',
  },
  {
    path: '/resume',
    title: 'Resume — Nagarajan M | Cybersecurity, Python & Cloud',
    description:
      'View and download the resume of Nagarajan M, B.Tech IT student at KPRIET (Coimbatore) and Co-Founder of Nexavanta Tech Solutions.',
    heading: 'Resume — Nagarajan M',
    summary:
      'Web and downloadable PDF resume of Nagarajan M covering education (KPRIET & CIT Sandwich Polytechnic), Nexavanta Tech Solutions, Salzer Electronics, projects, skills, and certifications.',
  },
];

function escHtml(s) {
  return s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const template = readFileSync(templatePath, 'utf8');

for (const route of routes) {
  const url = `${ORIGIN}${route.path}`;
  const t = escHtml(route.title);
  const d = escHtml(route.description);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${d}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href=".*?"\s*\/>/,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content=".*?"\s*\/>/,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content=".*?"\s*\/>/,
    `<meta property="og:title" content="${t}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${d}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content=".*?"\s*\/>/,
    `<meta name="twitter:title" content="${t}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${d}" />`
  );
  // Ensure sub-routes keep unique <noscript> copy and link back to homepage
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><main><h1>${escHtml(route.heading)}</h1><p>${escHtml(route.summary)}</p><p><a href="${ORIGIN}/">Return to Nagarajan M’s homepage</a> · <a href="${ORIGIN}/resume.pdf">Resume (PDF)</a> · <a href="https://linkedin.com/in/naga-rajan-m">LinkedIn</a> · <a href="https://github.com/Nagarajan-Marisamy">GitHub</a> · <a href="https://nexavanta.me">Nexavanta Tech Solutions</a></p></main></noscript>`
  );

  // Add BreadcrumbList JSON-LD alongside existing graph for crisp search breadcrumbs
  const parts = route.path.split('/').filter(Boolean);
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Nagarajan M', item: `${ORIGIN}/` },
    ...parts.map((part, idx) => ({
      '@type': 'ListItem',
      position: idx + 2,
      name: idx === parts.length - 1 ? route.heading : part.charAt(0).toUpperCase() + part.slice(1),
      item: `${ORIGIN}/${parts.slice(0, idx + 1).join('/')}`,
    })),
  ];
  const breadcrumbTag = `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs,
  })}</script>`;
  html = html.replace('</head>', `  ${breadcrumbTag}\n  </head>`);

  const outDir = join(distDir, ...parts);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), html, 'utf8');
}

console.log(`Generated static SEO HTML entry points for ${routes.length} routes.`);
