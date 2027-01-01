"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { greetings, welcomeDuration } from "@/data/languages";

function skip(panel: HTMLDivElement) {
  if (panel.getBoundingClientRect().top === 0) panel.classList.add("leaving");
}

export default function Welcome() {
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const screen = panel.current;
    // CSS may have already finished while the browser was fetching JS.
    if (done || !screen || getComputedStyle(screen).visibility === "hidden")
      return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Tab") setDone(true);
      else if (
        ["Escape", "Enter", " ", "PageDown", "ArrowDown", "End"].includes(
          event.key,
        )
      ) {
        event.preventDefault();
        skip(screen);
      }
    };
    window.addEventListener("keydown", key);
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      skip(screen);
    };
    window.addEventListener("wheel", wheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [done]);

  if (done) return null;
  return (
    <div
      ref={panel}
      className="welcome-screen"
      dir="ltr"
      aria-hidden="true"
      style={{ "--welcome-duration": `${welcomeDuration}ms` } as CSSProperties}
      onPointerDown={(event) => skip(event.currentTarget)}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setDone(true);
      }}
    >
      {greetings.map(({ code, welcome, start, duration }) => (
        <span
          key={code}
          lang={code}
          dir="auto"
          style={{
            animationDelay: `${start}ms`,
            animationDuration: `${duration}ms`,
          }}
        >
          {welcome}
        </span>
      ))}
    </div>
  );
}
