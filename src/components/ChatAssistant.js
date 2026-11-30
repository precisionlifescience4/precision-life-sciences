'use client';
import { recordEvent } from '@/lib/analytics';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const QUICK_LINKS = [
  ['Request a sample kit', '/request-sample'],
  ['Sample transport', '/sample-transport'],
  ['Contact the team', '/contact'],
];

const GUIDE_STEPS = {
  start: {
    prompt: 'What are you looking for?',
    choices: [
      { label: 'A PCR kit or panel', detail: 'Choose by disease area, care setting or species', next: 'kits' },
      { label: 'An extraction kit', detail: 'Explore DNA and RNA preparation kits', href: '/extraction-kits', action: 'Explore extraction kits' },
      { label: 'A laboratory service', detail: 'Plan sequencing, design, cloning or sample-preparation work', next: 'services' },
    ],
  },
  kits: {
    prompt: 'Which disease area or workflow is closest to your need?',
    choices: [
      { label: 'Human infectious disease', detail: 'Routine, chronic and community infection research', next: 'human' },
      { label: 'Acute care or ICU', detail: 'Respiratory, arboviral, haemorrhagic-fever and emergency-panel pathways', next: 'acute' },
      { label: 'Gastrointestinal or enteric disease', detail: 'Bacterial, parasitic and food-borne target kits', href: '/services?area=gastro#janzy-kits', action: 'Explore gastro and enteric kits' },
      { label: 'Livestock or ruminant health', detail: 'Veterinary and ruminant molecular detection kits', href: '/services?area=livestock#janzy-kits', action: 'Explore livestock kits' },
      { label: 'Haematology or oncology', detail: 'Myeloid molecular-haematology assay concepts', href: '/services#myeloid', action: 'Explore myeloid pipeline' },
    ],
  },
  human: {
    prompt: 'Which human-health pathway is most relevant?',
    choices: [
      { label: 'Hepatitis or HIV', detail: 'HBV, HCV and HIV research assays', next: 'chronic' },
      { label: 'Acute, emergency or respiratory disease', detail: 'Influenza, dengue, CCHF, respiratory and meningitis pathways', next: 'acute' },
      { label: 'Other human infectious targets', detail: 'Authorised partner PCR kits across further human-health targets', href: '/services?area=human#janzy-kits', action: 'Explore human-health kits' },
    ],
  },
  chronic: {
    prompt: 'Which assay are you looking for?',
    choices: [
      { label: 'Hepatitis B virus', href: '/assays/hbv', action: 'View HBV assay' },
      { label: 'Hepatitis C virus', href: '/assays/hcv', action: 'View HCV assay' },
      { label: 'Human immunodeficiency virus', href: '/assays/hiv', action: 'View HIV assay' },
    ],
  },
  acute: {
    prompt: 'Which acute-care or emergency pathway is closest to your need?',
    choices: [
      { label: 'Dengue or chikungunya', href: '/assays/dengue-chikungunya', action: 'View Dengue / Chikungunya assay' },
      { label: 'Influenza A / B or CCHF', href: '/services#infectious', action: 'Explore infectious-disease assays' },
      { label: 'Respiratory or meningitis research panel', href: '/services#emergency-panels', action: 'Explore emergency panels' },
      { label: 'Other acute human-health targets', href: '/services?area=human#janzy-kits', action: 'Explore human-health kits' },
    ],
  },
  services: {
    prompt: 'Which laboratory service do you need?',
    choices: [
      { label: 'NGS or Sanger sequencing', detail: 'Sequence planning and research workflows', href: '/molecular-services', action: 'Explore sequencing services' },
      { label: 'Primer, probe design or synthesis', detail: 'Design support and oligonucleotide sourcing', href: '/molecular-services/primer-design', action: 'Explore primer design' },
      { label: 'Cloning or molecular biology', detail: 'Construct planning and molecular workflow support', href: '/molecular-services/cloning-constructs', action: 'Explore cloning services' },
      { label: 'PCR cleanup or sample preparation', detail: 'Prepare, clean up or assess nucleic-acid material', href: '/molecular-services/pcr-cleanup', action: 'Explore PCR cleanup' },
      { label: 'Biobanking or storage', detail: 'Plan research sample storage and management', href: '/molecular-services/biobanking-storage', action: 'Explore biobanking' },
    ],
  },
};

