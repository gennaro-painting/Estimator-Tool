import React from 'react';
import {
  X,
  Sparkles,
  Home,
  Building,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { UnitSystem } from '../types/estimator';
import { useTheme } from '../context/ThemeContext';

interface PresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPreset: (presetType: 'standard_metric' | 'standard_international' | 'standard_imperial' | 'empty') => void;
  unit: UnitSystem;
}

export const PresetsModal: React.FC<PresetsModalProps> = ({
  isOpen,
  onClose,
  onSelectPreset,
  unit,
}) => {
  const { config, setTheme } = useTheme();

  if (!isOpen) return null;

  const presets = [
    {
      id: 'full_house',
      title: 'Full 3-Bedroom House (Interior & Exterior)',
      desc: 'Master Bedroom, Living & Dining, Hallway, Front & Rear Exterior elevations. Complete benchmark project.',
      tag: 'Most Popular',
      action: () => {
        onSelectPreset(unit === 'international' ? 'standard_international' : unit === 'metric' ? 'standard_metric' : 'standard_imperial');
      },
      icon: Home,
    },
    {
      id: 'international_si',
      title: 'Option B: International Unit System Benchmark (SI: m² / L)',
      desc: 'Sets International SI Units (metres, m², Litres), €48/hr rate, 20% VAT, ISO standard 2.5L/5L/10L container take-off with Azure/Cyan palette.',
      tag: 'Option B · SI Standard',
      action: () => {
        onSelectPreset('standard_international');
        setTheme('cyan-blue');
      },
      icon: Zap,
    },
    {
      id: 'metric_standard',
      title: 'Option A: Australian Standard Trade Benchmark',
      desc: 'Sets $65 AUD/hr, 10% GST, standard metric m² rates, Dulux Wash & Wear 10L/15L/4L tin specifications with Amber Gold palette.',
      tag: 'Option A · Aussie Trade',
      action: () => {
        onSelectPreset('standard_metric');
        setTheme('amber-gold');
      },
      icon: Home,
    },
    {
      id: 'us_standard',
      title: 'US Standard Trade Benchmark',
      desc: 'Sets $55 USD/hr, imperial sq ft rates, Sherwin-Williams / Benjamin Moore gallon specifications.',
      tag: 'US Trade',
      action: () => {
        onSelectPreset('standard_imperial');
      },
      icon: Building,
    },
    {
      id: 'blank',
      title: 'Blank Canvas (Start from Scratch)',
      desc: 'Clears all existing rooms and elevations so you can start measuring an empty job on site.',
      tag: 'Empty',
      action: () => onSelectPreset('empty'),
      icon: RotateCcw,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-slate-800/90 px-6 py-4 flex items-center justify-between border-b border-slate-700">
          <div className="flex items-center gap-2.5">
            <span
              className="p-2 rounded-lg border"
              style={{
                backgroundColor: `${config.primaryHex}18`,
                borderColor: `${config.primaryHex}40`,
                color: config.primaryHex,
              }}
            >
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Estimator Templates & Presets</h3>
              <p className="text-xs text-slate-400">
                Load pre-configured painting jobs for instant estimation.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-3 max-h-[70vh] overflow-y-auto text-xs">
          {presets.map((p) => {
            const Icon = p.icon;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  p.action();
                  onClose();
                }}
                className="w-full text-left p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:bg-slate-950/80 transition cursor-pointer flex items-start gap-3.5 group"
                style={{
                  borderColor: undefined,
                }}
              >
                <span
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 shrink-0 transition-colors"
                  style={{ color: config.primaryHex }}
                >
                  <Icon className="w-5 h-5" />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-white text-sm group-hover:text-white transition">
                      {p.title}
                    </span>
                    <span
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded border shrink-0"
                      style={{
                        backgroundColor: `${config.primaryHex}15`,
                        borderColor: `${config.primaryHex}40`,
                        color: config.primaryHex,
                      }}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-slate-800/80 px-6 py-3 flex justify-end border-t border-slate-700">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs transition cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
