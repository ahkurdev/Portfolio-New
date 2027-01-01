"use client";

import { useLanguage } from "@/components/language";
import TechnologyWorkbench from "@/components/technology-workbench";
import { ArrowDown, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import { siGithub } from "simple-icons";
import { profile, projects, socials } from "@/data/portfolio";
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
import type { GitHubResult } from "@/lib/github";

function Availability() {
  const { t } = useLanguage();
  return <span className="availability">{t.available}</span>;
}

export function Hero() {
  const { t, locale } = useLanguage();
  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero-composition wrap">
        <div className="hero-copy">
          <Availability />
          <HeroWords />
          <p className="hero-statement">
            <strong>{t.role}</strong>
            {["ja", "ko", "zh"].includes(locale) ? "" : " "}
            {t.location} <br />
            {t.intro}
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#work">
              {t.viewWork} <ArrowDown size={18} aria-hidden="true" />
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

export function Proof({ result }: { result: GitHubResult }) {
  const { t } = useLanguage();
  return (
    <section className="proof wrap" aria-label="GitHub">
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
            ? `GitHub · ${t.stats[0]}`
            : `GitHub · ${t.stats[1]} · ${result.checkedAt}`}
        </small>
      </div>
      <GitHubNumbers stats={result.stats} />
    </section>
  );
}

export function Work() {
  const { t } = useLanguage();
  const [featured, ...otherProjects] = projects;
  return (
    <section id="work" className="work wrap" aria-labelledby="work-heading">
      <div className="section-heading">
        <SectionTitle id="work-heading">{t.featured}</SectionTitle>
        <a
          className="text-link"
          href={`${profile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
        >
          {t.allRepos} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <article className="featured" aria-labelledby="project-01">
        <div className="project-info">
          <p className="mono project-meta">
            {featured.id} / {t.village.category}
          </p>
          <h3 id="project-01">{featured.title}</h3>
          <p className="project-detail">{t.village.detail}</p>
          <a
            className="text-link"
            href={featured.href}
            target="_blank"
            rel="noreferrer"
          >
            {t.visit} <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <p className="project-note">{t.village.note}</p>
        </div>
        <a
          className="project-preview"
          href={featured.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t.visit} · ${featured.title}`}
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
              <span className="project-summary">{t[project.key].summary}</span>
              <Plus size={21} aria-hidden="true" />
            </summary>
            <div className="project-body">
              <div>
                <p className="mono project-meta">{t[project.key].category}</p>
                <p className="project-detail">{t[project.key].detail}</p>
                <p className="technology-tags" dir="ltr">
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
            aria-label={`${t.repository} · ${project.title}`}
          >
            <ArrowUpRight size={21} aria-hidden="true" />
          </a>
        </article>
      ))}
    </section>
  );
}

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="about wrap" aria-labelledby="about-heading">
      <div className="about-copy">
        <SectionTitle id="about-heading">{t.about}</SectionTitle>
        <ReadingReveal>
          <p className="about-lead">{t.bio[0]}</p>
          <p>{t.bio[1]}</p>
          <p>{t.bio[2]}</p>
        </ReadingReveal>
        <a className="text-link" href="#contact">
          {t.contact} <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="about-card">
        <IdentityCard />
      </div>
    </section>
  );
}

export function Capabilities() {
  const { t } = useLanguage();
  return (
    <section
      className="capabilities wrap"
      aria-labelledby="capabilities-heading"
    >
      <SectionTitle id="capabilities-heading">{t.skills}</SectionTitle>
      <div className="capability-list">
        {t.capabilities.map(([title, description]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Stack() {
  const { t } = useLanguage();
  return (
    <section
      id="stack"
      className="stack-section wrap"
      aria-labelledby="stack-heading"
    >
      <SectionTitle id="stack-heading">{t.stack}</SectionTitle>
      <TechnologyWorkbench />
    </section>
  );
}

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <Availability />
        <h2 id="contact-heading">
          <a href={`mailto:${profile.email}`}>
            {t.talk} <ArrowUpRight strokeWidth={1.4} aria-hidden="true" />
          </a>
        </h2>
        <div className="contact-email">
          <a dir="ltr" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyButton value={profile.email} label={t.copy[0]} />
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
            <CopyButton value={profile.discord} label={t.copy[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ year }: { year: number }) {
  const { t } = useLanguage();
  return (
    <footer className="footer wrap">
      <span>
        © {year} {profile.name}
      </span>
      <a href="#home">
        {t.top} <ArrowUp size={16} aria-hidden="true" />
      </a>
    </footer>
  );
}
