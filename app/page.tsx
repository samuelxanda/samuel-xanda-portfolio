import Image from "next/image";
import { FireworksBackground } from "@/components/animate-ui/backgrounds/fireworks";
import MobileRole, { DeskRole } from "@/components/mobile-role";
import { HeroEntrance } from "@/components/reveal";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";
import Waves from "@/components/Waves";

const HERO_FIREWORK_COLORS = ["#f6f1eb", "#ffd0c4", "#ffe8a3", "#ffffff"];

const ROLE_LINES = [
  "I'm a Software\nEngineer",
  "I'm a Technology\nEntrepreneur",
  "I'm a Founder & Community\nBuilder",
  "I'm a Product\nBuilder",
];

const PROJECTS = [
  {
    badge: "Full stack",
    title: "SalonPro",
    description:
      "A salon management platform for Rwandan salons. Appointments, clients, staff, and payments in RWF, with MTN MoMo, Airtel Money, and WhatsApp reminders.",
    image: "/projects/salonpro.png",
    alt: "Screenshot of SalonPro",
    href: "https://salonpro.me/",
  },
  {
    badge: "Full stack",
    title: "StockFlow",
    description:
      "Inventory for retail shops and warehouses. Catch low stock early, keep every location in sync, and trace stock changes without spreadsheets.",
    image: "/projects/stockflow.png",
    alt: "Screenshot of StockFlow",
    href: "https://stockflow-two-livid.vercel.app/",
  },
  {
    badge: "Website",
    title: "Creative Rock",
    description:
      "A furniture storefront for Creative Rock in Kigali. Shoppers browse the collection, then reach the shop through Shop, About, and Contact.",
    image: "/projects/creative-rock.jpg",
    alt: "Screenshot of Creative Rock",
    href: "https://creative-rock.vercel.app/",
  },
  {
    badge: "Youth initiative",
    title: "Youth Innovators Hub",
    description:
      "A platform for youth to practice their tech skills and collaborate with each other. We successfully hosted 3 events and onboarded over 300 student users.",
    image: "/projects/youth-innovators.jpg",
    alt: "Screenshot of Youth Innovators Hub",
    href: "https://youthinnovatorshub.netlify.app/",
  },
  {
    badge: "Full stack",
    title: "Chefera",
    description:
      "A private chef booking platform that connects users with professional chefs for personalized dining experiences at home. Implemented user-friendly UI/UX designs that enhanced customer satisfaction by 30%.",
    image: "/projects/bookchef.jpg",
    alt: "Screenshot of Chefera",
    href: "https://chefera.netlify.app/",
  },
  {
    badge: "Website",
    title: "FlameStop Fire Solution",
    description:
      "A fire safety solution for installing and monitoring fire extinguishers in residential and commercial buildings. Improved user engagement by 25% through intuitive design and seamless navigation.",
    image: "/projects/flamestop.jpg",
    alt: "Screenshot of FlameStop Fire Solution",
    href: "https://flamestopfiresolution.com/",
  },
  {
    badge: "Website",
    title: "Enoben Catering",
    description:
      "A catering service platform that allows users to browse menus, place orders, and manage bookings online. Enhanced the visual appeal and usability, leading to a 20% increase in customer retention.",
    image: "/projects/enoben.jpg",
    alt: "Screenshot of Enoben Catering",
    href: "https://enobencatering.netlify.app/",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" aria-label="Introduction">
        <FireworksBackground
          className="hero-fireworks"
          population={0.85}
          color={HERO_FIREWORK_COLORS}
          fireworkSize={{ min: 1.5, max: 3.5 }}
          particleSize={{ min: 1, max: 3.5 }}
        />
        <HeroEntrance className="stage">
          <h1 className="word">
            <DeskRole texts={ROLE_LINES} />
            <MobileRole texts={ROLE_LINES} />
          </h1>
          <Image
            className="portrait cursor-target"
            src="/samuel.webp"
            alt="Samuel Xanda with arms crossed, in a cream sweater"
            width={453}
            height={557}
            quality={95}
            sizes="(max-width: 800px) 72vw, 28vw"
            unoptimized
            priority
            data-cursor-label="Samuel"
          />
        </HeroEntrance>
      </section>

      <section className="about" id="about" aria-labelledby="about-title">
        <div className="about-visual">
          <h2 className="about-title" id="about-title">
            <span>ABOUT</span>
            <span>ME</span>
          </h2>
          <Image
            className="about-portrait cursor-target"
            src="/about-samuel.webp"
            alt="Samuel Xanda with his hands clasped, in a cream sweater"
            width={460}
            height={628}
            unoptimized
            data-cursor-label="Samuel"
          />
        </div>
        <div className="about-copy">
          <p className="about-script">Samuel</p>
          <p className="about-surname">NIYOMUGABO</p>
          <p className="about-bio">
            I&apos;m a software engineer, technology entrepreneur, and product
            builder based in Kigali, Rwanda. I work at the intersection of
            technology, business, and problem-solving, turning ideas into digital
            products designed to solve real-world problems.
          </p>
          <p className="about-bio">
            As the founder of Youth Innovators Hub, I work with young Rwandan
            developers to turn ideas into working products. Through this
            experience, I&apos;ve developed a practical approach to building:
            understand the problem, create something useful, and make it
            accessible to the people who need it.
          </p>
          <p className="about-bio">
            I&apos;m interested in collaborating with ambitious people, building
            meaningful products, and contributing to teams tackling worthwhile
            problems.
          </p>
        </div>
      </section>

      <section className="work" id="projects" aria-labelledby="work-title">
        <div className="work-waves" aria-hidden="true">
          <div className="work-waves-pin">
            <Waves
              lineColor="#f6f1eb"
              accentColor="#ffffff"
              spacing={10}
              amplitude={32}
              twist={1}
              speed={1}
              mouseRadius={175}
              mouseStrength={1}
              opacity={0.32}
            />
          </div>
        </div>
        <div className="work-stage">
          <h2 className="work-script" id="work-title">
            Featured project:
          </h2>
          <div className="work-grid">
            {PROJECTS.map((project) => (
              <NotchedProjectCard
                key={project.title}
                href={project.href}
                title={project.title}
                description={project.description}
                image={project.image}
                imageAlt={project.alt}
                badge={project.badge}
                className="work-card"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="thanks" id="contact" aria-labelledby="thanks-title">
        <div className="thanks-layout">
          <hr className="thanks-rule" />
          <div className="thanks-main">
            <nav className="thanks-nav" aria-label="Contact">
              <ul>
                <li>
                  <a className="cursor-target" href="#about" data-cursor-label="About">
                    About
                  </a>
                </li>
                <li>
                  <a className="cursor-target" href="#projects" data-cursor-label="Work">
                    Work
                  </a>
                </li>
              </ul>
              <ul>
                <li>
                  <a
                    className="cursor-target"
                    href="mailto:samuelxanda752@gmail.com"
                    data-cursor-label="Email"
                  >
                    samuelxanda752@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    className="cursor-target"
                    href="https://wa.me/250791845268"
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-label="WhatsApp"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a className="cursor-target" href="tel:+250791845268" data-cursor-label="Call">
                    +250 791 845 268
                  </a>
                </li>
              </ul>
              <ul>
                <li>
                  <a
                    className="cursor-target"
                    href="https://www.linkedin.com/in/niyomugabo-samuel/"
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-label="LinkedIn"
                  >
                    LinkedIn <span aria-hidden>↗</span>
                  </a>
                </li>
                <li>
                  <a
                    className="cursor-target"
                    href="https://github.com/samuelxanda"
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-label="GitHub"
                  >
                    GitHub <span aria-hidden>↗</span>
                  </a>
                </li>
                <li>
                  <a
                    className="cursor-target"
                    href="https://www.instagram.com/niyo_x_samuel/"
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-label="Instagram"
                  >
                    Instagram <span aria-hidden>↗</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="thanks-lead">
            <h2 className="thanks-title" id="thanks-title">
              Let&apos;s work together
            </h2>
            <a
              className="thanks-cta cursor-target"
              href="mailto:samuelxanda752@gmail.com"
              data-cursor-label="Email"
            >
              <span className="thanks-cta-text">Get in touch</span>
              <span className="thanks-hand" aria-hidden>
                🤙
              </span>
            </a>
          </div>
          <p className="thanks-legal">©2026 Samuel Xanda</p>
        </div>
      </section>
    </main>
  );
}
