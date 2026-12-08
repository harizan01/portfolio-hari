import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/profile';
import { SectionHead } from './bits';

function Terminal({ lines }) {
  return (
    <div className="space-y-0.5">
      {lines.map(([mark, text]) => (
        <p key={text}>
          <span className={mark === '$' ? 'text-ok' : mark === '✓' ? 'text-ok' : 'text-sky'}>{mark}</span> {text}
        </p>
      ))}
    </div>
  );
}

function Flow({ steps }) {
  return (
    <div className="flex h-full flex-wrap content-center items-center gap-x-2 gap-y-3">
      {steps.map((s, i) => (
        <Fragment key={s}>
          {i > 0 && (
            <span aria-hidden className="text-ok">
              →
            </span>
          )}
          <span className="rounded-lg border border-cream/30 bg-cream/5 px-2.5 py-1.5">{s}</span>
        </Fragment>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" data-stage-label="Side quests" data-stage-color="#D4C6FF" className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="off the clock"
          dot="bg-lilac"
          title={
            <>
              Side <span className="accent">quests</span>.
            </>
          }
          intro="Labs and tools I built to learn something properly — or so I'd never type the same thing twice."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 2) * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="card-hard flex flex-col overflow-hidden"
            >
              <div className={`flex items-center gap-2 border-b-2 border-ink px-4 py-2.5 ${p.bar}`}>
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-cream" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-cream" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-cream" />
                <span className="ml-2 truncate font-mono text-xs font-bold">{p.path}</span>
              </div>
              <div aria-hidden className="min-h-[180px] bg-ink p-5 font-mono text-[13px] leading-6 text-cream">
                {p.term ? <Terminal lines={p.term} /> : <Flow steps={p.flow} />}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold leading-tight tracking-tight">{p.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink/75">{p.blurb}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <ul className="flex flex-wrap gap-2" aria-label="Tech">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full border-2 border-ink/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink/70">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {p.link && (
                    <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn-dark !px-4 !py-2 !text-sm">
                      {p.link.label} <ArrowUpRight size={16} aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
