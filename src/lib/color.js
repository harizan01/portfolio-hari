// Pick ink or cream text for a background colour.
export function textOn(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.32 ? '#0E0E10' : '#FFF8EC';
}

// Deterministic wiggly line for the status-board panels (no randomness at render time).
export function sparkPath(seed, n = 24, w = 120, h = 34) {
  let x = seed * 7919;
  const pts = [];
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280;
    const r = x / 233280;
    const y = h * 0.2 + r * h * 0.45 + Math.sin(i / 2.2 + seed) * h * 0.15 + (i / n) * -h * 0.12;
    pts.push(`${((i * w) / (n - 1)).toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}