function GuidedFinder({ step, onChoose, onStartOver, onComplete }) {
  const current = GUIDE_STEPS[step];
  return (
    <section aria-label="Guided PLS finder" className="mt-5 rounded-xl border border-cyan/25 bg-cyan/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-cyandark">Guided finder</p><h3 className="mt-1 text-base font-bold text-navy">{current.prompt}</h3></div>
        {step !== 'start' && <button type="button" onClick={onStartOver} className="min-h-9 shrink-0 text-xs font-semibold text-cyandark underline underline-offset-4">Start over</button>}
      </div>
      <div className="mt-4 space-y-2">
        {current.choices.map(choice => choice.href ? (
          <Link key={choice.label} href={choice.href} onClick={() => onComplete(choice.href)} className="block rounded-lg border border-navy/15 bg-white px-3 py-3 text-left transition-colors hover:border-cyandark hover:bg-cyan/5">
            <span className="block text-sm font-bold text-navy">{choice.label}</span>
            {choice.detail && <span className="mt-1 block text-xs leading-relaxed text-slate-600">{choice.detail}</span>}
            <span className="mt-2 block text-xs font-semibold text-cyandark">{choice.action}</span>
          </Link>
        ) : (
          <button type="button" key={choice.label} onClick={() => onChoose(choice.next)} className="block w-full rounded-lg border border-navy/15 bg-white px-3 py-3 text-left transition-colors hover:border-cyandark hover:bg-cyan/5">
            <span className="block text-sm font-bold text-navy">{choice.label}</span>
            <span className="mt-1 block text-xs leading-relaxed text-slate-600">{choice.detail}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function DiaNAAvatar({ size = 36 }) {
  return <Image src="/images/diana-avatar.png" alt="" width={size} height={size} className="h-full w-full object-cover" />;
}

export default function ChatAssistant() {
  const pathname = usePathname();
  const dialog = useRef(null);
  const launcher = useRef(null);
  const input = useRef(null);
  const log = useRef(null);
  const busy = useRef(false);
  const restoreInputFocus = useRef(false);
  const hasIntroducedDiaNA = useRef(false);
  const [open, setOpen] = useState(false);
  const [availability, setAvailability] = useState('checking');
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [guideStep, setGuideStep] = useState('start');

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetch('/api/chat', { signal: controller.signal }).then(r => r.ok ? r.json() : null)
      .then(data => { const available = Boolean(data?.available); setAvailability(available ? 'available' : 'unavailable'); if (!available) recordEvent('assistant_interaction', { action: 'unavailable' }); })
      .catch(e => { if (e.name !== 'AbortError') { setAvailability('unavailable'); recordEvent('assistant_interaction', { action: 'unavailable' }); } });
    return () => controller.abort();
  }, [open]);

  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages, sending, error]);
  useEffect(() => {
    if (!sending && restoreInputFocus.current) {
      restoreInputFocus.current = false;
      if (dialog.current?.open) input.current?.focus();
    }
  }, [sending]);

  useEffect(() => {
    dialog.current?.close();
    if (pathname.startsWith('/admin') || hasIntroducedDiaNA.current) return undefined;
    let seen = false;
    try { seen = sessionStorage.getItem('pls-diana-introduced') === '1'; } catch {}
    if (seen) {
      hasIntroducedDiaNA.current = true;
      return undefined;
    }
    const timer = window.setTimeout(() => {
      if (!dialog.current) return;
      hasIntroducedDiaNA.current = true;
      try { sessionStorage.setItem('pls-diana-introduced', '1'); } catch {}
      dialog.current.show();
      setOpen(true);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  function close() { dialog.current?.close(); }
  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }

  async function ask(text) {
    const content = text.trim();
    if (!content || content.length > 1200 || busy.current || availability !== 'available') return;
    busy.current = true;
    setSending(true);
    setError('');
    // Only keep the bounded conversation needed for this response; nothing is persisted locally.
    const history = [...messages.map(m => ({ role: m.role, content: m.content.slice(0, 1800) })), { role: 'user', content }].slice(-7);
    while (history.length > 1 && (history.reduce((n, m) => n + m.content.length, 0) > 10000 || new TextEncoder().encode(JSON.stringify({ messages: history })).length > 15000)) history.splice(0, 2);
    setQuestion('');
    setMessages(current => [...current, { role: 'user', content }]);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }), signal: AbortSignal.timeout(30000),
      });
      const data = await response.json();
      if (!response.ok) {
        if (response.status === 503) setAvailability('unavailable');
        throw new Error(data.error || 'The assistant could not answer. Please try again.');
      }
      setMessages(current => [...current, { role: 'assistant', content: data.answer, sources: data.sources || [] }]);
    } catch (e) {
      setError(e.name === 'TimeoutError' ? 'The reply took too long. Please try again or contact the team.' : e.message || 'The assistant is unavailable. Please try again.');
      setQuestion(content);
      // A failed turn is not carried into the next model request.
      setMessages(current => current.slice(0, -1));
    } finally {
      busy.current = false;
      restoreInputFocus.current = true;
      setSending(false);
    }
  }

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <button ref={launcher} onClick={show} type="button" aria-haspopup="dialog" aria-controls="pls-assistant" aria-expanded={open} className="fixed right-3 z-40 flex min-h-12 items-center gap-2.5 rounded-full border-2 border-white bg-navy px-5 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-navylight sm:right-6" style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
        <span className="flex h-9 w-9 overflow-hidden rounded-full ring-1 ring-white/70 shadow-inner"><DiaNAAvatar /></span>
        Ask DiaNA
      </button>
      <dialog ref={dialog} id="pls-assistant" aria-labelledby="pls-assistant-title" aria-describedby="pls-assistant-description" className="pls-chat-dialog" onClose={() => { setOpen(false); launcher.current?.focus(); }} onClick={event => { if (event.target === dialog.current) { const r = dialog.current.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close(); } }}>
        <div className="flex shrink-0 items-center justify-between gap-3 bg-navy px-5 py-4 text-white">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-cyan/60 shadow-inner"><DiaNAAvatar size={44} /></span>
            <div><h2 id="pls-assistant-title" className="text-base font-semibold">DiaNA</h2><p className="mt-1 text-xs text-slate-300">PLS information & enquiries assistant</p></div>
          </div>
          <button type="button" onClick={close} aria-label="Close DiaNA" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold hover:bg-white/10">Close</button>
        </div>
        <div ref={log} role="log" aria-label="Conversation with DiaNA" aria-live="polite" aria-relevant="additions text" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          <p id="pls-assistant-description" className="text-sm leading-relaxed text-slate-600">Start with a few clear choices to find the right PLS product or service. You can also ask DiaNA a question below.</p>
          <GuidedFinder step={guideStep} onChoose={(step) => { recordEvent('assistant_interaction', { action: 'chip_click', target_route: step }); setGuideStep(step); }} onStartOver={() => setGuideStep('start')} onComplete={(href) => { recordEvent('assistant_interaction', { action: 'link_click', target_route: href }); close(); }} />
          {availability === 'checking' && <p role="status" className="mt-4 text-sm text-slate-500">Checking assistant availability...</p>}
          {availability === 'unavailable' && <div role="status" className="mt-4 rounded-lg border border-slate-200 bg-graybg p-4 text-sm leading-relaxed text-slate-600">AI chat is currently unavailable. You can use the links below or contact the PLS team for help.</div>}
          <div className="mt-5 space-y-4">
            {messages.map((message, index) => <div key={index} className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'ml-7 bg-navy text-white' : 'mr-3 border border-slate-200 bg-graybg text-slate-700'}`}>
              <p className={`mb-1 text-[10px] font-bold uppercase tracking-wider ${message.role === 'user' ? 'text-slate-300' : 'text-cyandark'}`}>{message.role === 'user' ? 'You' : 'DiaNA'}</p>
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
              {message.sources?.length > 0 && <ul aria-label="Related PLS pages" className="mt-3 space-y-2 border-t border-navy/10 pt-3">{message.sources.map(source => <li key={source.href}><Link href={source.href} onClick={close} className="font-semibold text-cyandark underline underline-offset-4">{source.title}</Link></li>)}</ul>}
            </div>)}
          </div>
          {sending && <p role="status" className="mt-4 text-sm text-slate-500">Preparing a reply...</p>}
          {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        </div>
        <div className="shrink-0 border-t border-slate-200 bg-white px-5 pb-4 pt-3">
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-cyandark">{QUICK_LINKS.map(([label, href]) => <Link key={href} href={href} onClick={close} className="py-1 underline underline-offset-4">{label}</Link>)}</div>
          {availability === 'available' && <form onSubmit={event => { event.preventDefault(); ask(question); }}>
            <label htmlFor="pls-chat-question" className="sr-only">Your question about PLS</label>
            <div className="flex gap-2"><input ref={input} id="pls-chat-question" value={question} onChange={event => setQuestion(event.target.value)} maxLength={1200} autoComplete="off" placeholder="Ask about PLS" disabled={sending} className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-3 text-base disabled:bg-slate-50" /><button type="submit" disabled={sending || !question.trim()} className="rounded-lg bg-navy px-4 text-sm font-semibold text-white disabled:opacity-40">Send</button></div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">Messages are processed by AI providers through OpenAI or Vercel AI Gateway. Don&apos;t include patient data or confidential information. AI can make mistakes; confirm details with PLS.</p>
          </form>}
          {messages.length > 0 && <button type="button" disabled={sending} onClick={() => { setMessages([]); setError(''); setQuestion(''); input.current?.focus(); }} className="mt-2 min-h-8 text-xs font-semibold text-slate-500 underline underline-offset-4 disabled:opacity-40">Clear conversation</button>}
        </div>
      </dialog>
    </>
  );
}
