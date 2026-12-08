import { marquee } from '../data/profile';

export default function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div aria-hidden className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-cream sm:py-5">
      <div className="flex w-max animate-marquee whitespace-nowrap font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
        {items.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 sm:px-8">{t}</span>
            <span className="text-ok">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
