"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { stack } from "@/data/portfolio";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import TechIcon from "@/components/tech-icon";
const descriptions = [
  "Languages I use for web, mobile, desktop, and systems programming.",
  "The building blocks behind my interfaces and application runtime.",
  "Relational and document databases, cloud services, and data processing.",
  "Python tools for network work, HTTP requests, parsing, SSH, and packaging.",
  "My everyday workspace for version control, development, APIs, and containers.",
];
export default function TechnologyWorkbench() {
  const [selected, setSelected] = useState(0);
  const reduced = useMotionPreference();
  return (
    <div className="technology-workbench">
      <noscript>
        {stack.map((group) => (
          <p key={group.category}>
            <strong>{group.category}</strong>
            <br />
            {group.items.join(", ")}
          </p>
        ))}
      </noscript>
      <div
        className="technology-picker"
        role="group"
        aria-label="Choose a technology category"
      >
        {stack.map((group, index) => (
          <button
            key={group.category}
            aria-pressed={selected === index}
            aria-controls="technology-detail"
            onClick={() => setSelected(index)}
          >
            <span className="mono">0{index + 1}</span>
            <span>{group.category}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <motion.div
        id="technology-detail"
        className="technology-detail"
        key={selected}
        initial={false}
        animate={
          reduced ? { opacity: 1, y: 0 } : { opacity: [0.6, 1], y: [14, 0] }
        }
        transition={{ duration: 0.4 }}
      >
        <h3>{stack[selected].category}</h3>
        <p>{descriptions[selected]}</p>
        <ul className="technology-pieces">
          {stack[selected].items.map((item) => (
            <li key={item}>
              <TechIcon name={item} />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
      <span className="sr-only" role="status">
        {stack[selected].category}, {stack[selected].items.join(", ")}
      </span>
    </div>
  );
}
