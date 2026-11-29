import Image from 'next/image';
import Link from 'next/link';

const facts = [
  { value: '47%', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Health_Clinic_%285577347856%29.jpg/960px-Health_Clinic_%285577347856%29.jpg', credit: 'Photo: Ben Edwards / USAID', imageSource: 'https://commons.wikimedia.org/wiki/File:Health_Clinic_(5577347856).jpg', label: 'The global diagnostic gap', text: 'An estimated 47% of people worldwide have little or no access to safe, affordable, quality-assured diagnostic services.', source: 'WHO · Global Diagnostics Coalition', href: 'https://www.who.int/initiatives/global-diagnostics-coalition' },
  { value: '8.8m', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/US_Navy_030905-N-5956C-001_Medical_Laboratory_Technician_Erin_Rotter%2C_takes_manual_differentials_of_blood_samples.jpg/960px-US_Navy_030905-N-5956C-001_Medical_Laboratory_Technician_Erin_Rotter%2C_takes_manual_differentials_of_blood_samples.jpg', credit: 'Photo: Alysha Chavez / U.S. Navy', imageSource: 'https://commons.wikimedia.org/wiki/File:US_Navy_030905-N-5956C-001_Medical_Laboratory_Technician_Erin_Rotter,_takes_manual_differentials_of_blood_samples.jpg', label: 'Hepatitis C in Pakistan', text: 'WHO estimated 8.8 million people in Pakistan were living with chronic hepatitis C in 2022.', source: 'WHO · Global hepatitis report 2024', href: 'https://iris.who.int/bitstream/handle/10665/376461/9789240091672-eng.pdf?sequence=1' },
  { value: '59%', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/USAID_Partners_with_the_Bandung_Public_Health_Laboratory_%286797012136%29.jpg/960px-USAID_Partners_with_the_Bandung_Public_Health_Laboratory_%286797012136%29.jpg', credit: 'Photo: USAID Indonesia', imageSource: 'https://commons.wikimedia.org/wiki/File:USAID_Partners_with_the_Bandung_Public_Health_Laboratory_(6797012136).jpg', label: 'Rapid testing for TB', text: 'Of people newly diagnosed with TB globally in 2025, 59% were initially tested with a rapid test.', source: 'WHO · Global tuberculosis report 2026', href: 'https://cdn.who.int/media/docs/default-source/hq-tuberculosis/top-findings-and-messages_english.pdf' },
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
            <article key={fact.value} style={{ '--memory-index': index }} className="memory-cue group flex flex-col rounded-2xl border border-[#d5e7ed] bg-white p-6 shadow-[0_10px_35px_rgba(0,32,91,0.04)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none md:p-7">
              <div className="relative mb-3 h-40 overflow-hidden rounded-xl sm:h-44" aria-hidden="true" style={{ maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)' }}>
                <Image src={fact.image} alt="" fill unoptimized sizes="(min-width: 768px) 30vw, 90vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" />
              </div>
              <a href={fact.imageSource} target="_blank" rel="noopener noreferrer" className="mb-4 text-xs text-slate-600 underline underline-offset-2">{fact.credit}</a>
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
