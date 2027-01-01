"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { stack } from "@/data/portfolio";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import TechIcon from "@/components/tech-icon";
import { useLanguage } from "@/components/language";

export default function TechnologyWorkbench() {
  const { t } = useLanguage();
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
      <div className="technology-picker" role="group" aria-label={t.stack}>
        {stack.map((group, index) => (
          <button
            key={group.category}
            aria-pressed={selected === index}
            aria-controls="technology-detail"
            onClick={() => setSelected(index)}
          >
            <span className="mono">0{index + 1}</span>
            <span>{t.categories[index][0]}</span>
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
        <h3>{t.categories[selected][0]}</h3>
        <p>{t.categories[selected][1]}</p>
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
        {t.categories[selected][0]}, {stack[selected].items.join(", ")}
      </span>
    </div>
  );
}
