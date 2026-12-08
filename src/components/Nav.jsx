import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { person } from '../data/profile';

const links = [
  { href: '#work', label: 'Work' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#projects', label: 'Projects' },
  { href: '#toolbox', label: 'Toolbox' },
  { href: '#credentials', label: 'Certs' },
];

export function Logo({ href = '#top' }) {
  return (
    <a
      href={href}
      aria-label={`${person.name} — back to top`}
      className="inline-flex items-center rounded-xl border-2 border-ink bg-ink px-3 py-1.5 font-mono text-[13px] font-bold text-cream shadow-hard-sm"
    >
      <span className="text-ok">hari</span>
      <span className="text-cream/50">@</span>
      <span>prod</span>
      <span className="text-cream/50">:~$</span>
      <span aria-hidden className="ml-1 inline-block h-[14px] w-[7px] animate-blink bg-ok" />
    </a>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Logo />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="rounded-full px-3 py-1.5 text-[15px] font-medium text-ink/70 transition hover:bg-ink hover:text-cream">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={person.resume} download={person.resumeFile} className="btn-light hidden !px-4 !py-2 sm:inline-flex">
            <ArrowDownToLine size={16} aria-hidden /> Résumé
          </a>
          <a href="#contact" className="btn-dark !px-4 !py-2">
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-cream shadow-hard-sm lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t-2 border-ink bg-paper lg:hidden"
          >
            <ul className="wrap flex flex-col py-3">
              {[...links, { href: '#contact', label: 'Contact' }].map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-ink/10 py-3 font-display text-2xl font-extrabold tracking-tight"
                  >
                    <span>{l.label}</span>
                    <span className="font-mono text-xs font-medium text-ink/50">0{i + 1}</span>
                  </a>
                </li>
              ))}
              <li className="pt-4 sm:hidden">
                <a href={person.resume} download={person.resumeFile} className="btn-light w-full">
                  <ArrowDownToLine size={16} aria-hidden /> Download résumé
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
