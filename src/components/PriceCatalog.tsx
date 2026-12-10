import React, { useState } from 'react';
import { Currency, CatalogItem } from '../types.ts';
import { catalogItems } from '../data/catalog.ts';
import { currencies } from '../data/currencies.ts';
import { Reveal } from './Reveal.tsx';
import { MessageCircle, Search } from 'lucide-react';

interface PriceCatalogProps {
  currentCurrency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onOpenInquiry: (subject?: string) => void;
}

export const PriceCatalog: React.FC<PriceCatalogProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenInquiry,
}) => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const regions = ['all', 'Kailash', 'Everest', 'Annapurna', 'Langtang', 'Manaslu', 'Mustang'];

  const filteredItems = catalogItems.filter((item) => {
    const matchesRegion = selectedRegion === 'all' || item.region === selectedRegion;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.region.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const handleWhatsAppBooking = (item: CatalogItem) => {
    const converted = Math.round(item.priceUSD * currentCurrency.rateToUSD);
    const text = `Namaste Overseas Travel Assistance!\nI am inquiring about the ${item.title} package:\n- Duration: ${item.durationDays} Days\n- Official Price: $${item.priceUSD} USD (${currentCurrency.symbol}${converted.toLocaleString()} ${currentCurrency.code})\n- Region: ${item.region} | Max Alt: ${item.maxAltitude}\nPlease share available departure dates and complete details.`;
    const url = `https://wa.me/9157655752?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="price-list" aria-labelledby="price-list-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 mb-2">
                06 / Transparent Expedition Tariffs
              </div>
              <h2 id="price-list-heading" className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 font-display tracking-tight">
                Official Price Catalog
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Rates include licensed Sherpa guides, park permits, lodge accommodations, and trail medical safety gear—switch currencies below for instant conversion.
            </p>
          </div>
        </Reveal>

        {/* Filter, Search & Currency Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter tariff catalog by region">
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                aria-pressed={selectedRegion === reg}
                onClick={() => setSelectedRegion(reg)}
                className={`px-3 py-2 rounded-lg text-xs font-bold capitalize transition-colors duration-150 cursor-pointer ${
                  selectedRegion === reg
                    ? 'bg-slate-950 text-white'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {reg === 'all' ? 'All Routes' : reg}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="text"
                aria-label="Search route or region"
                placeholder="Search route or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-none focus:border-slate-950"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="catalog-currency" className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Currency
              </label>
              <select
                id="catalog-currency"
                value={currentCurrency.code}
                onChange={(e) => {
                  const found = currencies.find((c) => c.code === e.target.value);
                  if (found) onCurrencyChange(found);
                }}
                className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:border-slate-950 cursor-pointer"
              >
                {currencies.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.code} ({curr.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Hairline Architectural Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-xs border-collapse">
            <caption className="sr-only">
              Official Himalayan Expedition and Pilgrimage Tariff Catalog
            </caption>
            <thead>
              <tr className="bg-slate-950 text-white uppercase text-[10px] font-bold tracking-[0.14em]">
                <th scope="col" className="py-3.5 px-5">Expedition Route</th>
                <th scope="col" className="py-3.5 px-4">Region</th>
                <th scope="col" className="py-3.5 px-4">Duration</th>
                <th scope="col" className="py-3.5 px-4">Difficulty</th>
                <th scope="col" className="py-3.5 px-4">Max Elevation</th>
                <th scope="col" className="py-3.5 px-5 text-right">Tariff Rate</th>
                <th scope="col" className="py-3.5 px-5 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-medium">
              {filteredItems.map((item) => {
                const converted = Math.round(item.priceUSD * currentCurrency.rateToUSD);
                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-950 text-sm">{item.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                        {item.highlights.join(' · ')}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                      {item.region}
                    </td>
                    <td className="py-4 px-4 text-slate-700 font-semibold whitespace-nowrap tabular-nums">
                      {item.durationDays} Days
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          item.difficulty.includes('Strenuous')
                            ? 'text-rose-700'
                            : item.difficulty.includes('Challenging')
                            ? 'text-amber-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {item.difficulty}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-slate-700 font-mono whitespace-nowrap tabular-nums">
                      {item.maxAltitude}
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap tabular-nums">
                      <div className="font-extrabold text-base text-slate-950 font-display">
                        ${item.priceUSD.toLocaleString()} USD
                      </div>
                      {currentCurrency.code !== 'USD' && (
                        <div className="text-[11px] text-rose-600 font-bold">
                          ≈ {currentCurrency.symbol}
                          {converted.toLocaleString()} {currentCurrency.code}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-5 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleWhatsAppBooking(item)}
                          className="min-w-[40px] min-h-[40px] p-2.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                          title="Inquire via WhatsApp"
                          aria-label={`Inquire on WhatsApp about ${item.title}`}
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenInquiry(`Rate Catalog Inquiry: ${item.title}`)}
                          className="min-h-[40px] px-3.5 py-2 rounded-lg bg-slate-950 hover:bg-rose-700 text-white font-bold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Inquire
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
