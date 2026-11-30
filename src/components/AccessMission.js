import Image from 'next/image';
import Link from 'next/link';

// Unsplash: unsplash.com/photos/a-scientist-uses-a-pipette-in-a-laboratory-UkR7Q5ngA2M
// Pexels: pexels.com/photo/scientist-in-laboratory-3912481/
const facts = [
  { value: '47%', image: 'https://images.unsplash.com/photo-1748261348346-9ef0f83b9ab3?auto=format&fit=crop&w=1200&q=80', label: 'The global diagnostic gap', text: 'An estimated 47% of people worldwide have little or no access to safe, affordable, quality-assured diagnostic services.', source: 'WHO · Global Diagnostics Coalition', href: 'https://www.who.int/initiatives/global-diagnostics-coalition' },
  { value: '8.8m', image: 'https://images.pexels.com/photos/3912481/pexels-photo-3912481.jpeg?auto=compress&fit=crop&w=1200&q=80', label: 'Hepatitis C in Pakistan', text: 'WHO estimated 8.8 million people in Pakistan were living with chronic hepatitis C in 2022.', source: 'WHO · Global hepatitis report 2024', href: 'https://iris.who.int/bitstream/handle/10665/376461/9789240091672-eng.pdf?sequence=1' },
  { value: '59%', image: 'https://images.pexels.com/photos/4033020/pexels-photo-4033020.jpeg?auto=compress&fit=crop&w=1200&q=80', label: 'Rapid testing for TB', text: 'Of people newly diagnosed with TB globally in 2025, 59% were initially tested with a rapid test.', source: 'WHO · Global tuberculosis report 2026', href: 'https://cdn.who.int/media/docs/default-source/hq-tuberculosis/top-findings-and-messages_english.pdf' },
];

export default function AccessMission() {
  return (
    <section aria-labelledby="access-heading" className="overflow-hidden bg-[#eef7f9] px-5 py-16 sm:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-cyandark">Why access matters</p>
            <h2 id="access-heading" className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-navy md:text-5xl">Better access starts with a better path to testing.</h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 md:text-lg">Our vision is a future where no one goes without a laboratory test they need. We work with laboratories towards more affordable testing and are exploring point-of-care solutions that could bring testing closer to people.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {facts.map((fact, index) => (
            <article key={fact.value} style={{ '--memory-index': index }} className="memory-cue group relative isolate flex min-h-72 flex-col overflow-hidden rounded-2xl border border-[#d5e7ed] bg-white p-6 shadow-[0_10px_35px_rgba(0,32,91,0.04)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none md:p-7">
              <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                <Image src={fact.image} alt="" fill unoptimized sizes="(min-width: 768px) 30vw, 90vw" className="object-cover opacity-30" />
              </div>
              <p className="text-5xl font-extrabold tracking-tight text-cyandark md:text-6xl">{fact.value}</p>
              <h3 className="mt-5 text-lg font-bold text-navy">{fact.label}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{fact.text}</p>
              <a href={fact.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-cyandark underline decoration-cyandark/40 underline-offset-4 hover:text-navy">{fact.source} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy px-6 py-6 text-white md:px-8">
          <p className="max-w-3xl text-sm leading-relaxed text-slate-100"><strong className="text-white">Why PCR matters:</strong> After a positive hepatitis C antibody test, an HCV RNA test can show whether infection is currently present and help guide care. <a href="https://www.who.int/news-room/fact-sheets/detail/hepatitis-c" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">WHO guidance ↗</a></p>
          <Link href="/about#our-mission" className="inline-flex min-h-11 items-center gap-2 font-semibold text-sky-200 hover:text-white">Our mission <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
