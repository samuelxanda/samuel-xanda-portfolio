import { Project, ServiceCategory, ProcessStep } from './types';

export const PROJECTS: Project[] = [

  {
    id: '5',
    title: 'SalonPro',
    description: 'A salon management platform for Rwandan salons. Appointments, clients, staff, and payments in RWF, with MTN MoMo, Airtel Money, and WhatsApp reminders.',
    category: 'Full Stack',
    imageUrl: '/salonpro.png',
    tags: ['Next.js', 'React', 'Prisma', 'Tailwind'],
    link: 'https://salonpro.me/'
  },
  {
    id: '6',
    title: 'StockFlow',
    description: 'Inventory for retail shops and warehouses. Catch low stock early, keep every location in sync, and trace stock changes without spreadsheets.',
    category: 'Full Stack',
    imageUrl: '/stockflow.png',
    tags: ['Next.js', 'React', 'Tailwind', 'InsForge'],
    link: 'https://stockflow-two-livid.vercel.app/'
  },
  {
    id: '7',
    title: 'Creative Rock',
    description: 'A furniture storefront for Creative Rock in Kigali. Shoppers browse the collection, then reach the shop through Shop, About, and Contact.',
    category: 'WEBSITE DEVELOPMENT',
    imageUrl: '/creative-rock.jpg',
    tags: ['Next.js', 'React', 'Tailwind'],
    link: 'https://creative-rock.vercel.app/'
  },
  {
    id: '4',
    title: 'Youth Innovators Hub',
    description: 'A platform for youth to practice their Tech Skills and collaborate with each other. We successfully hosted 3 events and onboarded over 300 student users.',
    category: 'Youth Initiative',
    imageUrl: 'https://res.cloudinary.com/djxxw3ppc/image/upload/v1769338143/Screenshot_2026-01-25_124801_depxdp.jpg',
    tags: ['Coding Club', 'Mentorship', 'problem Solving'],
    link: 'https://youthinnovatorshub.netlify.app/'
  },
  {
    id: '1',
    title: 'Chefera',
    description: 'A Private Chef Booking Platform that connects users with professional chefs for personalized dining experiences at home. Implemented user-friendly UI/UX designs that enhanced customer satisfaction by 30%.',
    category: 'Full Stack',
    imageUrl: '/bookchef.jpg',
    tags: ['MongoDB','Express', 'React', 'Tailwind','Node.js'],
    link: 'https://chefera.netlify.app/'

  },
  {
    id: '2',
    title: 'FlameStop Fire Solution',
    description: 'a fire safety solution for installing and monitoring fire extinguishers in residential and commercial buildings. Improved user engagement by 25% through intuitive design and seamless navigation.',
    category: 'WEBSITE DEVELOPMENT',
    imageUrl: '/flamestop.jpg',
    tags: ['React', 'Tailwind'],
    link: 'https://flamestopfiresolution.com/'
  },
  {
    id: '3',
    title: 'Enoben Catering',
    description: 'a cartering service platform that allows users to browse menus, place orders, and manage bookings online. Enhanced the visual appeal and usability, leading to a 20% increase in customer retention.',
    category: 'WEBSITE DEVELOPMENT',
    imageUrl: '/enoben.jpg',
    tags: ['React', 'Tailwind'], 
    link: 'https://enobencatering.netlify.app/'
    
  },
];


export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Discovery',
    description: 'Understanding your goals, audience, and project scope through in-depth discussion and research.',
  },
  {
    title: 'Design',
    description: 'Creating wireframes and high-fidelity prototypes that align with your brand and user needs.',
  },
  {
    title: 'Development',
    description: 'Building the product with clean, scalable code and regular progress updates.',
  },
  {
    title: 'Launch & Support',
    description: 'Deploying the product and providing post-launch support to ensure everything runs smoothly.',
  },
];


