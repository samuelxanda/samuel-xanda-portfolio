# Samuel Xanda Portfolio

A personal portfolio website for **Samuel Xanda (NIYOMUGABO Samuel)** — CEO & Founder of Youth Innovators Hub, UI/UX Designer & Web Developer.

## Tech Stack

- **[React 19](https://react.dev/)** — UI library
- **[TypeScript](https://www.typescriptlang.org/)** — Type safety
- **[Vite](https://vitejs.dev/)** — Build tool & dev server
- **[Tailwind CSS v4](https://tailwindcss.com/)** — Utility-first CSS
- **[Framer Motion](https://www.framer.com/motion/)** — Animations
- **[React Router v7](https://reactrouter.com/)** — Client-side routing
- **[Lucide React](https://lucide.dev/)** — Icons

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── App.tsx                  # Main app component with routing
├── constants.ts             # Project data, services, process steps
├── types.ts                 # TypeScript interfaces
├── components/
│   ├── Hero.tsx             # Landing section
│   ├── About.tsx            # About me section
│   ├── Projects.tsx         # Featured projects grid
│   ├── Navbar.tsx           # Navigation bar
│   ├── ServiceCard.tsx      # Service tier card component
│   ├── ProcessSection.tsx   # Project lifecycle section
│   ├── Contact.tsx          # Contact & social links
│   └── ui/                  # Reusable UI components
├── lib/
│   └── utils.ts             # Utility functions (cn)
├── public/                  # Static assets
└── index.html               # Entry HTML
```

## Features

- Dark mode design
- Smooth scroll navigation
- Project showcase with filtering
- Service tiers with pricing
- Project inquiry form (Netlify Forms)
- Responsive layout
- Animated section transitions

## Deployment

The site is deployed on **Netlify**. The `public/_redirects` file handles SPA routing.

## License

All rights reserved. © Samuel Xanda
