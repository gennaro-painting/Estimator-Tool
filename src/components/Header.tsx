import React from 'react';
import {
  Paintbrush,
  Zap,
  Layers,
  Sliders,
  FileSpreadsheet,
  FolderOpen,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import {
  EstimatorMode,
  ProjectScope,
  UnitSystem,
  CurrencyCode,
  ProjectEstimateResult,
} from '../types/estimator';
import { CURRENCY_LABELS } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  mode: EstimatorMode;
  setMode: (mode: EstimatorMode) => void;
  scope: ProjectScope;
  setScope: (scope: ProjectScope) => void;
  unit: UnitSystem;
  setUnit: (unit: UnitSystem) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  lastSavedTime: string;
  estimate: ProjectEstimateResult;
  onOpenSettings: () => void;
  onOpenTakeoff: () => void;
  onOpenProposal: () => void;
  onOpenSavedJobs: () => void;
  onOpenPresets: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  setMode,
  scope,
  setScope,
  unit,
  setUnit,
  currency,
  setCurrency,
  lastSavedTime,
  estimate,
  onOpenSettings,
  onOpenTakeoff,
  onOpenProposal,
  onOpenSavedJobs,
  onOpenPresets,
}) => {
  const { config } = useTheme();

  const totalTins = estimate.paintCans.reduce(
    (acc, c) => acc + c.recommendedTins.reduce((sum, t) => sum + t.count, 0),
    0
  );

  return (
    <header className="bg-slate-900/95 backdrop-blur-md text-slate-100 border-b border-slate-800 sticky top-0 z-30 shadow-lg shadow-black/20">
      {/* Top Utility Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-bold tracking-wider">
            <span
              className="font-black px-2 py-0.5 rounded text-[11px] uppercase tracking-widest shadow-sm transition-colors"
              style={{ backgroundColor: config.primaryHex, color: '#020617' }}
            >
              TYSO
            </span>
            <span className="text-slate-400 font-semibold tracking-wide">TOOLBOX</span>
            <span className="text-slate-600">/</span>
            <span className="text-white font-bold tracking-tight">PAINTING ESTIMATOR</span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full font-mono">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>{lastSavedTime || 'Saved in browser'}</span>
          </span>
        </div>

        {/* Global Controls: Unit & Currency & Presets */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          {/* Templates Button */}
          <button
            onClick={onOpenPresets}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium transition cursor-pointer shadow-sm"
            title="Load template benchmark jobs"
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span className="hidden md:inline">Presets</span>
          </button>

          {/* Saved Jobs */}
          <button
            onClick={onOpenSavedJobs}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-medium transition cursor-pointer shadow-sm"
            title="Saved estimates bank"
          >
            <FolderOpen className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span className="hidden md:inline">Saved Jobs</span>
          </button>

          {/* Unit Switcher */}
          <div className="flex items-center bg-slate-950/80 rounded-lg p-0.5 border border-slate-800">
            <button
              onClick={() => setUnit('metric')}
              title="Metric Standard (m² / L)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition cursor-pointer ${
                unit === 'metric'
                  ? 'text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              style={unit === 'metric' ? { backgroundColor: config.primaryHex } : {}}
            >
              m² (Metric)
            </button>
            <button
              onClick={() => setUnit('international')}
              title="International SI System (m² / L)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition cursor-pointer ${
                unit === 'international'
                  ? 'text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              style={unit === 'international' ? { backgroundColor: config.primaryHex } : {}}
            >
              SI (Intl)
            </button>
            <button
              onClick={() => setUnit('imperial')}
              title="Imperial Units (sq ft / Gallons)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition cursor-pointer ${
                unit === 'imperial'
                  ? 'text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              style={unit === 'imperial' ? { backgroundColor: config.primaryHex } : {}}
            >
              sq ft (US)
            </button>
          </div>

          {/* Currency Switcher */}
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            aria-label="Currency"
            className="bg-slate-950 text-slate-200 border border-slate-800 rounded-lg px-2.5 py-1 text-xs font-mono font-semibold focus:outline-none cursor-pointer shadow-sm input-focus-theme"
          >
            {(Object.keys(CURRENCY_LABELS) as CurrencyCode[]).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {/* Trade Settings Button */}
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition cursor-pointer shadow-sm"
            title="Adjust painter trade rates, paint costs & margins"
          >
            <Sliders className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span className="hidden lg:inline font-medium">Rates & Costs</span>
          </button>
        </div>
      </div>

      {/* Main Navigation & View Mode Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Estimator Mode Switch: Detailed vs Quick */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="inline-flex bg-slate-950 p-1 rounded-xl border border-slate-800 w-full sm:w-auto shadow-inner">
            <button
              onClick={() => setMode('detailed')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === 'detailed'
                  ? 'text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={mode === 'detailed' ? { backgroundColor: config.primaryHex } : {}}
            >
              <Layers className="w-4 h-4" />
              <span>Room-by-Room Walk</span>
            </button>
            <button
              onClick={() => setMode('quick')}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                mode === 'quick'
                  ? 'text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={mode === 'quick' ? { backgroundColor: config.primaryHex } : {}}
            >
              <Zap className="w-4 h-4" />
              <span>Quick Estimate</span>
            </button>
          </div>

          {/* If Detailed mode, show Scope filter */}
          {mode === 'detailed' && (
            <div className="hidden sm:inline-flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs shadow-inner">
              <button
                onClick={() => setScope('both')}
                className={`px-3 py-1 rounded-md font-semibold transition cursor-pointer ${
                  scope === 'both' ? 'bg-slate-800 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All Scope
              </button>
              <button
                onClick={() => setScope('interior')}
                className={`px-3 py-1 rounded-md font-semibold transition cursor-pointer ${
                  scope === 'interior' ? 'bg-slate-800 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Interior
              </button>
              <button
                onClick={() => setScope('exterior')}
                className={`px-3 py-1 rounded-md font-semibold transition cursor-pointer ${
                  scope === 'exterior' ? 'bg-slate-800 text-white font-bold shadow-sm' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Exterior
              </button>
            </div>
          )}
        </div>

        {/* Action buttons: Take-off & Formal Quote */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
          <button
            onClick={onOpenTakeoff}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs sm:text-sm font-semibold transition cursor-pointer shadow-sm hover:border-slate-600"
          >
            <Paintbrush className="w-4 h-4" style={{ color: config.primaryHex }} />
            <span>Paint Take-Off ({totalTins} Tins)</span>
          </button>

          <button
            onClick={onOpenProposal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-lg transition cursor-pointer active:scale-98"
            style={{
              backgroundColor: config.primaryHex,
              color: '#020617',
              boxShadow: `0 10px 25px -5px ${config.primaryHex}40`,
            }}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Client Proposal & PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
