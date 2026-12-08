import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { textOn } from '../lib/color';

// Floating "you are here" pill. Reads data-stage-* attributes from whichever section is mid-screen.
export default function StageIndicator() {
  const [cur, setCur] = useState({ num: '', label: '200 OK', color: '#1FC77E' });

  useEffect(() => {
    const els = document.querySelectorAll('[data-stage-label]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const d = e.target.dataset;
          setCur({ num: d.stageNum || '', label: d.stageLabel, color: d.stageColor || '#0E0E10' });
        });
      },
      { rootMargin: '-48% 0px -48% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed bottom-5 left-5 z-40 hidden md:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={cur.label}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-2 shadow-hard-sm"
          style={{ backgroundColor: cur.color, color: textOn(cur.color) }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
          </span>
          {cur.num && <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">stage {cur.num}</span>}
          <span className="font-display text-sm font-extrabold">{cur.label}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
