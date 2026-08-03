import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Trash2,
  Copy,
  DoorClosed,
  ShieldAlert,
  StickyNote,
  Paintbrush,
  Maximize,
} from 'lucide-react';
import { RoomItem, UnitSystem, CurrencyCode, RoomCalculationResult } from '../types/estimator';
import { formatCurrency, formatArea, formatLength, formatVolume } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface RoomCardProps {
  room: RoomItem;
  index: number;
  unit: UnitSystem;
  currency: CurrencyCode;
  calculation: RoomCalculationResult;
  onUpdate: (id: string, updates: Partial<RoomItem>) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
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
      {/* Header bar */}
      <div className="bg-slate-850 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition cursor-pointer border border-slate-700/60"
            title={isExpanded ? 'Collapse room' : 'Expand room'}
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
            #{index + 1}
          </span>

          <input
            type="text"
            value={room.name}
            onChange={(e) => onUpdate(room.id, { name: e.target.value })}
            className="bg-transparent text-white font-bold text-sm sm:text-base border-b border-transparent hover:border-slate-600 focus:outline-none px-1.5 py-0.5 truncate max-w-[200px] sm:max-w-xs transition input-focus-theme"
            placeholder="Room Name (e.g. Master Bedroom)"
          />

          <span className="hidden sm:inline-flex text-xs font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800/80">
            {room.length} × {room.width} × {room.height}{lenUnit} · {formatArea(calculation.floorArea, unit)} floor
          </span>
        </div>

        {/* Quick summary metrics & actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="text-right">
            <div
              className="text-base sm:text-lg font-mono font-bold leading-tight"
              style={{ color: config.primaryHex }}
            >
              {formatCurrency(calculation.subtotal, currency)}
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              {formatArea(calculation.wallNetArea + calculation.ceilingArea, unit)} · ~{calculation.totalLaborHours.toFixed(1)} hrs
            </div>
          </div>

          <div className="flex items-center gap-1.5 pl-3 border-l border-slate-800">
            <button
              onClick={() => onDuplicate(room.id)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition cursor-pointer border border-transparent hover:border-slate-700"
              title="Duplicate room"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(room.id)}
              className="p-1.5 rounded-lg text-rose-400 hover:text-rose-200 hover:bg-rose-950/50 transition cursor-pointer border border-transparent hover:border-rose-800/40"
              title="Delete room"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Body */}
      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Dimensions Section */}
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
              <span>1. Dimensions & Room Height</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Length ({lenUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  value={room.length}
                  onChange={(e) => onUpdate(room.id, { length: Math.max(0.1, parseFloat(e.target.value) || 0) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono font-medium focus:outline-none transition shadow-inner input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Width ({lenUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  value={room.width}
                  onChange={(e) => onUpdate(room.id, { width: Math.max(0.1, parseFloat(e.target.value) || 0) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono font-medium focus:outline-none transition shadow-inner input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Ceiling Height ({lenUnit})
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="1.5"
                  value={room.height}
                  onChange={(e) => onUpdate(room.id, { height: Math.max(0.5, parseFloat(e.target.value) || 0) })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono font-medium focus:outline-none transition shadow-inner input-focus-theme"
                />
              </div>

              {/* Quick height presets */}
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                  Standard Heights
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {unit !== 'imperial' ? (
                    <>
                      {[2.4, 2.7, 3.0].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => onUpdate(room.id, { height: h })}
                          className={`py-2 text-xs font-mono rounded-lg border transition cursor-pointer font-semibold ${
                            room.height === h
                              ? 'text-slate-950 font-bold shadow-sm'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                          }`}
                          style={room.height === h ? { backgroundColor: config.primaryHex, borderColor: config.primaryHex } : {}}
                        >
                          {h}m
                        </button>
                      ))}
                    </>
                  ) : (
                    <>
                      {[8, 9, 10].map((h) => (
                        <button
                          key={h}
                          type="button"
                          onClick={() => onUpdate(room.id, { height: h })}
                          className={`py-2 text-xs font-mono rounded-lg border transition cursor-pointer font-semibold ${
                            room.height === h
                              ? 'text-slate-950 font-bold shadow-sm'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                          }`}
                          style={room.height === h ? { backgroundColor: config.primaryHex, borderColor: config.primaryHex } : {}}
                        >
                          {h}ft
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Wall & Ceiling Surfaces Scope */}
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
                <Paintbrush className="w-3.5 h-3.5" />
              </span>
              <span>2. Wall & Ceiling Coatings</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Wall Painting Card */}
              <div
                className={`p-4 rounded-2xl border transition ${
                  room.paintWalls
                    ? 'bg-slate-950 border-slate-800 shadow-sm'
                    : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-3.5">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={room.paintWalls}
                      onChange={(e) => onUpdate(room.id, { paintWalls: e.target.checked })}
                      className="w-4 h-4 rounded bg-slate-800 border-slate-700"
                      style={{ accentColor: config.primaryHex }}
                    />
                    <span className="font-bold text-sm text-white">Paint Room Walls</span>
                  </label>

                  {room.paintWalls && (
                    <span
                      className="text-xs font-mono px-2.5 py-0.5 rounded-md border font-semibold"
                      style={{
                        backgroundColor: `${config.primaryHex}18`,
                        borderColor: `${config.primaryHex}45`,
                        color: config.primaryHex,
                      }}
                    >
                      Net: {formatArea(calculation.wallNetArea, unit)}
                    </span>
                  )}
                </div>

                {room.paintWalls && (
                  <div className="space-y-3 pt-1 border-t border-slate-800/80">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400">Coats of Paint</span>
                      <div className="inline-flex rounded-lg bg-slate-900 border border-slate-800 p-0.5">
                        {[1, 2, 3].map((coats) => (
                          <button
                            key={coats}
                            type="button"
                            onClick={() => onUpdate(room.id, { wallCoats: coats })}
                            className={`px-3 py-1 text-xs font-mono rounded-md font-bold transition cursor-pointer ${
                              room.wallCoats === coats
                                ? 'text-slate-950 shadow-sm'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                            style={room.wallCoats === coats ? { backgroundColor: config.primaryHex } : {}}
                          >
                            {coats} {coats === 1 ? 'Coat' : 'Coats'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Wall Coating Specification</label>
                      <select
                        value={room.wallFinish}
                        onChange={(e) => onUpdate(room.id, { wallFinish: e.target.value })}
                        aria-label="Wall Paint Spec"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-medium focus:outline-none cursor-pointer input-focus-theme"
                      >
                        <option value="Low Sheen Acrylic (Wash & Wear)">Low Sheen Acrylic (Wash & Wear Standard)</option>
                        <option value="Matt Acrylic">Matt Acrylic (Ceilings / Low Glare)</option>
                        <option value="Eggshell Acrylic">Eggshell Interior Latex</option>
                        <option value="Semi-Gloss Acrylic">Semi-Gloss (Kitchen / Laundry / Wet Area)</option>
                        <option value="Mould-Resistant Bathroom Spec">Mould-Resistant Bathroom Spec</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Ceiling Painting Card */}
              <div
                className={`p-4 rounded-2xl border transition ${
                  room.paintCeiling
                    ? 'bg-slate-950 border-slate-800 shadow-sm'
                    : 'bg-slate-950/40 border-slate-900 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-3.5">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={room.paintCeiling}
                      onChange={(e) => onUpdate(room.id, { paintCeiling: e.target.checked })}
                      className="w-4 h-4 rounded bg-slate-800 border-slate-700"
                      style={{ accentColor: config.primaryHex }}
                    />
                    <span className="font-bold text-sm text-white">Paint Ceiling</span>
                  </label>

                  {room.paintCeiling && (
                    <span
                      className="text-xs font-mono px-2.5 py-0.5 rounded-md border font-semibold"
                      style={{
                        backgroundColor: `${config.primaryHex}18`,
                        borderColor: `${config.primaryHex}45`,
                        color: config.primaryHex,
                      }}
                    >
                      Area: {formatArea(calculation.ceilingArea, unit)}
                    </span>
                  )}
                </div>

                {room.paintCeiling && (
                  <div className="space-y-3 pt-1 border-t border-slate-800/80">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-400">Ceiling Coats</span>
                      <div className="inline-flex rounded-lg bg-slate-900 border border-slate-800 p-0.5">
                        {[1, 2, 3].map((coats) => (
                          <button
                            key={coats}
                            type="button"
                            onClick={() => onUpdate(room.id, { ceilingCoats: coats })}
                            className={`px-3 py-1 text-xs font-mono rounded-md font-bold transition cursor-pointer ${
                              room.ceilingCoats === coats
                                ? 'text-slate-950 shadow-sm'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                            style={room.ceilingCoats === coats ? { backgroundColor: config.primaryHex } : {}}
                          >
                            {coats} {coats === 1 ? 'Coat' : 'Coats'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Ceiling Finish Specification</label>
                      <select
                        value={room.ceilingFinish}
                        onChange={(e) => onUpdate(room.id, { ceilingFinish: e.target.value })}
                        aria-label="Ceiling Finish"
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 font-medium focus:outline-none cursor-pointer input-focus-theme"
                      >
                        <option value="Flat Ceiling White">Flat Ceiling White (Standard)</option>
                        <option value="Same as Wall Colour">Same as Wall Colour (Monochrome)</option>
                        <option value="Anti-Mould Ceiling Acrylic">Anti-Mould Ceiling Acrylic</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Doors, Windows & Trims Section */}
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
                  <DoorClosed className="w-3.5 h-3.5" />
                </span>
                <span>3. Doors, Windows & Woodwork Trims</span>
              </span>
              <span className="text-[11px] font-normal text-slate-400 hidden sm:inline">
                Openings automatically deducted from wall surface
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {/* Doors */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/90 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">Doors</span>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => onUpdate(room.id, { doorsCount: Math.max(0, room.doorsCount - 1) })}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-mono text-sm font-bold text-white w-6 text-center">
                      {room.doorsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdate(room.id, { doorsCount: room.doorsCount + 1 })}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {room.doorsCount > 0 && (
                  <>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={room.doorsPaint}
                        onChange={(e) => onUpdate(room.id, { doorsPaint: e.target.checked })}
                        className="rounded bg-slate-800 border-slate-700"
                        style={{ accentColor: config.primaryHex }}
                      />
                      <span className="font-medium">Paint Door Leaves</span>
                    </label>

                    {room.doorsPaint && (
                      <select
                        value={room.doorType}
                        onChange={(e) => onUpdate(room.id, { doorType: e.target.value as any })}
                        aria-label="Door Style"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none input-focus-theme"
                      >
                        <option value="flush">Flush Door (Standard)</option>
                        <option value="panel">4/6 Panel Door (+25% time)</option>
                        <option value="french">French / Multi-pane (+80%)</option>
                        <option value="frame_only">Frame / Jamb Only</option>
                      </select>
                    )}
                  </>
                )}
              </div>

              {/* Windows */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/90 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-200">Windows</span>
                  <div className="flex items-center gap-1.5 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => onUpdate(room.id, { windowsCount: Math.max(0, room.windowsCount - 1) })}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-mono text-sm font-bold text-white w-6 text-center">
                      {room.windowsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdate(room.id, { windowsCount: room.windowsCount + 1 })}
                      className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center justify-center text-xs cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {room.windowsCount > 0 && (
                  <>
                    <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={room.windowsPaint}
                        onChange={(e) => onUpdate(room.id, { windowsPaint: e.target.checked })}
                        className="rounded bg-slate-800 border-slate-700"
                        style={{ accentColor: config.primaryHex }}
                      />
                      <span className="font-medium">Paint Window Trims</span>
                    </label>

                    {room.windowsPaint && (
                      <select
                        value={room.windowSize}
                        onChange={(e) => onUpdate(room.id, { windowSize: e.target.value as any })}
                        aria-label="Window Size"
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none input-focus-theme"
                      >
                        <option value="small">Small Window</option>
                        <option value="standard">Standard Window</option>
                        <option value="large">Large / Full-Height</option>
                      </select>
                    )}
                  </>
                )}
              </div>

              {/* Skirtings (Baseboards) */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/90 space-y-2.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={room.skirtingPaint}
                    onChange={(e) => onUpdate(room.id, { skirtingPaint: e.target.checked })}
                    className="rounded bg-slate-800 border-slate-700"
                    style={{ accentColor: config.primaryHex }}
                  />
                  <span className="text-xs font-bold text-slate-200">Skirtings (Baseboards)</span>
                </label>

                {room.skirtingPaint && (
                  <div className="text-[11px] text-slate-400 bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                    <span>Est: </span>
                    <span className="font-mono font-bold" style={{ color: config.primaryHex }}>
                      {formatLength(calculation.skirtingLength, unit)}
                    </span>
                    <span className="text-slate-500 block text-[10px] mt-0.5">Doors deducted automatically</span>
                  </div>
                )}
              </div>

              {/* Architraves & Cornice */}
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/90 space-y-2.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={room.architravesPaint}
                    onChange={(e) => onUpdate(room.id, { architravesPaint: e.target.checked })}
                    className="rounded bg-slate-800 border-slate-700"
                    style={{ accentColor: config.primaryHex }}
                  />
                  <span className="text-xs font-bold text-slate-200">Architraves & Jambs</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={room.cornicePaint}
                    onChange={(e) => onUpdate(room.id, { cornicePaint: e.target.checked })}
                    className="rounded bg-slate-800 border-slate-700"
                    style={{ accentColor: config.primaryHex }}
                  />
                  <span className="text-xs font-bold text-slate-200">Cornices / Crown Mould</span>
                </label>
              </div>
            </div>
          </div>

          {/* Prep Level & Complexity */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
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
                <span>4. Surface Prep & Site Condition</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Accounts for gap-filling, sanding, and spot primer
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'light', title: 'Light / Clean', desc: 'Repaint good surface, wipe down, minimal filling' },
                { id: 'standard', title: 'Standard Trade', desc: 'Picture holes, minor hairline cracks, sand & caulk' },
                { id: 'moderate', title: 'Moderate Prep', desc: 'Flaking paint, water stain sealer, joint repairs' },
                { id: 'heavy', title: 'Heavy / Rough', desc: 'Wallpaper strip, heavy patching, full undercoat' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => onUpdate(room.id, { prepLevel: lvl.id as any })}
                  className={`p-3 text-left rounded-xl border transition cursor-pointer ${
                    room.prepLevel === lvl.id
                      ? 'shadow-sm font-semibold'
                      : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                  style={
                    room.prepLevel === lvl.id
                      ? {
                          backgroundColor: `${config.primaryHex}18`,
                          borderColor: config.primaryHex,
                          color: '#fff',
                        }
                      : {}
                  }
                >
                  <div className="font-bold text-xs text-white mb-1">{lvl.title}</div>
                  <div className="text-[10px] leading-relaxed text-slate-400">{lvl.desc}</div>
                </button>
              ))}
            </div>

            {/* Feature wall & High access checkboxes */}
            <div className="flex flex-wrap items-center gap-5 mt-4 pt-3.5 border-t border-slate-800/80 text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={room.featureWall}
                  onChange={(e) => onUpdate(room.id, { featureWall: e.target.checked })}
                  className="rounded bg-slate-800 border-slate-700"
                  style={{ accentColor: config.primaryHex }}
                />
                <span className="text-slate-300 font-medium">Feature / Accent Wall (+ Cut-in & Color Separation)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={room.highAccess}
                  onChange={(e) => onUpdate(room.id, { highAccess: e.target.checked })}
                  className="rounded bg-slate-800 border-slate-700"
                  style={{ accentColor: config.primaryHex }}
                />
                <span className="text-slate-300 font-medium">High Void / Stairwell Access (+25% staging)</span>
              </label>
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
              <span>{showAdvanced ? 'Hide room notes' : 'Add room notes / specific requirements'}</span>
            </button>

            {showAdvanced && (
              <div className="mt-2.5">
                <textarea
                  rows={2}
                  value={room.notes}
                  onChange={(e) => onUpdate(room.id, { notes: e.target.value })}
                  placeholder="Notes (e.g., Color name, protect timber floors, remove hooks, patch peeling near window...)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none transition input-focus-theme"
                />
              </div>
            )}
          </div>

          {/* Room Live Calculation Summary Footer */}
          <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800/90 flex flex-wrap items-center justify-between gap-4 text-xs font-mono shadow-inner">
            <div className="flex flex-wrap items-center gap-4 sm:gap-7 text-slate-400">
              <div>
                <span className="text-slate-500 font-sans">Net Area: </span>
                <span className="text-slate-100 font-bold">
                  {formatArea(calculation.wallNetArea + calculation.ceilingArea, unit)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-sans">Paint Vol: </span>
                <span className="text-slate-100 font-bold">
                  {formatVolume(
                    calculation.wallPaintLitres +
                      calculation.ceilingPaintLitres +
                      calculation.trimPaintLitres +
                      calculation.primerLitres,
                    unit
                  )}
                </span>
              </div>
              <div>
                <span className="text-slate-500 font-sans">Labor: </span>
                <span className="text-slate-100 font-bold">{calculation.totalLaborHours.toFixed(1)} hrs</span>
              </div>
              <div>
                <span className="text-slate-500 font-sans">Materials: </span>
                <span className="text-slate-100 font-bold">{formatCurrency(calculation.materialCost, currency)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-slate-400 font-sans text-xs">Room Subtotal:</span>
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
