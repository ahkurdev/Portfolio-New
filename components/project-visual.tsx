import Image from "next/image";
import { useLanguage } from "@/components/language";

export function ProjectVisual({ id }: { id: string }) {
  const { t, locale } = useLanguage();
  if (id === "01")
    return (
      <figure className="project-visual village-visual">
        <div className="browser-frame">
          <Image
            src="/images/sinar-mulyo.png"
            alt={`Pekon Sinar Mulyo · ${t.village.category}`}
            width={1268}
            height={713}
            sizes="(max-width: 720px) 90vw, 65vw"
          />
        </div>
        <figcaption>
          sinarmulyo.com ·{" "}
          {new Intl.DateTimeFormat(locale, {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }).format(Date.UTC(2026, 8, 1))}
        </figcaption>
      </figure>
    );
  if (id === "02")
    return (
      <figure className="project-visual architecture-visual hikalist-visual">
        <div className="system-flow">
          <span>Compose Desktop</span>
          <span aria-hidden="true">↓</span>
          <div>
            <span>{t.musicDiagram[0]}</span>
            <span>{t.musicDiagram[1]}</span>
          </div>
          <span aria-hidden="true">↓</span>
          <div>
            <span>SQLite / FFmpeg</span>
            <span>Supabase</span>
          </div>
        </div>
        <figcaption>{t.musicDiagram[2]}</figcaption>
      </figure>
    );
  return (
    <figure className="project-visual architecture-visual caloris-visual">
      <div className="caloris-flow">
        <div>
          <span className="mono">01</span>
          <strong>{t.foodDiagram[0]}</strong>
          <small>Flutter + Riverpod</small>
        </div>
        <span aria-hidden="true">↓</span>
        <div>
          <span className="mono">02</span>
          <strong>{t.foodDiagram[1]}</strong>
          <small>{t.foodDiagram[2]}</small>
        </div>
        <span aria-hidden="true">↓</span>
        <div>
          <span className="mono">03</span>
          <strong>{t.foodDiagram[3]}</strong>
          <small>Supabase + PostgreSQL</small>
        </div>
      </div>
      <figcaption>{t.foodDiagram[4]}</figcaption>
    </figure>
  );
}
