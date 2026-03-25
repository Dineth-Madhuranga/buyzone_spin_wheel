import { useMemo } from 'react';

export default function StarField() {
  const stars = useMemo(() =>
    Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top:  `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 0.5,
      duration: `${Math.random() * 3 + 2}s`,
      delay:    `${Math.random() * 5}s`,
      gold: Math.random() > 0.85,
    })), []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: s.left,
            top:  s.top,
            width:  s.size + 'px',
            height: s.size + 'px',
            background: s.gold ? '#facc15' : 'white',
            animation: `twinkle ${s.duration} ease-in-out infinite alternate`,
            animationDelay: s.delay,
          }}
        />
      ))}
    </div>
  );
}
