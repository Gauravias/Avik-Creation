import React, { useState } from 'react';
import { Calculator, IndianRupee, CheckCircle2 } from 'lucide-react';

export const RoyaltyCalculator: React.FC = () => {
  const [pages, setPages] = useState<number>(180);
  const [binding, setBinding] = useState<'paperback' | 'hardcover'>('paperback');
  const [interior, setInterior] = useState<'bw' | 'color'>('bw');
  const [mrp, setMrp] = useState<number>(299);

  // Print-on-Demand base cost estimation (INR)
  const perPageRate = interior === 'bw' ? 0.55 : 2.1;
  const bindingBase = binding === 'paperback' ? 35 : 95;
  const printCost = Math.round(bindingBase + pages * perPageRate);
  const recommendedMinMrp = Math.ceil((printCost * 1.45) / 10) * 10 - 1;
  const platformFee = Math.round(mrp * 0.15); // Standard marketplace distribution fee
  const netRoyalty = Math.max(0, mrp - printCost - platformFee);

  return (
    <section id="calculator" className="py-20 bg-slate-50/70 dark:bg-[#0d1322]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-blue dark:bg-brand-blue-bright/15 dark:text-brand-blue-bright">
            <Calculator className="h-3.5 w-3.5" /> Transparent Earnings
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Author Royalty Calculator
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600 dark:text-slate-400">
            Estimate your production cost and calculate your 100% net profit per copy before you publish.
          </p>
        </div>

        <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-12 md:p-8 dark:border-slate-800 dark:bg-[#111827]">
          {/* Controls */}
          <div className="space-y-6 md:col-span-7">
            <div>
              <div className="mb-2 flex justify-between text-sm font-semibold">
                <span>Number of Pages</span>
                <span className="text-brand-blue dark:text-brand-blue-bright">{pages} Pages</span>
              </div>
              <input
                type="range"
                min={40}
                max={600}
                step={10}
                value={pages}
                onChange={(e) => setPages(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-brand-orange dark:bg-slate-700"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>40 pages</span>
                <span>300 pages</span>
                <span>600 pages</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Book Format</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['paperback', 'hardcover'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setBinding(type)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-semibold capitalize transition ${
                        binding === type
                          ? 'border-brand-blue bg-brand-blue text-white dark:border-brand-blue-bright dark:bg-brand-blue-bright dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">Interior Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'bw', label: 'Black & White' },
                    { id: 'color', label: 'Full Color' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setInterior(item.id as 'bw' | 'color')}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition ${
                        interior === item.id
                          ? 'border-brand-blue bg-brand-blue text-white dark:border-brand-blue-bright dark:bg-brand-blue-bright dark:text-slate-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="mb-2 flex items-center justify-between text-sm font-semibold">
                <span>Your Selling Price (MRP in ₹)</span>
                <span className="text-xs font-normal text-slate-500">
                  Suggested Min MRP: ₹{recommendedMinMrp}
                </span>
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="number"
                  min={99}
                  max={4999}
                  value={mrp}
                  onChange={(e) => setMrp(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 font-semibold focus:border-brand-blue focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Results Card */}
          <div className="flex flex-col justify-between rounded-xl bg-gradient-to-br from-brand-blue to-brand-blue-dark p-6 text-white md:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Estimated Author Payout
              </p>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">₹{netRoyalty}</span>
                <span className="text-sm text-blue-200">/ copy sold</span>
              </div>

              <div className="mt-6 space-y-3 border-t border-white/15 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-100">Book MRP</span>
                  <span className="font-semibold">₹{mrp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-100">Print Production Cost</span>
                  <span className="font-semibold">- ₹{printCost}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-100">Channel Distribution (Est.)</span>
                  <span className="font-semibold">- ₹{platformFee}</span>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-4 flex items-center gap-2 text-xs text-blue-100">
                <CheckCircle2 className="h-4 w-4 text-brand-orange-light shrink-0" />
                <span>100% of net profit goes directly to your bank account.</span>
              </div>
              <a
                href="#plans"
                className="block w-full rounded-lg bg-brand-orange py-3 text-center text-sm font-bold text-white shadow-md transition hover:bg-brand-orange-light"
              >
                Publish With These Specs
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};