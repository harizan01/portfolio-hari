import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';

// Renders ['plain words', { em: 'accent' }, '.'] with the accent in italic serif.
export function Title({ parts }) {
  return parts.map((p, i) => {
    const space = i > 0 && !(typeof p === 'string' && /^[.,!?]/.test(p)) ? ' ' : '';
    return typeof p === 'string' ? (
      <span key={i}>
        {space}
        {p}
      </span>
    ) : (
      <span key={i}>
        {space}
        <span className="accent">{p.em}</span>
      </span>
    );
  });
}

export function Eyebrow({ children, dot = 'bg-ok', className = '' }) {
  return (
    <p className={`eyebrow ${className}`}>
      <span className={`inline-block h-2 w-2 rounded-full ${dot}`} />
      {children}
    </p>
  );
}

export function SectionHead({ eyebrow, title, intro, dot, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'grid items-end gap-6 lg:grid-cols-12'}>
      <div className={center ? '' : 'lg:col-span-7'}>
        <Eyebrow dot={dot}>{eyebrow}</Eyebrow>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="display mt-4 text-[clamp(44px,6.4vw,96px)]"
        >
          {title}
        </motion.h2>
      </div>
      {intro && (
        <p className={`text-lg leading-relaxed text-ink/70 ${center ? 'mx-auto mt-5 max-w-2xl' : 'lg:col-span-5 lg:pb-3'}`}>{intro}</p>
      )}
    </div>
  );
}

export function CountUp({ to, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const shown = useTransform(mv, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) {
      mv.set(to);
      return undefined;
    }
    const controls = animate(mv, to, { duration: 1.3, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, reduce, to, mv]);

  return (
    <span ref={ref} aria-label={`${prefix}${to}${suffix}`}>
      <span aria-hidden>
        {prefix}
        <motion.span>{shown}</motion.span>
        {suffix}
      </span>
    </span>
  );
}

export function Sticky({ children, color = 'bg-butter', rotate = 0, drag = false, constraints }) {
  return (
    <motion.div
      drag={drag}
      dragConstraints={constraints}
      dragElastic={0.12}
      dragMomentum={false}
      initial={{ rotate, opacity: 0, y: 20 }}
      animate={{ rotate, opacity: 1, y: 0 }}
      whileHover={drag ? { scale: 1.04, rotate: 0 } : undefined}
      whileDrag={{ scale: 1.08, rotate: 0, zIndex: 30, boxShadow: '0 14px 0 0 #0E0E10' }}
      className={`relative w-[150px] select-none border-2 border-ink p-4 pt-6 font-display text-[15px] font-bold leading-tight shadow-hard sm:w-[190px] sm:text-[17px] ${color} ${
        drag ? 'cursor-grab touch-none active:cursor-grabbing' : ''
      }`}
    >
      <span aria-hidden className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 border border-ink/15 bg-white/70" />
      {children}
    </motion.div>
  );
}
