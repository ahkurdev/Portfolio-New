import TechnologyWorkbench from "@/components/technology-workbench";
import { ArrowDown, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile, projects, capabilities, socials } from "@/data/portfolio";
import {
  HeroWords,
  SectionTitle,
  ReadingReveal,
  IdentityCard,
  CopyButton,
  GitHubNumbers,
  StackLoop,
} from "@/components/interactions";
import { Portrait } from "@/components/portrait";
import { ProjectVisual } from "@/components/project-visual";
import { getGitHubStats } from "@/lib/github";

function Availability() {
  return <span className="availability">Available for projects</span>;
}

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-composition wrap">
        <div className="hero-copy">
          <Availability />
          <HeroWords />
          <p className="hero-statement">
            <strong>{profile.role}</strong> based in {profile.location}. <br />I
            build apps for the web, mobile, and desktop.
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#work">
              View my work <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a
              className="github-link"
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={siGithub.path} />
              </svg>
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <Portrait />
      </div>
      <div className="wrap">
        <StackLoop />
      </div>
    </section>
  );
}

export async function Proof() {
  const result = await getGitHubStats();
  return (
    <section className="proof wrap" aria-label="Public GitHub statistics">
      <div className="proof-intro">
        <a
          className="text-link"
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          @{profile.github} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <small>
          {result.source === "api"
            ? "GitHub · refreshed hourly"
            : `GitHub snapshot · ${result.checkedAt}`}
        </small>
      </div>
      <GitHubNumbers stats={result.stats} />
    </section>
  );
}

export function Work() {
  const [featured, ...otherProjects] = projects;
  return (
    <section id="work" className="work wrap" aria-labelledby="work-heading">
      <div className="section-heading">
        <SectionTitle id="work-heading">Selected work</SectionTitle>
        <a
          className="text-link"
          href={`${profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
        >
          All repositories <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <article className="featured" aria-labelledby="project-01">
        <div className="project-info">
          <p className="mono project-meta">
            {featured.id} / {featured.category}
          </p>
          <h3 id="project-01">{featured.title}</h3>
          <p className="project-detail">{featured.detail}</p>
          <a
            className="text-link"
            href={featured.href}
            target="_blank"
            rel="noreferrer"
          >
            {featured.linkLabel} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="project-note">{featured.note}</p>
        </div>
        <a
          className="project-preview"
          href={featured.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${featured.title} website`}
        >
          <ProjectVisual id={featured.id} />
        </a>
      </article>
      {otherProjects.map((project) => (
        <article
          className="project-row"
          key={project.id}
          aria-labelledby={`project-${project.id}`}
        >
          <details>
            <summary>
              <span className="mono">{project.id}</span>
              <h3 id={`project-${project.id}`}>{project.title}</h3>
              <span className="project-summary">{project.summary}</span>
              <Plus size={21} aria-hidden="true" />
            </summary>
            <div className="project-body">
              <div>
                <p className="mono project-meta">{project.category}</p>
                <p className="project-detail">{project.detail}</p>
                <p className="technology-tags">
                  {project.technologies.join(" · ")}
                </p>
              </div>
              {project.id !== "04" && <ProjectVisual id={project.id} />}
            </div>
          </details>
          <a
            className="icon-link"
            href={project.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} repository`}
          >
            <ArrowUpRight size={21} aria-hidden="true" />
          </a>
        </article>
      ))}
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="about wrap" aria-labelledby="about-heading">
      <div className="about-copy">
        <SectionTitle id="about-heading">About me</SectionTitle>
        <ReadingReveal>
          <p className="about-lead">
            I’m Ahmad, a developer from Lampung. I study {profile.education} and
            build software with Next.js, Flutter, and Kotlin.
          </p>
          <p>
            I’m especially interested in what happens when a connection drops.
            In Hikalist, playlists sync when the network comes back. In Caloris,
            you can keep a food diary offline.
          </p>
          <p>
            I also work with Rust and Blood, and write Python scripts for
            automation and security research.
          </p>
        </ReadingReveal>
        <a className="text-link" href="#contact">
          Get in touch <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="about-card">
        <IdentityCard />
      </div>
    </section>
  );
}

export function Capabilities() {
  return (
    <section
      className="capabilities wrap"
      aria-labelledby="capabilities-heading"
    >
      <SectionTitle id="capabilities-heading">What I do</SectionTitle>
      <div className="capability-list">
        {capabilities.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  return (
    <section
      id="stack"
      className="stack-section wrap"
      aria-labelledby="stack-heading"
    >
      <SectionTitle id="stack-heading">Tech stack</SectionTitle>
      <TechnologyWorkbench />
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <Availability />
        <h2 id="contact-heading">
          <a href={`mailto:${profile.email}`}>
            Let’s talk <ArrowUpRight strokeWidth={1.4} aria-hidden="true" />
          </a>
        </h2>
        <div className="contact-email">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <CopyButton value={profile.email} label="Copy email" />
        </div>
        <div className="socials">
          {socials.map((s) => (
            <a href={s.href} key={s.name} target="_blank" rel="noreferrer">
              {s.name} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          ))}
          <div className="discord-contact">
            <span>
              Discord <small>{profile.discord}</small>
            </span>
            <CopyButton value={profile.discord} label="Copy Discord username" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer wrap">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#home">
        Back to top <ArrowUp size={16} aria-hidden="true" />
      </a>
    </footer>
  );
}
