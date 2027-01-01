"use client";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type MotionStyle,
} from "motion/react";
import { useMotionPreference as useReducedMotion } from "@/hooks/use-motion-preference";
import { ArrowUpRight, Check, Copy, Hand, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SplitText from "@/components/SplitText";
import ScrollFloat from "@/components/ScrollFloat";
import ScrollReveal from "@/components/ScrollReveal";
import GooeyNav from "@/components/GooeyNav";
import LogoLoop from "@/components/LogoLoop";
import ClickSpark from "@/components/ClickSpark";
import { AnimatedNumber } from "@/components/motion-primitives/animated-number";
import { motionTokens } from "@/lib/motion";
import { profile, projects } from "@/data/portfolio";

import type { GitHubStats } from "@/lib/github";
import TechIcon from "@/components/tech-icon";
import { LanguagePicker, useLanguage } from "@/components/language";

const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
});
const trackingSpring = {
  stiffness: 225,
  damping: 21,
  mass: 0.8,
  restDelta: 0.001,
  restSpeed: 0.005,
};
const orbitSpring = { ...trackingSpring, stiffness: 110, damping: 15 };

export function PortraitMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const portraitX = useSpring(x, trackingSpring);
  const portraitY = useSpring(y, trackingSpring);
  const orbitX = useSpring(x, orbitSpring);
  const orbitY = useSpring(y, orbitSpring);
  useEffect(() => {
    // The portrait itself is pointer-transparent so the links stay clickable.
    const hero = ref.current?.closest<HTMLElement>(".hero");
    if (!hero) return;
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      x.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
      y.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
    };
    const center = () => {
      x.set(0);
      y.set(0);
    };
    hero.addEventListener("pointermove", follow);
    hero.addEventListener("pointerleave", center);
    hero.addEventListener("pointercancel", center);
    window.addEventListener("blur", center);
    return () => {
      hero.removeEventListener("pointermove", follow);
      hero.removeEventListener("pointerleave", center);
      hero.removeEventListener("pointercancel", center);
      window.removeEventListener("blur", center);
    };
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      className="portrait"
      style={
        {
          "--look-x": portraitX,
          "--look-y": portraitY,
          "--orbit-x": orbitX,
          "--orbit-y": orbitY,
        } as MotionStyle
      }
    >
      {children}
    </motion.div>
  );
}

const sectionIds = ["home", "work", "about", "stack", "contact"];

