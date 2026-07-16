import { useEffect, useState } from 'react';
import {
  ArrowRight, PhoneMissed, Languages as LangIcon, TrendingDown,
  MessageCircle, CalendarClock, BellRing, BarChart3, Check,
  ShieldCheck, Plus, ExternalLink,
} from 'lucide-react';

const BRAND = 'Dragoman';
// ترجمان — the root "dragoman" descends from, and the same word in Urdu.
// One word, both languages: the product thesis in the wordmark.
const BRAND_SCRIPT = 'ترجمان';

const RAAHA_URL = 'https://tajbellucci.github.io/raaha/';

const PILOT_CONTACT =
  'mailto:pactofficialorg@gmail.com?subject=' +
  encodeURIComponent(`${BRAND} 30-day front-desk pilot — [Clinic]`) +
  '&body=' +
  encodeURIComponent('Clinic name:\nSpecialty (dental/derma/physio/GP/other):\nLocations:\nLanguages your patients use:\nRoughly how many calls a day:\nPreferred start:');

function Mark({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <path
        d="M6 7h20a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H14l-6 5v-5H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"
        fill="currentColor"
      />
      <circle cx="12" cy="14.5" r="1.6" fill="var(--ivory)" />
      <circle cx="16.5" cy="14.5" r="1.6" fill="var(--ivory)" />
      <circle cx="21" cy="14.5" r="1.6" fill="var(--ivory)" />
    </svg>
  );
}

const WORDS = [
  { text: 'welcome', lang: 'en', cls: 'font-display italic' },
  { text: 'أهلاً', lang: 'ar', dir: 'rtl', cls: 'font-naskh' },
  { text: 'خوش آمدید', lang: 'ur', dir: 'rtl', cls: 'font-naskh' },
  { text: 'സ്വാഗതം', lang: 'ml', cls: 'font-mlym' },
  { text: 'mabuhay', lang: 'tl', cls: 'font-display italic' },
];

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="word-stack text-oasis">
      {WORDS.map((w, idx) => (
        <span key={w.lang} lang={w.lang} dir={w.dir} className={`${w.cls} ${idx === i ? 'active' : ''}`}>
          {w.text}
        </span>
      ))}
    </span>
  );
}

const STATS = [
  { n: '5', d: 'languages, switched mid-conversation like your patients actually talk' },
  { n: '24/7', d: 'every missed call, weekend WhatsApp and midnight booking answered' },
  { n: '< 60s', d: 'to first reply — on WhatsApp, voice, or web' },
  { n: '0', d: 'staff hours spent on reminders, reschedules and no-show chasing' },
];

const PAINS = [
  {
    icon: PhoneMissed,
    title: 'The call that rang out',
    body: 'A missed call at a clinic isn’t a statistic — it’s a patient who booked with whoever picked up. Evenings, Fridays, and every minute your receptionist is with someone at the counter, the phone is the leakiest point in the practice. Hiring another receptionist only moves the leak.',
  },
  {
    icon: LangIcon,
    title: 'Software that speaks one language',
    body: 'Your patient opens in Arabic, gives details in Urdu, confirms in English — one WhatsApp thread. Tools sold into the Gulf handle exactly one of those, so staff drop back to replying by hand and the software goes unused.',
  },
  {
    icon: TrendingDown,
    title: 'Follow-up that never happens',
    body: 'No-shows unreminded, treatment plans unfollowed, invoices unchased — because follow-up is nobody’s job at 9 PM. Revenue leaks quietly between visits, and no dashboard ever shows you the number.',
  },
];

const AGENTS = [
  {
    icon: MessageCircle,
    name: 'Reception Agent',
    body: 'Answers every call, WhatsApp and web message in the language the patient opened with. Understands what they need, one question at a time, and routes it.',
  },
  {
    icon: CalendarClock,
    name: 'Scheduling Agent',
    body: 'Books, moves and confirms appointments against your real calendar — and never double-books. Anything outside your rules comes straight to you.',
  },
  {
    icon: BellRing,
    name: 'Follow-up & Payments Agent',
    body: 'Reminders before the visit, check-ins after, quotes followed up, invoices nudged — the after-hours work that quietly recovers revenue.',
  },
  {
    icon: BarChart3,
    name: 'Owner Insights Agent',
    body: 'A weekly picture: calls recovered, bookings made, busiest hours, language mix, revenue saved. The pilot’s own scoreboard.',
  },
];