export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'businesses',
    label: 'Businesses',
    subLabel: 'Digital Presence',
    tiers: [
      {
        id: 'biz-1',
        name: 'Business Starter',
        description: 'Small businesses establishing a first professional website',
        deliverables: [
          'Custom website design (5 pages)',
          'Mobile responsive',
          'Contact form / WhatsApp integration',
          'Basic SEO',
          'Deployment & domain support'
        ],
        timeline: '7–10 days',
        price: '$100',
        ctaText: 'Get Started'
      },
      {
        id: 'biz-2',
        name: 'Business Growth',
        description: 'Expanding businesses needing manageable content',
        deliverables: [
          'Everything in Starter',
          'Admin dashboard',
          'Editable content',
          'Lead management',
          'Analytics setup'
        ],
        timeline: '2–3 weeks',
        price: '$200',
        isPopular: true,
        ctaText: 'Get Started'
      },
      {
        id: 'biz-3',
        name: 'Business Pro',
        description: 'High-performance presence with ongoing support',
        deliverables: [
          'Everything in Growth',
          'Conversion optimization',
          'Performance & SEO improvements',
          '1 month post-launch support'
        ],
        timeline: '3–4 weeks',
        price: '$300',
        ctaText: 'Get Started'
      }
    ]
  },
  {
    id: 'founders',
    label: 'Founders & Small Teams',
    subLabel: 'Validating an Idea',
    tiers: [
      {
        id: 'found-1',
        name: 'Idea Launch (MVP Lite)',
        description: 'Testing core assumptions with a lightweight product',
        deliverables: [
          'UX/UI for core flow (5–7 screens)',
          'Frontend build',
          'Basic backend',
          'Authentication',
          'Deployment'
        ],
        timeline: '2 weeks',
        price: '$150',
        ctaText: 'Get Started'
      },
      {
        id: 'found-2',
        name: 'MVP Build',
        description: 'A complete feature-set for initial users',
        deliverables: [
          'UX/UI (10–12 screens)',
          'Full frontend & backend',
          'Admin basics',
          'Analytics',
          'Bug fixes post-launch'
        ],
        timeline: '3–4 weeks',
        price: '$200',
        isPopular: true,
        ctaText: 'Get Started'
      },
      {
        id: 'found-3',
        name: 'MVP Plus',
        description: 'Polished product ready for first round of scaling',
        deliverables: [
          'Everything in MVP Build',
          'Extra core feature',
          'Performance optimization',
          'UX improvements from feedback',
          '2 weeks support'
        ],
        timeline: '4–5 weeks',
        price: '$300',
        ctaText: 'Get Started'
      }
    ]
  },
  {
    id: 'startups',
    label: 'Startups Ready to Operate',
    subLabel: 'Scaling & Operations',
    tiers: [
      {
        id: 'startup-1',
        name: 'Product Foundation',
        description: 'Scalable infrastructure for growing user bases',
        deliverables: [
          'Full product design',
          'Frontend & backend',
          'Admin dashboard',
          'Role-based access',
          'Deployment & monitoring'
        ],
        timeline: '4–6 weeks',
        price: '$300',
        ctaText: 'Get Started'
      },
      {
        id: 'startup-2',
        name: 'Product Growth',
        description: 'Deepening functionality and integrations',
        deliverables: [
          'Everything in Foundation',
          'Payments or third-party integrations',
          'Advanced admin tools',
          'SEO & performance optimization',
          'Documentation'
        ],
        timeline: '6–8 weeks',
        price: '$500',
        isPopular: true,
        ctaText: 'Get Started'
      },
      {
        id: 'startup-3',
        name: 'Scale & Maintain',
        description: 'Ongoing feature development and technical maintenance',
        deliverables: [
          'Ongoing feature development',
          'Bug fixes & monitoring',
          'Performance improvements',
          'Priority support'
        ],
        timeline: 'Monthly Billing',
        price: '$1000',
        priceNote: '/ month',
        ctaText: 'Get Started'
      }
    ]
  }
];


