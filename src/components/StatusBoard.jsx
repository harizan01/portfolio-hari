import { motion } from 'framer-motion';
import { stats } from '../data/profile';
import { sparkPath } from '../lib/color';
import { CountUp, SectionHead } from './bits';

const paths = stats.map((_, i) => sparkPath(i + 3));

export default function StatusBoard() {
  return (
    <section id="status" data-stage-label="Status board" data-stage-color="#A9F0C9" className="border-y-2 border-ink bg-white py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow={
            <>
              all systems operational
              <span className="relative ml-1 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
              </span>
            </>
          }
          dot="hidden"
          title={
            <>
              Uptime, in <span className="accent">numbers</span>.
            </>
          }
          intro="Real numbers from real production. Every panel maps to a line on my résumé — no vanity metrics."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.metric}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: (i % 4) * 0.07, duration: 0.45 }}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-2xl border-2 border-ink bg-paper p-5 shadow-hard"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-ink/60">
                <span className="truncate">{s.metric}</span>
                <span className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                  ok
                </span>
              </div>
              <p className="display mt-4 text-[56px] !leading-none">
                <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} />
              </p>
              <p className="mt-3 flex-1 text-[15px] leading-snug text-ink/75">{s.caption}</p>
              <svg viewBox="0 0 120 34" className="mt-4 h-9 w-full" preserveAspectRatio="none" aria-hidden>
                <path d={paths[i]} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
