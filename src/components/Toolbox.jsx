import { motion } from 'framer-motion';
import { skills } from '../data/profile';
import { SectionHead } from './bits';

export default function Toolbox() {
  return (
    <section id="toolbox" data-stage-label="Toolbox" data-stage-color="#FFE066" className="px-2 py-1.5 sm:px-4 sm:py-2">
      <div className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-butter sm:rounded-[40px]">
        <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
        <div className="wrap relative py-16 sm:py-24">
          <SectionHead
            eyebrow="what's in the bag"
            dot="bg-ink"
            title={
              <>
                The <span className="accent">toolbox</span>.
              </>
            }
            intro="Grouped the way I reach for them on a normal week."
          />

          <dl className="mt-12 border-t-2 border-ink">
            {skills.map((g, i) => (
              <motion.div
                key={g.group}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
                className="grid gap-3 border-b-2 border-ink py-5 md:grid-cols-[220px_1fr] md:gap-8"
              >
                <dt className="pt-1.5 font-mono text-xs font-bold uppercase tracking-[0.18em]">
                  {g.group}
                  {g.note && <span className="mt-1 block font-medium normal-case tracking-normal text-ink/60">{g.note}</span>}
                </dt>
                <dd className="flex flex-wrap content-start items-start gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-sm font-semibold shadow-hard-sm transition hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
