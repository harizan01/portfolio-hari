import { motion } from 'framer-motion';
import { aboutFacts, certs, person } from '../data/profile';
import { Eyebrow } from './bits';

export default function About() {
  return (
    <section id="about" data-stage-label="Hello" data-stage-color="#FFE066" className="py-20 sm:py-28">
      <div className="wrap grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px]">
          <motion.div
            initial={{ opacity: 0, y: 24, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[32px] border-2 border-ink bg-butter shadow-hard-lg"
          >
            <div aria-hidden className="dot-grid absolute inset-0" />
            <span
              aria-hidden
              className="display outline-text absolute -left-2 top-2 select-none text-[180px] leading-none"
              style={{ WebkitTextStrokeColor: 'rgba(14,14,16,0.22)' }}
            >
              hi
            </span>
            <img
              src="/profile.webp"
              alt={`Portrait of ${person.name}`}
              width="571"
              height="1024"
              loading="lazy"
              className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2"
            />
          </motion.div>

          {certs.map((c, i) => (
            <motion.div
              key={c.code}
              initial={{ scale: 0, rotate: 0 }}
              whileInView={{ scale: 1, rotate: i === 0 ? 10 : -12 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 300, damping: 14 }}
              className={`absolute grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-white p-2 shadow-hard sm:h-24 sm:w-24 ${
                i === 0 ? '-right-4 top-8 sm:-right-8' : '-left-4 bottom-20 sm:-left-8'
              }`}
            >
              <img src={c.img} alt={`${c.issuer} ${c.name} badge`} className="h-full w-full object-contain" loading="lazy" />
            </motion.div>
          ))}

          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-ink px-4 py-1.5 font-mono text-xs text-cream shadow-hard-sm">
            hari · calicut, IN
          </span>
        </div>

        <div className="lg:col-span-7">
          <Eyebrow dot="bg-butter">hello, world</Eyebrow>
          <h2 className="display mt-4 text-[clamp(52px,7vw,104px)]">
            Hi, I&apos;m <span className="accent">Hari</span>.
          </h2>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-ink/80">
            <p>
              I&apos;m a DevOps engineer with 2+ years in production IT. Right now I run the infrastructure behind{' '}
              <b className="text-ink">StimesERP</b> — 35+ client environments, each with 20+ .NET services, spread across AWS, Azure,
              client-owned Windows servers and a multi-tenant SaaS.
            </p>
            <p>
              Before that I built and ran <b className="text-ink">tbo365 Cloud</b>, a self-hosted PaaS for 50+ production systems at 30% lower
              cost, and set up a company&apos;s AWS and Microsoft 365 from scratch in Abu Dhabi. I&apos;m as comfortable in systemd as in IIS, I
              write the runbook before the fix, and I measure a good week in quiet nights.
            </p>
          </div>

          <dl className="mt-9 grid gap-3 sm:grid-cols-2">
            {aboutFacts.map((f, i) => (
              <motion.div
                key={f.k}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border-2 border-ink bg-white px-4 py-3 shadow-hard-sm"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">{f.k}</dt>
                <dd className="mt-1 font-display text-[17px] font-bold">{f.v}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
