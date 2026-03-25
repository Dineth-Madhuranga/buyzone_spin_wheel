const LS_KEY = 'buyzone_spin_analytics_v1';

export function loadAnalytics() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return { spins: 0, wins: 0, losses: 0, history: [] };
    return JSON.parse(raw);
  } catch {
    return { spins: 0, wins: 0, losses: 0, history: [] };
  }
}

export function saveAnalytics(data) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch {
    // silently fail if storage is unavailable
  }
}

export function resetAnalytics() {
  const fresh = { spins: 0, wins: 0, losses: 0, history: [] };
  saveAnalytics(fresh);
  return fresh;
}

export function recordSpin(analytics, isWin) {
  const entry = { ts: Date.now(), win: isWin };
  const updated = {
    spins: analytics.spins + 1,
    wins: analytics.wins + (isWin ? 1 : 0),
    losses: analytics.losses + (isWin ? 0 : 1),
    history: [...(analytics.history || []).slice(-99), entry], // keep last 100
  };
  saveAnalytics(updated);
  return updated;
}
