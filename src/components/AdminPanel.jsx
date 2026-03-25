import { useState } from 'react';

function StatCard({ icon, label, value, color, subtext }) {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col items-center text-center"
      style={{
        background: 'rgba(15,23,42,0.8)',
        border: `1px solid ${color}33`,
        boxShadow: `0 0 20px ${color}11`,
      }}
    >
      <span className="text-2xl mb-1">{icon}</span>
      <span
        className="text-3xl font-black mb-0.5"
        style={{ fontFamily: "'Bungee', cursive", color }}
      >
        {value}
      </span>
      <span className="text-xs font-bold text-white/50 uppercase tracking-wider">{label}</span>
      {subtext && <span className="text-xs mt-1" style={{ color }}>{subtext}</span>}
    </div>
  );
}

export default function AdminPanel({ analytics, onReset }) {
  const [confirmReset, setConfirmReset] = useState(false);
  const winRate  = analytics.spins > 0 ? ((analytics.wins  / analytics.spins) * 100).toFixed(1) : '—';
  const lossRate = analytics.spins > 0 ? ((analytics.losses / analytics.spins) * 100).toFixed(1) : '—';

  // Recent history mini-chart (last 20 spins)
  const recent = (analytics.history || []).slice(-20);

  return (
    <div
      className="slide-down w-full rounded-3xl p-6 mt-6"
      style={{
        background: 'linear-gradient(145deg, rgba(10,10,30,0.98) 0%, rgba(20,20,60,0.98) 100%)',
        border: '1px solid rgba(99,102,241,0.35)',
        boxShadow: '0 0 50px rgba(99,102,241,0.12), 0 20px 60px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
            style={{ background: 'rgba(99,102,241,0.2)', border: '1px solid rgba(99,102,241,0.4)' }}
          >
            🔒
          </div>
          <div>
            <h3
              className="font-black text-indigo-300 text-base leading-none"
              style={{ fontFamily: "'Nunito', sans-serif" }}
            >
              Admin Analytics
            </h3>
            <p className="text-indigo-500/60 text-xs mt-0.5">Private · BuyZone Internal</p>
          </div>
        </div>
        <span
          className="text-xs font-bold px-2 py-1 rounded-full"
          style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}
        >
          LIVE
        </span>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard icon="🎡" label="Total Spins"  value={analytics.spins}   color="#818cf8" />
        <StatCard icon="✅" label="Total Wins"   value={analytics.wins}    color="#4ade80" subtext={analytics.spins > 0 ? `${winRate}%` : null} />
        <StatCard icon="❌" label="Total Losses" value={analytics.losses}  color="#f87171" subtext={analytics.spins > 0 ? `${lossRate}%` : null} />
      </div>

      {/* Mini history strip */}
      {recent.length > 0 && (
        <div className="mb-5">
          <p className="text-white/30 text-xs mb-2 uppercase tracking-widest font-bold">Last {recent.length} spins</p>
          <div className="flex gap-1 flex-wrap">
            {recent.map((entry, i) => (
              <div
                key={i}
                title={entry.win ? 'Win' : 'Loss'}
                className="rounded"
                style={{
                  width: '14px',
                  height: '14px',
                  background: entry.win ? '#22c55e' : '#ef4444',
                  opacity: 0.7 + (i / recent.length) * 0.3,
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Win rate bar */}
      {analytics.spins > 0 && (
        <div className="mb-5">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-green-400 font-bold">Win {winRate}%</span>
            <span className="text-red-400 font-bold">Loss {lossRate}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(239,68,68,0.3)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${winRate}%`,
                background: 'linear-gradient(90deg, #22c55e, #4ade80)',
                boxShadow: '0 0 8px rgba(74,222,128,0.6)',
              }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(99,102,241,0.15)' }}>
        <p className="text-white/20 text-xs">
          Stored in <code className="text-indigo-400/60">localStorage</code>
        </p>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="text-xs text-red-500/50 hover:text-red-400 transition-colors underline"
          >
            Reset All Data
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">Sure?</span>
            <button
              onClick={() => { onReset(); setConfirmReset(false); }}
              className="text-xs text-red-400 font-bold hover:text-red-300 transition-colors"
            >
              Yes, Reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="text-xs text-white/40 hover:text-white/60 transition-colors"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
