import { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';

import WheelSVG from './components/WheelSVG';
import ResultModal from './components/ResultModal';
import AdminPanel from './components/AdminPanel';
import StarField from './components/StarField';

import { determineOutcome, computeNewRotation } from './utils/probability';
import { loadAnalytics, recordSpin, resetAnalytics } from './utils/analytics';

const SPIN_DURATION_MS = 5100; // matches CSS transition (5s) + buffer

function fireConfetti() {
  const opts = {
    particleCount: 100,
    spread: 85,
    colors: ['#facc15', '#22c55e', '#ffffff', '#4ade80', '#fbbf24'],
  };
  confetti({ ...opts, origin: { y: 0.6 } });
  setTimeout(() => confetti({ ...opts, origin: { y: 0.55, x: 0.15 }, particleCount: 60 }), 300);
  setTimeout(() => confetti({ ...opts, origin: { y: 0.55, x: 0.85 }, particleCount: 60 }), 500);
  setTimeout(() => confetti({ ...opts, origin: { y: 0.5 }, particleCount: 80, spread: 120 }), 800);
}

export default function App() {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);   // { isWin, segIdx }
  const [showModal, setShowModal] = useState(false);
  const [analytics, setAnalytics] = useState(() => loadAnalytics());
  const [showAdmin, setShowAdmin] = useState(false);
  const [lastResult, setLastResult] = useState(null); // persists after modal close

  const currentRotation = useRef(0);

  // ── Keyboard shortcut: Shift + A → toggle admin ──────────────────────────
  useEffect(() => {
    function onKey(e) {
      if (e.shiftKey && e.key === 'A') {
        setShowAdmin(v => !v);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ── Spin handler ──────────────────────────────────────────────────────────
  const handleSpin = useCallback(() => {
    if (spinning) return;

    // 1. Determine outcome via probability engine
    const outcome = determineOutcome();

    // 2. Compute cumulative rotation
    const extraSpins = 6 + Math.floor(Math.random() * 3); // 6–8 full rotations
    const newRotation = computeNewRotation(
      currentRotation.current,
      outcome.targetAngleDeg,
      extraSpins
    );

    // 3. Update state → triggers CSS transition
    setSpinning(true);
    setRotation(newRotation);
    currentRotation.current = newRotation;

    // 4. After animation ends, show result
    setTimeout(() => {
      // Record analytics
      const updated = recordSpin(analytics, outcome.isWin);
      setAnalytics(updated);

      setResult(outcome);
      setLastResult(outcome);
      setSpinning(false);
      setShowModal(true);

      if (outcome.isWin) {
        fireConfetti();
      }
    }, SPIN_DURATION_MS);
  }, [spinning, analytics]);

  function handleCloseModal() {
    setShowModal(false);
    setResult(null);
  }

  function handleResetAnalytics() {
    setAnalytics(resetAnalytics());
  }

  return (
    <>
      {/* Background */}
      <div
        className="fixed inset-0"
        style={{
          background: 'radial-gradient(circle at 15% 50%, rgba(200, 0, 100, 0.4), transparent 50%), radial-gradient(circle at 85% 30%, rgba(100, 0, 150, 0.5), transparent 50%), linear-gradient(135deg, #2a0028 0%, #76004b 50%, #1e002b 100%)',
          zIndex: 0,
        }}
      />
      <StarField />

      {/* ── Page ── */}
      <div
        className="relative z-10 min-h-screen w-full flex flex-col md:flex-row items-center justify-center px-4 md:px-12 py-8 pb-16 max-w-[1600px] mx-auto gap-8"
        style={{ fontFamily: "'Nunito', sans-serif" }}
      >

        {/* ── Header Logo (Absolute Top Left) ── */}
        <div className="absolute top-6 left-4 md:top-8 md:left-6 z-50">
          <img
            src="https://i.postimg.cc/BnhzQbLF/IMG-20260324-WA0015ee-removebg-preview.png"
            alt="Site Logo"
            className="w-48 sm:w-64 md:w-80 object-contain drop-shadow-lg"
          />
        </div>

        {/* ── LEFT COLUMN (1/3) ── */}
        <div className="w-full md:w-1/3 flex flex-col items-center md:items-start justify-center text-center md:text-left mt-32 md:mt-0">
          {/* ── Hero title ── */}
          <div className="mb-6 w-full">
            <h1
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-black leading-none"
              style={{
                fontFamily: "'Bungee', cursive",
                color: 'white',
                textShadow: '0 4px 24px rgba(0,0,0,0.6)',
              }}
            >
              SPIN
              <br className="hidden md:block" />
              <span style={{ color: '#facc15', textShadow: '0 0 30px rgba(250,204,21,0.6)' }}> &amp; </span>
              <br className="hidden md:block" />
              WIN
            </h1>
          </div>
        </div>

        {/* ── RIGHT COLUMN (2/3) ── */}
        <div className="w-full md:w-2/3 flex flex-col items-center justify-center relative">

          {/* ── Wheel area ── */}
          <div
            className="relative flex flex-col items-center justify-center mx-auto mb-6 w-full max-w-[850px] aspect-square"
          >
            {/* Glow ring behind wheel */}
            <div
              className="glow-pulse absolute rounded-full pointer-events-none"
              style={{
                width: '105%',
                height: '105%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(250,204,21,0.08) 0%, transparent 70%)',
                zIndex: 0,
              }}
            />

            {/* Pointer */}
            <div
              className="pointer-bounce absolute z-20"
              style={{
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 0,
                height: 0,
                borderLeft: '40px solid transparent',
                borderRight: '40px solid transparent',
                borderTop: '92px solid #facc15',
                filter: 'drop-shadow(0 3px 10px rgba(250,204,21,0.9))',
              }}
            />

            {/* Wheel */}
            <div className="relative z-10">
              <WheelSVG rotation={rotation} spinning={spinning} />
            </div>

            {/* Spin button (centered over hub) */}
            <button
              className="spin-btn absolute z-30 rounded-full font-black transition-all duration-150"
              onClick={handleSpin}
              disabled={spinning}
              aria-label="Spin the wheel"
              style={{
                width: '150px',
                height: '150px',
                fontFamily: "'Bungee', cursive",
                fontSize: '24px',
                letterSpacing: '0.04em',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: spinning
                  ? 'linear-gradient(135deg, #374151, #4b5563)'
                  : 'linear-gradient(135deg, #facc15 0%, #f59e0b 50%, #d97706 100%)',
                color: spinning ? '#6b7280' : '#1e1b4b',
                border: `6px solid ${spinning ? '#4b5563' : '#92400e'}`,
                boxShadow: spinning
                  ? 'none'
                  : '0 4px 24px rgba(250,204,21,0.55), inset 0 1px 0 rgba(255,255,255,0.35)',
                cursor: spinning ? 'not-allowed' : 'pointer',
              }}
            >
              {spinning ? '···' : 'SPIN!'}
            </button>
          </div>



          {/* ── Hidden admin trigger ── */}
          <button
            onClick={() => setShowAdmin(v => !v)}
            className="opacity-5 hover:opacity-10 transition-opacity text-white text-xs mt-4"
            style={{ fontFamily: 'monospace', cursor: 'default' }}
            tabIndex={-1}
            aria-hidden="true"
          >
            ·
          </button>

          {/* ── Admin Panel ── */}
          {showAdmin && (
            <div className="w-full max-w-xs mt-4">
              <AdminPanel analytics={analytics} onReset={handleResetAnalytics} />
              <p className="text-white/15 text-xs text-center mt-3">
                Press <kbd className="bg-white/10 px-1.5 py-0.5 rounded text-white/30">Shift + A</kbd> to hide
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Result Modal ── */}
      {showModal && result && (
        <ResultModal result={result} onClose={handleCloseModal} />
      )}
    </>
  );
}