const SECTORS = ['Dental', 'Dermatology & aesthetics', 'Physiotherapy', 'General practice', 'Polyclinics', 'Med spas'];

// Product proof = things we have actually built and can show.
const BUILT = [
  {
    label: 'A working agentic system, live and public',
    body: 'Our orchestrator and specialist agents already run on our sister product, Raaha — including multilingual conversation and safe human handoff. You can open the demo and use it yourself right now.',
    link: { href: `${RAAHA_URL}#demo`, label: 'Try the live demo' },
  },
  {
    label: 'Five years of multilingual clinical software',
    body: 'We built DilKiBaat, Pakistan’s first national CBT platform (50+ clinicians), and 123CBT.online for the World Psychiatric Association. Multilingual healthcare conversation is the only thing we have ever built.',
  },
  {
    label: 'Incubated at Pakistan’s National Incubation Center',
    body: 'Our sister company was selected into Pakistan’s flagship government-backed startup incubator.',
  },
];

const LANGS = [
  { name: 'Arabic', native: 'العربية', dir: 'rtl', lang: 'ar', cls: 'font-naskh' },
  { name: 'English', native: 'English', lang: 'en', cls: 'font-display italic' },
  { name: 'Urdu · Hindi', native: 'اردو', dir: 'rtl', lang: 'ur', cls: 'font-naskh' },
  { name: 'Malayalam', native: 'മലയാളം', lang: 'ml', cls: 'font-mlym' },
  { name: 'Tagalog', native: 'Tagalog', lang: 'tl', cls: 'font-display italic' },
];

const PILOT_FEATURES = [
  'Every missed call answered on WhatsApp within 60 seconds',
  'Bookings, reschedules and confirmations against your calendar',
  'Reminders, follow-ups and payment nudges on autopilot',
  'Your patients’ languages — code-switch native',
  'One number every week: appointments recovered that you would have lost',
];

