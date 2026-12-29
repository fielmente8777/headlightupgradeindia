import type { Service } from "@/content/site";

export function ServiceIcon({ id }: { id: Service["id"] }) {
  return (
    <svg viewBox="0 0 160 96" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id={`si-${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#dce7ff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#7f97c2" stopOpacity="0" />
        </radialGradient>
        <filter id={`si-${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {id === "retrofit" && <Retrofit id={id} />}
      {id === "drl" && <Drl id={id} />}
      {id === "aux" && <Aux id={id} />}
      {id === "bulbs" && <Bulb id={id} />}
      {id === "fog" && <Fog id={id} />}
    </svg>
  );
}

function Retrofit({ id }: { id: string }) {
  return (
    <>
      <clipPath id={`si-${id}-clip`}>
        <polygon points="0,42 52,42 82,50 160,50 160,96 0,96" />
      </clipPath>
      <g clipPath={`url(#si-${id}-clip)`}>
        <ellipse cx="78" cy="56" rx="96" ry="34" fill={`url(#si-${id}-glow)`} />
      </g>
      <polyline points="0,42 52,42 82,50 160,50" fill="none" stroke="#7fb2ff" strokeWidth="1.5" opacity="0.8" />
    </>
  );
}

function Drl({ id }: { id: string }) {
  return (
    <>
      <path d="M22 30 Q 26 20 44 18 L 130 16 Q 142 16 140 30 L 132 70 Q 128 80 114 80 L 34 78 Q 20 76 20 62 Z" fill="#1b1b1e" stroke="#333338" strokeWidth="2" />
      <circle cx="98" cy="48" r="16" fill="#0d0d0e" stroke="#333338" strokeWidth="2" />
      <path d="M34 30 L 128 26 M 34 30 L 32 62" stroke="#e6eeff" strokeWidth="6" strokeLinecap="round" filter={`url(#si-${id}-blur)`} opacity="0.9" />
      <path d="M34 30 L 128 26 M 34 30 L 32 62" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

function Aux({ id }: { id: string }) {
  return (
    <>
      {[52, 108].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="48" r="30" fill={`url(#si-${id}-glow)`} opacity="0.55" />
          <circle cx={cx} cy="48" r="19" fill="#1b1b1e" stroke="#333338" strokeWidth="2" />
          <circle cx={cx} cy="48" r="11" fill={`url(#si-${id}-glow)`} />
          <circle cx={cx} cy="48" r="4" fill="#ffffff" />
        </g>
      ))}
    </>
  );
}

function Bulb({ id }: { id: string }) {
  return (
    <>
      <ellipse cx="96" cy="48" rx="46" ry="22" fill={`url(#si-${id}-glow)`} opacity="0.6" />
      <rect x="18" y="38" width="22" height="20" rx="3" fill="#333338" />
      <rect x="40" y="34" width="14" height="28" rx="2" fill="#45454b" />
      <rect x="54" y="40" width="72" height="16" rx="4" fill="#1d1d20" stroke="#45454b" strokeWidth="1.5" />
      {[66, 80, 94, 108].map((x) => (
        <rect key={x} x={x} y="44" width="8" height="8" rx="1.5" fill="#ffffff" />
      ))}
      <g filter={`url(#si-${id}-blur)`}>
        {[66, 80, 94, 108].map((x) => (
          <rect key={x} x={x - 2} y="42" width="12" height="12" rx="2" fill="#dce7ff" />
        ))}
      </g>
    </>
  );
}

function Fog({ id }: { id: string }) {
  return (
    <>
      <clipPath id={`si-${id}-clip`}>
        <rect x="0" y="62" width="160" height="34" />
      </clipPath>
      <g clipPath={`url(#si-${id}-clip)`}>
        <ellipse cx="80" cy="70" rx="110" ry="20" fill={`url(#si-${id}-glow)`} />
      </g>
      <line x1="0" x2="160" y1="62" y2="62" stroke="#7fb2ff" strokeWidth="1.5" opacity="0.7" />
    </>
  );
}
