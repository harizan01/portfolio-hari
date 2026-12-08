import { motion } from 'framer-motion';
import { Check, Play } from 'lucide-react';
import { stages, themes } from '../data/profile';
import { SectionHead } from './bits';

function Status({ status }) {
  if (status === 'running') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ok bg-ok px-2 py-0.5 font-mono text-[11px] font-bold text-ink">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
        </span>
        running
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border-2 border-current px-2 py-0.5 font-mono text-[11px] font-bold">
      <Check size={12} strokeWidth={3} aria-hidden /> passed
    </span>
  );
}

export default function Pipeline() {
  return (
    <section id="pipeline" data-stage-label="Pipeline" data-stage-color="#FFFFFF" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="how the story runs"
          dot="bg-tomato"
          title={
            <>
              Five stages, one <span className="accent">pipeline</span>
              <span className="text-tomato">.</span>
            </>
          }
          intro="Every job was a stage. Each one has its own colour — and the last one is still running."
        />
      </div>

      <div className="wrap mt-14">
        <div className="relative">
          <div aria-hidden className="absolute inset-x-0 top-1/2 hidden h-[3px] -translate-y-1/2 bg-ink lg:block" />
          <ol className="no-scrollbar relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 pt-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
            {stages.map((s, i) => {
              const t = themes[s.theme];
              const Icon = s.icon;
              return (
                <li key={s.id} className="w-[220px] shrink-0 snap-start lg:w-auto">
                  <motion.a
                    href={`#${s.id}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5 }}
                    className={`relative flex h-[310px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink p-5 shadow-hard ${t.panel}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="display text-[64px] !leading-none">{s.num}</span>
                      <Icon size={22} aria-hidden className="mt-2 shrink-0 opacity-80" />
                    </div>
                    <div>
                      <Status status={s.status} />
                      <p className="mt-3 min-h-[2.5em] font-display text-xl font-extrabold leading-tight tracking-tight">{s.short}</p>
                      <p className="mt-1 min-h-[2.8em] font-mono text-[11px] uppercase tracking-[0.14em] opacity-75">{s.period}</p>
                    </div>
                  </motion.a>
                </li>
              );
            })}
            <li className="w-[220px] shrink-0 snap-start lg:w-auto">
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: stages.length * 0.08, duration: 0.45 }}
                whileHover={{ y: -10 }}
                className="dot-grid relative flex h-[310px] flex-col justify-between rounded-3xl border-2 border-dashed border-ink bg-white p-5"
              >
                <span className="display text-[64px] !leading-none text-ink/25">06</span>
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full border-2 border-ink px-2 py-0.5 font-mono text-[11px] font-bold">
                    <Play size={11} strokeWidth={3} aria-hidden /> manual
                  </span>
                  <p className="mt-3 min-h-[2.5em] font-display text-xl font-extrabold leading-tight tracking-tight">Your team?</p>
                  <p className="mt-1 min-h-[2.8em] font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">awaiting approval →</p>
                </div>
              </motion.a>
            </li>
          </ol>
        </div>
        <p className="mt-2 text-center font-mono text-xs text-ink/50 lg:hidden">← swipe the pipeline →</p>
      </div>
    </section>
  );
}
