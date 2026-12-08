import { motion } from 'framer-motion';
import { Check, GraduationCap } from 'lucide-react';
import { certs, education } from '../data/profile';
import { SectionHead } from './bits';

export default function Credentials() {
  return (
    <section id="credentials" data-stage-label="Certs" data-stage-color="#A8DBFF" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="signed & sealed"
          dot="bg-sky"
          title={
            <>
              Certified, <span className="accent">twice</span>.
            </>
          }
          intro="Both associate-level certs earned after the CloudThat programme — and used every day since."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {certs.map((c, i) => (
            <motion.article
              key={c.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="card-hard flex items-center gap-5 p-6"
            >
              <span className={`grid h-24 w-24 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-paper p-2 shadow-hard-sm ${c.tilt}`}>
                <img src={c.img} alt={`${c.issuer} badge`} className="h-full w-full object-contain" loading="lazy" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">{c.code}</p>
                <h3 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{c.name}</h3>
                <p className="mt-1 text-sm text-ink/65">{c.issuer}</p>
                <span className="mt-3 inline-flex items-center gap-1 rounded-full border-2 border-ink bg-mint px-2 py-0.5 font-mono text-[11px] font-bold">
                  <Check size={12} strokeWidth={3} aria-hidden /> earned
                </span>
              </div>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: 0.16 }}
            whileHover={{ y: -6 }}
            className="card-hard flex items-center gap-5 bg-sky p-6"
          >
            <span className="grid h-24 w-24 shrink-0 -rotate-3 place-items-center rounded-2xl border-2 border-ink bg-cream shadow-hard-sm">
              <GraduationCap size={40} aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/60">education · {education.period}</p>
              <h3 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{education.degree}</h3>
              <p className="mt-1 text-sm text-ink/70">{education.school}</p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
