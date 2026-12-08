import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { stages, themes } from '../data/profile';
import { Title } from './bits';

const total = String(stages.length).padStart(2, '0');

function StageChip({ stage, t }) {
  const running = stage.status === 'running';
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border-2 border-ink px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] sm:text-xs ${t.chip}`}>
      <span className="relative flex h-2 w-2">
        {running && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-80" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${running ? 'bg-ok' : 'bg-current opacity-60'}`} />
      </span>
      stage {stage.num} / {total} · {stage.status}
    </span>
  );
}

function Meta({ stage, t }) {
  return (
    <p className={`mt-6 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[13px] sm:text-sm ${t.sub}`}>
      <span className="font-bold opacity-100">{stage.role}</span>
      {stage.orgUrl ? (
        <a href={stage.orgUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 underline decoration-2 underline-offset-4 hover:opacity-80">
          {stage.org} <ArrowUpRight size={14} aria-hidden />
        </a>
      ) : (
        <span>{stage.org}</span>
      )}
      <span>{stage.place}</span>
      <span>{stage.period}</span>
    </p>
  );
}

function BigNumber({ num, t, className = '' }) {
  return (
    <span
      aria-hidden
      className={`display outline-text pointer-events-none absolute select-none leading-none ${className}`}
      style={{ WebkitTextStrokeColor: t.outline }}
    >
      {num}
    </span>
  );
}

// Full-width panel for the main stages (03, 04, 05)
export function StagePanel({ stage }) {
  const t = themes[stage.theme];
  const odd = stage.highlights.length % 2 === 1;

  return (
    <section
      id={stage.id}
      data-stage-num={stage.num}
      data-stage-label={stage.short}
      data-stage-color={t.hex}
      className="px-2 py-1.5 sm:px-4 sm:py-2"
    >
      <div className={`relative overflow-hidden rounded-[28px] border-2 border-ink sm:rounded-[40px] ${t.panel}`}>
        <div aria-hidden className={`${t.grid} pointer-events-none absolute inset-0`} />
        <BigNumber num={stage.num} t={t} className="-bottom-[0.16em] -right-[0.03em] text-[clamp(200px,34vw,520px)]" />

        {stage.stickers && (
          <div aria-hidden className="pointer-events-none absolute right-10 top-12 hidden gap-3 xl:flex">
            {stage.stickers.map((Icon, i) => (
              <span
                key={i}
                style={{ animationDelay: `${i * 0.7}s` }}
                className={`grid h-16 w-16 animate-bob place-items-center rounded-2xl border-2 border-ink bg-cream text-ink shadow-hard ${
                  ['-rotate-6', 'rotate-3 mt-6', '-rotate-2'][i % 3]
                }`}
              >
                <Icon size={28} strokeWidth={2.2} />
              </span>
            ))}
          </div>
        )}

        <div className="wrap relative py-14 sm:py-20 lg:py-24">
          <StageChip stage={stage} t={t} />
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-6 max-w-4xl text-[clamp(46px,7.2vw,112px)]"
          >
            <Title parts={stage.title} />
          </motion.h2>
          <Meta stage={stage} t={t} />
          {stage.intro && <p className="mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl">{stage.intro}</p>}

          <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
            {stage.highlights.map((h, i) => (
              <motion.article
                key={h.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border-2 border-ink p-5 sm:p-6 ${t.card} ${odd && i === 0 ? 'md:col-span-2' : ''}`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink/55">{`// ${h.tag}`}</p>
                <h3 className={`mt-2 font-display font-extrabold leading-tight tracking-tight ${odd && i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                  {h.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/75 sm:text-base">{h.body}</p>
              </motion.article>
            ))}
          </div>

          {stage.tags && (
            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tools used">
              {stage.tags.map((tag) => (
                <li key={tag} className={`rounded-full border-2 px-3 py-1 font-mono text-xs font-medium ${t.tag}`}>
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

// Half-width cards for the early stages (01, 02)
export function StageCard({ stage }) {
  const t = themes[stage.theme];
  const Icon = stage.icon;
  return (
    <article
      id={stage.id}
      data-stage-num={stage.num}
      data-stage-label={stage.short}
      data-stage-color={t.hex}
      className={`relative overflow-hidden rounded-[28px] border-2 border-ink sm:rounded-[40px] ${t.panel}`}
    >
      <div aria-hidden className={`${t.grid} pointer-events-none absolute inset-0`} />
      <BigNumber num={stage.num} t={t} className="-bottom-[0.18em] -right-[0.03em] text-[clamp(160px,20vw,300px)]" />
      <div className="relative p-7 sm:p-10 lg:p-12">
        <div className="flex items-start justify-between gap-4">
          <StageChip stage={stage} t={t} />
          <span aria-hidden className="grid h-12 w-12 shrink-0 rotate-6 place-items-center rounded-xl border-2 border-ink bg-cream text-ink shadow-hard-sm">
            <Icon size={22} />
          </span>
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="display mt-6 text-[clamp(40px,4.6vw,68px)]"
        >
          <Title parts={stage.title} />
        </motion.h2>
        <Meta stage={stage} t={t} />
        <ul className="mt-7 space-y-3">
          {stage.points.map((p) => (
            <li key={p} className="flex gap-3 text-base leading-relaxed sm:text-[17px]">
              <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-current" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Stages() {
  const newestFirst = [...stages].reverse();
  const main = newestFirst.filter((s) => s.highlights);
  const early = newestFirst.filter((s) => !s.highlights);

  return (
    <div id="work">
      <div className="wrap py-8">
        <p className="font-mono text-sm text-ink/60">
          <span className="text-ok-deep">$</span> git log --oneline career <span className="text-ink/40"># newest first</span>
        </p>
      </div>
      {main.map((s) => (
        <StagePanel key={s.id} stage={s} />
      ))}
      <div className="grid gap-3 px-2 py-1.5 sm:gap-4 sm:px-4 sm:py-2 lg:grid-cols-2">
        {early.map((s) => (
          <StageCard key={s.id} stage={s} />
        ))}
      </div>
    </div>
  );
}
