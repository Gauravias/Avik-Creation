import { useState, useEffect } from 'react';
import {
  Printer,
  ChevronRight,
  ChevronDown,
  PhoneCall,
  Mail,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  Globe2,
  Leaf,
  Zap,
  ShieldCheck,
  BookOpen,
  Ruler,
  FileText,
  Truck,
  Sparkles,
  Award,
} from 'lucide-react';

const POD_BENEFITS = [
  {
    title: 'Cost-Effective',
    desc: 'Save money by printing only what you need. With Print on Demand Books in India, you eliminate the risk of overproduction and reduce warehouse storage costs.',
    icon: ShieldCheck,
  },
  {
    title: 'Fast Turnaround',
    desc: 'Get your book into the hands of your readers quickly. Our automated digital press and efficient fulfillment process ensure orders are printed and dispatched promptly.',
    icon: Zap,
  },
  {
    title: 'High-Quality Printing',
    desc: 'We pride ourselves on delivering top-notch print quality. Your book will look bookstore-ready, with razor-sharp typography, rich blacks, and vibrant cover lamination.',
    icon: Printer,
  },
  {
    title: 'Global Reach',
    desc: 'With Print on Demand, your book can be available to readers worldwide. We handle single-copy printing, barcode compliance, and shipping so you can focus on writing.',
    icon: Globe2,
  },
  {
    title: 'Eco-Friendly',
    desc: 'By printing only what is ordered, we eliminate dead-stock pulping and reduce paper waste, making our Print on Demand Books a sustainable, environmentally friendly choice.',
    icon: Leaf,
  },
];

const SIZE_OPTIONS = ['5" × 8" Inches', '5.5" × 8.5" Inches', '5.75" × 8.75" Inches', '6" × 9" Inches', '8" × 11" Inches'];

const BINDING_OPTIONS = [
  { name: 'Center Pin', note: 'For pages up to 50' },
  { name: 'Perfect Binding', note: 'For pages more than 50' },
  { name: 'Perfect with Flap (Jacket)', note: 'Premium folded cover flaps' },
  { name: 'Hardcase', note: 'Rigid library-grade board' },
  { name: 'Hardcase with Jacket', note: 'Collector dust-jacket edition' },
];

const PAPER_OPTIONS = [
  { gsm: '300 GSM', role: 'Cover Stock (Standard)' },
  { gsm: '250 GSM', role: 'Cover Stock' },
  { gsm: '160 GSM', role: 'Cover / Jacket Stock' },
  { gsm: '80 GSM', role: 'Inner Content (Standard)' },
  { gsm: '58 GSM', role: 'Inner Content (On Author Demand)' },
];

const PUBLISHED_AUTHORS = [
  { name: 'डॉ. सुधाकर त्रिपाठी', genre: 'Hindi Literature & Essays', tag: 'Verified Author' },
  { name: 'आचार्य राघवेंद्र शुक्ल', genre: 'Indian Philosophy & Culture', tag: 'Verified Author' },
  { name: 'Siddharth Kulkarni', genre: 'Business & Startup Strategy', tag: 'Bestseller POD' },
  { name: 'Nandini Chatterjee', genre: 'Contemporary Fiction', tag: 'Verified Author' },
  { name: 'Abhishek Pratap Singh', genre: 'Competitive Exam & Academic', tag: 'Verified Author' },
  { name: 'Dr. Pallavi Deshmukh', genre: 'Medical & Life Sciences', tag: 'Verified Author' },
  { name: 'Rohanveer Malhotra', genre: 'Self-Help & Leadership', tag: 'Verified Author' },
  { name: 'डॉ. मीनाक्षी अवस्थी', genre: 'Poetry & Sahitya', tag: 'Verified Author' },
];

