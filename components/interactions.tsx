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

const navItems = ["Home", "Work", "About", "Stack", "Contact"].map((label) => ({
  label,
  href: `#${label.toLowerCase()}`,
}));

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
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
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (e: Event) => {
      if (e.target instanceof Element && !e.target.closest(".site-header"))
        setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 760px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      wide.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          menuRef.current?.focus();
        }
      }}
    >
      <div className="header-inner wrap">
        <a
          href="#home"
          className="wordmark"
          aria-label="Ahmad Kurniawan home"
          onClick={() => setOpen(false)}
        >
          ahkur<span>dev</span>
          <span className="wordmark-period">.</span>
        </a>
        <Button
          ref={menuRef}
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="navigation"
        >
          <span>{open ? "Close" : "Menu"}</span>
          {open ? <X size={18} /> : <Menu size={18} />}
        </Button>
        <div id="navigation" className={`navigation ${open ? "is-open" : ""}`}>
          <GooeyNav
            items={navItems}
            active={active}
            onNavigate={() => setOpen(false)}
          />
        </div>
        <a className="header-contact" href={`mailto:${profile.email}`}>
          Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

export function HeroWords() {
  return (
    <h1 id="hero-heading" aria-label={profile.name}>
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
  return (
    <div className="stat-list">
      {[
        [stats.public_repos, "Public repositories"],
        [
          stats.followers,
          stats.followers === 1 ? "GitHub follower" : "GitHub followers",
        ],
        [projects.length, "Selected projects"],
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
        {status === "copied"
          ? "Copied"
          : status === "error"
            ? "Select text to copy"
            : ""}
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
  return (
    <div className="stack-loop">
      <div className="stack-loop-track">
        <LogoLoop
          logos={loopLogos}
          speed={30}
          logoHeight={34}
          gap={64}
          ariaLabel="Core technologies"
        />
      </div>
    </div>
  );
}
function StaticIdentity() {
  return (
    <div className="identity-static">
      <div className="lanyard-strap" aria-hidden="true" />
      <div className="badge-clip" aria-hidden="true" />
      <div className="identity-badge">
        <Image
          src="/images/ahmad-portrait.jpeg"
          alt={`${profile.name}, ${profile.role} in ${profile.location}`}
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
  { children: ReactNode },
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
        <CardStatus>3D is unavailable in this browser.</CardStatus>
      </>
    ) : (
      this.props.children
    );
  }
}

function InteractiveIdentity() {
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
            Drag to swing
          </>
        ) : state === "loading" ? (
          "Loading interactive card…"
        ) : (
          "3D is unavailable in this browser."
        )}
      </CardStatus>
    </>
  );
}

export function IdentityCard() {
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
        <LanyardBoundary>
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
          aria-label={
            interactive ? "Close interactive view" : "Try interactive card"
          }
          onClick={() => setInteractive(!interactive)}
        >
          {interactive ? (
            <X aria-hidden="true" />
          ) : (
            <>
              <Hand aria-hidden="true" />
              Try interactive card
            </>
          )}
        </Button>
      )}
    </div>
  );
}
