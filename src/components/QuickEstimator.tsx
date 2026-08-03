import React from 'react';
import {
  Zap,
  ArrowRight,
  Sparkles,
  Layers,
  Building,
  Paintbrush,
  Clock,
  Coins,
} from 'lucide-react';
import {
  QuickEstimatorState,
  TradeSettings,
  UnitSystem,
  CurrencyCode,
  ProjectEstimateResult,
} from '../types/estimator';
import { formatCurrency, formatArea, formatVolume } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface QuickEstimatorProps {
  state: QuickEstimatorState;
  onChange: (updates: Partial<QuickEstimatorState>) => void;
  settings: TradeSettings;
  unit: UnitSystem;
  currency: CurrencyCode;
  estimate: ProjectEstimateResult;
  onConvertToDetailed: () => void;
  onOpenProposal: () => void;
  onOpenTakeoff: () => void;
}

export const QuickEstimator: React.FC<QuickEstimatorProps> = ({
  state,
  onChange,
  unit,
  currency,
  estimate,
  onConvertToDetailed,
  onOpenProposal,
  onOpenTakeoff,
}) => {
  const { config } = useTheme();

  const roomSizeLabels = {
    small: {
      name: 'Small Room',
      dims: unit === 'imperial' ? '11ft × 10ft (~110 sq ft)' : '3.2m × 3.0m (~10m²)',
      eg: 'Bed 3, Study, Laundry, Nursery',
    },
    medium: {
      name: 'Standard Room',
      dims: unit === 'imperial' ? '14ft × 12ft (~170 sq ft)' : '4.2m × 3.8m (~16m²)',
      eg: 'Master Bedroom, Dining, Bed 2',
    },
    large: {
      name: 'Large Room',
      dims: unit === 'imperial' ? '18ft × 15ft (~270 sq ft)' : '5.5m × 4.5m (~25m²)',
      eg: 'Lounge, Open Family, Kitchen-Dining',
    },
    huge: {
      name: 'Huge / Open Plan',
      dims: unit === 'imperial' ? '23ft × 18ft (~410 sq ft)' : '7.0m × 5.5m (~38m²)',
      eg: 'Great Room, Double Living & Meals',
    },
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Intro banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg shadow-black/20">
        <div>
          <div
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border"
            style={{
              backgroundColor: `${config.primaryHex}18`,
              borderColor: `${config.primaryHex}45`,
              color: config.primaryHex,
            }}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Single Screen Ballpark</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Quick Estimate Calculator
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1.5 max-w-xl leading-relaxed">
            In a hurry? Dial in the rooms, average dimensions, scope surfaces and condition to return a real working painter's figure on one screen.
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 shrink-0">
          <div className="text-left sm:text-right">
            <div className="text-xs font-medium text-slate-400">Estimated Guide Price</div>
            <div
              className="text-2xl sm:text-3xl font-mono font-black"
              style={{ color: config.primaryHex }}
            >
              {formatCurrency(estimate.totalIncTax, currency)}
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              {formatCurrency(estimate.priceRangeLow, currency)} – {formatCurrency(estimate.priceRangeHigh, currency)} range
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Controls on left, Live price card on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Quick inputs */}
        <div className="lg:col-span-7 space-y-5">
          {/* Step 1: Number of rooms */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-white flex items-center gap-2.5">
                <span
                  className="w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shadow-sm text-slate-950"
                  style={{ backgroundColor: config.primaryHex }}
                >
                  1
                </span>
                <span>Number of Rooms</span>
              </label>

              <span
                className="font-mono text-base font-bold px-3 py-1 rounded-xl border"
                style={{
                  backgroundColor: `${config.primaryHex}15`,
                  borderColor: `${config.primaryHex}40`,
                  color: config.primaryHex,
                }}
              >
                {state.roomCount} {state.roomCount === 1 ? 'Room' : 'Rooms'}
              </span>
            </div>

            {/* Quick buttons */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => onChange({ roomCount: num })}
                  className={`py-2 rounded-xl font-mono text-xs sm:text-sm font-bold transition cursor-pointer ${
                    state.roomCount === num
                      ? 'text-slate-950 shadow-md'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:bg-slate-800 hover:text-white'
                  }`}
                  style={state.roomCount === num ? { backgroundColor: config.primaryHex } : {}}
                >
                  {num}
                </button>
              ))}
            </div>

            {/* Slider */}
            <input
              type="range"
              min="1"
              max="15"
              step="1"
              value={state.roomCount}
              onChange={(e) => onChange({ roomCount: parseInt(e.target.value) || 1 })}
              className="w-full cursor-pointer h-2 bg-slate-950 rounded-lg"
              style={{ accentColor: config.primaryHex }}
            />
          </div>

          {/* Step 2: Average Room Size & Height */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
            <label className="text-sm font-bold text-white flex items-center gap-2.5">
              <span
                className="w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shadow-sm text-slate-950"
                style={{ backgroundColor: config.primaryHex }}
              >
                2
              </span>
              <span>Average Room Size & Ceiling Height</span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(roomSizeLabels) as (keyof typeof roomSizeLabels)[]).map((key) => {
                const item = roomSizeLabels[key];
                const isSelected = state.averageRoomSize === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => onChange({ averageRoomSize: key })}
                    className={`p-3.5 text-left rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? 'text-white shadow-sm ring-1'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                    style={
                      isSelected
                        ? {
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: config.primaryHex,
                          }
                        : {}
                    }
                  >
                    <div className="font-bold text-xs sm:text-sm text-white mb-0.5">{item.name}</div>
                    <div
                      className="text-[11px] font-mono font-semibold"
                      style={{ color: isSelected ? config.primaryHex : undefined }}
                    >
                      {item.dims}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-1">{item.eg}</div>
                  </button>
                );
              })}
            </div>

            {/* Ceiling height */}
            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 text-xs">
              <span className="text-slate-300 font-medium">Ceiling Height:</span>
              <div className="flex gap-2">
                {unit !== 'imperial' ? (
                  <>
                    {[2.4, 2.7, 3.0, 3.3].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => onChange({ wallHeight: h })}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                          state.wallHeight === h
                            ? 'text-slate-950 font-bold shadow-sm'
                            : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                        style={state.wallHeight === h ? { backgroundColor: config.primaryHex } : {}}
                      >
                        {h}m
                      </button>
                    ))}
                  </>
                ) : (
                  <>
                    {[8, 9, 10, 11].map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => onChange({ wallHeight: h })}
                        className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                          state.wallHeight === h
                            ? 'text-slate-950 font-bold shadow-sm'
                            : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                        style={state.wallHeight === h ? { backgroundColor: config.primaryHex } : {}}
                      >
                        {h}ft
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Step 3: Scope Checklist */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
            <label className="text-sm font-bold text-white flex items-center gap-2.5">
              <span
                className="w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shadow-sm text-slate-950"
                style={{ backgroundColor: config.primaryHex }}
              >
                3
              </span>
              <span>Included Painting Scope</span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label
                className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition select-none ${
                  state.paintWalls
                    ? 'text-white shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
                style={
                  state.paintWalls
                    ? {
                        backgroundColor: `${config.primaryHex}15`,
                        borderColor: `${config.primaryHex}50`,
                      }
                    : {}
                }
              >
                <input
                  type="checkbox"
                  checked={state.paintWalls}
                  onChange={(e) => onChange({ paintWalls: e.target.checked })}
                  className="rounded bg-slate-800 border-slate-700 w-4 h-4"
                  style={{ accentColor: config.primaryHex }}
                />
                <div>
                  <div className="text-xs font-bold text-white">Walls</div>
                  <div className="text-[10px] text-slate-400">2 coats low sheen</div>
                </div>
              </label>

              <label
                className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition select-none ${
                  state.paintCeilings
                    ? 'text-white shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
                style={
                  state.paintCeilings
                    ? {
                        backgroundColor: `${config.primaryHex}15`,
                        borderColor: `${config.primaryHex}50`,
                      }
                    : {}
                }
              >
                <input
                  type="checkbox"
                  checked={state.paintCeilings}
                  onChange={(e) => onChange({ paintCeilings: e.target.checked })}
                  className="rounded bg-slate-800 border-slate-700 w-4 h-4"
                  style={{ accentColor: config.primaryHex }}
                />
                <div>
                  <div className="text-xs font-bold text-white">Ceilings</div>
                  <div className="text-[10px] text-slate-400">2 coats flat white</div>
                </div>
              </label>

              <label
                className={`p-3.5 rounded-2xl border flex items-center gap-3 cursor-pointer transition select-none ${
                  state.paintTrims
                    ? 'text-white shadow-sm'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
                style={
                  state.paintTrims
                    ? {
                        backgroundColor: `${config.primaryHex}15`,
                        borderColor: `${config.primaryHex}50`,
                      }
                    : {}
                }
              >
                <input
                  type="checkbox"
                  checked={state.paintTrims}
                  onChange={(e) => onChange({ paintTrims: e.target.checked })}
                  className="rounded bg-slate-800 border-slate-700 w-4 h-4"
                  style={{ accentColor: config.primaryHex }}
                />
                <div>
                  <div className="text-xs font-bold text-white">Trims & Doors</div>
                  <div className="text-[10px] text-slate-400">Doors, frames, skirtings</div>
                </div>
              </label>
            </div>
          </div>

          {/* Step 4: Condition & Prep */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
            <label className="text-sm font-bold text-white flex items-center gap-2.5">
              <span
                className="w-6 h-6 rounded-lg text-xs font-black flex items-center justify-center shadow-sm text-slate-950"
                style={{ backgroundColor: config.primaryHex }}
              >
                4
              </span>
              <span>Wall & Surface Condition</span>
            </label>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'light', title: 'Light / Clean', desc: 'Wipe down & minor touch' },
                { id: 'standard', title: 'Standard Repaint', desc: 'Picture holes, minor cracks' },
                { id: 'moderate', title: 'Moderate Flaking', desc: 'Scrape, sand & spot seal' },
                { id: 'heavy', title: 'Heavy Prep', desc: 'Plaster repairs & sealer coat' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onChange({ prepCondition: p.id as any })}
                  className={`p-3 text-left rounded-xl border transition cursor-pointer ${
                    state.prepCondition === p.id
                      ? 'text-white shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                  style={
                    state.prepCondition === p.id
                      ? {
                          backgroundColor: `${config.primaryHex}18`,
                          borderColor: config.primaryHex,
                        }
                      : {}
                  }
                >
                  <div className="font-bold text-xs text-white mb-0.5">{p.title}</div>
                  <div className="text-[10px] text-slate-400 leading-tight">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 5: Optional Exterior Add-on */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={state.includeExterior}
                  onChange={(e) => onChange({ includeExterior: e.target.checked })}
                  className="w-4 h-4 rounded bg-slate-800 border-slate-700"
                  style={{ accentColor: config.primaryHex }}
                />
                <span className="text-sm font-bold text-white flex items-center gap-2">
                  <Building className="w-4 h-4" style={{ color: config.primaryHex }} />
                  <span>Include Exterior Walls / Elevations</span>
                </span>
              </label>

              {state.includeExterior && (
                <span
                  className="text-xs font-mono px-2.5 py-0.5 rounded-lg border font-bold"
                  style={{
                    backgroundColor: `${config.primaryHex}15`,
                    borderColor: `${config.primaryHex}40`,
                    color: config.primaryHex,
                  }}
                >
                  {state.exteriorWallCount} Elevations
                </span>
              )}
            </div>

            {state.includeExterior && (
              <div className="pt-3 space-y-3.5 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Exterior Walls:</span>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => onChange({ exteriorWallCount: count })}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${
                          state.exteriorWallCount === count
                            ? 'text-slate-950 shadow-sm'
                            : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                        }`}
                        style={state.exteriorWallCount === count ? { backgroundColor: config.primaryHex } : {}}
                      >
                        {count} {count === 1 ? 'Wall' : count === 4 ? 'Whole House (4)' : 'Walls'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => onChange({ exteriorCondition: 'wash_only' })}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                      state.exteriorCondition === 'wash_only'
                        ? 'text-white shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                    style={
                      state.exteriorCondition === 'wash_only'
                        ? {
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: config.primaryHex,
                          }
                        : {}
                    }
                  >
                    <div className="font-bold text-white">Power Wash & Repaint</div>
                    <div className="text-[10px] text-slate-400">Good sound timber / render</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onChange({ exteriorCondition: 'standard_scrape' })}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition ${
                      state.exteriorCondition === 'standard_scrape'
                        ? 'text-white shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                    style={
                      state.exteriorCondition === 'standard_scrape'
                        ? {
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: config.primaryHex,
                          }
                        : {}
                    }
                  >
                    <div className="font-bold text-white">Scrape, Prime & Repaint</div>
                    <div className="text-[10px] text-slate-400">Flaking paint, weathering</div>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column: Sticky Quick Estimate Result Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl sticky top-24 space-y-5">
            {/* Header */}
            <div>
              <div
                className="text-xs font-mono uppercase tracking-widest font-bold mb-1"
                style={{ color: config.primaryHex }}
              >
                INSTANT BALLPARK ESTIMATE
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-black text-white tracking-tight">
                {formatCurrency(estimate.totalIncTax, currency)}
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-xs font-mono text-slate-400">
                  Range: <span className="text-slate-200 font-semibold">{formatCurrency(estimate.priceRangeLow, currency)}</span> – <span className="text-slate-200 font-semibold">{formatCurrency(estimate.priceRangeHigh, currency)}</span>
                </span>
                <span className="text-slate-600">·</span>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded border font-semibold"
                  style={{
                    backgroundColor: `${config.primaryHex}18`,
                    borderColor: `${config.primaryHex}45`,
                    color: config.primaryHex,
                  }}
                >
                  {formatCurrency(estimate.unitRatePerArea, currency)} / {unit === 'imperial' ? 'sq ft' : 'm²'}
                </span>
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs">
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                  <Layers className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Total Area</span>
                </div>
                <div className="text-base font-mono font-bold text-white">
                  {formatArea(estimate.totalNetArea, unit)}
                </div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                  <Clock className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Est. Labor</span>
                </div>
                <div className="text-base font-mono font-bold text-white">
                  ~{estimate.totalLaborHours.toFixed(1)} Hours
                </div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                  <Paintbrush className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Paint Required</span>
                </div>
                <div className="text-base font-mono font-bold text-white">
                  {formatVolume(
                    estimate.paintCans.reduce((acc, c) => acc + c.totalVolumeRequired, 0),
                    unit
                  )}
                </div>
              </div>

              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800">
                <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
                  <Coins className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Materials & Paint</span>
                </div>
                <div className="text-base font-mono font-bold text-white">
                  {formatCurrency(estimate.paintMaterialCost + estimate.sundriesCost, currency)}
                </div>
              </div>
            </div>

            {/* Breakdown lines */}
            <div className="space-y-2 pt-3 border-t border-slate-800 text-xs font-mono">
              <div className="flex justify-between text-slate-300">
                <span>Labor ({estimate.totalLaborHours.toFixed(1)} hrs):</span>
                <span className="text-white font-semibold">{formatCurrency(estimate.laborCost, currency)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Paint & Consumables:</span>
                <span className="text-white font-semibold">
                  {formatCurrency(estimate.paintMaterialCost + estimate.sundriesCost, currency)}
                </span>
              </div>
              {estimate.markupAmount > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>Overhead & Profit:</span>
                  <span className="text-white font-semibold">{formatCurrency(estimate.markupAmount, currency)}</span>
                </div>
              )}
              {estimate.taxAmount > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>GST / Tax:</span>
                  <span className="text-white font-semibold">{formatCurrency(estimate.taxAmount, currency)}</span>
                </div>
              )}
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={onConvertToDetailed}
                className="w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                  boxShadow: `0 10px 25px -5px ${config.primaryHex}40`,
                }}
              >
                <span>Walk Job Room-by-Room</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenTakeoff}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
                >
                  <Paintbrush className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Paint Take-Off</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenProposal}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                  <span>Proposal & PDF</span>
                </button>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-[11px] text-slate-400 leading-relaxed text-center pt-2">
              Every number here is a guide estimate to plan around, not a fixed quote: a real price still needs eyes on the job.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
