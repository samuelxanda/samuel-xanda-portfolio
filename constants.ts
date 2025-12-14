import { Project, NavItem } from './types';


export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'SawaPay Payroll',
    description: 'A comprehensive dashboard UI/UX for managing efficient payroll systems. Reduced processing time by 40% and user error rates by 65%.',
    category: 'UI/UX Design',
    imageUrl: '/payroll.jpg',
    tags: ['Figma', 'React', 'Tailwind'],
  },
  {
    id: '2',
    title: 'Youth Innovators Hub',
    description: 'A platform for youth to practice their Tech Skills and collaborate with each other. We successfully hosted 3 events and onboarded over 300 student users.',
    category: 'Youth Initiative',
    imageUrl: 'https://media.licdn.com/dms/image/v2/D4E22AQHthhZ3xxbrOQ/feedshare-shrink_2048_1536/B4EZr1GReDHMAk-/0/1765048656021?e=1767225600&v=beta&t=s_vBiPhyX-le3i49NFmY4wkOXU0XB1EQqEMguvS_ddc',
    tags: ['Next.js', 'TypeScript', 'Node.js'],
    link: 'https://www.linkedin.com/company/youthinnovatorshub/'
  },
  {
    id: '3',
    title: 'Virtual First Responder',
    description: 'AI-powered emergency support platform providing immediate first-aid guidance, triage assistance, and critical instructions before medical professionals arrive.',
    category: 'Full Stack',
    imageUrl: '/vfr.jpg',
    tags: ['Next.js'],
    link: 'https://vfr-theta.vercel.app/'
  },
  {
    id: '4',
    title: 'EduTech Platform App',
    description: 'Learning management system designed for remote education accessibility.',
    category: 'EduTech',
    imageUrl: '/vr.jpg',
    tags: ['Figma', 'Prototyping'],
  },
];