export function Navigation() {
  const { t } = useLanguage();
  const [panel, setPanel] = useState<"menu" | "language" | null>(null);
  const open = panel === "menu";
  const [active, setActive] = useState("home");
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const update = () => {
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(
            (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4,
          );
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [t]);
  useEffect(() => {
    if (!panel) return;
    if (open)
      navRef.current?.querySelector("a")?.focus({ preventScroll: true });
    const closeOutside = (e: Event) => {
      const container = open ? ".site-header" : ".language-picker";
      if (e.target instanceof Element && !e.target.closest(container))
        setPanel(null);
    };
    const wide = window.matchMedia("(min-width: 940px)");
    const close = () => setPanel(null);
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [panel, open]);
  return (
    <>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <header
        className="site-header"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setPanel(null);
            menuRef.current?.focus();
          }
        }}
      >
        <div className="header-inner wrap">
          <a
            href="#home"
            className="wordmark"
            dir="ltr"
            aria-label={`Ahmad Kurniawan · ${t.nav[0]}`}
            onClick={() => setPanel(null)}
          >
            ahkur<span>dev</span>
            <span className="wordmark-period">.</span>
          </a>
          <div
            ref={navRef}
            id="navigation"
            className={`navigation ${open ? "is-open" : ""}`}
          >
            <GooeyNav
              items={sectionIds.map((id, i) => ({
                label: t.nav[i],
                href: `#${id}`,
              }))}
              active={active}
              onNavigate={() => setPanel(null)}
            />
          </div>
          <div className="header-tools">
            <LanguagePicker
              open={panel === "language"}
              onOpenChange={(value) => setPanel(value ? "language" : null)}
            />
            <Button
              ref={menuRef}
              className="mobile-menu"
              onClick={() => setPanel(open ? null : "menu")}
              aria-expanded={open}
              aria-label={open ? t.close : t.menu}
              aria-controls="navigation"
            >
              <span>{open ? t.close : t.menu}</span>
              {open ? <X size={18} /> : <Menu size={18} />}
            </Button>
            <a className="header-contact" href={`mailto:${profile.email}`}>
              {t.talk} <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

export function HeroWords() {
  return (
    <h1 id="hero-heading" dir="ltr" aria-label={profile.name}>
      <SplitText
        text="Ahmad"
        tag="span"
        rootMargin="0px"
        textAlign="left"
        delay={22}
        duration={motionTokens.slow}
        from={{ y: 18, opacity: 1 }}
        to={{ y: 0, opacity: 1 }}
      />
      <SplitText
        text="Kurniawan"
        tag="span"
        rootMargin="0px"
        textAlign="left"
        delay={18}
        duration={motionTokens.slow}
        from={{ y: 18, opacity: 1 }}
        to={{ y: 0, opacity: 1 }}
      />
    </h1>
  );
}

export function SectionTitle({
  children,
  id,
}: {
  children: ReactNode;
  id: string;
}) {
  return <ScrollFloat id={id}>{children}</ScrollFloat>;
}
export function ReadingReveal({ children }: { children: ReactNode }) {
  return <ScrollReveal>{children}</ScrollReveal>;
}

function StatNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  return (
    <span ref={ref} className="stat-number">
      <span className={inView && !reduced ? "sr-only" : ""}>{value}</span>
      {inView && !reduced && (
        <span aria-hidden="true">
          <AnimatedNumber
            value={value}
            springOptions={{ bounce: 0, duration: 700 }}
          />
        </span>
      )}
    </span>
  );
}
export function GitHubNumbers({ stats }: { stats: GitHubStats }) {
  const { t, locale } = useLanguage();
  return (
    <div className="stat-list">
      {[
        [stats.public_repos, t.stats[2]],
        [
          stats.followers,
          locale === "en" && stats.followers === 1
            ? "GitHub follower"
            : t.stats[3],
        ],
        [projects.length, t.stats[4]],
      ].map(([value, label]) => (
        <div key={label}>
          <StatNumber value={Number(value)} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const { t } = useLanguage();
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduced = useReducedMotion();
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 3500);
  };
  const button = (
    <Button
      className="copy-button"
      variant="ghost"
      onClick={copy}
      aria-label={label}
    >
      {status === "copied" ? <Check size={17} /> : <Copy size={17} />}
      <span className="copy-status" role="status">
        {status === "copied" ? t.copy[2] : status === "error" ? t.copy[3] : ""}
      </span>
    </Button>
  );
  return (
    <span className="copy-wrap">
      {reduced ? (
        button
      ) : (
        <ClickSpark sparkCount={4} sparkSize={3} sparkRadius={8} duration={180}>
          {button}
        </ClickSpark>
      )}
    </span>
  );
}

const loopIcons = [
  "Next.js",
  "React",
  "TypeScript",
  "Rust",
  "Blood",
  "Flutter",
  "Kotlin",
  "Supabase",
];
const loopLogos = loopIcons.map((name) => ({
  node: (
    <span className="tech-wordmark">
      <TechIcon name={name} monochrome />
      {name}
    </span>
  ),
  title: name,
}));
export function StackLoop() {
  const { t } = useLanguage();
  return (
    <div className="stack-loop" dir="ltr">
      <div className="stack-loop-track">
        <LogoLoop
          logos={loopLogos}
          speed={30}
          logoHeight={34}
          gap={64}
          ariaLabel={t.stack}
        />
      </div>
    </div>
  );
}
function StaticIdentity() {
  const { t } = useLanguage();
  return (
    <div className="identity-static">
      <div className="lanyard-strap" aria-hidden="true" />
      <div className="badge-clip" aria-hidden="true" />
      <div className="identity-badge">
        <Image
          src="/images/ahmad-portrait.jpeg"
          alt={`${profile.name} · ${t.role} ${t.location}`}
          width={1440}
          height={1440}
          sizes="340px"
        />
      </div>
    </div>
  );
}

function CardStatus({ children }: { children: ReactNode }) {
  return (
    <p className="card-status" role="status">
      {children}
    </p>
  );
}

class LanyardBoundary extends Component<
  { children: ReactNode; unavailable: string },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <>
        <StaticIdentity />
        <CardStatus>{this.props.unavailable}</CardStatus>
      </>
    ) : (
      this.props.children
    );
  }
}

function InteractiveIdentity() {
  const { t } = useLanguage();
  const [state, setState] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );
  useEffect(() => {
    if (state !== "loading") return;
    const timeout = window.setTimeout(() => setState("unavailable"), 12000);
    return () => window.clearTimeout(timeout);
  }, [state]);
  return (
    <>
      {state !== "ready" && <StaticIdentity />}
      {state !== "unavailable" && (
        <div className="lanyard-canvas" data-ready={state === "ready"}>
          <Lanyard
            onReady={() => setState("ready")}
            onUnavailable={() => setState("unavailable")}
          />
        </div>
      )}
      <CardStatus>
        {state === "ready" ? (
          <>
            <Hand aria-hidden="true" size={17} />
            {t.card[2]}
          </>
        ) : state === "loading" ? (
          t.card[3]
        ) : (
          t.card[4]
        )}
      </CardStatus>
    </>
  );
}

export function IdentityCard() {
  const { t } = useLanguage();
  const [interactive, setInteractive] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  useEffect(() => {
    if (!interactive) return;
    const desktop = window.matchMedia(
      "(min-width: 1050px), (any-pointer: fine)",
    );
    const close = () => setInteractive(false);
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) close();
    };
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
    };
  }, [interactive]);
  return (
    <div ref={ref} className="identity-scene">
      {interactive && !reduced && inView ? (
        <LanyardBoundary unavailable={t.card[4]}>
          <InteractiveIdentity />
        </LanyardBoundary>
      ) : (
        <StaticIdentity />
      )}
      {!reduced && (
        <Button
          variant="ghost"
          className="identity-toggle"
          data-interactive={interactive}
          aria-label={interactive ? t.card[1] : t.card[0]}
          onClick={() => setInteractive(!interactive)}
        >
          {interactive ? (
            <X aria-hidden="true" />
          ) : (
            <>
              <Hand aria-hidden="true" />
              {t.card[0]}
            </>
          )}
        </Button>
      )}
    </div>
  );
}
