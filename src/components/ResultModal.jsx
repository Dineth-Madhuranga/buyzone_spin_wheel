import { useEffect } from 'react';

export default function ResultModal({ result, onClose }) {
  const isWin = result?.isWin;

  // Close on Escape
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="modal-animate relative rounded-3xl p-8 text-center w-full max-w-sm overflow-hidden"
        style={{
          background: isWin
            ? 'linear-gradient(145deg, #052e16 0%, #064e3b 45%, #065f46 100%)'
            : 'linear-gradient(145deg, #3b0000 0%, #450a0a 45%, #7f1d1d 100%)',
          border: `2px solid ${isWin ? '#4ade80' : '#f87171'}`,
          boxShadow: isWin
            ? '0 0 80px rgba(74,222,128,0.35), 0 25px 60px rgba(0,0,0,0.6)'
            : '0 0 80px rgba(248,113,113,0.35), 0 25px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Decorative corner glow */}
        <div
          className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background: isWin
              ? 'radial-gradient(circle, rgba(74,222,128,0.25) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(248,113,113,0.25) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full pointer-events-none"
          style={{
            background: isWin
              ? 'radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(239,68,68,0.15) 0%, transparent 70%)',
          }}
        />

        {/* Icon */}
        <div className="text-7xl mb-4 relative z-10" style={{ lineHeight: 1 }}>
          {isWin ? '🎉' : '☹️'}
        </div>

        {/* Headline */}
        <h2
          className="text-4xl font-black mb-3 relative z-10"
          style={{
            fontFamily: "'Bungee', cursive",
            color: isWin ? '#4ade80' : '#f87171',
            textShadow: isWin
              ? '0 0 30px rgba(74,222,128,0.6)'
              : '0 0 30px rgba(248,113,113,0.6)',
          }}
        >
          {isWin ? 'YOU WON!' : 'NEXT TIME!'}
        </h2>

        {/* Body */}
        <p
          className="text-white/80 text-base mb-6 leading-relaxed relative z-10 font-semibold"
          style={{ fontFamily: "'Nunito', sans-serif" }}
        >
          {isWin
            ? '🛍️ Congratulations! You\'ve bagged an exclusive BuyZone reward. Claim it before it expires!'
            : '💪 So close!'}
        </p>

        {/* Divider */}
        <div
          className="w-full h-px mb-6 relative z-10"
          style={{ background: isWin ? 'rgba(74,222,128,0.25)' : 'rgba(248,113,113,0.25)' }}
        />

        {/* CTA Button */}
        {isWin && (
          <button
            onClick={onClose}
            className="relative z-10 w-full py-4 rounded-2xl font-black text-lg tracking-wide transition-all duration-150 active:scale-95"
            style={{
              fontFamily: "'Nunito', sans-serif",
              background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
              color: 'white',
              boxShadow: '0 4px 24px rgba(34,197,94,0.5), inset 0 1px 0 rgba(255,255,255,0.2)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            🎁 Claim My Prize
          </button>
        )}

        {/* Dismiss hint */}
        <p className="text-white/25 text-xs mt-3 relative z-10">
          Press Esc or tap outside to close
        </p>
      </div>
    </div>
  );
}
