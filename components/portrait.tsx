import Image from "next/image";
import { PortraitMotion } from "@/components/interactions";

// The same tilted ellipse passes behind the head and in front of the jacket.
const orbit = "rotate(-24 400 410)";
const halfTurn = "8s";

function OrbitArc({ front = false }: { front?: boolean }) {
  // Each light leaves one layer where its counterpart enters the other.
  const path = front
    ? "M-4 410a404 117 0 0 0 808 0"
    : "M804 410a404 117 0 0 0 -808 0";
  const glow = front ? "front-glint" : "back-glint";
  return (
    <g className="portrait-orbit" transform={orbit}>
      <defs>
        <radialGradient id={glow}>
          <stop stopColor="white" />
          <stop offset=".16" stopColor="white" stopOpacity=".6" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d={path}
        fill="none"
        stroke={front ? "url(#light)" : "white"}
        strokeOpacity={front ? 1 : 0.45}
        strokeWidth={front ? 1.15 : 1}
      />
      {["-1.6s", "-5.6s"].map((begin, index) => (
        <g key={begin} fill="white" className="orbit-light">
          <animateMotion
            path={path}
            dur={halfTurn}
            begin={begin}
            repeatCount="indefinite"
            rotate="auto"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.045;0.955;1"
            dur={halfTurn}
            begin={begin}
            repeatCount="indefinite"
          />
          <circle r={index === 0 ? 17 : 13} fill={`url(#${glow})`} />
          <ellipse cx="-7" rx="14" ry="2" fill={`url(#${glow})`} />
          <circle r={index === 0 ? 3 : 2.5} />
        </g>
      ))}
    </g>
  );
}

export function Portrait() {
  return (
    <PortraitMotion>
      <svg viewBox="0 0 800 800" aria-hidden="true" className="portrait-back">
        <defs>
          <linearGradient id="rim" x1="0" x2=".85" y1="0" y2=".8">
            <stop stopColor="#fff" />
            <stop offset=".44" stopColor="#fff" stopOpacity=".28" />
            <stop offset=".85" stopColor="#fff" stopOpacity=".04" />
          </linearGradient>
          <pattern
            id="dust"
            patternUnits="userSpaceOnUse"
            width="347"
            height="383"
          >
            <path
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
              d="M28 19h0 M72 107h0 M196 182h0 M78 370h0 M300 290h0 M221 63h0 M129 246h0 M313 88h0"
            />
            <path
              stroke="#fff"
              strokeWidth="1"
              strokeOpacity=".75"
              d="M45 127h1 M302 190h1 M175 277h1 M145 81h1 M159 22h1 M233 363h1 M237 112h1 M230 261h1 M15 291h1 M212 85h1 M292 12h1 M322 331h1 M99 57h1 M139 161h1 M339 62h1 M279 236h1 M45 237h1 M302 370h1 M33 143h1 M202 132h1 M312 251h1 M82 286h1 M184 205h1 M118 302h1"
            />
          </pattern>
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".82"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <pattern
            id="film"
            patternUnits="userSpaceOnUse"
            width="165"
            height="165"
          >
            <rect width="165" height="165" filter="url(#grain)" opacity=".16" />
          </pattern>
        </defs>
        <circle cx="400" cy="390" r="297" fill="none" stroke="url(#rim)" />
        <rect width="800" height="800" fill="url(#film)" />
        <rect width="800" height="800" fill="url(#dust)" opacity=".57" />
        <ellipse
          className="portrait-orbit"
          transform={orbit}
          cx="400"
          cy="410"
          rx="421"
          ry="133"
          fill="none"
          stroke="white"
          strokeOpacity=".14"
        />
        <OrbitArc />
      </svg>
      <Image
        src="/images/ahmad-cutout.png"
        alt="Ahmad Kurniawan wearing a suit"
        width={1000}
        height={1000}
        sizes="(max-width: 759px) 120vw, (max-width: 1280px) 68vw, 900px"
        loading="eager"
        fetchPriority="high"
      />
      <svg viewBox="0 0 800 800" aria-hidden="true" className="portrait-front">
        <defs>
          <linearGradient id="light">
            <stop stopColor="white" stopOpacity=".47" />
            <stop offset=".12" stopColor="white" />
            <stop offset=".47" stopColor="white" stopOpacity=".24" />
            <stop offset=".94" stopColor="white" stopOpacity=".93" />
            <stop offset="1" stopColor="white" stopOpacity=".44" />
          </linearGradient>
        </defs>
        <OrbitArc front />
      </svg>
    </PortraitMotion>
  );
}
