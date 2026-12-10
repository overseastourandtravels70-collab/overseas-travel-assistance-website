'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  CurrencyOption,
  ExpeditionTrek,
  IndianPackage,
  KailashRoute,
} from '@/lib/expeditions';

interface HomeClientProps {
  currencies: CurrencyOption[];
  kailashRoutes: KailashRoute[];
  indianPackages: IndianPackage[];
  featuredTreks: ExpeditionTrek[];
}

export default function HomeClient({
  currencies,
  kailashRoutes,
  indianPackages,
  featuredTreks,
}: HomeClientProps) {
  const [currency, setCurrency] = useState<CurrencyOption>(currencies[0]);
  const [selectedKailashId, setSelectedKailashId] = useState<string>(kailashRoutes[0].id);
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Kailash Mansarovar Yatra',
    travelMonth: 'Autumn 2026 (Oct–Nov)',
    travelers: '2',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const currentKailash =
    kailashRoutes.find((r) => r.id === selectedKailashId) || kailashRoutes[0];

  const regions = ['all', 'Everest', 'Annapurna', 'Manaslu', 'Langtang', 'Mustang'];
  const visibleTreks =
    regionFilter === 'all'
      ? featuredTreks
      : featuredTreks.filter((t) => t.region.toLowerCase() === regionFilter.toLowerCase());

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatLocal = (usd: number) => {
    const val = Math.round(usd * currency.rateToUSD);
    return `${currency.symbol}${val.toLocaleString()} ${currency.code}`;
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit inquiry.');
      }
      setSubmitMessage(data.message);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission error.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400 z-[60] pointer-events-none"
      />

      {/* Single-Row Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="text-left font-serif-luxury font-bold tracking-wider text-sm sm:text-base text-slate-950 whitespace-nowrap cursor-pointer"
          >
            OVERSEAS <span className="text-rose-600">TRAVEL ASSISTANCE</span>
          </button>

          <nav className="hidden lg:flex items-center gap-8 text-[13px] font-semibold text-slate-700">
            {[
              { id: 'kailash-mansarovar', label: 'Kailash Yatra' },
              { id: 'indian-tourists', label: 'Indian Tours' },
              { id: 'treks', label: 'Expeditions' },
              { id: 'safety', label: 'Safety Standards' },
              { id: 'contact', label: 'Operations Desk' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="agency-underline whitespace-nowrap py-1 hover:text-slate-950 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-950 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
            >
              <span>Plan Journey</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-800 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 px-6 py-4 space-y-2 bg-white">
            {[
              { id: 'kailash-mansarovar', label: 'Kailash Mansarovar Yatra' },
              { id: 'indian-tourists', label: 'Special Indian Packages' },
              { id: 'treks', label: 'Himalayan Treks' },
              { id: 'safety', label: 'Mountain Safety' },
              { id: 'contact', label: 'Contact & Operations Desk' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left py-2 text-sm font-semibold text-slate-800 border-b border-slate-100"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section
          id="hero"
          className="relative min-h-[86vh] flex flex-col justify-between bg-[#070B14] text-white overflow-hidden"
        >
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src="/images/hero-everest-ridge.jpg"
              alt="Mount Everest golden hour aerial ridge"
              className="w-full h-full object-cover opacity-55 animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-[#070B14]/65 to-[#070B14]/45" />
          </div>

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 flex-1 flex flex-col justify-between gap-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 text-[11px] uppercase tracking-[0.16em] text-slate-300">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-amber-300 font-semibold">Overseas Travel Assistance</span>
                <span className="text-slate-600">·</span>
                <span>Kathmandu &amp; Sitamarhi</span>
                <span className="text-slate-600">·</span>
                <span className="font-mono text-white">Govt. Regd 10ICYPM6628G1Z4</span>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="next-currency" className="text-slate-400">
                  Tariff
                </label>
                <select
                  id="next-currency"
                  value={currency.code}
                  onChange={(e) => {
                    const found = currencies.find((c) => c.code === e.target.value);
                    if (found) setCurrency(found);
                  }}
                  className="bg-slate-900 border border-white/15 rounded-md px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
                >
                  {currencies.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} ({c.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="max-w-4xl space-y-5 my-auto">
              <h1
                className="font-display font-extrabold tracking-tight leading-[1.03]"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
              >
                Explore the Himalayas.{' '}
                <span className="text-amber-200">Travel with clinical confidence.</span>
              </h1>
              <p className="text-base sm:text-xl text-slate-200 max-w-2xl leading-relaxed">
                High-altitude trekking, Kailash Mansarovar Yatra, pure Sattvic hospitality, and physician-guided acclimatization across Nepal &amp; Tibet.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollTo('kailash-mansarovar')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                >
                  <span>Kailash Yatra 2027-28</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTo('treks')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
                >
                  <span>Explore Treks</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-[#0A101D]/85">
              {[
                { label: '5,630m', sub: 'Max Pass Altitude' },
                { label: '24 / 7', sub: 'Heli Rescue Network' },
                { label: '100%', sub: 'Pure Veg & Jain Food' },
                { label: '16+ Yrs', sub: 'Nepal–India Operations' },
              ].map((stat) => (
                <div key={stat.sub} className="p-4">
                  <div className="text-xl sm:text-2xl font-display font-bold tabular-nums">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-400">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Kailash Mansarovar Yatra */}
        <section id="kailash-mansarovar" className="py-20 bg-[#070B14] text-white border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-10">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400 mb-2">
                01 / Sacred Tibet Pilgrimage
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight">
                Kailash Mansarovar Yatra
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
              {kailashRoutes.map((route, idx) => {
                const active = selectedKailashId === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    onClick={() => setSelectedKailashId(route.id)}
                    className={`relative text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 border-amber-400/70 text-white'
                        : 'bg-slate-950/60 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="nextKailashTab"
                        className="absolute inset-x-4 top-0 h-[2px] bg-amber-400"
                      />
                    )}
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-amber-300 mb-1">
                      Route 0{idx + 1} · {route.duration.split('/')[0].trim()}
                    </div>
                    <div className="text-sm font-bold line-clamp-1">
                      {route.title.split('(')[0].trim()}
                    </div>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentKailash.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-[#0C1322] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 relative min-h-[280px]">
                  <img
                    src={currentKailash.image}
                    alt={currentKailash.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent" />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-amber-300 font-bold block mb-1">
                        {currentKailash.badge}
                      </span>
                      <h3 className="text-2xl font-extrabold font-display">
                        {currentKailash.title}
                      </h3>
                    </div>
                    <div className="tabular-nums text-right">
                      <span className="text-3xl font-extrabold text-amber-300 font-display">
                        ${currentKailash.priceUSD.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400 ml-1">USD</span>
                      {currency.code !== 'USD' && (
                        <div className="text-xs text-amber-200 font-semibold">
                          ≈ {formatLocal(currentKailash.priceUSD)}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {currentKailash.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentKailash.highlights.map((h) => (
                      <div key={h} className="flex items-start gap-2 text-xs text-slate-200">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`https://wa.me/9157655752?text=${encodeURIComponent(
                        `Namaste! Inquiring about ${currentKailash.title} ($${currentKailash.priceUSD} USD).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp Yatra Desk</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollTo('contact')}
                      className="px-5 py-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Request Batch Dates
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Indian Packages */}
        <section id="indian-tourists" className="py-20 bg-[#F8FAFC] border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-10">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                02 / Cross-Border Sacred Circuits
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Special Packages for Indian Tourists
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {indianPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 min-h-[220px]">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-700 mb-1">
                        {pkg.badge}
                      </div>
                      <h3 className="text-xl font-bold text-slate-950 font-display">{pkg.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{pkg.subtitle}</p>
                      <div className="space-y-1.5 mt-4">
                        {pkg.highlights.map((item) => (
                          <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div className="tabular-nums">
                        <span className="text-2xl font-extrabold text-slate-950 font-display">
                          ${pkg.priceUSD} USD
                        </span>
                        {currency.code !== 'USD' && (
                          <div className="text-[11px] text-rose-600 font-bold">
                            ≈ {formatLocal(pkg.priceUSD)}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => scrollTo('contact')}
                        className="px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-rose-600 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Himalayan Treks */}
        <section id="treks" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-rose-600 mb-2">
                  03 / Expedition Portfolio
                </div>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                  Featured Himalayan Treks
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {regions.map((reg) => (
                  <button
                    key={reg}
                    type="button"
                    onClick={() => setRegionFilter(reg)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold capitalize cursor-pointer ${
                      regionFilter === reg
                        ? 'bg-slate-950 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {reg === 'all' ? 'All Regions' : reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleTreks.map((trek) => (
                <article
                  key={trek.id}
                  className="rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={trek.image}
                        alt={trek.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex justify-between text-xs text-white font-semibold tabular-nums">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-amber-300" />
                          {trek.durationDays} Days
                        </span>
                        <span className="flex items-center gap-1">
                          <Mountain className="w-3.5 h-3.5 text-cyan-300" />
                          {trek.maxAltitudeMeters.toLocaleString()}m
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500 mb-1.5">
                        {trek.region} · {trek.difficulty}
                      </div>
                      <h3 className="text-xl font-bold text-slate-950 font-display mb-2">
                        {trek.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{trek.overview}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="tabular-nums">
                      <span className="text-xl font-extrabold text-slate-950 font-display">
                        ${trek.priceUSD.toLocaleString()} USD
                      </span>
                      {currency.code !== 'USD' && (
                        <div className="text-[11px] text-rose-600 font-bold">
                          ≈ {formatLocal(trek.priceUSD)}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollTo('contact')}
                      className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Book
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Section */}
        <section id="safety" className="py-16 bg-[#F8FAFC] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Government Registered Enterprise',
                desc: 'Regd. No. 10ICYPM6628G1Z4 with direct hubs in Sitamarhi & Kathmandu.',
              },
              {
                icon: Compass,
                title: 'Licensed Sherpa & Oximetry',
                desc: 'Twice-daily SpO2 monitoring, oxygen support, and helicopter rescue coordination.',
              },
              {
                icon: MessageCircle,
                title: 'Pure Veg & Jain Kitchen',
                desc: 'Fresh Sattvic meals prepared daily by trained mountain Maharaj teams.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-6 rounded-2xl bg-white border border-slate-200 space-y-2">
                  <Icon className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-950 font-display">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Desk wired to Next.js /api/inquiry */}
        <section id="contact" className="py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 p-8 rounded-2xl bg-[#070B14] text-white space-y-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-400">
                04 / Operations Desk
              </div>
              <h2 className="text-3xl font-extrabold font-display">Connect Directly</h2>
              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex items-center gap-2.5 tabular-nums">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>India: +91 9157655752 · Nepal: +977 9812117278</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-rose-400" />
                  <span>overseastourandtravels70@gmail.com</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span>
                    Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore, Sitamarhi, Bihar – 843331
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200">
              {submitMessage ? (
                <div className="py-8 text-center space-y-3">
                  <Check className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="text-xl font-bold text-slate-950 font-display">{submitMessage}</h3>
                  <button
                    type="button"
                    onClick={() => setSubmitMessage(null)}
                    className="px-4 py-2 rounded-lg bg-slate-950 text-white text-xs font-bold uppercase cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  {submitError && (
                    <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 font-semibold">
                      {submitError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp / Phone *"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs"
                    />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs"
                  />
                  <textarea
                    rows={3}
                    placeholder="Trip details, preferred dates, or Pure Veg/Jain requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-lg bg-slate-950 hover:bg-rose-600 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#070B14] border-t border-white/10 text-slate-400 py-8 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © {new Date().getFullYear()} Overseas Travel Assistance · Regd. No. 10ICYPM6628G1Z4
          </div>
          <div>overseastourandtravels70@gmail.com</div>
        </div>
      </footer>
    </div>
  );
}
