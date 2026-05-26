import React from "react";
import { Zap, ArrowUpRight, ArrowRight, FileText, ChevronDown } from "lucide-react";

const TICKER_ITEMS = [
  { tag: "LIVE OBJECTIONS", text: "VENDOR FOR A 12% LIFT.", red: true },
  { tag: "ADV", text: "NOTION SHIPS THIS IN A WEEKEND THE SECOND YOU GET TRACTION." },
  { tag: "OPR", text: "THREE ENGINEERS JUST TO KEEP THE PIPELINE ALIVE." },
  { tag: "MNT", text: "PRICING IS WEAK. YOU'RE LEAVING 40% ON THE TABLE." },
  { tag: "CUS", text: "NO SOC-2, NO ANNUAL CONTRACT. EVER." },
  { tag: "INV", text: "TAM FEELS LIKE A FEATURE, NOT A COMPANY." },
  { tag: "ADV", text: "LINEAR IS $8 AND SHIPS WEEKLY. YOU ARE $42." },
  { tag: "OPR", text: "ONBOARDING TAKES 11 DAYS. CHURN STARTS AT DAY 3." },
];

const Ticker = () => (
  <div className="w-full bg-[#0a0a0a] text-[#f0ebe3] border-y border-black overflow-hidden font-mono text-[11px] tracking-[0.18em] uppercase">
    <div className="flex whitespace-nowrap ticker-track py-2.5">
      {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
        <div key={i} className="flex items-center shrink-0 pr-10">
          <span
            data-testid={`ticker-tag-${i}`}
            className={`mr-3 px-1.5 py-0.5 ${item.red ? "bg-[#ef3b2c] text-white" : "bg-[#c8f549] text-[#0a0a0a]"}`}
          >
            [{item.tag}]
          </span>
          <span className="text-[#f0ebe3]/90">{item.text}</span>
          <span className="mx-6 text-[#f0ebe3]/40">//</span>
        </div>
      ))}
    </div>
  </div>
);

const Navbar = () => (
  <header className="w-full border-b border-black/90 cream-bg relative z-20">
    <div className="max-w-[1440px] mx-auto px-8 lg:px-14 py-5 flex items-center justify-between">
      <a href="#top" data-testid="logo" className="flex items-center gap-3 group">
        <div className="w-11 h-11 bg-[#0a0a0a] text-[#f0ebe3] flex items-center justify-center font-display text-xl">
          ID
        </div>
        <div className="leading-tight">
          <div className="font-mono font-bold text-[13px] tracking-[0.18em]">IDEA DEBATER</div>
          <div className="font-mono text-[10px] tracking-[0.22em] text-black/55">V.1.0 / 2026</div>
        </div>
      </a>

      <nav className="hidden md:flex items-center gap-10 font-mono text-[11px] tracking-[0.22em] uppercase">
        {["Features", "Personas", "Pricing", "FAQ"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            data-testid={`nav-${item.toLowerCase()}`}
            className="hover:text-[#ef3b2c] transition-colors relative"
          >
            {item}
          </a>
        ))}
      </nav>

      <a
        href="#validate"
        data-testid="nav-validate-btn"
        className="btn-brutal hard-shadow-sm bg-[#0a0a0a] text-[#f0ebe3] px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase flex items-center gap-2 border border-black"
      >
        <Zap size={14} className="text-[#ef3b2c]" />
        Validate Idea
      </a>
    </div>
  </header>
);

const ScoreBar = ({ score, color = "#0a0a0a" }) => (
  <div className="flex items-center">
    {Array.from({ length: 10 }).map((_, i) => (
      <span
        key={i}
        className="score-seg"
        style={{
          background: i < score ? color : "rgba(0,0,0,0.12)",
        }}
      />
    ))}
  </div>
);

const PersonaRow = ({ tag, color, name, role, score }) => (
  <div className="flex items-center gap-3 py-2.5 border-b border-dashed border-black/15 last:border-0">
    <div
      className="avatar-mini shrink-0"
      style={{ background: color, color: color === "#0a0a0a" ? "#fff" : "#0a0a0a" }}
    >
      {tag}
    </div>
    <div className="flex-1 min-w-0">
      <div className="font-display text-[15px] leading-tight">{name}</div>
      <div className="font-mono text-[9px] tracking-[0.18em] text-black/55 uppercase mt-0.5">
        {role}
      </div>
    </div>
    <ScoreBar score={score} />
    <div className="font-mono text-[10px] text-black/70 w-9 text-right">{score}/10</div>
  </div>
);

