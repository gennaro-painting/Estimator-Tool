import React, { useState } from 'react';
import {
  Plus,
  Home,
  Building,
  Sparkles,
  Layers,
  Info,
  ChevronDown,
} from 'lucide-react';
import {
  RoomItem,
  ElevationItem,
  ProjectScope,
  UnitSystem,
  CurrencyCode,
  ProjectEstimateResult,
} from '../types/estimator';
import { PRESET_ROOM_TEMPLATES } from '../constants/tradeDefaults';
import { RoomCard } from './RoomCard';
import { ElevationCard } from './ElevationCard';
import { useTheme } from '../context/ThemeContext';

interface DetailedEstimatorProps {
  scope: ProjectScope;
  setScope: (scope: ProjectScope) => void;
  rooms: RoomItem[];
  elevations: ElevationItem[];
  unit: UnitSystem;
  currency: CurrencyCode;
  estimate: ProjectEstimateResult;
  onAddRoom: (template?: Partial<RoomItem>) => void;
  onUpdateRoom: (id: string, updates: Partial<RoomItem>) => void;
  onDuplicateRoom: (id: string) => void;
  onDeleteRoom: (id: string) => void;
  onAddElevation: (template?: Partial<ElevationItem>) => void;
  onUpdateElevation: (id: string, updates: Partial<ElevationItem>) => void;
  onDuplicateElevation: (id: string) => void;
  onDeleteElevation: (id: string) => void;
}

