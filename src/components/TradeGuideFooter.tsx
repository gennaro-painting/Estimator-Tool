import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Zap,
  Scale,
} from 'lucide-react';

export const TradeGuideFooter: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: 'How does this calculator price a painting job?',
      a: 'This calculator works exactly like a working painter walks a job on site. It measures gross wall & ceiling surface areas, automatically deducts door and window openings (so you never overpay for empty space), adds linear meters of trim, applies trade production rates (m²/hr or sqft/hr), and calculates paint volume with standard tin sizes and a 10% trade waste factor.',
    },
    {
      q: 'Why are door and window openings deducted?',
      a: 'A standard doorway is approx 1.7 m² (18.5 sq ft) and standard windows are 2.0 m² (21.5 sq ft). Deducting them gives true wall paint area. If doors or window frames are to be painted with enamel, they are priced as dedicated trim items at accurate trade hourly piece rates.',
    },
    {
      q: 'How does the surface prep level change the estimate?',
      a: 'Prep is where painting jobs are won or lost. Light prep includes basic wipe-down and minor nail holes. Standard prep adds filling hairline cracks, gap sealing, and sanding. Moderate & Heavy prep account for scraping flaking paint, plaster patching, and applying dedicated stain-blocking primer/sealers.',
    },
    {
      q: 'What is the difference between Room-by-Room Walk and Quick Estimate?',
      a: 'Quick Estimate lets you punch in room counts and general dimensions to get an immediate ballpark figure on a single screen. Room-by-Room Walk lets you specify exact dimensions, door types, window sizes, skirtings, architraves, feature walls, and stairwell access for each room individually.',
    },
    {
      q: 'Are these numbers fixed quotes?',
      a: 'Every number here is a guide estimate to plan around, not a fixed quote: a real price still needs eyes on the job. Paint sheen differences, existing wallpaper, high voids, furniture movement, and substrate condition can adjust final on-site pricing.',
    },
  ];

  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 text-xs">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Editorial description block */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-900/60 p-6 sm:p-8 rounded-2xl border border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Scale className="w-4 h-4" />
              <span>Priced the Way a Painter Quotes</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Walks a job the way you would walk it on site: room by room, wall and ceiling areas, doors and windows, skirtings and architraves, then the prep and the access.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Zap className="w-4 h-4" />
              <span>Built for Painters & Homeowners</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              The painter who wants a fast, defensible ballpark before writing a formal quote, and the homeowner who wants a sane number before the calls start.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>Auto-Saved in Your Browser</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Your job saves in the browser as you go, so you can step away and pick it back up. In a hurry, Quick Estimate adds a room or a wall and returns a figure on one screen.
            </p>
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>Estimating Logic & Trade Rules</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-3.5 text-left font-semibold text-slate-200 hover:text-amber-300 flex items-center justify-between gap-2 transition cursor-pointer text-xs"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-3.5 pb-3.5 text-slate-400 leading-relaxed border-t border-slate-800/60 pt-2 text-[11px]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tyso branding footer line */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-400">TYSO TOOLKIT</span>
            <span>·</span>
            <span>Small tools that do real work.</span>
          </div>

          <div className="text-slate-500">
            Guide estimates for planning purposes · Australian & International Trade Standards
          </div>
        </div>
      </div>
    </footer>
  );
};
