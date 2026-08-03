import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Trash2,
  Copy,
  Building,
  ShieldAlert,
  Layers,
  StickyNote,
  Maximize,
} from 'lucide-react';
import { ElevationItem, UnitSystem, CurrencyCode, ElevationCalculationResult } from '../types/estimator';
import { formatCurrency, formatArea, formatVolume } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface ElevationCardProps {
  elevation: ElevationItem;
  index: number;
  unit: UnitSystem;
  currency: CurrencyCode;
  calculation: ElevationCalculationResult;
  onUpdate: (id: string, updates: Partial<ElevationItem>) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ElevationCard: React.FC<ElevationCardProps> = ({
  elevation,
  index,
  unit,
  currency,
  calculation,
  onUpdate,
  onDuplicate,
  onDelete,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const { config } = useTheme();

  const lenUnit = unit === 'imperial' ? 'ft' : 'm';

  return (
    <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl overflow-hidden shadow-lg shadow-black/20 transition-all duration-200 hover:border-slate-700">
      {/* Header */}
      <div className="bg-slate-850 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition cursor-pointer border border-slate-700/60"
            title={isExpanded ? 'Collapse elevation' : 'Expand elevation'}
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          <span
            className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border"
            style={{
              backgroundColor: `${config.primaryHex}18`,
              borderColor: `${config.primaryHex}45`,
              color: config.primaryHex,
            }}
          >
            EXT #{index + 1}
          </span>

          <input
            type="text"
            value={elevation.name}
            onChange={(e) => onUpdate(elevation.id, { name: e.target.value })}
            className="bg-transparent text-white font-bold text-sm sm:text-base border-b border-transparent hover:border-slate-600 focus:outline-none px-1.5 py-0.5 truncate max-w-[200px] sm:max-w-xs transition input-focus-theme"
            placeholder="Elevation Name (e.g. Front Elevation)"
          />

          <span className="hidden sm:inline-flex text-xs font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800/80 capitalize">
            {elevation.substrate} · {formatArea(calculation.netArea, unit)}
          </span>
        </div>

        {/* Quick summary & actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="text-right">
            <div
              className="text-base sm:text-lg font-mono font-bold leading-tight"
              style={{ color: config.primaryHex }}
            >
              {formatCurrency(calculation.subtotal, currency)}
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              ~{calculation.totalLaborHours.toFixed(1)} hrs
            </div>
          </div>

          <div className="flex items-center gap-1.5 pl-3 border-l border-slate-800">
            <button
              onClick={() => onDuplicate(elevation.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition cursor-pointer border border-transparent hover:border-slate-700"
              title="Duplicate elevation"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(elevation.id)}
              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-200 hover:bg-rose-950/50 transition cursor-pointer border border-transparent hover:border-rose-800/40"
              title="Delete elevation"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Dimensions & Substrate */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5 flex items-center gap-2">
              <span
                className="p-1 rounded border"
                style={{
                  backgroundColor: `${config.primaryHex}15`,
                  borderColor: `${config.primaryHex}35`,
                  color: config.primaryHex,
                }}
              >
                <Maximize className="w-3.5 h-3.5" />
              </span>
              <span>1. Dimensions & Cladding Substrate</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Wall Width ({lenUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  value={elevation.width}
                  onChange={(e) => onUpdate(elevation.id, { width: Math.max(0.1, parseFloat(e.target.value) || 0) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono font-medium focus:outline-none transition shadow-inner input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Eaves Height ({lenUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  value={elevation.height}
                  onChange={(e) => onUpdate(elevation.id, { height: Math.max(0.1, parseFloat(e.target.value) || 0) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono font-medium focus:outline-none transition shadow-inner input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">Substrate / Cladding</label>
                <select
                  value={elevation.substrate}
                  onChange={(e) => onUpdate(elevation.id, { substrate: e.target.value as any })}
                  aria-label="Substrate / Cladding"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white font-medium focus:outline-none cursor-pointer input-focus-theme"
                >
                  <option value="weatherboard">Weatherboard / Timber Lap</option>
                  <option value="render">Render / Stucco / Masonry</option>
                  <option value="brick">Face Brick / Bagged Brick</option>
                  <option value="cladding">HardiePlank / Fibre Cement</option>
                  <option value="timber">Vertical Timber Slats</option>
                  <option value="sheet">Smooth Sheet / Metal</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">Coats of Paint</label>
                <div className="inline-flex w-full rounded-xl bg-slate-950 border border-slate-800 p-0.5">
                  {[1, 2, 3].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => onUpdate(elevation.id, { coats: c })}
                      className={`flex-1 py-2 text-xs font-mono rounded-lg font-bold transition cursor-pointer ${
                        elevation.coats === c
                          ? 'text-slate-950 shadow-sm'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                      style={elevation.coats === c ? { backgroundColor: config.primaryHex } : {}}
                    >
                      {c} {c === 1 ? 'Coat' : 'Coats'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Gable Roof Extra */}
            <div className="mt-3.5 p-3.5 bg-slate-950 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={elevation.hasGable}
                  onChange={(e) => onUpdate(elevation.id, { hasGable: e.target.checked })}
                  className="w-4 h-4 rounded bg-slate-800 border-slate-700"
                  style={{ accentColor: config.primaryHex }}
                />
                <span className="text-slate-200 font-semibold">Includes Triangular Gable / Roof Peak</span>
              </label>

              {elevation.hasGable && (
                <div className="flex items-center gap-2.5">
                  <span className="text-slate-400 font-medium">Peak Height above Eaves ({lenUnit}):</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    value={elevation.gableHeight}
                    onChange={(e) => onUpdate(elevation.id, { gableHeight: Math.max(0.1, parseFloat(e.target.value) || 0) })}
                    className="w-24 bg-slate-900 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-mono font-semibold focus:outline-none input-focus-theme"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Openings & Fascia */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span
                  className="p-1 rounded border"
                  style={{
                    backgroundColor: `${config.primaryHex}15`,
                    borderColor: `${config.primaryHex}35`,
                    color: config.primaryHex,
                  }}
                >
                  <Building className="w-3.5 h-3.5" />
                </span>
                <span>2. Openings & Eaves Trims</span>
              </span>
              <span className="text-[11px] font-normal text-slate-400 hidden sm:inline">
                Openings deducted from total wall area
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {/* Doors */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">Exterior Doors</span>
                <div className="flex items-center gap-1.5 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { doorsCount: Math.max(0, elevation.doorsCount - 1) })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-bold text-white w-5 text-center">
                    {elevation.doorsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { doorsCount: elevation.doorsCount + 1 })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Windows */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">Windows</span>
                <div className="flex items-center gap-1.5 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { windowsCount: Math.max(0, elevation.windowsCount - 1) })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-bold text-white w-5 text-center">
                    {elevation.windowsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { windowsCount: elevation.windowsCount + 1 })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Garage doors */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">Garage Doors</span>
                <div className="flex items-center gap-1.5 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { garageDoorsCount: Math.max(0, elevation.garageDoorsCount - 1) })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-sm font-bold text-white w-5 text-center">
                    {elevation.garageDoorsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdate(elevation.id, { garageDoorsCount: elevation.garageDoorsCount + 1 })}
                    className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Fascia & Eaves */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-bold text-slate-200">
                  <input
                    type="checkbox"
                    checked={elevation.paintFasciaEaves}
                    onChange={(e) => onUpdate(elevation.id, { paintFasciaEaves: e.target.checked })}
                    className="rounded bg-slate-800 border-slate-700"
                    style={{ accentColor: config.primaryHex }}
                  />
                  <span>Paint Fascia / Eaves</span>
                </label>
              </div>
            </div>
          </div>

          {/* Prep Level & Access Requirements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Prep condition */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                <span
                  className="p-1 rounded border"
                  style={{
                    backgroundColor: `${config.primaryHex}15`,
                    borderColor: `${config.primaryHex}35`,
                    color: config.primaryHex,
                  }}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                </span>
                <span>3. Exterior Prep Specification</span>
              </div>
              <div className="space-y-2">
                {[
                  { id: 'wash_only', label: 'Pressure Wash Only', desc: 'Sound substrate, minor dirt/mould removal' },
                  { id: 'standard_scrape', label: 'Scrape & Spot Prime', desc: 'Loose flaking paint scraped + spot primed' },
                  { id: 'heavy_scrape_prime', label: 'Heavy Scrape & Full Prime', desc: 'Extensive peeling, full primer/sealer coat' },
                  { id: 'blister_strip', label: 'Full Strip / Burn Off', desc: 'Severe blistering / complete coating removal' },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onUpdate(elevation.id, { prepLevel: p.id as any })}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition cursor-pointer ${
                      elevation.prepLevel === p.id
                        ? 'shadow-sm font-semibold'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                    style={
                      elevation.prepLevel === p.id
                        ? {
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: config.primaryHex,
                            color: '#fff',
                          }
                        : {}
                    }
                  >
                    <div className="font-bold text-white mb-0.5">{p.label}</div>
                    <div className="text-[10px] text-slate-400">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Access & Staging */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                <span
                  className="p-1 rounded border"
                  style={{
                    backgroundColor: `${config.primaryHex}15`,
                    borderColor: `${config.primaryHex}35`,
                    color: config.primaryHex,
                  }}
                >
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span>4. Access & Staging Equipment</span>
              </div>
              <div className="space-y-2">
                {[
                  { id: 'ground', label: 'Ground Level / Single Storey', desc: 'Step ladder / extension pole reachable' },
                  { id: 'ladder', label: 'Extension Ladders / Planks', desc: '2-storey ladders (+15% labor staging time)' },
                  { id: 'scaffold_needed', label: 'Scaffold Tower Hire', desc: 'Mobile aluminium tower required (+$350 allowance)' },
                  { id: 'high_boom', label: 'Boom Lift / Cherry Picker', desc: 'High void / mechanical access hire (+$650 allowance)' },
                ].map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onUpdate(elevation.id, { accessType: a.id as any })}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition cursor-pointer ${
                      elevation.accessType === a.id
                        ? 'shadow-sm font-semibold'
                        : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                    style={
                      elevation.accessType === a.id
                        ? {
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: config.primaryHex,
                            color: '#fff',
                          }
                        : {}
                    }
                  >
                    <div className="font-bold text-white mb-0.5">{a.label}</div>
                    <div className="text-[10px] text-slate-400">{a.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Notes toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 cursor-pointer transition font-medium"
            >
              <StickyNote className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
              <span>{showAdvanced ? 'Hide elevation notes' : 'Add elevation notes / site constraints'}</span>
            </button>

            {showAdvanced && (
              <div className="mt-2.5">
                <textarea
                  rows={2}
                  value={elevation.notes}
                  onChange={(e) => onUpdate(elevation.id, { notes: e.target.value })}
                  placeholder="Notes (e.g., Garden bed protection, high wind area, replace rotted fascia board section...)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none transition input-focus-theme"
                />
              </div>
            )}
          </div>

          {/* Elevation Live Footer */}
          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800/90 flex flex-wrap items-center justify-between gap-4 text-xs font-mono shadow-inner">
            <div className="flex flex-wrap items-center gap-4 sm:gap-7 text-slate-400">
              <div>
                <span className="text-slate-500 font-sans">Net Area: </span>
                <span className="text-slate-100 font-bold">{formatArea(calculation.netArea, unit)}</span>
              </div>
              <div>
                <span className="text-slate-500 font-sans">Exterior Paint: </span>
                <span className="text-slate-100 font-bold">{formatVolume(calculation.paintLitres + calculation.primerLitres, unit)}</span>
              </div>
              <div>
                <span className="text-slate-500 font-sans">Labor: </span>
                <span className="text-slate-100 font-bold">{calculation.totalLaborHours.toFixed(1)} hrs</span>
              </div>
              {calculation.accessEquipmentCost > 0 && (
                <div>
                  <span className="text-slate-500 font-sans">Access Hire: </span>
                  <span className="font-bold" style={{ color: config.primaryHex }}>{formatCurrency(calculation.accessEquipmentCost, currency)}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-slate-400 font-sans text-xs">Elevation Subtotal:</span>
              <span
                className="font-bold text-lg font-mono"
                style={{ color: config.primaryHex }}
              >
                {formatCurrency(calculation.subtotal, currency)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
