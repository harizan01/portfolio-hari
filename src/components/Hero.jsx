import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownToLine, ArrowRight, Check } from 'lucide-react';
import { heroChips, heroHeaders, heroLabels, heroNotes, person } from '../data/profile';
import { useMediaQuery } from '../lib/useMediaQuery';
import { Sticky } from './bits';

const ease = [0.22, 1, 0.36, 1];

function Toast({ className, badge, who, when, children, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }}
      className={`absolute z-10 w-[250px] rounded-2xl border-2 border-ink bg-cream p-3 text-ink shadow-hard ${className}`}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-ok font-display text-sm font-extrabold">{badge}</span>
        <div className="min-w-0">
          <p className="text-sm leading-tight">
            <b className="font-display">{who}</b> <span className="text-xs text-ink/50">{when}</span>
          </p>
          <p className="mt-1 text-[13px] leading-snug text-ink/80">{children}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const area = useRef(null);
  const canDrag = useMediaQuery('(min-width: 768px) and (pointer: fine)');

  return (
    <section
      id="top"
      ref={area}
      data-stage-label="200 OK"
      data-stage-color="#1FC77E"
      className="relative overflow-hidden border-b-2 border-ink bg-ok pb-14 pt-28 sm:pt-32 lg:pb-16"
    >
      <div aria-hidden className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* left: who + what */}
        <div className="lg:col-span-7">
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.07 } } }}
            className="flex flex-wrap gap-2"
          >
            {heroChips.map((c) => (
              <motion.li
                key={c.text}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                className={`rounded-full border-2 border-ink px-3.5 py-1.5 font-display text-sm font-bold shadow-hard-sm sm:text-[15px] ${c.cls}`}
              >
                {c.text}
              </motion.li>
            ))}
            <motion.li variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
              <a
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border-2 border-ink bg-linkedin px-3.5 py-1.5 font-display text-sm font-bold text-white shadow-hard-sm transition hover:-translate-y-0.5 sm:text-[15px]"
              >
                LinkedIn ↗
              </a>
            </motion.li>
          </motion.ul>

          <h1 className="display mt-7 text-[clamp(84px,13vw,196px)] !leading-[0.86] font-black">
            <span className="sr-only">
              {person.name}, {person.role}.{' '}
            </span>
            <motion.span
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              200
            </motion.span>{' '}
            <motion.span
              aria-hidden
              className="accent inline-block pr-[0.04em]"
              initial={{ opacity: 0, y: 40, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease }}
            >
              OK
            </motion.span>
            <motion.span
              aria-hidden
              className="inline-block text-cream [-webkit-text-stroke:3px_#0E0E10]"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 12 }}
            >
              .
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/85 sm:text-xl"
          >
            I&apos;m <b>Hari</b>, a DevOps engineer who keeps production boring. I run infrastructure for{' '}
            <mark className="rounded-md bg-cream px-1.5 py-0.5 font-semibold text-ink">35+ client environments</mark> across AWS, Azure,
            Windows Server/IIS and a multi-tenant SaaS — migrations, backups, security, and the root cause behind the 2&nbsp;a.m. alert.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#contact" className="btn-dark group">
              Let&apos;s talk <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a href={person.resume} download={person.resumeFile} className="btn-light">
              <ArrowDownToLine size={18} aria-hidden /> Download résumé
            </a>
          </motion.div>
        </div>

        {/* right: the terminal that answers */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none lg:pl-6">
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="relative rounded-2xl border-2 border-ink bg-ink text-cream shadow-hard-lg"
          >
            <div className="flex items-center gap-2 border-b border-cream/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-tomato" />
              <span className="h-3 w-3 rounded-full bg-warn" />
              <span className="h-3 w-3 rounded-full bg-ok" />
              <span className="ml-2 truncate font-mono text-xs text-cream/50">hari — zsh — 80×24</span>
            </div>
            <div className="px-5 py-5 font-mono text-[13px] leading-6 sm:text-sm sm:leading-7">
              <p>
                <span className="text-ok">$</span> curl -sI <span className="hidden sm:inline">https://</span>
                {person.siteHost}
              </p>
              {heroHeaders.map((h, i) => (
                <motion.p key={h.v} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 + i * 0.16 }}>
                  {h.k ? (
                    <>
                      <span className="text-sky">{h.k}</span>: {h.v}
                    </>
                  ) : (
                    <span className="font-bold text-ok">{h.v}</span>
                  )}
                </motion.p>
              ))}
              <p className="mt-1">
                <span className="text-ok">$</span> <span aria-hidden className="inline-block h-4 w-2 translate-y-[3px] animate-blink bg-cream" />
              </p>
            </div>
          </motion.div>

          <Toast className="-left-4 -top-16 hidden sm:block lg:-left-10" badge="H" who="hari" when="just now" delay={1.6}>
            v2.0 → v3.0 cutover done. The rollback plan stayed in the drawer.
          </Toast>
          <Toast
            className="-bottom-20 -right-2 hidden sm:block lg:-right-6"
            badge={<Check size={16} strokeWidth={3} aria-hidden />}
            who="backup-job"
            when="every 5 h"
            delay={2.1}
          >
            13 tenant databases shipped off-site. Sizes verified ✓
          </Toast>

          {heroLabels.map((l) => (
            <span
              key={l.text}
              aria-hidden
              style={{ animationDelay: l.delay }}
              className={`absolute hidden animate-bob rounded-md border-2 border-ink px-2 py-1 font-mono text-xs font-bold shadow-hard-sm xl:inline-block ${l.cls} ${l.pos}`}
            >
              {l.text}
            </span>
          ))}
        </div>
      </div>

      {/* sticky notes; draggable on desktop */}
      <div className="wrap relative mt-24 sm:mt-28">
        <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6 lg:justify-between">
          {heroNotes.map((n) => (
            <Sticky key={n.text} color={n.color} rotate={n.rotate} drag={canDrag} constraints={area}>
              {n.text}
            </Sticky>
          ))}
        </div>
        {canDrag && <p className="mt-6 text-center font-mono text-xs text-ink/60">psst — the notes are draggable</p>}
      </div>
    </section>
  );
}