export const DetailedEstimator: React.FC<DetailedEstimatorProps> = ({
  scope,
  setScope,
  rooms,
  elevations,
  unit,
  currency,
  estimate,
  onAddRoom,
  onUpdateRoom,
  onDuplicateRoom,
  onDeleteRoom,
  onAddElevation,
  onUpdateElevation,
  onDuplicateElevation,
  onDeleteElevation,
}) => {
  const [showRoomPresets, setShowRoomPresets] = useState<boolean>(false);
  const { config } = useTheme();

  return (
    <div className="space-y-8">
      {/* Intro Sub-Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg shadow-black/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span
                className="p-1.5 rounded-lg border"
                style={{
                  backgroundColor: `${config.primaryHex}15`,
                  borderColor: `${config.primaryHex}35`,
                  color: config.primaryHex,
                }}
              >
                <Layers className="w-4 h-4" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Free Painting Estimator
              </h2>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
              This free painting estimate calculator walks a job the way you would walk it on site: room by room, wall and ceiling areas, doors and windows, skirtings and architraves, then the prep and the access. It prices each part the way a working painter would and folds it into one figure you can read at a glance. Interior and exterior both.
            </p>
          </div>

          {/* Scope selector tabs */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 self-start md:self-auto text-xs shrink-0 shadow-inner">
            <button
              type="button"
              onClick={() => setScope('both')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                scope === 'both' ? 'text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
              style={scope === 'both' ? { backgroundColor: config.primaryHex } : {}}
            >
              All Scope ({rooms.length + elevations.length})
            </button>
            <button
              type="button"
              onClick={() => setScope('interior')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                scope === 'interior' ? 'text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
              style={scope === 'interior' ? { backgroundColor: config.primaryHex } : {}}
            >
              Interior ({rooms.length})
            </button>
            <button
              type="button"
              onClick={() => setScope('exterior')}
              className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer ${
                scope === 'exterior' ? 'text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
              style={scope === 'exterior' ? { backgroundColor: config.primaryHex } : {}}
            >
              Exterior ({elevations.length})
            </button>
          </div>
        </div>

        <p className="text-slate-400 text-xs leading-relaxed border-t border-slate-800/80 pt-3">
          It is built for two people: the painter who wants a fast, defensible ballpark before writing a formal quote, and the homeowner who wants a sane number before the calls start. Your job saves in the browser as you go, so you can step away and pick it back up. In a hurry, Quick Estimate adds a room or a wall and returns a figure on one screen. Every number here is a guide estimate to plan around, not a fixed quote: a real price still needs eyes on the job.
        </p>
      </div>

      {/* INTERIOR SECTION */}
      {(scope === 'both' || scope === 'interior') && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <span
                className="p-1 rounded border"
                style={{
                  backgroundColor: `${config.primaryHex}18`,
                  borderColor: `${config.primaryHex}40`,
                  color: config.primaryHex,
                }}
              >
                <Home className="w-4 h-4" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Interior Rooms ({rooms.length})
              </h3>
            </div>

            {/* Add Room Actions */}
            <div className="flex items-center gap-2 relative">
              <button
                type="button"
                onClick={() => onAddRoom()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                }}
              >
                <Plus className="w-4 h-4" />
                <span>Add Room</span>
              </button>

              <button
                type="button"
                onClick={() => setShowRoomPresets(!showRoomPresets)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
                title="Add common room preset"
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
                <span>Presets</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {/* Presets Dropdown */}
              {showRoomPresets && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-2 z-40 space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2.5 py-1.5">
                    Quick Room Presets
                  </div>
                  <div className="max-h-60 overflow-y-auto space-y-0.5">
                    {PRESET_ROOM_TEMPLATES.map((tmpl) => (
                      <button
                        key={tmpl.name}
                        type="button"
                        onClick={() => {
                          const factor = unit === 'imperial' ? 3.28084 : 1;
                          onAddRoom({
                            name: tmpl.name,
                            length: Math.round(tmpl.length * factor * 10) / 10,
                            width: Math.round(tmpl.width * factor * 10) / 10,
                            height: Math.round(tmpl.height * factor * 10) / 10,
                            doorsCount: tmpl.doors,
                            windowsCount: tmpl.windows,
                            architravesCount: tmpl.architraves,
                            skirtingPaint: tmpl.skirting,
                            cornicePaint: tmpl.cornice,
                          });
                          setShowRoomPresets(false);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 text-xs text-slate-200 hover:text-white flex items-center justify-between transition cursor-pointer font-medium"
                      >
                        <span>{tmpl.name}</span>
                        <span className="text-[10px] font-mono text-slate-400 font-semibold">
                          {unit === 'imperial' ? `${Math.round(tmpl.length * 3.28)}×${Math.round(tmpl.width * 3.28)}ft` : `${tmpl.length}×${tmpl.width}m`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {rooms.length === 0 ? (
            <div className="p-8 border border-dashed border-slate-800 rounded-2xl text-center space-y-3 bg-slate-900/30">
              <Home className="w-8 h-8 text-slate-600 mx-auto" />
              <div className="text-sm font-semibold text-slate-300">No interior rooms added yet</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Add bedrooms, living areas, hallways or kitchens to calculate wall area, door trims, and ceiling paint.
              </p>
              <button
                type="button"
                onClick={() => onAddRoom()}
                className="px-4 py-2 rounded-xl font-bold text-xs transition cursor-pointer inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add First Room</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {rooms.map((room, idx) => {
                const rCalc = estimate.roomResults[idx] || {
                  roomId: room.id,
                  name: room.name,
                  floorArea: 0,
                  wallGrossArea: 0,
                  wallNetArea: 0,
                  ceilingArea: 0,
                  skirtingLength: 0,
                  wallPaintLitres: 0,
                  ceilingPaintLitres: 0,
                  trimPaintLitres: 0,
                  primerLitres: 0,
                  prepLaborHours: 0,
                  wallLaborHours: 0,
                  ceilingLaborHours: 0,
                  trimLaborHours: 0,
                  totalLaborHours: 0,
                  laborCost: 0,
                  materialCost: 0,
                  subtotal: 0,
                };

                return (
                  <RoomCard
                    key={room.id}
                    room={room}
                    index={idx}
                    unit={unit}
                    currency={currency}
                    calculation={rCalc}
                    onUpdate={onUpdateRoom}
                    onDuplicate={onDuplicateRoom}
                    onDelete={onDeleteRoom}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* EXTERIOR SECTION */}
      {(scope === 'both' || scope === 'exterior') && (
        <section className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2.5">
              <span
                className="p-1 rounded border"
                style={{
                  backgroundColor: `${config.primaryHex}18`,
                  borderColor: `${config.primaryHex}40`,
                  color: config.primaryHex,
                }}
              >
                <Building className="w-4 h-4" />
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Exterior Elevations ({elevations.length})
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onAddElevation()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition cursor-pointer"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                }}
              >
                <Plus className="w-4 h-4" />
                <span>Add Elevation</span>
              </button>
            </div>
          </div>

          {elevations.length === 0 ? (
            <div className="p-8 border border-dashed border-slate-800 rounded-2xl text-center space-y-3 bg-slate-900/30">
              <Building className="w-8 h-8 text-slate-600 mx-auto" />
              <div className="text-sm font-semibold text-slate-300">No exterior elevations added</div>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Add front, rear, or side elevations to calculate weatherboard, render, gables, fascia/eaves and scaffolding.
              </p>
              <button
                type="button"
                onClick={() => onAddElevation()}
                className="px-4 py-2 rounded-xl font-bold text-xs transition cursor-pointer inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add First Elevation</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {elevations.map((elevation, idx) => {
                const eCalc = estimate.elevationResults[idx] || {
                  elevationId: elevation.id,
                  name: elevation.name,
                  grossArea: 0,
                  netArea: 0,
                  paintLitres: 0,
                  primerLitres: 0,
                  prepLaborHours: 0,
                  paintLaborHours: 0,
                  trimLaborHours: 0,
                  accessExtraHours: 0,
                  totalLaborHours: 0,
                  laborCost: 0,
                  materialCost: 0,
                  accessEquipmentCost: 0,
                  subtotal: 0,
                };

                return (
                  <ElevationCard
                    key={elevation.id}
                    elevation={elevation}
                    index={idx}
                    unit={unit}
                    currency={currency}
                    calculation={eCalc}
                    onUpdate={onUpdateElevation}
                    onDuplicate={onDuplicateElevation}
                    onDelete={onDeleteElevation}
                  />
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Guide Note Box */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5 text-xs text-slate-300 shadow-sm">
        <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: config.primaryHex }} />
        <div className="leading-relaxed">
          <span className="text-white font-bold">Working Painter's Take-off Methodology: </span>
          All room wall calculations automatically subtract standard door openings (1.7 m² / 18.5 sq ft) and window openings to give true painted wall area. Labor rates automatically account for drop-sheet prep, cutting in corners, 2-coat rolling, and high-quality finish standards.
        </div>
      </div>
    </div>
  );
};