export function PrintOnDemand({
  companyName = 'Vagmine Books',
  whatsappNumber = '918299890048',
  phoneDisplay = '+91 82998 90048',
  emailAddress = 'jalajt41@gmail.com',
  onNavigate,
  onActionSelect,
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('5.5" × 8.5" Inches');
  const [selectedBinding, setSelectedBinding] = useState('Perfect Binding');
  const [selectedPaper, setSelectedPaper] = useState('300 GSM Cover + 80 GSM Inner');
  const [pressPhase, setPressPhase] = useState(0);

  const PRESS_PHASES = [
    { step: '01 · RIP & PREFLIGHT', detail: '300-DPI CMYK + Bleed Calibration' },
    { step: '02 · LASER IMAGING', detail: '80 GSM Natural Sheet Feed Active' },
    { step: '03 · PUR SPINE BIND', detail: '300 GSM Matte Cover Lamination' },
    { step: '04 · QC & DISPATCH', detail: 'Barcode Verified · Ready to Ship' },
  ];

  const POD_FAQS = [
    {
      q: `How does ${companyName}'s print on demand (POD) service work for books in India?`,
      a: `${companyName}'s POD service allows authors to submit their print-ready manuscript and cover files, set their retail MRP, and have books printed and shipped directly to customers as orders are placed. This eliminates large upfront print runs and removes inventory storage burdens.`,
    },
    {
      q: `What are the advantages of using ${companyName}'s print on demand service for publishing books in India?`,
      a: `Our POD service offers major advantages including zero bulk-printing capital, no warehouse storage fees, instant reprints whenever needed, and single-copy fulfillment—significantly reducing waste and financial risk for authors and publishers across India.`,
    },
    {
      q: `Are there reputable print on demand services for books available through ${companyName} in India?`,
      a: `Yes, ${companyName} provides a trusted, end-to-end Print on Demand service in India with commercial digital press quality, multiple binding options (Center Pin, Perfect, Hardcase), and nationwide distribution channels.`,
    },
    {
      q: 'How can I check Printing Quality of Books?',
      a: `Call ${phoneDisplay} (India) and ask for a printed sample book for quality verification. We will dispatch FREE printed sample copies directly to your address so you can inspect paper GSM, ink sharpness, and binding strength firsthand.`,
    },
    {
      q: `Can I sell print on demand books published through ${companyName} on major online platforms like Amazon in India?`,
      a: `Yes! Authors can sell their POD books published through ${companyName} on major online marketplaces including Amazon.in, Flipkart, and international retail networks—reaching readers across India and worldwide.`,
    },
    {
      q: `What legal considerations or copyright issues should I be aware of when using ${companyName}'s print on demand service in India?`,
      a: `Authors should ensure they hold original copyright or publishing rights to their manuscript and illustrations, obtain a valid ISBN, and review our transparent publishing agreement to safeguard intellectual property.`,
    },
    {
      q: `How long does it take to print and deliver a print on demand book through ${companyName} in India?`,
      a: `Printing and delivery timelines depend on binding type (paperback vs. hardcase) and delivery pin code. Typically, single-copy POD orders are printed, bound, and delivered within 4 to 10 business days across India.`,
    },
    {
      q: `What are the quality standards for print on demand books offered by ${companyName} in India?`,
      a: `${companyName} adheres to strict commercial book-production benchmarks—using calibrated 300 GSM covers, crisp 80 GSM (or 58 GSM on request) inner sheets, precision three-knife trimming, and durable PUR/Smyth binding.`,
    },
    {
      q: `Are there any specific formatting requirements for print on demand books through ${companyName} in India?`,
      a: `Yes, manuscripts should follow proper trim-size margins, 3 mm cover bleed, embedded fonts, and 300-DPI resolution. Our pre-press specialists also review and guide your layout before printing.`,
    },
    {
      q: `Can I use ${companyName}'s print on demand service to publish books in multiple languages in India?`,
      a: `Absolutely! We support Unicode print workflows for English, Hindi (Devanagari), Sanskrit, Marathi, Bengali, Tamil, Urdu, and other Indian & global languages.`,
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPressPhase((prev) => (prev + 1) % 4);
    }, 2200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = `Print-On-Demand Book Service in India | Zero Inventory Book Printing – ${companyName}`;

    const setMeta = (name, content, isProp = false) => {
      const selector = isProp ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (isProp) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta(
      'description',
      `Print on Demand Books in India by ${companyName}. Print single or bulk copies on 300 GSM cover & 80 GSM paper with Center Pin, Perfect, or Hardcase binding. Call ${phoneDisplay} for FREE sample copy.`,
    );
    setMeta(
      'keywords',
      `print on demand books in India, POD book printing India, single copy book printing India, self publishing print on demand, ${companyName}`,
    );
    setMeta(
      'og:title',
      `Print-On-Demand Book Service in India | ${companyName}`,
      true,
    );
    setMeta(
      'og:description',
      `Zero bulk inventory, fast turnaround, 300 GSM cover & 80 GSM inner paper, and nationwide delivery across India.`,
      true,
    );

    const schemaId = 'vagmine-pod-faq-schema';
    let script = document.getElementById(schemaId);
    if (!script) {
      script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: POD_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });

    return () => {
      document.title = prevTitle;
    };
  }, [companyName, phoneDisplay]);

  const triggerWhatsApp = (subject) => {
    if (onActionSelect) {
      onActionSelect(subject);
      return;
    }
    const text = `Hi ${companyName}, I want to inquire about Print-On-Demand Book Service (${subject}). Size: ${selectedSize}, Binding: ${selectedBinding}, Paper: ${selectedPaper}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-[#090d16] dark:text-slate-100">
      {/* Live Printing Press Keyframe Animations */}
      <style>{`
        @keyframes sheetFeedFlow {
          0% { transform: translateX(-110%) rotate(-1deg); opacity: 0; }
          18% { opacity: 1; }
          50% { transform: translateX(0%) rotate(0deg); opacity: 1; }
          82% { opacity: 1; }
          100% { transform: translateX(115%) rotate(1deg); opacity: 0; }
        }
        @keyframes laserHeadScan {
          0%, 100% { transform: translateY(-28px); }
          50% { transform: translateY(28px); }
        }
        @keyframes rollerSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes printedTextReveal {
          0%, 22% { clip-path: inset(0 100% 0 0); }
          55%, 100% { clip-path: inset(0 0% 0 0); }
        }
        @keyframes stackPulse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }
        .animate-sheet-feed {
          animation: sheetFeedFlow 4.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-laser-scan {
          animation: laserHeadScan 1.1s ease-in-out infinite;
        }
        .animate-roller {
          animation: rollerSpin 2.4s linear infinite;
        }
        .animate-ink-reveal {
          animation: printedTextReveal 4.4s ease-out infinite;
        }
        .animate-stack-bounce {
          animation: stackPulse 2.2s ease-in-out infinite;
        }
      `}</style>

      {/* Breadcrumb & Quality Sample Strip */}
      <div className="border-b border-orange-100 bg-[#FFF8F2] dark:border-slate-800 dark:bg-[#0d1322]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-bold text-slate-600 dark:text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate?.('/')}
              className="cursor-pointer transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <button
              type="button"
              onClick={() => onNavigate?.('/service')}
              className="cursor-pointer transition hover:text-[#E85D04] dark:hover:text-[#FFA600]"
            >
              Services
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#E85D04] dark:text-[#FF7300]">Print On Demand</span>
          </nav>

          <button
            type="button"
            onClick={() => triggerWhatsApp('FREE Printed Sample Copy Quality Check')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#E85D04] px-3.5 py-1 font-mono text-[11px] font-extrabold text-white shadow-xs transition hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950"
          >
            <Sparkles className="h-3 w-3" />
            <span>Check Our Printing Quality · Free Sample Copy</span>
          </button>
        </div>
      </div>

      {/* Hero Section + Live Animated Digital Printing Press */}
      <section className="relative overflow-hidden border-b border-orange-100 bg-gradient-to-b from-[#FFF8F2] via-white to-white py-12 sm:py-16 lg:py-20 dark:border-slate-800/80 dark:from-[#120b05] dark:via-[#090d16] dark:to-[#090d16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Intro Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E85D04]/30 bg-orange-50 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#E85D04] dark:border-[#FF7300]/30 dark:bg-[#FF7300]/10 dark:text-[#FFA600]">
                <Printer className="h-3.5 w-3.5" />
                <span>Print-On-Demand Book Service · Print on Demand India</span>
              </div>

              <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.12] dark:text-white">
                Welcome to <span className="text-[#E85D04] dark:text-[#FF7300]">{companyName}</span>{' '}
                — Print on Demand Books in India
              </h1>

              <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                Your trusted partner for Print on Demand Books in India. We understand that every
                author has a unique story to tell, and we help bring your vision to life with ease
                and efficiency—printing books only when an order is placed, with zero bulk-printing
                burden or unsold inventory.
              </p>

              {/* Free Sample Callout Banner */}
              <div className="mt-6 rounded-2xl border border-[#E85D04]/30 bg-orange-50/80 p-4 dark:border-[#FF7300]/30 dark:bg-[#0d1322]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#E85D04] dark:text-[#FFA600]">
                      Check Our Printing Quality Before Publishing
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-slate-800 sm:text-sm dark:text-slate-200">
                      Call <span className="underline">{phoneDisplay}</span> &amp; request FREE
                      printed sample books delivered to your address.
                    </p>
                  </div>
                  <a
                    href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-950 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#E85D04] dark:bg-[#FF7300] dark:text-slate-950"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => triggerWhatsApp('Start Print-On-Demand Book')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#E85D04] px-7 py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-[#E85D04]/25 transition hover:-translate-y-0.5 hover:bg-[#C2410C] dark:bg-[#FF7300] dark:text-slate-950 dark:hover:bg-[#FFA600]"
                >
                  <span>Print Your Book On Demand</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => triggerWhatsApp('Request Free Printed Quality Sample')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-800 transition hover:border-[#E85D04] hover:text-[#E85D04] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#FF7300] dark:hover:text-[#FFA600]"
                >
                  <BookOpen className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span>Check Printing Quality</span>
                </button>
              </div>
            </div>

            {/* Right Column: Animated Live Digital Printing Press Visualization */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-b from-[#0F172A] via-[#090D16] to-[#05070C] p-5 text-white shadow-2xl sm:p-7">
                {/* Press Header Status Bar */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </span>
                    <span className="font-mono text-xs font-extrabold tracking-wider text-slate-200 uppercase">
                      {companyName} · Live POD Press Engine
                    </span>
                  </div>
                  <span className="rounded-full bg-[#FF7300]/15 px-3 py-0.5 font-mono text-[11px] font-bold text-[#FFA600]">
                    1-Copy Minimum
                  </span>
                </div>

                {/* Mechanical Press Stage: Input Tray -> CMYK Laser Roller -> Finished Book Stack */}
                <div className="relative my-6 grid h-64 grid-cols-12 items-center gap-2 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#060911] px-3 py-4">
                  {/* Left: Blank 80 GSM Paper Feed Tray */}
                  <div className="col-span-3 flex flex-col items-center justify-center border-r border-dashed border-slate-800 pr-2 text-center">
                    <div className="relative h-24 w-16 rounded-md border border-slate-600 bg-[#FAF6EC] p-2 shadow-md">
                      <div className="h-1 w-8 rounded bg-slate-300" />
                      <div className="mt-1.5 h-1 w-10 rounded bg-slate-200" />
                      <div className="mt-1.5 h-1 w-7 rounded bg-slate-200" />
                      <span className="absolute bottom-1.5 left-1.5 font-mono text-[8px] font-black text-slate-500">
                        80 GSM
                      </span>
                    </div>
                    <span className="mt-2 font-mono text-[9px] font-bold uppercase text-slate-400">
                      Blank Sheet Feed
                    </span>
                  </div>

                  {/* Center: Active Print Drum & Laser Imaging Head */}
                  <div className="relative col-span-6 flex h-full flex-col items-center justify-center overflow-hidden">
                    {/* Top & Bottom Precision Rollers */}
                    <div className="flex w-full items-center justify-around">
                      {[0, 1, 2].map((r) => (
                        <div
                          key={r}
                          className="animate-roller flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#FF7300]/70 bg-slate-900"
                        >
                          <div className="h-3 w-0.5 bg-[#FFA600]" />
                        </div>
                      ))}
                    </div>

                    {/* Moving Sheet Getting Printed in Real Time */}
                    <div className="relative my-3 flex h-32 w-full items-center justify-center">
                      <div className="animate-sheet-feed relative flex h-28 w-36 flex-col justify-between rounded-r-lg border-l-4 border-[#E85D04] bg-[#FCF8EE] p-2.5 text-slate-900 shadow-[0_0_25px_rgba(255,115,0,0.3)]">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[7px] font-black text-[#E85D04] uppercase">
                            300 GSM COVER
                          </span>
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </div>

                        {/* Ink Reveal Layer */}
                        <div className="animate-ink-reveal space-y-1">
                          <p className="font-serif text-[10px] font-black leading-tight text-slate-950">
                            {companyName} Edition
                          </p>
                          <div className="h-1 w-full rounded bg-slate-800/80" />
                          <div className="h-1 w-4/5 rounded bg-slate-700/70" />
                          <div className="h-1 w-3/5 rounded bg-[#E85D04]" />
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-300 pt-1 font-mono text-[7px] font-bold text-slate-600">
                          <span>ISBN READY</span>
                          <span>CMYK OK</span>
                        </div>
                      </div>

                      {/* Glowing Orange/Cyan Laser Print Beam */}
                      <div
                        aria-hidden
                        className="animate-laser-scan pointer-events-none absolute inset-x-4 h-0.5 bg-gradient-to-r from-transparent via-[#FF7300] to-transparent shadow-[0_0_12px_#FF7300]"
                      />
                    </div>

                    {/* Bottom Roller Bar */}
                    <div className="flex w-full items-center justify-around">
                      {[0, 1, 2].map((r) => (
                        <div
                          key={r}
                          className="animate-roller flex h-6 w-6 items-center justify-center rounded-full border-2 border-slate-600 bg-slate-900"
                        >
                          <div className="h-3 w-0.5 bg-slate-400" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Bound Book Output Stack */}
                  <div className="col-span-3 flex flex-col items-center justify-center border-l border-dashed border-slate-800 pl-2 text-center">
                    <div className="animate-stack-bounce relative">
                      <div className="h-24 w-16 rounded-r-md border-l-4 border-[#FF7300] bg-gradient-to-br from-[#E85D04] to-[#9A3412] p-2 text-left shadow-lg">
                        <p className="font-serif text-[8px] font-black leading-tight text-white">
                          BOUND COPY
                        </p>
                        <div className="mt-2 h-0.5 w-6 bg-amber-200" />
                        <span className="absolute bottom-1.5 left-2 font-mono text-[7px] font-bold text-amber-100">
                          SHIPPED
                        </span>
                      </div>
                    </div>
                    <span className="mt-2 font-mono text-[9px] font-bold uppercase text-emerald-400">
                      Ready to Ship
                    </span>
                  </div>
                </div>

                {/* Live Telemetry Phase Pills */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {PRESS_PHASES.map((p, idx) => {
                    const active = idx === pressPhase;
                    return (
                      <div
                        key={p.step}
                        className={`rounded-xl border p-2.5 transition-all duration-300 ${
                          active
                            ? 'border-[#FF7300] bg-[#FF7300]/15 shadow-xs'
                            : 'border-slate-800 bg-slate-900/60 opacity-65'
                        }`}
                      >
                        <p className="font-mono text-[9px] font-extrabold text-[#FFA600]">
                          {p.step}
                        </p>
                        <p className="mt-0.5 text-[10px] leading-snug text-slate-300">
                          {p.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose & Benefits of Print on Demand Books in India */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Why Choose Print on Demand Books?
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Benefits of Print on Demand Books in India with {companyName}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Print on Demand (POD) is revolutionizing the publishing industry, allowing authors to
              print their books only when an order is placed—eliminating costly bulk printing and
              unsold inventory.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {POD_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-orange-100 bg-[#FFF8F2]/50 p-7 transition hover:-translate-y-0.5 hover:border-[#E85D04]/60 hover:shadow-lg dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E85D04]/10 text-[#E85D04] dark:bg-[#FF7300]/15 dark:text-[#FF7300]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-lg font-black text-slate-950 dark:text-white">
                    {benefit.title}:
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {benefit.desc}
                  </p>
                </div>
              );
            })}

            {/* Why Vagmine Books Summary Card */}
            <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#E85D04] to-[#C2410C] p-7 text-white shadow-xl dark:border dark:border-[#FF7300]/30 dark:from-[#1b1006] dark:to-[#120b05]">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 font-mono text-[11px] font-bold">
                  <Award className="h-3.5 w-3.5" />
                  <span>Why {companyName}?</span>
                </span>
                <h3 className="mt-4 text-xl font-black">
                  Flexibility, Creative Control &amp; Bookstore Quality
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/95 dark:text-slate-300">
                  At {companyName}, we support authors at every stage of their publishing journey—turning
                  your literary dreams into reality effortlessly and affordably.
                </p>
              </div>
              <button
                type="button"
                onClick={() => triggerWhatsApp('POD Publishing Consultation')}
                className="mt-5 inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full bg-slate-950 px-5 py-2.5 text-xs font-extrabold text-white transition hover:scale-[1.02] dark:bg-[#FF7300] dark:text-slate-950"
              >
                <span>Contact Us Today</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works + Interactive Print Spec Configurator */}
      <section className="border-y border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              4-Step Production Workflow
            </span>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-4xl dark:text-white">
              How Print-On-Demand Works at {companyName}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Steps 1, 3, 4 Column */}
            <div className="space-y-6 lg:col-span-5">
              {/* Step 1 */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]">
                <span className="font-mono text-xs font-black text-[#E85D04] dark:text-[#FF7300]">
                  STEP 01 · SUBMIT YOUR MANUSCRIPT
                </span>
                <h3 className="mt-1.5 text-lg font-black text-slate-950 dark:text-white">
                  Email Manuscript &amp; Cover Design
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Send your manuscript and cover design through email to{' '}
                  <a
                    href={`mailto:${emailAddress}`}
                    className="font-extrabold text-[#E85D04] underline dark:text-[#FFA600]"
                  >
                    {emailAddress}
                  </a>
                  . We accept multiple formats (.docx, print-ready PDF, InDesign) to make the
                  process smooth. While sending your manuscript, please mention your{' '}
                  <strong className="text-slate-900 dark:text-white">book title in the email subject</strong>{' '}
                  and the purpose of sending in the email body.
                </p>
              </div>

              {/* Step 3 */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]">
                <span className="font-mono text-xs font-black text-[#E85D04] dark:text-[#FF7300]">
                  STEP 03 · PRINT AND DISTRIBUTE
                </span>
                <h3 className="mt-1.5 text-lg font-black text-slate-950 dark:text-white">
                  Automated Single &amp; Bulk Fulfillment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Once an order is placed, we print, bind, quality-check, and ship the book directly
                  to you and your customers across India and worldwide.
                </p>
              </div>

              {/* Step 4 */}
              <div className="rounded-3xl border border-orange-100 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0d1322]">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#E85D04] dark:text-[#FF7300]" />
                  <span className="font-mono text-xs font-black text-[#E85D04] dark:text-[#FF7300]">
                    STEP 04 · SHIPPING CHARGES
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-black text-slate-950 dark:text-white">
                  Transparent Weight-Based Courier Billing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Shipping charges are billed strictly as per actual parcel weight in Kilograms—with
                  no hidden packaging markups.
                </p>
              </div>
            </div>

            {/* Step 2 Interactive Print Options Selector */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-orange-200/90 bg-white p-6 shadow-lg sm:p-8 dark:border-slate-800 dark:bg-[#0d1322]">
                <span className="font-mono text-xs font-black text-[#E85D04] dark:text-[#FF7300]">
                  STEP 02 · CHOOSE YOUR PRINT OPTIONS
                </span>
                <h3 className="mt-1.5 text-2xl font-black text-slate-950 dark:text-white">
                  Customize Trim Size, Binding &amp; Paper GSM
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                  Select your preferred specifications below—our team will guide you in making the
                  best choices to suit your book’s vision.
                </p>

                {/* Size Options */}
                <div className="mt-6">
                  <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Ruler className="h-3.5 w-3.5 text-[#E85D04]" />
                    <span>Size Options</span>
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SIZE_OPTIONS.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                          selectedSize === size
                            ? 'border-[#E85D04] bg-[#E85D04] text-white dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Binding Options */}
                <div className="mt-6">
                  <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <Layers className="h-3.5 w-3.5 text-[#E85D04]" />
                    <span>Binding Options</span>
                  </label>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {BINDING_OPTIONS.map((bind) => {
                      const active = selectedBinding === bind.name;
                      return (
                        <button
                          key={bind.name}
                          type="button"
                          onClick={() => setSelectedBinding(bind.name)}
                          className={`cursor-pointer rounded-xl border p-3 text-left transition ${
                            active
                              ? 'border-[#E85D04] bg-orange-50/90 dark:border-[#FF7300] dark:bg-[#FF7300]/15'
                              : 'border-slate-200 bg-slate-50/70 hover:border-[#E85D04]/50 dark:border-slate-800 dark:bg-slate-900/70'
                          }`}
                        >
                          <p className="text-xs font-extrabold text-slate-950 dark:text-white">
                            {bind.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {bind.note}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Cover & Paper Options */}
                <div className="mt-6">
                  <label className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    <FileText className="h-3.5 w-3.5 text-[#E85D04]" />
                    <span>Cover &amp; Paper GSM Options</span>
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PAPER_OPTIONS.map((paper) => {
                      const label = `${paper.gsm} (${paper.role})`;
                      const active = selectedPaper === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setSelectedPaper(label)}
                          className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition ${
                            active
                              ? 'border-[#E85D04] bg-[#E85D04] text-white dark:border-[#FF7300] dark:bg-[#FF7300] dark:text-slate-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#E85D04] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {paper.gsm} · {paper.role}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 rounded-xl border border-amber-200/80 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-200">
                    <strong>Note:</strong> Generally we use <strong>300 GSM paper</strong> for the
                    cover and <strong>80 GSM paper</strong> to print inner content, but on demand of
                    the author we can use <strong>58 GSM paper</strong> as well.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <a
                    href={`mailto:${emailAddress}?subject=${encodeURIComponent(
                      'POD Manuscript Submission - [Your Book Title]',
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#E85D04] hover:underline dark:text-[#FFA600]"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Email: {emailAddress}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => triggerWhatsApp('Custom POD Print Specification')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-[#E85D04] dark:bg-[#FF7300] dark:text-slate-950"
                  >
                    <span>Get POD Cost Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Published Authors Section (Freshly Updated Author Names) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
                Published Authors · Satisfied with Our Services &amp; Support
              </span>
              <h2 className="mt-1.5 text-2xl font-black text-slate-950 sm:text-4xl dark:text-white">
                Authors Publishing with {companyName}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate?.('/authors')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E85D04]/40 px-4 py-2 text-xs font-extrabold text-[#E85D04] transition hover:bg-[#E85D04] hover:text-white dark:border-[#FF7300]/40 dark:text-[#FFA600]"
            >
              <span>See All Authors</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PUBLISHED_AUTHORS.map((author) => (
              <div
                key={author.name}
                className="flex items-center gap-3.5 rounded-2xl border border-orange-100 bg-[#FFF8F2]/50 p-4 transition hover:border-[#E85D04]/60 dark:border-slate-800 dark:bg-[#0d1322]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E85D04] to-[#F48C06] font-serif text-sm font-black text-white">
                  {author.name.slice(0, 2)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-slate-950 dark:text-white">
                    {author.name}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {author.genre}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    {author.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common FAQs on Print on Demand Book in India */}
      <section className="border-t border-orange-100 bg-[#FFF8F2]/60 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#060911]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#E85D04] dark:text-[#FFA600]">
              Author Knowledge Base
            </span>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-4xl dark:text-white">
              Common FAQs on Print on Demand Book in India
            </h2>
          </div>

          <div className="mt-10 space-y-3.5">
            {POD_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className="overflow-hidden rounded-2xl border border-orange-100 bg-white dark:border-slate-800 dark:bg-[#0d1322]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-extrabold text-slate-950 sm:text-base dark:text-white">
                      {idx + 1}. {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#E85D04] transition-transform duration-200 dark:text-[#FF7300] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-300">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default PrintOnDemand;