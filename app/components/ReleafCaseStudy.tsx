"use client";

import ScrollGradientLines from "./ScrollGradientLines";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import {
  scrollToCaseStudySection,
  useActiveSection,
  useStickyNavSolid,
} from "./case-study/useCaseStudyScroll";

const SECTIONS = [
  { id: "overview", label: "Overview", num: "01" },
  { id: "problem", label: "Problem", num: "02" },
  { id: "research", label: "Research", num: "03" },
  { id: "users", label: "Users", num: "04" },
  { id: "iteration", label: "Iteration", num: "05" },
  { id: "voice", label: "Voice logging", num: "06" },
  { id: "meals", label: "Meal tracking", num: "07" },
  { id: "solution", label: "Solution", num: "08" },
] as const;

export default function ReleafCaseStudy() {
  const sectionIds = SECTIONS.map((s) => s.id);
  const active = useActiveSection(sectionIds);
  const navSolid = useStickyNavSolid(".releaf-hero-banner");

  const activeIndex = Math.max(
    0,
    SECTIONS.findIndex((s) => s.id === active)
  );
  const progressPct = ((activeIndex + 1) / SECTIONS.length) * 100;

  return (
    <div className="home home--elegant case-study-page case-study-page--releaf">
      <ScrollGradientLines theme="releaf" />

      <div className="releaf-case">
        <header className="releaf-hero-banner">
          <div
            className={`releaf-sticky-nav${navSolid ? " releaf-sticky-nav-solid" : ""}`}
          >
            <SiteHeader active="work" variant="elegant" />
          </div>

          <div className="releaf-hero-content">
            <h1 className="releaf-hero-name">Releaf</h1>
            <div className="releaf-hero-screens">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/releaf/screen-onboarding.png"
                alt="Releaf onboarding screen"
                className="releaf-screen releaf-screen-side releaf-screen-left"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/releaf/screen-dashboard.png"
                alt="Releaf dashboard screen"
                className="releaf-screen releaf-screen-center"
                draggable={false}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/projects/releaf/screen-flare.png"
                alt="Releaf flare mode screen"
                className="releaf-screen releaf-screen-side releaf-screen-right"
                draggable={false}
              />
            </div>
          </div>
        </header>

        <div className="releaf-case-body">
          <div className="releaf-meta">
            <div className="releaf-meta-item">
              <span className="releaf-meta-label">Role</span>
              <span className="releaf-meta-value">Product Designer</span>
            </div>
            <div className="releaf-meta-item">
              <span className="releaf-meta-label">Timeline</span>
              <span className="releaf-meta-value">Nov 2025 – Present</span>
            </div>
            <div className="releaf-meta-item">
              <span className="releaf-meta-label">Team</span>
              <span className="releaf-meta-value">Solo Project</span>
            </div>
          </div>

          <div className="releaf-intro-box">
            <p>
              Releaf is an AI-driven health companion for people living with
              Inflammatory Bowel Disease. Instead of cold clinical forms, it
              turns daily tracking into a gentle conversation — with voice flare
              logging and photo-based meals — so patients can spot patterns and
              feel in control without the mental load.
            </p>
          </div>
        </div>

        <div className="releaf-scroll-region">
          <div className="releaf-study-layout">
            <aside className="releaf-progress" aria-label="Case study sections">
              <nav className="releaf-progress-nav">
                {SECTIONS.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    className={`releaf-progress-link${
                      active === section.id ? " releaf-progress-link-active" : ""
                    }`}
                    onClick={() => scrollToCaseStudySection(section.id)}
                    aria-current={active === section.id ? "true" : undefined}
                  >
                    <span className="releaf-progress-num">{section.num}</span>
                    <span className="releaf-progress-label">{section.label}</span>
                  </button>
                ))}
              </nav>
              <div className="releaf-progress-track" aria-hidden="true">
                <div
                  className="releaf-progress-fill"
                  style={{ height: `${progressPct}%` }}
                />
              </div>
            </aside>

            <main className="releaf-sections">
              <section id="overview" className="releaf-section">
                <h2 className="releaf-section-title">Overview</h2>
                <p className="releaf-section-text">
                  IBD patients juggle symptoms, food, stress, and meds — often
                  across fragmented apps that feel like homework. Releaf brings
                  it together in one calm space: log how you feel, talk to an AI
                  companion, and slowly uncover what&apos;s triggering flares.
                </p>
                <p className="releaf-section-text">
                  This case study walks through research, iteration, and the two
                  flows that matter most on hard days — voice flare logging and
                  photo meal tracking.
                </p>
              </section>

              <section id="problem" className="releaf-section">
                <h2 className="releaf-section-title">Problem</h2>
                <div className="releaf-split">
                  <div>
                    <h3 className="releaf-subtitle">Challenge</h3>
                    <p className="releaf-section-text">
                      Managing IBD means paying attention to dozens of small
                      signals every day. Most tools treat tracking like data
                      entry — which burns people out and leads to incomplete
                      logs.
                    </p>
                  </div>
                  <div>
                    <h3 className="releaf-subtitle">Goal</h3>
                    <p className="releaf-section-text">
                      Design an experience that feels like checking in with
                      someone who understands — turning scattered notes into
                      meaningful, actionable insight over time.
                    </p>
                  </div>
                </div>
                <blockquote className="releaf-quote">
                  How might we make health tracking feel human, not like filling
                  out medical forms?
                </blockquote>
              </section>

              <section id="research" className="releaf-section">
                <h2 className="releaf-section-title">Research</h2>
                <p className="releaf-section-text">
                  I interviewed IBD patients and reviewed existing health apps
                  to understand where current tools fall short — too many taps,
                  guilt when you skip a day, and zero emotional support.
                </p>
                <ul className="releaf-stat-cards">
                  <li>
                    <strong>Tracking fatigue</strong>
                    <span>
                      Logging drops when every entry feels like a form.
                    </span>
                  </li>
                  <li>
                    <strong>Tool sprawl</strong>
                    <span>Symptoms, meals, and meds live in separate apps.</span>
                  </li>
                  <li>
                    <strong>Core ask</strong>
                    <span>
                      &ldquo;Just tell me what&apos;s triggering this.&rdquo;
                    </span>
                  </li>
                </ul>
              </section>

              <section id="users" className="releaf-section">
                <h2 className="releaf-section-title">Users</h2>
                <div className="releaf-persona">
                  <div className="releaf-persona-card">
                    <p className="releaf-persona-name">Alisha, 24</p>
                    <p className="releaf-persona-role">University student</p>
                  </div>
                  <div>
                    <p className="releaf-section-text">
                      Recently diagnosed, overwhelmed by food lists and flare
                      unpredictability. Wants something quick between classes —
                      and on flare days, something she can use without typing.
                    </p>
                    <div className="releaf-tags">
                      <span>needs simplicity</span>
                      <span>wants patterns</span>
                      <span>low energy days</span>
                    </div>
                  </div>
                </div>
              </section>

              <section id="iteration" className="releaf-section">
                <h2 className="releaf-section-title">Iteration</h2>
                <p className="releaf-section-text">
                  Early wireframes leaned too clinical. I iterated toward warmer
                  copy, fewer required fields, and a conversational log flow —
                  then added voice and camera for the moments typing does not
                  work.
                </p>
                <p className="releaf-section-text">
                  Flare mode emerged from feedback: when symptoms spike, the UI
                  strips back to only what matters — severity, key symptoms, and
                  rest — with voice as the default entry.
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="releaf-section-visual"
                  src="/projects/releaf/screen-flare.png"
                  alt="Flare mode screen with a simplified layout"
                  draggable={false}
                />
                <p className="releaf-visual-caption">
                  Flare mode — only severity and key symptoms.
                </p>
              </section>

              <section id="voice" className="releaf-section">
                <h2 className="releaf-section-title">Voice logging</h2>
                <p className="releaf-section-text">
                  On bad days, even a short form can feel impossible. Voice
                  logging lets someone describe how they feel in their own
                  words; Releaf structures that into symptoms and severity they
                  can confirm before saving.
                </p>
                <ol className="releaf-flow">
                  <li>
                    <span className="releaf-flow-step">01</span>
                    <div>
                      <p className="releaf-flow-title">Speak naturally</p>
                      <p className="releaf-section-text">
                        Hold to record — no dropdown hunting on low energy.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="releaf-flow-step">02</span>
                    <div>
                      <p className="releaf-flow-title">Structure in the background</p>
                      <p className="releaf-section-text">
                        Parsed into flare fields, editable so trust stays with
                        the patient.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="releaf-flow-step">03</span>
                    <div>
                      <p className="releaf-flow-title">Confirm and rest</p>
                      <p className="releaf-section-text">
                        Short summary, then back to a calmer home — no nagging.
                      </p>
                    </div>
                  </li>
                </ol>
              </section>

              <section id="meals" className="releaf-section">
                <h2 className="releaf-section-title">Meal tracking</h2>
                <p className="releaf-section-text">
                  Food logging often triggers shame or perfectionism. Releaf
                  treats meals as observational context: snap a plate, add a
                  quick note if you want, and let patterns show up on the
                  dashboard — not judgment in the moment.
                </p>
                <ol className="releaf-flow">
                  <li>
                    <span className="releaf-flow-step">01</span>
                    <div>
                      <p className="releaf-flow-title">Photo first</p>
                      <p className="releaf-section-text">
                        Camera from home or check-in — one image beats twenty
                        toggles.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="releaf-flow-step">02</span>
                    <div>
                      <p className="releaf-flow-title">Lightweight tags</p>
                      <p className="releaf-section-text">
                        Optional suggestions — always skippable.
                      </p>
                    </div>
                  </li>
                  <li>
                    <span className="releaf-flow-step">03</span>
                    <div>
                      <p className="releaf-flow-title">Connect to symptoms</p>
                      <p className="releaf-section-text">
                        Meals sit beside sleep, stress, and flare logs for
                        pattern questions.
                      </p>
                    </div>
                  </li>
                </ol>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="releaf-section-visual"
                  src="/projects/releaf/screen-dashboard.png"
                  alt="Releaf dashboard with a daily wellness summary"
                  draggable={false}
                />
                <p className="releaf-visual-caption">
                  Dashboard prototype — meals alongside sleep, stress, and meds.
                </p>
              </section>

              <section
                id="solution"
                className="releaf-section releaf-section-last"
              >
                <h2 className="releaf-section-title">Solution</h2>
                <p className="releaf-section-text">
                  Releaf combines gentle daily check-ins, AI-powered pattern
                  detection, voice and photo capture for hard days, and a
                  flare-aware interface — so tracking feels like self-care
                  instead of admin work.
                </p>
                <p className="releaf-section-text">
                  The result is a companion that meets people where they are:
                  calm on good days, simplified when things get hard, and always
                  focused on helping them feel a little more in control.
                </p>
                <div className="releaf-design-grid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/releaf/screen-dashboard.png"
                    alt="Releaf home dashboard"
                    draggable={false}
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/releaf/screen-flare.png"
                    alt="Releaf flare mode"
                    draggable={false}
                  />
                </div>
              </section>
            </main>
          </div>
        </div>

        <SiteFooter />
      </div>
    </div>
  );
}