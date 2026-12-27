"use client";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import HeroClicks from "./HeroClicks";
import HeroScotiaRole from "./HeroScotiaRole";
import HeroTaglineTypewriter from "./HeroTaglineTypewriter";
import { useTheme } from "../hooks/useTheme";

const PROJECTS = [
  {
    id: "releaf",
    title: "Releaf",
    tags: ["Personal project", "health", "comfort"],
    variant: "releaf" as const,
    description:
      "IBD-focused digital health experience that helps users identify symptom patterns and triggers by turning fragmented daily data into meaningful, actionable insights.",
    image: "/projects/releaf-cover.png",
    href: "/releaf",
  },
  {
    id: "scotia-pin",
    title: "Scotia Digital",
    tags: ["internship", "fintech", "mobile & web"],
    variant: "scotia" as const,
    description:
      "End-to-end debit card PIN management across mobile and web — setup, verification, resets, and error handling in a regulated environment.",
    visualGradient: "linear-gradient(145deg, #c41230 0%, #8b0a1a 48%, #1a1a1a 100%)",
    comingSoon: true,
  },
  {
    id: "content-design",
    title: "Content Design Samples",
    tags: ["ux samples"],
    variant: "content-design" as const,
    description:
      "UX writing across AI onboarding guides, product help, and complex financial scenarios—clear copy that helps users move forward with confidence.",
    image: "/projects/content-design/cover-preview.png",
    href: "/content-design",
  },
  {
    id: "rbc-save-up",
    title: "RBC Save Up",
    tags: ["financial", "AI", "web app"],
    variant: "save-up" as const,
    description:
      "AI-powered financial planning that goes beyond tracking—helping users understand spending, plan with intention, and turn everyday decisions into progress toward their goals.",
    visualGradient: "linear-gradient(145deg, #1a3a6e 0%, #003168 100%)",
    href: "/saveup",
  },
];

function ProjectVisual({
  project,
  className,
}: {
  project: (typeof PROJECTS)[number];
  className?: string;
}) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt=""
        draggable={false}
        className={className}
      />
    );
  }

  return (
    <div
      className={`${className ?? ""} work-case-fill work-case-fill--${project.variant}`}
      style={{ background: project.visualGradient }}
      aria-hidden="true"
    />
  );
}

export default function HomeView() {
  const { dark } = useTheme();
  return (
    <div
      className={`home home--elegant home--centered${dark ? " home-dark" : ""}`}
    >
      <div className="home-layer home-layer--elegant">
        <SiteHeader active="work" variant="elegant" />

        <section className="hero hero--mockup hero--centered hero--stacked" id="home">
          <div className="hero-stack">
            <div className="hero-copy hero-copy--stacked">
              <p className="hero-eyebrow">
                <span aria-hidden="true">👋</span> Hi, I&apos;m Vrunda
              </p>
              <HeroTaglineTypewriter />
            </div>

            <HeroClicks layout="row" />

            <div className="hero-stack-meta">
              <HeroScotiaRole />
            </div>
          </div>
        </section>

        <section className="work-cases" id="work" aria-label="Work">
          {PROJECTS.map((project, index) => {
            const Row = project.comingSoon ? "div" : "a";
            return (
            <Row
              key={project.id}
              {...(project.comingSoon ? {} : { href: project.href })}
              className={`work-case-row${project.comingSoon ? " work-case-row--soon" : ""}`}
              style={{ animationDelay: `${0.12 + index * 0.08}s` }}
            >
              <div className="work-case-copy">
                <h2 className="work-case-title">{project.title}</h2>
                <ul className="work-case-tags" aria-label="Project tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className={`work-case-tag work-case-tag--${project.variant}`}>
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="work-case-desc">{project.description}</p>
                <span className="work-case-cta">
                  {project.comingSoon ? (
                    "Coming soon"
                  ) : (
                    <>
                      View case study
                      <span aria-hidden="true">→</span>
                    </>
                  )}
                </span>
              </div>

              <div className={`work-case-visual work-case-visual--${project.variant}`}>
                <ProjectVisual
                  project={project}
                  className={`work-case-media work-case-media--${project.variant}`}
                />
              </div>
            </Row>
            );
          })}
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
