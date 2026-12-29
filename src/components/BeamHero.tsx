"use client";

import { useId, useState, type ReactNode } from "react";

type Mode = "stock" | "retrofit";

const captions: Record<Mode, string> = {
  stock:
    "Stock reflector: yellow, patchy light that spills above the line into oncoming drivers' eyes and fades before the road does.",
  retrofit:
    "Projector retrofit: a sharp cut-off keeps the light on the road, under the eye level of oncoming drivers, and throws it further.",
};

const CUTOFF = "0,420 520,420 820,500 1600,500";
const LIT_AREA = `${CUTOFF} 1600,900 0,900`;

export function BeamHero({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("retrofit");
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  return (
    <section
      aria-labelledby="wall-title"
      className="wall-texture relative isolate flex flex-col overflow-hidden bg-wall pt-24 md:min-h-[max(100svh,760px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div>

      <div
        aria-hidden="true"
        className="pointer-events-none relative -z-10 -mt-12 h-[340px] md:absolute md:inset-x-0 md:top-[19%] md:bottom-0 md:mt-0 md:h-auto"
      >
        <svg className="h-full w-full overflow-visible" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice">
          <defs>
            <radialGradient id={id("xenon")} gradientUnits="userSpaceOnUse" cx="780" cy="535" r="700" gradientTransform="translate(780 535) scale(1.55 0.62) translate(-780 -535)">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.1" stopColor="#f4f8ff" stopOpacity="0.97" />
              <stop offset="0.32" stopColor="#cddcf7" stopOpacity="0.6" />
              <stop offset="0.62" stopColor="#8ea6cf" stopOpacity="0.2" />
              <stop offset="1" stopColor="#5b6f92" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id("fringe")} x1="0" x2="1600" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0.05" stopColor="#7fb2ff" stopOpacity="0" />
              <stop offset="0.45" stopColor="#7fb2ff" stopOpacity="0.85" />
              <stop offset="0.6" stopColor="#9b8cff" stopOpacity="0.6" />
              <stop offset="0.95" stopColor="#7fb2ff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={id("halogen")} gradientUnits="userSpaceOnUse" cx="790" cy="520" r="520" gradientTransform="translate(790 520) scale(1.35 0.85) translate(-790 -520)">
              <stop offset="0" stopColor="#ffe2b0" stopOpacity="0.85" />
              <stop offset="0.25" stopColor="#f8c27a" stopOpacity="0.55" />
              <stop offset="0.6" stopColor="#f2a84b" stopOpacity="0.18" />
              <stop offset="1" stopColor="#f2a84b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={id("haze")} gradientUnits="userSpaceOnUse" cx="800" cy="470" r="720" gradientTransform="translate(800 470) scale(1.3 0.8) translate(-800 -470)">
              <stop offset="0" stopColor="#f2a84b" stopOpacity="0.28" />
              <stop offset="1" stopColor="#f2a84b" stopOpacity="0" />
            </radialGradient>
            <clipPath id={id("below-cutoff")}>
              <polygon points={LIT_AREA} />
            </clipPath>
            <filter id={id("edge")} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.6" />
            </filter>
            <filter id={id("soft")} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="38" />
            </filter>
            <filter id={id("fringe-blur")} x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
          </defs>

          <g className="transition-opacity duration-500 ease-out" style={{ opacity: mode === "stock" ? 1 : 0 }}>
            <ellipse cx="800" cy="440" rx="980" ry="560" fill={`url(#${id("haze")})`} />
            <g filter={`url(#${id("soft")})`}>
              <ellipse cx="790" cy="520" rx="640" ry="380" fill={`url(#${id("halogen")})`} />
              <ellipse cx="640" cy="470" rx="150" ry="95" fill="#ffd79a" opacity="0.32" />
              <ellipse cx="960" cy="545" rx="120" ry="80" fill="#ffd79a" opacity="0.24" />
              <ellipse cx="820" cy="380" rx="260" ry="90" fill="#f8c27a" opacity="0.2" />
            </g>
          </g>

          <g className="beam-ignite">
            <g className="transition-opacity duration-500 ease-out" style={{ opacity: mode === "retrofit" ? 1 : 0 }}>
              <g clipPath={`url(#${id("below-cutoff")})`}>
                <rect x="0" y="380" width="1600" height="520" fill={`url(#${id("xenon")})`} filter={`url(#${id("edge")})`} />
              </g>
              <polyline points={CUTOFF} fill="none" stroke={`url(#${id("fringe")})`} strokeWidth="4" filter={`url(#${id("fringe-blur")})`} />
            </g>
          </g>

          <g className="text-fog" fill="currentColor" stroke="currentColor">
            <line x1="720" x2="1600" y1="452" y2="452" strokeWidth="1.5" strokeDasharray="10 9" opacity="0.7" />
            <text x="720" y="436" stroke="none" className="text-[36px] md:text-[21px]" style={{ fontFamily: "var(--font-sans)", fontStretch: "110%" }}>
              Oncoming drivers&apos; eye level
            </text>
          </g>
        </svg>
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 md:mt-auto md:pt-16 md:pb-10">
        <div className="max-w-md rounded-2xl border border-line/80 bg-midnight/85 p-4 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-5">
          <p id={id("label")} className="text-sm font-semibold" style={{ fontStretch: "110%" }}>
            The wall test: switch the headlamp
          </p>
          <div role="group" aria-labelledby={id("label")} className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-asphalt p-1">
            <ModeButton active={mode === "stock"} onClick={() => setMode("stock")} tone="halogen">
              Stock reflector
            </ModeButton>
            <ModeButton active={mode === "retrofit"} onClick={() => setMode("retrofit")} tone="xenon">
              Projector retrofit
            </ModeButton>
          </div>
          <p aria-live="polite" className="mt-3 min-h-[4.6em] text-xs leading-relaxed text-fog">
            {captions[mode]}
          </p>
        </div>
      </div>
    </section>
  );
}

function ModeButton({ active, onClick, tone, children }: { active: boolean; onClick: () => void; tone: "halogen" | "xenon"; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={[
        "flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors",
        active ? "bg-wall text-xenon" : "text-fog hover:text-xenon",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "size-2.5 rounded-full transition-shadow",
          tone === "halogen" ? "bg-halogen" : "bg-xenon",
          active
            ? tone === "halogen"
              ? "shadow-[0_0_10px_2px_rgba(242,168,75,0.8)]"
              : "shadow-[0_0_10px_2px_rgba(230,238,255,0.9)]"
            : "opacity-40",
        ].join(" ")}
      />
      {children}
    </button>
  );
}
