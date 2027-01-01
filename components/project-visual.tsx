import Image from "next/image";

export function ProjectVisual({ id }: { id: string }) {
  if (id === "01")
    return (
      <figure className="project-visual village-visual">
        <div className="browser-frame">
          <Image
            src="/images/sinar-mulyo.png"
            alt="Actual Sinar Mulyo homepage with village profile navigation and public information"
            width={1268}
            height={713}
            sizes="(max-width: 720px) 90vw, 65vw"
          />
        </div>
        <figcaption>sinarmulyo.com · September 2026</figcaption>
      </figure>
    );
  if (id === "02")
    return (
      <figure className="project-visual architecture-visual hikalist-visual">
        <div className="system-flow">
          <span>Compose Desktop</span>
          <span aria-hidden="true">↓</span>
          <div>
            <span>Playback + lyrics</span>
            <span>Playlist sync</span>
          </div>
          <span aria-hidden="true">↓</span>
          <div>
            <span>SQLite / FFmpeg</span>
            <span>Supabase</span>
          </div>
        </div>
        <figcaption>Hikalist architecture · Project README</figcaption>
      </figure>
    );
  return (
    <figure className="project-visual architecture-visual caloris-visual">
      <div className="caloris-flow">
        <div>
          <span className="mono">01</span>
          <strong>Interface</strong>
          <small>Flutter + Riverpod</small>
        </div>
        <span aria-hidden="true">↓</span>
        <div>
          <span className="mono">02</span>
          <strong>Local persistence</strong>
          <small>SQLite cache + outbox</small>
        </div>
        <span aria-hidden="true">↓</span>
        <div>
          <span className="mono">03</span>
          <strong>Synchronization</strong>
          <small>Supabase + PostgreSQL</small>
        </div>
      </div>
      <figcaption>Caloris data flow · Project README</figcaption>
    </figure>
  );
}
