export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight?: string;
  note?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  website?: string;
  logo?: {
    light: string;
    dark: string;
    alt: string;
  };
  bullets: string[];
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
  learning?: boolean;
  description: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  problem: string;
  solution: string;
  learned: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  githubLabel?: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  codeSnippet: string;
}

export type CertificateCategory =
  | 'Cloud & Security'
  | 'Programming'
  | 'Networking'
  | 'Embedded & Electronics'
  | 'Internships & Training'
  | 'Other';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  validity?: string;
  category: CertificateCategory;
  featured: boolean;
  thumb: string;
  full: string;
  thumbWidth: number;
  thumbHeight: number;
  fullWidth: number;
  fullHeight: number;
}

export const CERTIFICATE_CATEGORIES: Array<'All' | CertificateCategory> = [
  'All',
  'Cloud & Security',
  'Programming',
  'Networking',
  'Embedded & Electronics',
  'Internships & Training',
  'Other',
];

export const portfolio = {
  meta: {
    name: 'Nagarajan M',
    shortName: 'NM',
    location: 'Coimbatore, Tamil Nadu',
    roleLine: 'Cybersecurity | Python | Cloud & DevOps',
    typingItems: [
      'Cybersecurity',
      'Python Development',
      'Cloud & DevOps',
      'Embedded & IoT Systems',
    ],
    pitch:
      'B.Tech IT student and Nexavanta co-founder moving from electronics and embedded systems into cybersecurity, Python development, and cloud.',
    availabilityLabel: 'Open to internships & campus placements',
    photo: {
      src: '/images/profile.webp',
      alt: 'Portrait of Nagarajan M',
      width: 576,
      height: 672,
    },
    resumePdfUrl: '/resume.pdf',
  },

  heroProof: [
    { value: '8.75 / 10', label: 'Diploma CGPA (ECE)' },
    { value: '4 Projects', label: 'Security, Java & IoT' },
    { value: 'ISO/IEC 27701', label: 'Lead Auditor' },
  ],

  contact: {
    email: 'nagarajanmmarisamy@gmail.com',
    // TODO: Paste your free Formspree (https://formspree.io) or Web3Forms endpoint to send directly without mailto
    formEndpoint: '',
    linkedin: 'https://linkedin.com/in/naga-rajan-m',
    linkedinLabel: 'linkedin.com/in/naga-rajan-m',
    github: 'https://github.com/Nagarajan-Marisamy',
    githubLabel: 'github.com/Nagarajan-Marisamy',
    companySite: 'https://nexavanta.me',
    companySiteLabel: 'nexavanta.me',
  },

  about: {
    heading: 'From circuits to secure software.',
    paragraphs: [
      'I started my engineering journey in Electronics and Communication Engineering, working close to sensors, microcontrollers, PCBs, and manufacturing floors. Today I am pursuing a B.Tech in Information Technology (Lateral Entry) at KPR Institute of Engineering and Technology, channeling that hardware-first discipline into cybersecurity, Python development, and cloud fundamentals.',
      'That combination shapes how I build: I like tracing how systems actually behave underneath — whether preventing ZIP Bomb exploits in Python, enforcing role-based access and lock ordering in Java, or streaming live telemetry from an ESP32 wearable.',
    ],
    quickFacts: [
      { label: 'Focus', value: 'Cybersecurity · Python · Cloud' },
      { label: 'Degree', value: 'B.Tech IT (2026–2029)' },
      { label: 'Diploma CGPA', value: '8.75 / 10 (ECE)' },
      { label: 'Base', value: 'Coimbatore, Tamil Nadu' },
    ],
  },

  education: [
    {
      degree: 'B.Tech, Information Technology (Lateral Entry)',
      institution: 'KPR Institute of Engineering and Technology',
      location: 'Coimbatore',
      period: '2026 – 2029',
      note: 'Transitioning from ECE into software engineering, cybersecurity, and cloud systems.',
    },
    {
      degree: 'Diploma, Electronics and Communication Engineering',
      institution: 'CIT Sandwich Polytechnic College',
      location: 'Coimbatore',
      period: '2023 – 2026',
      highlight: 'CGPA: 8.75 / 10',
      note: 'Built embedded prototypes, PCB designs, and led placement preparation for ECE peers.',
    },
  ] as EducationItem[],

  skills: [
    {
      title: 'Languages',
      description: 'Core languages used across coursework, security tools, and embedded firmware.',
      items: ['Java', 'Python', 'C', 'SQL'],
    },
    {
      title: 'Databases',
      description: 'Relational storage and foundational document database concepts.',
      items: ['MySQL', 'MongoDB (basic)'],
    },
    {
      title: 'Tools & Platforms',
      description: 'Daily development workflow, OS, cloud foundations, and network simulation.',
      items: ['Git', 'GitHub', 'Linux', 'VS Code', 'AWS Foundations', 'Cisco Packet Tracer'],
    },
    {
      title: 'Embedded Systems',
      description: 'Microcontrollers, sensor interfacing, and cloud telemetry.',
      items: ['ESP32', 'Arduino Uno', 'Raspberry Pi Pico', 'ThingSpeak'],
    },
    {
      title: 'Electronics Design',
      description: 'Schematic capture, simulation, and PCB layout from diploma training.',
      items: ['KiCad', 'OrCAD', 'Multisim', 'PCB Design'],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'archiveguard',
      title: 'ArchiveGuard',
      subtitle: 'ZIP Slip & ZIP Bomb Defense Utility',
      period: 'Oct – Nov 2026',
      problem:
        'Untrusted .zip archives can overwrite system files via path traversal (ZIP Slip), exhaust disk/RAM with extreme compression ratios (ZIP Bombs), or conceal risky executable extensions.',
      solution:
        'Built a Python security utility using only the standard library that inspects archives before extraction, enforces strict policy limits, blocks traversal paths, warns on hidden/unsafe files, and exports SHA-256-backed JSON audit reports through both a CLI and Tkinter GUI.',
      learned:
        'Defensive archive parsing means validating every entry path and uncompressed ceiling before a single byte hits disk.',
      highlights: [
        '100:1 max compression ratio',
        '500 MB total uncompressed cap',
        '10,000 file count limit',
        '100 MB single-file cap & depth 5',
      ],
      stack: ['Python', 'Standard Library', 'Tkinter GUI', 'CLI', 'JSON Audit Reports'],
      githubUrl: 'https://github.com/Nagarajan-Marisamy/ArchiveGuard',
      githubLabel: 'View on GitHub',
      screenshots: [
        {
          src: '/images/projects/archiveguard-1.webp',
          alt: 'ArchiveGuard Tkinter desktop GUI displaying a SAFE verification report and SHA-256 checksum',
          caption: 'Tkinter GUI — safe archive verification log',
          width: 1280,
          height: 679,
        },
        {
          src: '/images/projects/archiveguard-2.webp',
          alt: 'ArchiveGuard JSON audit report showing policy thresholds and archive checksum metadata',
          caption: 'JSON audit report with policy limits',
          width: 1032,
          height: 437,
        },
      ],
      codeSnippet: `python archiveguard.py archive.zip -x ./safe_out -j report.json`,
    },
    {
      id: 'security-management-system',
      title: 'Security Management System',
      subtitle: 'Java RBAC, PBKDF2 & Deadlock-Safe Console App',
      period: 'Aug – Sep 2026',
      problem:
        'Managing privileged accounts safely requires separating duties across roles, never storing plaintext credentials, maintaining traceable logs, and avoiding concurrency deadlocks under parallel monitoring.',
      solution:
        'Engineered a console-based Java (JDK 17+) application implementing role-based access control (ADMIN, OFFICER, USER), salted PBKDF2 password hashing, timestamped audit logging persisted to disk, exception handling, multithreaded monitoring, and deadlock prevention using a consistent lock order.',
      learned:
        'Consistent lock ordering turns subtle race and deadlock bugs into predictable, auditable control flow.',
      highlights: [
        'ADMIN / OFFICER / USER roles',
        'Salted PBKDF2 password hashing',
        'Audit log & file persistence',
        'Multithreaded lock-order demo',
      ],
      stack: ['Java (JDK 17+)', 'PBKDF2', 'RBAC', 'Multithreading', 'Audit Logging'],
      githubUrl: 'https://github.com/Nagarajan-Marisamy/Security-Management-System',
      githubLabel: 'View on GitHub',
      screenshots: [
        {
          src: '/images/projects/sms-1.webp',
          alt: 'Security Management System Java console login and Admin Dashboard menu',
          caption: 'Console login & ADMIN dashboard menu',
          width: 516,
          height: 432,
        },
        {
          src: '/images/projects/sms-2.webp',
          alt: 'Security Management System audit log listing timestamped login and admin events',
          caption: 'Timestamped audit log output',
          width: 835,
          height: 557,
        },
      ],
      codeSnippet: `javac -d out src/securitymanagement/*.java && java -cp out securitymanagement.sms`,
    },
    {
      id: 'iot-wearable-health-monitor',
      title: 'IoT-Based Wearable Health Monitoring System',
      subtitle: 'Diploma Project · ESP32 + MAX30102 + ThingSpeak',
      period: 'Jan – Mar 2026',
      problem:
        'Capturing real-time heart-rate readings on a portable wearable requires compact low-power hardware paired with an accessible remote monitoring view.',
      solution:
        'Designed a Li-ion-powered wearable combining an ESP32 microcontroller and MAX30102 sensor to track heart rate in real time, streaming telemetry to a ThingSpeak dashboard with a companion web interface deployed on Vercel.',
      learned:
        'End-to-end IoT reliability depends as much on power regulation and clean telemetry transport as on sensor code.',
      highlights: [
        'Li-ion powered wearable strap',
        'ESP32 + MAX30102 sensing',
        'Live ThingSpeak telemetry',
        'Companion Vercel web UI',
      ],
      stack: ['ESP32', 'MAX30102', 'C', 'Arduino IDE', 'ThingSpeak', 'Vercel'],
      githubUrl: 'https://github.com/Nagarajan-Marisamy/Health-Monitoring-Website',
      githubLabel: 'Web UI Repo',
      screenshots: [
        {
          src: '/images/projects/iot-1.webp',
          alt: 'Wearable health monitoring hardware prototype mounted on a black strap showing ESP32, battery, and wiring',
          caption: 'ESP32 wearable hardware prototype',
          width: 600,
          height: 800,
        },
        {
          src: '/images/projects/iot-2.webp',
          alt: 'Live Health Monitoring web dashboard displaying BPM, SpO2, body temperature, and trend graph',
          caption: 'Companion Live Health Monitoring dashboard',
          width: 1200,
          height: 527,
        },
      ],
      codeSnippet: `ESP32 + MAX30102 -> Wi-Fi -> ThingSpeak API -> Web Dashboard`,
    },
    {
      id: 'ultrasonic-distance-meter',
      title: 'Ultrasonic Distance Measurement Device',
      subtitle: 'Arduino Uno · HC-SR04 · I2C OLED (128×64)',
      period: 'Sep 2025',
      problem:
        'Quick tabletop measurements often benefit from a compact, standalone non-contact readout that switches easily between metric and imperial units.',
      solution:
        'Built an enclosed real-time distance measurement device using an Arduino Uno, HC-SR04 ultrasonic sensor, and an I2C 128×64 OLED display, with a push button to cycle between centimeters, inches, meters, and feet.',
      learned:
        'Pairing simple echo-timing firmware with tactile unit switching and an enclosure makes a bench circuit genuinely usable.',
      highlights: [
        'Arduino Uno + HC-SR04 sensor',
        'I2C 128×64 OLED display',
        '4 units: cm, in, m, ft',
        '2–400 cm nominal sensor range',
      ],
      stack: ['Arduino Uno', 'HC-SR04', 'I2C OLED (128×64)', 'C', 'Embedded'],
      githubUrl: 'https://github.com/Nagarajan-Marisamy/Ultrasonic-Distance-measurement-device',
      githubLabel: 'View on GitHub',
      screenshots: [
        {
          src: '/images/projects/distance-meter-1.webp',
          alt: 'Enclosed ultrasonic distance meter displaying 19cm on its OLED screen beside a metal ruler',
          caption: 'OLED readout showing 19cm next to a ruler',
          width: 800,
          height: 450,
        },
        {
          src: '/images/projects/distance-meter-2.webp',
          alt: 'Side angle of the black ultrasonic distance meter enclosure connected via USB Type-B cable',
          caption: 'Enclosure profile & USB power connection',
          width: 1080,
          height: 608,
        },
      ],
      codeSnippet: `Trigger: D9 | Echo: D10 | OLED I2C: A4/A5 | Unit Button: D2`,
    },
  ] as ProjectItem[],

  experience: [
    {
      role: 'Co-Founder',
      organization: 'Nexavanta Tech Solutions',
      location: 'Coimbatore, Tamil Nadu',
      period: 'Oct 2026 – Present',
      badge: 'MSME Registered',
      website: 'https://nexavanta.me',
      logo: {
        light: '/brand/nexavanta-logo.svg',
        dark: '/brand/nexavanta-logo-light.svg',
        alt: 'Nexavanta Tech Solutions logo',
      },
      bullets: [
        'Co-founded an MSME-registered technology consultancy focused on delivering software and technology-driven solutions.',
        'Contribute to business development, product planning, and technology solution development.',
        'Collaborate on identifying client requirements and exploring solutions across web applications, mobile platforms, and emerging technologies.',
      ],
    },
    {
      role: 'Industrial Intern',
      organization: 'Salzer Electronics Limited',
      location: 'Coimbatore, Tamil Nadu',
      period: 'May 2025 – Jun 2025',
      badge: 'Industrial Training',
      bullets: [
        'Gained hands-on industrial exposure to electrical and electronic component manufacturing and operations.',
        'Observed manufacturing processes, component assembly, testing procedures, and industrial workflows.',
        'Developed an understanding of production standards and quality control practices.',
      ],
    },
  ] as ExperienceItem[],

  leadership: [
    {
      role: 'Placement Coordinator, ECE',
      organization: 'CIT Sandwich Polytechnic College',
      period: 'Jun 2025 – May 2026',
      summary:
        'Supported final-year ECE peers throughout placement season by leading readiness training and coordinating between students and visiting recruiters.',
      highlights: [
        'Taught aptitude classes covering quantitative, logical, and verbal reasoning.',
        'Organized group discussions and mock interviews to strengthen communication confidence.',
        'Coordinated schedules and communication between companies and students during placement sessions.',
        'Helped 20+ students join LinkedIn and set up profiles for networking and job search.',
      ],
    },
    {
      role: 'Treasurer',
      organization: 'ECE Association · CIT Sandwich Polytechnic College',
      period: '2023 – 2026',
      summary:
        'Managed financial tracking and responsible coordination for department association activities and student events.',
      highlights: [
        'Maintained transparent records for association funds and event budgets.',
        'Collaborated with faculty advisors and student organizers on smooth event execution.',
      ],
    },
  ] as LeadershipItem[],

  certificates: [
    {
      id: 'cert-01',
      title: 'ISO/IEC 27701:2025 Lead Auditor',
      issuer: 'Mastermind Assurance',
      date: 'Jun 2026',
      validity: 'Valid to Jun 2029',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-01.webp',
      full: '/images/certs/full/cert-01.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-02',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      date: 'Oct 2026',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-02.webp',
      full: '/images/certs/full/cert-02.webp',
      thumbWidth: 420,
      thumbHeight: 285,
      fullWidth: 1400,
      fullHeight: 949,
    },
    {
      id: 'cert-03',
      title: 'Introduction to the AWS Cloud Adoption Framework (CAF)',
      issuer: 'AWS Training & Certification',
      date: 'Oct 2026',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-03.webp',
      full: '/images/certs/full/cert-03.webp',
      thumbWidth: 420,
      thumbHeight: 325,
      fullWidth: 1400,
      fullHeight: 1082,
    },
    {
      id: 'cert-04',
      title: 'Deloitte Australia: Cyber Job Simulation',
      issuer: 'Deloitte / Forage',
      date: 'Jun 2025',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-04.webp',
      full: '/images/certs/full/cert-04.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-05',
      title: 'AWS: Solutions Architecture Job Simulation',
      issuer: 'AWS / Forage',
      date: 'May 2025',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-05.webp',
      full: '/images/certs/full/cert-05.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-06',
      title: 'Verizon: Cloud Platform Job Simulation',
      issuer: 'Verizon / Forage',
      date: 'May 2025',
      category: 'Cloud & Security',
      featured: true,
      thumb: '/images/certs/thumbs/cert-06.webp',
      full: '/images/certs/full/cert-06.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-07',
      title: 'TATA: Cybersecurity Analyst Job Simulation',
      issuer: 'TATA / Forage',
      date: 'May 2025',
      category: 'Cloud & Security',
      featured: false,
      thumb: '/images/certs/thumbs/cert-07.webp',
      full: '/images/certs/full/cert-07.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-08',
      title: 'Mastercard: Cybersecurity Job Simulation',
      issuer: 'Mastercard / Forage',
      date: 'May 2025',
      category: 'Cloud & Security',
      featured: false,
      thumb: '/images/certs/thumbs/cert-08.webp',
      full: '/images/certs/full/cert-08.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-09',
      title: 'AWS Foundations: Machine Learning Basics',
      issuer: 'AWS Training & Certification',
      date: 'Oct 2026',
      category: 'Cloud & Security',
      featured: false,
      thumb: '/images/certs/thumbs/cert-09.webp',
      full: '/images/certs/full/cert-09.webp',
      thumbWidth: 420,
      thumbHeight: 325,
      fullWidth: 1400,
      fullHeight: 1082,
    },
    {
      id: 'cert-10',
      title: 'Agentic AI Foundations - Course Introduction',
      issuer: 'AWS Training & Certification',
      date: 'Oct 2026',
      category: 'Cloud & Security',
      featured: false,
      thumb: '/images/certs/thumbs/cert-10.webp',
      full: '/images/certs/full/cert-10.webp',
      thumbWidth: 420,
      thumbHeight: 325,
      fullWidth: 1400,
      fullHeight: 1082,
    },
    {
      id: 'cert-11',
      title: 'Introduction to AWS Cloud Game Development',
      issuer: 'AWS Training & Certification',
      date: 'Oct 2026',
      category: 'Cloud & Security',
      featured: false,
      thumb: '/images/certs/thumbs/cert-11.webp',
      full: '/images/certs/full/cert-11.webp',
      thumbWidth: 420,
      thumbHeight: 325,
      fullWidth: 1400,
      fullHeight: 1082,
    },
    {
      id: 'cert-12',
      title: 'Getting Started with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      date: 'Oct 2026',
      category: 'Networking',
      featured: false,
      thumb: '/images/certs/thumbs/cert-12.webp',
      full: '/images/certs/full/cert-12.webp',
      thumbWidth: 420,
      thumbHeight: 285,
      fullWidth: 1400,
      fullHeight: 949,
    },
    {
      id: 'cert-13',
      title: 'JPMorgan Chase & Co.: Software Engineering Job Simulation',
      issuer: 'JPMorgan Chase & Co. / Forage',
      date: 'Jun 2025',
      category: 'Programming',
      featured: false,
      thumb: '/images/certs/thumbs/cert-13.webp',
      full: '/images/certs/full/cert-13.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-14',
      title: 'Hewlett Packard Enterprise: Software Engineering Job Simulation',
      issuer: 'HPE / Forage',
      date: 'May 2025',
      category: 'Programming',
      featured: false,
      thumb: '/images/certs/thumbs/cert-14.webp',
      full: '/images/certs/full/cert-14.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-15',
      title: 'Accenture: Coding: Development & Advanced Engineering Job Simulation',
      issuer: 'Accenture / Forage',
      date: 'May 2025',
      category: 'Programming',
      featured: false,
      thumb: '/images/certs/thumbs/cert-15.webp',
      full: '/images/certs/full/cert-15.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-16',
      title: 'Electronic Arts: Software Engineering Job Simulation',
      issuer: 'Electronic Arts / Forage',
      date: 'May 2025',
      category: 'Programming',
      featured: false,
      thumb: '/images/certs/thumbs/cert-16.webp',
      full: '/images/certs/full/cert-16.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 990,
    },
    {
      id: 'cert-17',
      title: 'MongoDB Basics for Students',
      issuer: 'MongoDB, Inc.',
      date: 'Aug 2026',
      category: 'Programming',
      featured: false,
      thumb: '/images/certs/thumbs/cert-17.webp',
      full: '/images/certs/full/cert-17.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1400,
      fullHeight: 991,
    },
    {
      id: 'cert-18',
      title: 'PCB Design',
      issuer: 'Naan Mudhalvan / TNSDC (Zeekers Employment Pvt Ltd)',
      date: 'Aug 2025',
      category: 'Embedded & Electronics',
      featured: false,
      thumb: '/images/certs/thumbs/cert-18.webp',
      full: '/images/certs/full/cert-18.webp',
      thumbWidth: 420,
      thumbHeight: 299,
      fullWidth: 1080,
      fullHeight: 768,
    },
    {
      id: 'cert-19',
      title: 'Microsoft Digital Skills Programme (45 hrs)',
      issuer: 'Naan Mudhalvan & Microsoft (TNSDC)',
      date: 'Mar 2024',
      category: 'Internships & Training',
      featured: false,
      thumb: '/images/certs/thumbs/cert-19.webp',
      full: '/images/certs/full/cert-19.webp',
      thumbWidth: 420,
      thumbHeight: 297,
      fullWidth: 1280,
      fullHeight: 905,
    },
    {
      id: 'cert-20',
      title: 'Working in a Digital World: Professional Skills',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2024',
      category: 'Other',
      featured: false,
      thumb: '/images/certs/thumbs/cert-20.webp',
      full: '/images/certs/full/cert-20.webp',
      thumbWidth: 420,
      thumbHeight: 332,
      fullWidth: 976,
      fullHeight: 772,
    },
    {
      id: 'cert-21',
      title: 'Job Application Essentials',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2024',
      category: 'Other',
      featured: false,
      thumb: '/images/certs/thumbs/cert-21.webp',
      full: '/images/certs/full/cert-21.webp',
      thumbWidth: 420,
      thumbHeight: 325,
      fullWidth: 994,
      fullHeight: 770,
    },
  ] as CertificateItem[],
};