const FAQS = [
  {
    q: 'How long does setup take, and what do you need from us?',
    a: 'A working agent in your clinic’s voice within a week. We need three things: your services and prices, your opening hours and booking rules, and a WhatsApp number. If you use a practice-management system or Google Calendar, we connect to it; if you run on a paper diary or a spreadsheet, we work with that too.',
  },
  {
    q: 'What happens when the AI does not know the answer?',
    a: 'It hands over to a human — that is a rule, not a hope. Agents act only inside the boundaries you set: your hours, your services, your prices. Anything outside them, anything clinical, and any complaint goes straight to your staff with the full conversation attached. We never let the agent improvise about medical matters.',
  },
  {
    q: 'Is it really handling mixed Arabic, Urdu and English in one conversation?',
    a: 'That is the entire reason this product exists — it is what the name means. Most tools sold here pick one language and force the patient into it. We handle the way people in the Gulf actually speak: opening in Arabic, giving details in Urdu, confirming in English, inside a single thread, without the patient ever choosing a language.',
  },
  {
    q: 'Where does patient data live, and who can see it?',
    a: 'Data is handled to Qatar’s Personal Data Privacy Protection Law (Law No. 13 of 2016): minimum-necessary collection, a lawful basis for processing, and Qatar-region hosting for sensitive data. Your conversations belong to your clinic, not to us — we never repurpose a patient conversation without explicit, separate consent. We can provide a data-processing agreement, our subprocessor list, and our retention policy for your review before you sign anything.',
  },
  {
    q: 'What does it cost after the pilot, and am I locked in?',
    a: 'The 30-day pilot is QAR 3,500–6,000 per month for one location, and you can stop at the end of it — no annual contract, no lock-in. If the recovered appointments do not clearly cover the fee, you should not continue, and we will tell you so ourselves when we show you the numbers.',
  },
  {
    q: 'Are you a real company with real customers?',
    a: 'Honest answer: we are early, and we would rather you hear it from us. The agentic technology is built and running — you can try our live demo. Our team has shipped multilingual healthcare software for five years. But this front-desk product is onboarding its first Gulf clinics now, which is exactly why founding partners get pilot pricing locked for a year and direct influence over what we build.',
  },
];

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grain">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur-md border-b border-ink/10">
        <nav className="max-w-page mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
          <a href="#top" className="flex items-center gap-2.5 text-ink">
            <Mark className="w-7 h-7 text-oasis" />
            <span className="font-display text-xl font-semibold tracking-tight">{BRAND}</span>
            <span dir="rtl" lang="ar" className="font-naskh text-lg text-ink-soft hidden sm:inline">
              {BRAND_SCRIPT}
            </span>
          </a>
          <div className="hidden md:flex items-center gap-7">
            <a href="#how" className="text-sm font-medium text-ink-soft hover:text-oasis transition-colors">How it works</a>
            <a href="#proof" className="text-sm font-medium text-ink-soft hover:text-oasis transition-colors">Proof</a>
            <a href="#pricing" className="text-sm font-medium text-ink-soft hover:text-oasis transition-colors">Pricing</a>
            <a href="#faq" className="text-sm font-medium text-ink-soft hover:text-oasis transition-colors">FAQ</a>
            <a href={PILOT_CONTACT} className="rounded-full bg-oasis hover:bg-[#255952] text-ivory text-sm font-semibold px-5 py-2.5 transition-colors">
              Book a pilot
            </a>
          </div>
          <a href={PILOT_CONTACT} className="md:hidden rounded-full bg-oasis text-ivory text-sm font-semibold px-4 py-2">Book</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="relative overflow-hidden star-field">
          <div className="max-w-page mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-8 items-center">
            <div>
              <p className="rise text-xs font-semibold uppercase tracking-[0.22em] text-oasis" style={{ '--rise-delay': '0ms' }}>
                AI front desk · clinics &amp; medical centers · Gulf
              </p>
              <h1 className="rise font-display font-light text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.4rem] tracking-tight mt-5" style={{ '--rise-delay': '90ms' }}>
                The AI front desk for Gulf clinics.
                <br />
                It greets every patient with <RotatingWord />
                <span className="text-ink">.</span>
              </h1>
              <p className="rise text-ink-soft text-lg leading-relaxed max-w-xl mt-7" style={{ '--rise-delay': '180ms' }}>
                {BRAND} answers the calls and WhatsApp messages your clinic misses — booking,
                rescheduling, reminding, and chasing the payment — switching between Arabic,
                English, Urdu, Malayalam and Tagalog the way your patients actually talk.
                <strong className="text-ink"> More booked appointments, without more front-desk staff.</strong>
              </p>
              <div className="rise flex flex-wrap items-center gap-4 mt-9" style={{ '--rise-delay': '270ms' }}>
                <a href={PILOT_CONTACT} className="inline-flex items-center gap-2 rounded-full bg-oasis hover:bg-[#255952] text-ivory font-semibold px-7 py-3.5 transition-colors">
                  Book a 30-day pilot <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#how" className="inline-flex items-center gap-2 rounded-full border border-ink/25 hover:border-oasis hover:text-oasis font-semibold px-7 py-3.5 transition-colors">
                  See how it works
                </a>
              </div>
            </div>

            {/* Conversation mock */}
            <div className="rise relative" style={{ '--rise-delay': '320ms' }}>
              <div className="absolute -inset-6 rounded-[2rem] bg-oasis-soft/70 rotate-[1.5deg]" aria-hidden="true" />
              <div className="relative rounded-[1.6rem] bg-white shadow-[0_24px_60px_-24px_rgba(30,43,43,0.35)] border border-ink/10 p-5 sm:p-6">
                <div className="flex items-center justify-between pb-4 border-b border-ink/10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-full bg-oasis-soft flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-oasis" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{BRAND} front desk</p>
                      <p className="text-xs text-ink-soft">WhatsApp · after closing time</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 pt-4 text-[0.92rem] leading-relaxed">
                  <div className="self-end max-w-[85%] rounded-2xl rounded-br-sm bg-oasis-soft px-4 py-3">
                    <p dir="rtl" lang="ur" className="font-naskh text-base">
                      کل کی اپائنٹمنٹ جمعرات شام کر سکتے ہیں؟
                    </p>
                    <p className="text-xs text-ink-soft mt-1.5 italic">
                      &ldquo;Can you move tomorrow&rsquo;s appointment to Thursday evening?&rdquo; — voice note, Urdu
                    </p>
                  </div>
                  <div className="self-start max-w-[88%] rounded-2xl rounded-bl-sm bg-ivory border border-ink/10 px-4 py-3">
                    <p>
                      Of course — Thursday has 6:00 or 7:30 PM open with the same specialist. Shall I
                      book 6:00 and send the reminder in Urdu, as usual?
                    </p>
                  </div>
                  <div className="self-start flex items-center gap-2 rounded-xl bg-sand/70 border border-gold/30 px-3.5 py-2.5">
                    <CalendarClock className="w-4 h-4 text-oasis" />
                    <p className="text-xs font-medium">Rebooked · Thursday 6:00 PM · reminder scheduled · zero staff time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <div className="border-y border-ink/15 bg-ivory/70">
            <div className="max-w-page mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4">
              {STATS.map((s, i) => (
                <div key={s.d} data-reveal style={{ '--reveal-delay': `${i * 80}ms` }}
                  className={`py-6 sm:py-7 pr-6 ${i > 0 ? 'lg:border-l lg:border-ink/15 lg:pl-6' : ''}`}>
                  <p className="font-display text-3xl sm:text-4xl text-oasis">{s.n}</p>
                  <p className="text-sm text-ink-soft mt-1.5 leading-snug">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oasis">The leak</p>
            <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
              The demand exists. <em className="text-oasis">Answering it</em> is what fails.
            </h2>
            <p className="text-ink-soft text-lg leading-relaxed mt-5">
              Gulf clinics run on WhatsApp, phone calls and walk-ins — in five languages, across
              every shift. What&rsquo;s missing is a front desk that answers every one of them, in
              the language the patient opened with, at the hour they asked.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mt-14">
            {PAINS.map((c, i) => (
              <article key={c.title} data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}
                className="group rounded-2xl bg-white border border-ink/10 p-7 shadow-[0_12px_36px_-24px_rgba(30,43,43,0.4)] hover:-translate-y-1.5 hover:shadow-[0_20px_44px_-24px_rgba(47,109,98,0.35)] transition-all duration-300">
                <span className="inline-flex w-11 h-11 rounded-xl bg-oasis-soft items-center justify-center">
                  <c.icon className="w-5 h-5 text-oasis" />
                </span>
                <h3 className="font-display text-2xl mt-5">{c.title}</h3>
                <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem]">{c.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-ink text-ivory">
          <div className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <div className="max-w-2xl" data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Agentic, not a chatbot</p>
              <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
                One front desk. <em className="text-gold">Four agents behind it.</em>
              </h2>
              <p className="text-ivory/75 leading-relaxed mt-5">
                Every conversation — WhatsApp, web, or a live voice call — arrives at an orchestrator
                that works out what the patient needs and routes it to the right agent below. Voice
                isn&rsquo;t a bolted-on IVR; it&rsquo;s the same agents, spoken instead of typed.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
              {AGENTS.map((a, i) => (
                <article key={a.name} data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}
                  className="rounded-2xl bg-ivory/[0.04] border border-ivory/15 p-6 hover:bg-ivory/[0.07] transition-colors">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-gold/15 items-center justify-center">
                    <a.icon className="w-5 h-5 text-gold" />
                  </span>
                  <h3 className="font-display text-xl mt-4">{a.name}</h3>
                  <p className="text-ivory/70 text-[0.92rem] leading-relaxed mt-2">{a.body}</p>
                </article>
              ))}
            </div>
            <p className="text-ivory/55 text-sm leading-relaxed mt-8 max-w-3xl" data-reveal>
              Agents act only inside the rules you set — your hours, your services, your prices.
              Anything unusual, sensitive, or off-script comes straight to a human. You stay in
              control; the busywork doesn&rsquo;t.
            </p>
          </div>
        </section>

        {/* Proof — deliberately honest: what we built vs what the market shows */}
        <section id="proof" className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oasis">Proof, honestly</p>
            <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
              We&rsquo;re new here. <em className="text-oasis">The technology isn&rsquo;t.</em>
            </h2>
            <p className="text-ink-soft text-lg leading-relaxed mt-5">
              We could show you a wall of logos. Instead, here is exactly what we have built, and
              exactly what the market has already proven — clearly separated, so you can judge for
              yourself.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-12">
            {BUILT.map((b, i) => (
              <article key={b.label} data-reveal style={{ '--reveal-delay': `${i * 110}ms` }}
                className="rounded-2xl bg-white border border-ink/10 p-7 shadow-[0_12px_36px_-24px_rgba(30,43,43,0.4)] flex flex-col">
                <span className="inline-flex w-11 h-11 rounded-xl bg-oasis-soft items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-oasis" />
                </span>
                <h3 className="font-display text-xl mt-5 leading-snug">{b.label}</h3>
                <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem]">{b.body}</p>
                {b.link && (
                  <a href={b.link.href} target="_blank" rel="noreferrer"
                    className="mt-auto pt-4 inline-flex items-center gap-1.5 text-oasis text-sm font-semibold hover:underline">
                    {b.link.label} <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </article>
            ))}
          </div>

          {/* Market evidence — explicitly NOT our result */}
          <div className="mt-8 rounded-2xl border border-gold/40 bg-gold/[0.07] p-7 sm:p-8" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              Market evidence — not our result
            </p>
            <p className="text-ink-soft leading-relaxed mt-4 text-[0.98rem] max-w-3xl">
              A private medical clinic in Jabriya, Kuwait, running an Arabic AI agent on its
              front desk, reported lead-to-appointment conversion moving from{' '}
              <strong className="text-ink">22% to 51% in 45 days</strong>, with cost per booked
              appointment falling from <strong className="text-ink">KD 82 to KD 34</strong>. That
              was someone else&rsquo;s deployment, in Arabic only — we cite it because it is the
              closest published proof that this works on Gulf clinics, and because your patients
              speak more than Arabic.
            </p>
          </div>
        </section>

        {/* Who it's for + languages */}
        <section id="who" className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
            <div data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oasis">Code-switch native</p>
              <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
                Your patient switches language mid-sentence. <em className="text-oasis">So does {BRAND}.</em>
              </h2>
              <p className="text-ink-soft text-lg leading-relaxed mt-5">
                76.7% of Qatar&rsquo;s population is expatriate. A real Gulf conversation opens in
                Arabic, negotiates in Urdu, and confirms in English inside one thread. {BRAND} is
                built for that thread — not a chatbot script translated five times, but native
                handling of mixed-language conversation, with cultural phrasing per language.
              </p>
              <div className="mt-8">
                <p className="text-xs uppercase tracking-[0.18em] text-ink-soft font-semibold">Built for Gulf clinics</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {SECTORS.map((s) => (
                    <span key={s} className="text-sm rounded-full bg-sand px-4 py-2">{s}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {LANGS.map((l, i) => (
                <div key={l.name} data-reveal style={{ '--reveal-delay': `${i * 90}ms` }}
                  className="rounded-2xl bg-white border border-ink/10 px-5 py-6 text-center shadow-[0_10px_30px_-22px_rgba(30,43,43,0.45)]">
                  <p dir={l.dir} lang={l.lang} className={`${l.cls} text-2xl sm:text-[1.7rem] text-ink`}>{l.native}</p>
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-soft mt-2.5">{l.name}</p>
                </div>
              ))}
              <div data-reveal style={{ '--reveal-delay': '450ms' }}
                className="rounded-2xl border border-dashed border-ink/25 px-5 py-6 text-center flex flex-col items-center justify-center">
                <p className="font-display italic text-xl text-ink-soft">+ yours</p>
                <p className="text-xs uppercase tracking-[0.14em] text-ink-soft mt-2.5">Nepali, Bangla next</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-sand/60 star-field border-y border-ink/10">
          <div className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <div className="max-w-2xl" data-reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oasis">Start with a pilot</p>
              <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
                If it doesn&rsquo;t recover more than it costs, <em className="text-oasis">don&rsquo;t continue.</em>
              </h2>
              <p className="text-ink-soft text-lg leading-relaxed mt-5">
                Thirty days on your real calls and messages. At the end you get one number:
                appointments booked that you would otherwise have missed, and what they were worth.
                If that number doesn&rsquo;t clearly beat the fee, we&rsquo;ll say so and you walk —
                no annual contract, no lock-in. That is the whole offer.
              </p>
            </div>
            <div className="mt-12 rounded-2xl bg-ink text-ivory p-8 sm:p-10 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center shadow-[0_28px_60px_-24px_rgba(30,43,43,0.6)]" data-reveal>
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex w-11 h-11 rounded-xl bg-gold/15 items-center justify-center">
                    <PhoneMissed className="w-5 h-5 text-gold" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl">30-day front-desk pilot</h3>
                    <p className="text-ivory/60 text-sm">For a single clinic or medical center</p>
                  </div>
                </div>
                <ul className="flex flex-col gap-2.5 mt-6">
                  {PILOT_FEATURES.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[0.95rem] leading-snug text-ivory/85">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-gold" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-center lg:text-left lg:border-l lg:border-ivory/15 lg:pl-8">
                <p className="font-display text-4xl text-gold">QAR 3,500–6,000</p>
                <p className="text-ivory/60 text-sm mt-1">per month · 30-day pilot · cancel anytime</p>
                <a href={PILOT_CONTACT} className="inline-flex items-center justify-center gap-2 rounded-full bg-oasis hover:bg-[#255952] text-ivory font-semibold px-7 py-3.5 mt-6 transition-colors">
                  Book the 30-day pilot <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
            <p className="text-sm text-ink-soft mt-8 max-w-2xl" data-reveal>
              <span className="font-semibold text-oasis">Founding cohort:</span> a handful of Doha
              clinics this quarter, at pilot pricing locked for the first year. Founding partners
              shape the product roadmap.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-oasis">Questions clinics actually ask</p>
            <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-4 leading-[1.08]">
              The awkward ones, <em className="text-oasis">answered first.</em>
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 gap-x-8 gap-y-2 mt-12">
            {FAQS.map((f, i) => (
              <details key={f.q} data-reveal style={{ '--reveal-delay': `${i * 70}ms` }}
                className="group border-b border-ink/12 py-5">
                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none">
                  <h3 className="font-display text-xl leading-snug">{f.q}</h3>
                  <Plus className="w-5 h-5 text-oasis shrink-0 mt-1 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem] max-w-prose">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-ivory">
        <div className="max-w-page mx-auto px-5 sm:px-8 py-20 sm:py-24 text-center" data-reveal>
          <Mark className="w-9 h-9 text-gold mx-auto" />
          <h2 className="font-display font-light text-4xl sm:text-5xl tracking-tight mt-6 leading-[1.08]">
            A front desk that <em className="text-gold">never misses a call.</em>
          </h2>
          <p className="text-ivory/70 text-lg mt-5 max-w-xl mx-auto">
            Founding-partner slots open in Doha this quarter. One 30-minute call to see the agents
            speak your patients&rsquo; languages.
          </p>
          <a href={PILOT_CONTACT} className="inline-flex items-center gap-2 rounded-full bg-oasis hover:bg-[#255952] text-ivory font-semibold px-8 py-4 mt-9 transition-colors">
            Book the pilot call <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="border-t border-ivory/15">
          <div className="max-w-page mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ivory/60">
            <p className="flex items-center gap-2">
              <span className="font-display text-ivory">{BRAND}</span>
              <span dir="rtl" lang="ar" className="font-naskh">{BRAND_SCRIPT}</span>
              <span>· an AI front desk for the Gulf</span>
            </p>
            <p className="flex items-center gap-4">
              <span>
                Built by the team behind{' '}
                <a href={RAAHA_URL} target="_blank" rel="noreferrer" className="hover:text-ivory underline decoration-ivory/30">
                  Raaha
                </a>{' '}
                &amp; DilKiBaat · NIC-incubated
              </span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
