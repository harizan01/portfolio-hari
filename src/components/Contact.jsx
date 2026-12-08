import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownToLine, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { person } from '../data/profile';
import { Eyebrow } from './bits';
import { Logo } from './Nav';

const YEAR = new Date().getFullYear();

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <>
      <section id="contact" data-stage-label="Contact" data-stage-color="#1FC77E" className="px-2 py-1.5 sm:px-4 sm:py-2">
        <div className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-ok sm:rounded-[40px]">
          <div aria-hidden className="dot-grid pointer-events-none absolute inset-0" />
          <span
            aria-hidden
            className="display outline-text pointer-events-none absolute -bottom-[0.2em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[clamp(160px,30vw,460px)] leading-none"
            style={{ WebkitTextStrokeColor: 'rgba(14,14,16,0.14)' }}
          >
            200 OK
          </span>

          <div className="wrap relative py-20 text-center sm:py-28">
            <Eyebrow dot="bg-ink" className="justify-center">
              paging hari
            </Eyebrow>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="display mx-auto mt-5 max-w-5xl text-[clamp(52px,9vw,148px)]"
            >
              Need it <span className="accent">up</span>?<br />
              Let&apos;s talk.
            </motion.h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/85 sm:text-xl">
              Open to DevOps, Cloud and SRE conversations — in Calicut, remote, or somewhere new.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`mailto:${person.email}`} className="btn-dark !px-5 !py-3.5 !text-[15px] sm:!px-7 sm:!text-xl">
                <Mail size={20} aria-hidden /> {person.email}
              </a>
              <button type="button" onClick={copy} className="btn-light !py-3.5" aria-live="polite">
                {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="btn-light !px-4 !py-2 !text-sm">
                <Linkedin size={16} aria-hidden /> LinkedIn
              </a>
              <a href={person.github} target="_blank" rel="noopener noreferrer" className="btn-light !px-4 !py-2 !text-sm">
                <Github size={16} aria-hidden /> GitHub
              </a>
              <a href={person.resume} download={person.resumeFile} className="btn-light !px-4 !py-2 !text-sm">
                <ArrowDownToLine size={16} aria-hidden /> Résumé (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="px-2 pb-2 pt-1.5 sm:px-4 sm:pb-4 sm:pt-2">
        <div className="rounded-[28px] border-2 border-ink bg-ink text-cream sm:rounded-[40px]">
          <div className="wrap flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
            <Logo />
            <p className="font-mono text-xs text-cream/60">
              © {YEAR} {person.name} · React + Tailwind · deployed on Vercel
            </p>
            <p className="flex items-center gap-2 font-mono text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
              </span>
              HTTP/1.1 200 OK
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