const DebateCard = () => (
  <div className="relative" data-testid="debate-card">
    {/* Stacked papers behind */}
    <div className="absolute inset-0 bg-white border border-black translate-x-2 translate-y-2 rotate-[1.2deg]" />
    <div className="absolute inset-0 bg-[#fbf7ef] border border-black translate-x-1 translate-y-1 -rotate-[0.6deg]" />

    {/* Main card */}
    <div className="relative bg-[#fdfaf3] border border-black p-5 lg:p-6">
      {/* tape labels */}
      <div className="absolute -top-3 -right-3 tape rotate-[6deg] z-10">
        <span className="mr-1">★</span>CLAUDE SONNET 4.5
      </div>

      {/* header */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase pb-3 border-b border-black/30">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#ef3b2c] blink rounded-full" />
          <span>Debate Room</span>
          <span className="text-black/40">·</span>
          <span>Live</span>
          <span className="text-black/40">·</span>
          <span className="text-black/60">00:42</span>
        </div>
        <div className="text-black/60">Session #4127</div>
      </div>

      {/* Pitch */}
      <div className="pt-4">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-black/55 mb-1.5">
          Pitch
        </div>
        <p className="font-serif text-[15px] italic leading-snug text-black/85" style={{ fontFamily: "Georgia, serif" }}>
          &ldquo;A copilot for product ops teams that auto-writes PRDs from Linear + Notion + Slack.&rdquo;
        </p>
      </div>

      <div className="dotline my-4" />

      {/* Personas */}
      <div>
        <PersonaRow tag="INV" color="#0a0a0a" name="The Investor" role="Capital Efficiency" score={6} />
        <PersonaRow tag="CUS" color="#ef3b2c" name="The Customer" role="Willingness to Pay" score={5} />
        <PersonaRow tag="OPR" color="#1e6bf3" name="The Operator" role="Execution Risk" score={7} />
        <PersonaRow tag="ADV" color="#c8f549" name="The Adversary" role="Competitive Moat" score={4} />
        <PersonaRow tag="MNT" color="#fbf7ef" name="The Mentor" role="Founder-Market Fit" score={8} />
      </div>

      {/* Objection */}
      <div className="mt-4 bg-[#f5ecd9] border border-black/25 p-3.5">
        <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-black/60 mb-1.5">
          Objection · Customer
        </div>
        <p className="text-[13px] leading-snug text-black/85 font-mono">
          Why would a Series A buyer pay $42/seat when Linear is $8 and ships weekly?
        </p>
      </div>

      {/* Verdict */}
      <div className="mt-4 grid grid-cols-3 border border-black">
        <div className="p-3 border-r border-black relative">
          <div className="absolute -top-3 left-3 tape rotate-[-3deg] z-10">
            EVIDENCE-FIRST · NO VIBES
          </div>
          <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-black/55 mb-1">
            Verdict
          </div>
          <div className="font-display text-[18px]">CONDITIONAL</div>
        </div>
        <div className="p-3 border-r border-black">
          <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-black/55 mb-1">
            Score
          </div>
          <div className="font-display text-[24px]">
            6.0<span className="font-mono text-[12px] text-black/50">/10</span>
          </div>
        </div>
        <div className="p-3">
          <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-black/55 mb-1">
            Risk
          </div>
          <div className="font-display text-[24px] text-[#ef3b2c]">HIGH</div>
        </div>
      </div>
    </div>
  </div>
);

const Hero = () => (
  <section id="top" className="relative cream-bg paper overflow-hidden border-b border-black/90">
    <div className="absolute inset-0 grid-bg opacity-90" />
    <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-14 lg:py-20">
      {/* Top meta line */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase mb-10">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#ef3b2c] blink rounded-full" />
            Stress-Test Mode
          </span>
          <span className="text-black/40">/</span>
          <span>1,534 Ideas Debated · 7d</span>
          <span className="text-black/40">/</span>
          <span>89% Brutal</span>
        </div>
        <div
          data-testid="live-indicator"
          className="border border-black px-2.5 py-1 bg-white flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 bg-[#ef3b2c] blink rounded-full" />
          LIVE · 18:55
        </div>
      </div>

      <div className="dotline mb-12" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left content */}
        <div className="lg:col-span-7">
          <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-6">
            — 01 · Verdict Engine
          </div>

          <h1 className="font-display text-[64px] sm:text-[88px] lg:text-[108px] xl:text-[124px]">
            Debate your<br />
            startup idea<br />
            until it<br />
            <span className="red-mark">breaks</span>
            <span>.</span>
          </h1>

          <div className="mt-8 max-w-md">
            <p className="text-[16px] leading-snug text-black/80">
              Five ruthless AI advisors. One investor-grade report. Zero sugar-coating.
            </p>
            <p className="text-[16px] leading-snug text-black/80 mt-2">
              Find out if your idea survives the panel — <span className="font-semibold">in 120 seconds.</span>
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex items-center gap-4 flex-wrap">
            <a
              href="#validate"
              data-testid="hero-validate-btn"
              className="btn-brutal hard-shadow bg-[#0a0a0a] text-[#f0ebe3] px-6 py-4 font-mono text-[12px] tracking-[0.22em] uppercase border border-black flex items-center gap-3 relative"
            >
              Validate My Idea
              <ArrowRight size={16} />
              <span className="absolute left-0 -bottom-1 w-full h-1 bg-[#ef3b2c]" />
            </a>
            <a
              href="#demo"
              data-testid="hero-demo-btn"
              className="btn-brutal hard-shadow-sm bg-[#f0ebe3] text-[#0a0a0a] px-6 py-4 font-mono text-[12px] tracking-[0.22em] uppercase border border-black flex items-center gap-3"
            >
              See a Real Debate
              <ArrowUpRight size={16} />
            </a>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/55">
              No card · 120s
            </div>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center gap-4 flex-wrap">
            <div className="flex">
              {[
                { t: "JM", bg: "#0a0a0a", c: "#fff" },
                { t: "RK", bg: "#ef3b2c", c: "#fff" },
                { t: "SN", bg: "#fdfaf3", c: "#0a0a0a" },
                { t: "AT", bg: "#0a0a0a", c: "#fff" },
                { t: "LP", bg: "#c8f549", c: "#0a0a0a" },
              ].map((a, i) => (
                <div
                  key={i}
                  className="avatar-mini -ml-px first:ml-0"
                  style={{ background: a.bg, color: a.c }}
                >
                  {a.t}
                </div>
              ))}
            </div>
            <div className="leading-tight">
              <div className="font-mono text-[11px]">
                Used by <span className="bg-[#a5e3ff] px-1">3,400+</span> founders
              </div>
              <div className="font-mono text-[9px] tracking-[0.18em] uppercase text-black/55 mt-0.5">
                YC F24 · Antler · On Deck · Indie Hackers
              </div>
            </div>
            <div className="ml-auto font-mono text-[10px] tracking-[0.22em] uppercase text-black/65 flex items-center gap-2">
              <span className="text-[#ef3b2c]">✦</span> Claude Sonnet 4.5
            </div>
          </div>
        </div>

        {/* Right: debate card */}
        <div className="lg:col-span-5 flex items-start justify-center lg:pt-2">
          <div className="w-full max-w-[460px]">
            <DebateCard />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="cream-bg border-b border-black/90 relative">
    <div className="absolute inset-0 grid-bg opacity-60" />
    <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            id: "01",
            label: "Average Verdict",
            value: "6.2",
            suf: "/10",
            sub: "across 1,247 sessions · last 7d",
            dot: "#0a0a0a",
          },
          {
            id: "02",
            label: "Survival Rate",
            value: "11%",
            suf: "",
            sub: "pitches that pass the panel clean",
            dot: "#ef3b2c",
          },
          {
            id: "03",
            label: "Time to Truth",
            value: "120",
            suf: "s",
            sub: "median session, from pitch to packet",
            dot: "#1e6bf3",
          },
        ].map((s) => (
          <div
            key={s.id}
            data-testid={`stat-${s.id}`}
            className="bg-[#fdfaf3] border border-black p-7 hard-shadow-sm relative"
          >
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase text-black/60">
              <span>{s.label}</span>
              <span>{s.id}</span>
            </div>
            <div className="mt-10 font-display text-[72px] leading-none">
              {s.value}
              <span className="font-mono text-[18px] text-black/55 ml-1">{s.suf}</span>
            </div>
            <div className="mt-8 dotline" />
            <div className="mt-3 flex items-center justify-between">
              <div className="font-mono text-[11px] text-black/65">{s.sub}</div>
              <span className="w-2 h-2 rounded-full" style={{ background: s.dot }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const InputSection = () => (
  <section id="validate" className="cream-bg-2 paper border-b border-black/90 relative">
    <div className="absolute inset-0 grid-bg-dense opacity-70" />
    <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left */}
        <div className="lg:col-span-5">
          <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-6">
            — 02 · Input
          </div>
          <h2 className="font-display text-[52px] lg:text-[68px]">
            Drop the<br /> pitch. The<br /> panel handles<br /> the rest.
          </h2>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-black/75">
            Tell us what you are building, who pays, and why now. We turn it into a
            structured stress test the panel can argue with.
          </p>
          <ul className="mt-7 space-y-2.5 font-mono text-[12px]">
            <li>✓ Auto-extracts wedge, ICP, GTM</li>
            <li>✓ Forces evidence on every claim</li>
            <li>✓ No &ldquo;great idea!&rdquo; — ever</li>
          </ul>
        </div>

        {/* Right input card */}
        <div className="lg:col-span-7">
          <div className="bg-[#fdfaf3] border border-black hard-shadow p-6">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase pb-3 border-b border-dashed border-black/30">
              <span>Idea Validation</span>
              <span className="text-black/55">0 / 120+</span>
            </div>
            <textarea
              data-testid="pitch-textarea"
              className="w-full bg-transparent outline-none resize-none mt-4 font-mono text-[13px] leading-relaxed text-black/80 placeholder:text-black/40 min-h-[260px]"
              placeholder="Pitch your idea in one shot: what you are building, who pays, the pain, why now, and what is hard. The panel needs enough signal to argue — aim for at least a few dense paragraphs."
            />
            <div className="dotline" />
            <div className="mt-3 flex items-end justify-between gap-4">
              <p className="font-mono text-[10px] tracking-[0.15em] text-black/55 max-w-xs">
                Add at least 120 characters so the panel has enough context.
              </p>
              <button
                data-testid="run-validation-btn"
                className="bg-[#0a0a0a]/30 text-[#0a0a0a]/60 cursor-not-allowed px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase border border-black/40 flex items-center gap-2"
              >
                Run Validation
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3 font-mono text-[10px] tracking-[0.22em] uppercase">
            {["120s avg", "no card required", "claude sonnet 4.5", "pdf export"].map((t) => (
              <span
                key={t}
                className="border border-black/80 bg-[#fdfaf3] px-3 py-2 hard-shadow-sm btn-brutal"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const items = [
    {
      tag: "INV",
      color: "#0a0a0a",
      title: "The Investor",
      desc: "Capital efficiency, burn, multiples. Will not sign your deck — only your math.",
      lines: ["TAM stress test", "Unit economics", "Default-alive runway"],
    },
    {
      tag: "CUS",
      color: "#ef3b2c",
      title: "The Customer",
      desc: "The one who would actually swipe a card. Argues every line of your pricing.",
      lines: ["Willingness to pay", "Switching cost", "Buyer vs. user"],
    },
    {
      tag: "OPR",
      color: "#1e6bf3",
      title: "The Operator",
      desc: "Headcount, ops, scaling pains. Asks what breaks when you 10× the load.",
      lines: ["Execution risk", "Hiring plan", "Process debt"],
    },
    {
      tag: "ADV",
      color: "#c8f549",
      title: "The Adversary",
      desc: "Your worst-case competitor with infinite distribution and zero patience.",
      lines: ["Competitive moat", "Distribution war", "Speed-to-copy"],
    },
    {
      tag: "MNT",
      color: "#fdfaf3",
      title: "The Mentor",
      desc: "Founder-market fit, story, narrative. Asks if you are the right person to build this.",
      lines: ["Conviction check", "Insight density", "Long-term arc"],
    },
  ];
  return (
    <section id="features" className="cream-bg border-b border-black/90 relative">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-20">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-4">
              — 03 · The Panel
            </div>
            <h2 className="font-display text-[52px] lg:text-[68px] max-w-3xl">
              Five advisors.<br /> One verdict.<br /> No mercy.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-black/75">
            Each panelist owns a single failure mode. They debate your pitch live, in
            their own voice — and then sign a joint verdict at the end.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <div
              key={it.tag}
              data-testid={`panelist-${it.tag.toLowerCase()}`}
              className="bg-[#fdfaf3] border border-black p-6 hard-shadow-sm relative"
            >
              <div className="flex items-center justify-between mb-5">
                <div
                  className="avatar-mini"
                  style={{ background: it.color, color: it.color === "#0a0a0a" || it.color === "#ef3b2c" || it.color === "#1e6bf3" ? "#fff" : "#0a0a0a" }}
                >
                  {it.tag}
                </div>
                <span className="font-mono text-[10px] tracking-[0.22em] text-black/55">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-[28px] leading-none">{it.title}</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-black/80">{it.desc}</p>
              <div className="mt-5 dotline" />
              <ul className="mt-3 space-y-1 font-mono text-[11px] text-black/70">
                {it.lines.map((l) => (
                  <li key={l}>· {l}</li>
                ))}
              </ul>
            </div>
          ))}
          {/* Last filler card */}
          <div className="bg-[#0a0a0a] text-[#f0ebe3] border border-black p-6 hard-shadow-sm relative overflow-hidden">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#ef3b2c]" />
            <div className="relative">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#f0ebe3]/60">
                — Joint Verdict
              </div>
              <h3 className="font-display text-[36px] leading-none mt-3">
                They argue.<br /> You ship.
              </h3>
              <p className="mt-4 text-[13px] leading-relaxed text-[#f0ebe3]/80">
                After the debate, the panel signs one verdict — Kill, Conditional, or Ship —
                with the exact objections you need to neutralize first.
              </p>
              <a
                href="#validate"
                className="mt-6 inline-flex items-center gap-2 border border-[#f0ebe3] px-4 py-2.5 font-mono text-[11px] tracking-[0.22em] uppercase btn-brutal"
              >
                Run a debate <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Personas = () => {
  const rows = [
    {
      tag: "Pre-Seed",
      title: "You have a deck but no buyers yet.",
      desc: "Find the one objection your investor will use to pass — before they do.",
      out: "1 wedge · 3 risks · 1 next experiment",
    },
    {
      tag: "Seed → A",
      title: "You have early revenue, suspicious churn.",
      desc: "Stress-test the wedge, the pricing, and the GTM motion that is silently leaking.",
      out: "Cohort risk map · pricing teardown",
    },
    {
      tag: "Indie / Solo",
      title: "You are one human against a category.",
      desc: "Get the brutal version of advice without paying $400/h for a 'fractional' anything.",
      out: "12-week kill-or-double plan",
    },
  ];
  return (
    <section id="personas" className="cream-bg-2 border-b border-black/90 relative">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-20">
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-4">
          — 04 · Personas
        </div>
        <h2 className="font-display text-[52px] lg:text-[68px] mb-12">
          Built for founders<br /> who hate&nbsp;
          <span className="red-mark">applause</span>.
        </h2>

        <div className="space-y-5">
          {rows.map((r, i) => (
            <div
              key={i}
              data-testid={`persona-${i}`}
              className="grid grid-cols-12 gap-6 items-center bg-[#fdfaf3] border border-black p-6 hard-shadow-sm"
            >
              <div className="col-span-12 md:col-span-2 font-mono text-[11px] tracking-[0.22em] uppercase border border-black px-3 py-1.5 inline-block w-fit">
                {r.tag}
              </div>
              <div className="col-span-12 md:col-span-5">
                <h3 className="font-display text-[26px] leading-tight">{r.title}</h3>
              </div>
              <div className="col-span-12 md:col-span-3 text-[13px] text-black/75 leading-snug">
                {r.desc}
              </div>
              <div className="col-span-12 md:col-span-2 font-mono text-[10px] tracking-[0.18em] uppercase text-black/65 border-l border-dashed border-black/30 pl-4">
                {r.out}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const tiers = [
    {
      name: "Solo",
      price: "0",
      tag: "no card",
      desc: "One full debate per week. For founders kicking tires.",
      feats: ["1 debate / week", "5-panelist verdict", "Markdown export", "Community discord"],
      cta: "Start free",
      dark: false,
    },
    {
      name: "Founder",
      price: "29",
      tag: "most picked",
      desc: "Unlimited debates and the founder report buyers actually read.",
      feats: [
        "Unlimited debates",
        "Investor-grade PDF",
        "Side-by-side iteration",
        "Objection tracker",
        "Email + Slack alerts",
      ],
      cta: "Get Founder",
      dark: true,
    },
    {
      name: "Studio",
      price: "99",
      tag: "teams",
      desc: "For accelerators, studios, and serial founders running many pitches.",
      feats: [
        "10 seats included",
        "Workspace + analytics",
        "Custom panelists",
        "API access",
        "White-label exports",
      ],
      cta: "Talk to us",
      dark: false,
    },
  ];
  return (
    <section id="pricing" className="cream-bg border-b border-black/90 relative">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-20">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-4">
              — 05 · Pricing
            </div>
            <h2 className="font-display text-[52px] lg:text-[68px] max-w-3xl">
              Cheaper than a<br /> bad hire. Honest<br /> like a great one.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-black/75">
            No annual lock-in. Cancel after one debate. We would rather you stay because the
            verdicts ship companies, not because of a contract.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div
              key={t.name}
              data-testid={`tier-${t.name.toLowerCase()}`}
              className={`relative border border-black p-7 hard-shadow ${
                t.dark ? "bg-[#0a0a0a] text-[#f0ebe3]" : "bg-[#fdfaf3] text-[#0a0a0a]"
              }`}
            >
              {t.dark && (
                <span className="absolute -top-3 right-5 tape rotate-[3deg] z-10 bg-[#ef3b2c] text-white border-black">
                  Most picked
                </span>
              )}
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase opacity-70">
                <span>{t.name}</span>
                <span>{t.tag}</span>
              </div>
              <div className="mt-7 font-display text-[72px] leading-none">
                ${t.price}
                <span className="font-mono text-[14px] opacity-60 ml-1">/mo</span>
              </div>
              <p className={`mt-5 text-[14px] leading-snug ${t.dark ? "text-[#f0ebe3]/80" : "text-black/75"}`}>
                {t.desc}
              </p>
              <div className={`my-6 ${t.dark ? "border-t border-dashed border-[#f0ebe3]/30" : "dotline"}`} />
              <ul className="space-y-2 font-mono text-[12px]">
                {t.feats.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className={t.dark ? "text-[#c8f549]" : "text-[#ef3b2c]"}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                data-testid={`tier-cta-${t.name.toLowerCase()}`}
                className={`mt-7 w-full px-5 py-3 font-mono text-[11px] tracking-[0.22em] uppercase border btn-brutal hard-shadow-sm flex items-center justify-center gap-2 ${
                  t.dark
                    ? "bg-[#f0ebe3] text-[#0a0a0a] border-[#f0ebe3]"
                    : "bg-[#0a0a0a] text-[#f0ebe3] border-black"
                }`}
              >
                {t.cta}
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const qs = [
    {
      q: "Is this just GPT with a prompt?",
      a: "No. It is a structured debate between five role-specific personas running on Claude Sonnet 4.5, with forced evidence, objection scoring, and a signed verdict — not a single chat turn.",
    },
    {
      q: "How long does a debate take?",
      a: "Median session is 120 seconds from pitch to packet. Long pitches with lots of context can take up to 4 minutes.",
    },
    {
      q: "Can I use my own panelists?",
      a: "Yes on Studio. You can replace any of the five default seats with a custom persona — your CFO, your ICP, your worst-case competitor.",
    },
    {
      q: "Do you store my idea?",
      a: "Only if you opt in. By default, pitches are deleted 24h after the debate. Workspaces can opt in to keep history.",
    },
    {
      q: "What does the verdict actually look like?",
      a: "A 1-page PDF: Kill / Conditional / Ship, a score per panelist, the three sharpest objections, and a 12-week experiment list to flip the verdict.",
    },
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <section id="faq" className="cream-bg-2 border-b border-black/90 relative">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/60 mb-4">
              — 06 · FAQ
            </div>
            <h2 className="font-display text-[52px] lg:text-[64px]">
              Things real<br /> founders ask<br /> us first.
            </h2>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-black/75">
              Quick answers before you hand the panel your pitch. If you have a sharper
              one, you will probably survive the debate.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {qs.map((item, i) => (
              <button
                key={i}
                data-testid={`faq-${i}`}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full text-left bg-[#fdfaf3] border border-black p-5 hard-shadow-sm btn-brutal"
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] tracking-[0.22em] text-black/50">
                      0{i + 1}
                    </span>
                    <span className="font-display text-[20px] leading-tight">{item.q}</span>
                  </div>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                  />
                </div>
                {open === i && (
                  <div className="mt-4 pl-12 pr-2 text-[14px] leading-relaxed text-black/75 border-t border-dashed border-black/25 pt-4">
                    {item.a}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="bg-[#0a0a0a] text-[#f0ebe3] relative overflow-hidden border-b border-black">
    <div className="absolute inset-0 opacity-[0.07]" style={{
      backgroundImage:
        "linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    }} />
    <div className="relative max-w-[1440px] mx-auto px-8 lg:px-14 py-24 text-center">
      <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#f0ebe3]/60 mb-6">
        — Final · The Verdict Loop
      </div>
      <h2 className="font-display text-[64px] sm:text-[96px] lg:text-[128px] leading-[0.9]">
        Ship the<br />
        idea that<br />
        <span className="red-mark">survives</span>.
      </h2>
      <p className="mt-8 max-w-xl mx-auto text-[15px] leading-relaxed text-[#f0ebe3]/75">
        Most founders confirm their bias. The honest ones run the debate first.
        Take 120 seconds and find out which one you are.
      </p>
      <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
        <a
          href="#validate"
          data-testid="final-cta-validate"
          className="btn-brutal bg-[#f0ebe3] text-[#0a0a0a] px-7 py-4 font-mono text-[12px] tracking-[0.22em] uppercase border border-[#f0ebe3] flex items-center gap-3 hard-shadow"
          style={{ boxShadow: "6px 6px 0 #ef3b2c" }}
        >
          Run the Debate
          <ArrowRight size={16} />
        </a>
        <a
          href="#features"
          data-testid="final-cta-tour"
          className="btn-brutal border border-[#f0ebe3]/40 px-7 py-4 font-mono text-[12px] tracking-[0.22em] uppercase flex items-center gap-3"
        >
          Tour the Panel
          <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="mt-10 font-mono text-[10px] tracking-[0.25em] uppercase text-[#f0ebe3]/55">
        No card · 120s session · cancel after one debate
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="cream-bg border-t border-black">
    <div className="max-w-[1440px] mx-auto px-8 lg:px-14 py-12">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#0a0a0a] text-[#f0ebe3] flex items-center justify-center font-display text-lg">
              ID
            </div>
            <div className="leading-tight">
              <div className="font-mono font-bold text-[12px] tracking-[0.18em]">IDEA DEBATER</div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-black/55">V.1.0 / 2026</div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-[13px] text-black/70 leading-relaxed">
            A stress-test for startup ideas. Built by founders who lost the year they spent
            on the wrong wedge.
          </p>
        </div>
        {[
          { t: "Product", l: ["Features", "Personas", "Pricing", "Changelog"] },
          { t: "Company", l: ["Manifesto", "Blog", "Careers", "Press"] },
          { t: "Legal", l: ["Terms", "Privacy", "Security", "Status"] },
        ].map((c) => (
          <div key={c.t}>
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-black/55 mb-4">
              {c.t}
            </div>
            <ul className="space-y-2 font-mono text-[12px]">
              {c.l.map((i) => (
                <li key={i}>
                  <a href="#" className="hover:text-[#ef3b2c]">
                    {i}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 dotline" />
      <div className="mt-6 flex items-center justify-between flex-wrap gap-4 font-mono text-[10px] tracking-[0.22em] uppercase text-black/55">
        <div>© 2026 Idea Debater Inc. · All verdicts final.</div>
        <div className="flex items-center gap-2">
          <span className="text-[#ef3b2c]">✦</span> Made with Claude Sonnet 4.5
        </div>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen cream-bg text-[#0a0a0a]" data-testid="landing-page">
      <Ticker />
      <Navbar />
      <Hero />
      <Stats />
      <InputSection />
      <Features />
      <Personas />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
