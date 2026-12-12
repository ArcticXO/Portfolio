export const INTRO_DATA = {
  paragraph1:
    'An Automation & Software Engineer specializing in test automation, scalable backend systems, and device infrastructure at',
  highlight: 'RealityMine',
  highlightUrl: 'https://www.realitymine.com',
  paragraph2:
    'First-Class BSc in Computer Science graduate from Aston University with hands-on experience designing cross-platform applications, automated testing pipelines, and cloud-native backends. Experienced with Python, Swift, Java, C#, and Docker, with a keen focus on distributed systems, security, and developer tooling.',
  email: 'Ali@AliAB.me',
  cvUrl: '/assets/cv.pdf',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/arcticxo',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/ali-al-abdullah-1b4352212',
      icon: 'linkedin',
    },
    { label: 'Email', url: 'mailto:Ali@AliAB.me', icon: 'mail' },
    { label: 'Medium', url: 'https://medium.com/@alabdullah.ali', icon: 'arrow-up-right' },
  ],
};

export const CORE_SKILLS = [
  'Appium',
  'Device Farm Management',
  'Python',
  'Swift / SwiftUI',
  'Power Automate',
  'Puppeteer',
  'Microsoft Entra ID',
  'TypeScript / React',
  'Docker & K8s',
  'AWS & Azure',
  'Test Automation',
  'CI/CD Pipelines',
];

export type SkillCategory = 'All' | 'Automation' | 'Code & Cloud' | 'Identity & Ops';

export const SKILL_CATEGORIES: Record<SkillCategory, string[]> = {
  All: CORE_SKILLS,
  Automation: [
    'Appium',
    'Device Farm Management',
    'Puppeteer',
    'Power Automate',
    'Test Automation',
  ],
  'Code & Cloud': [
    'Python',
    'Swift / SwiftUI',
    'TypeScript / React',
    'Docker & K8s',
    'AWS & Azure',
  ],
  'Identity & Ops': ['Microsoft Entra ID', 'CI/CD Pipelines'],
};

export const BENTO_METRICS = [
  {
    label: 'Core Focus',
    value: 'Mobile & Cloud',
    sub: 'Appium · Device Farms · Power Automate · Entra ID',
    targetTab: 'Work' as const,
  },
  {
    label: 'Education',
    value: '1st Class',
    sub: 'BSc Computer Science · Aston University',
    targetTab: 'Education' as const,
  },
];
