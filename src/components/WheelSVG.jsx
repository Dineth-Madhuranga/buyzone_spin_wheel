import { SEGMENTS, SEG_COUNT, SEG_DEG } from '../utils/probability';

const R = 380;   // segment radius
const RIM = 400;   // outer decorative rim
const CX = 425;
const CY = 425;
const SIZE = 850;

function polar(angleDeg, r = R, cx = CX, cy = CY) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(idx) {
  const start = idx * SEG_DEG;
  const end = start + SEG_DEG;
  const s = polar(start);
  const e = polar(end);
  const large = SEG_DEG > 180 ? 1 : 0;
  return `M ${CX} ${CY} L ${s.x} ${s.y} A ${R} ${R} 0 ${large} 1 ${e.x} ${e.y} Z`;
}

function textTransform(idx) {
  const angleDeg = idx * SEG_DEG + SEG_DEG / 2;
  const p = polar(angleDeg, R * 0.60);
  return `translate(${p.x}, ${p.y}) rotate(${angleDeg + 90})`;
}

export default function WheelSVG({ rotation, spinning }) {
  return (
    <div
      className="relative"
      style={{
        width: SIZE,
        height: SIZE,
        maxWidth: '100%',
      }}
    >
      <svg
        className="wheel-svg"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        width={SIZE}
        height={SIZE}
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: spinning
            ? 'transform 5s cubic-bezier(0.17, 0.67, 0.12, 0.99)'
            : 'none',
          willChange: 'transform',
          filter: 'drop-shadow(0 12px 40px rgba(0,0,0,0.55))',
          display: 'block',
          maxWidth: '100%',
        }}
      >
        <defs>
          {/* Hub gradient */}
          <radialGradient id="hubGrad" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#92400e" />
          </radialGradient>
          {/* Outer ring gradient */}
          <radialGradient id="outerRing" cx="50%" cy="50%" r="50%">
            <stop offset="85%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#312e81" />
          </radialGradient>
          {/* Segment shine overlay */}
          <linearGradient id="shineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          {/* Glow filter for rim dots */}
          <filter id="dotGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="hubShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* ── Outer decorative ring ── */}
        <circle cx={CX} cy={CY} r={RIM + 12} fill="url(#outerRing)" />
        <circle cx={CX} cy={CY} r={RIM + 8} fill="none" stroke="#facc15" strokeWidth="2" strokeDasharray="8 5" opacity="0.7" />

        {/* Rim light dots */}
        {Array.from({ length: 24 }).map((_, i) => {
          const p = polar(i * 15, RIM + 5);
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="2.5"
              fill={i % 2 === 0 ? '#facc15' : '#ffffff'}
              opacity={i % 2 === 0 ? 0.9 : 0.4}
              filter="url(#dotGlow)"
            />
          );
        })}

        {/* ── Segments ── */}
        {SEGMENTS.map((seg, i) => (
          <g key={i}>
            {/* Base fill */}
            <path d={slicePath(i)} fill={seg.color} />
            {/* Shine overlay */}
            <path d={slicePath(i)} fill="url(#shineGrad)" />
            {/* Rim highlight line */}
            {(() => {
              const s = polar(i * SEG_DEG, R);
              const e = polar((i + 1) * SEG_DEG, R);
              return (
                <path
                  d={`M ${s.x} ${s.y} A ${R} ${R} 0 0 1 ${e.x} ${e.y}`}
                  fill="none"
                  stroke={seg.rim}
                  strokeWidth="3"
                  opacity="0.5"
                />
              );
            })()}
            {/* Label */}
            <g transform={textTransform(i)}>
              {seg.label.map((line, li) => (
                <text
                  key={li}
                  x="0"
                  y={seg.label.length === 2 ? (li === 0 ? -24 : 24) : 0}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="36"
                  fontWeight="900"
                  fontFamily="'Nunito', sans-serif"
                  paintOrder="stroke"
                  stroke="rgba(0,0,0,0.55)"
                  strokeWidth="6"
                  strokeLinejoin="round"
                >
                  {line}
                </text>
              ))}
            </g>
          </g>
        ))}

        {/* Divider spokes */}
        {Array.from({ length: SEG_COUNT }).map((_, i) => {
          const p = polar(i * SEG_DEG, R);
          return (
            <line
              key={i}
              x1={CX} y1={CY}
              x2={p.x} y2={p.y}
              stroke="rgba(0,0,0,0.45)"
              strokeWidth="2"
            />
          );
        })}

        {/* ── Hub ── */}
        <circle cx={CX} cy={CY} r={40} fill="url(#hubGrad)" stroke="#92400e" strokeWidth="3" filter="url(#hubShadow)" />
        <circle cx={CX} cy={CY} r={33} fill="none" stroke="#fef9c3" strokeWidth="1.5" opacity="0.5" />
        <circle cx={CX} cy={CY} r={6} fill="#92400e" />
      </svg>
    </div>
  );
}
