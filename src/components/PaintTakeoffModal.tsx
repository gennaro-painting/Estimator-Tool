import React from 'react';
import {
  X,
  Paintbrush,
  Copy,
  PackageCheck,
  Info,
} from 'lucide-react';
import { ProjectEstimateResult, UnitSystem, CurrencyCode } from '../types/estimator';
import { formatCurrency, formatVolume } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface PaintTakeoffModalProps {
  isOpen: boolean;
  onClose: () => void;
  estimate: ProjectEstimateResult;
  unit: UnitSystem;
  currency: CurrencyCode;
  showToast: (msg: string) => void;
}

export const PaintTakeoffModal: React.FC<PaintTakeoffModalProps> = ({
  isOpen,
  onClose,
  estimate,
  unit,
  currency,
  showToast,
}) => {
  const { config } = useTheme();

  if (!isOpen) return null;

  const volUnit = unit === 'imperial' ? 'gal' : 'L';

  const totalLitres = estimate.paintCans.reduce((sum, item) => sum + item.totalVolumeRequired, 0);
  const totalTinsCount = estimate.paintCans.reduce(
    (sum, item) => sum + item.recommendedTins.reduce((tSum, t) => tSum + t.count, 0),
    0
  );

  const handleCopyShoppingList = () => {
    const lines: string[] = [];
    lines.push(`PAINT ORDER & TAKE-OFF SCHEDULE`);
    lines.push(`Total Volume: ${totalLitres.toFixed(1)} ${volUnit} (${totalTinsCount} tins total)`);
    lines.push(`---------------------------------`);

    estimate.paintCans.forEach((pc) => {
      const tins = pc.recommendedTins.map((t) => `${t.count} × ${t.size}${volUnit}`).join(' + ');
      lines.push(`${pc.label.toUpperCase()}`);
      lines.push(` • Required: ${pc.totalVolumeRequired} ${volUnit}`);
      lines.push(` • Recommended Order: ${tins}`);
      lines.push(` • Est. Cost: ${formatCurrency(pc.totalEstimatedCost, currency)}`);
      lines.push(``);
    });

    lines.push(`---------------------------------`);
    lines.push(`Estimated Paint Cost: ${formatCurrency(estimate.paintMaterialCost, currency)}`);
    lines.push(`Consumables (Tape, Plastic, Sandpaper, Filler): ${formatCurrency(estimate.sundriesCost, currency)}`);

    navigator.clipboard.writeText(lines.join('\n'));
    showToast('Paint shopping list copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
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
              <Paintbrush className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Paint Take-Off & Shopping List</h3>
              <p className="text-xs text-slate-400">
                Optimized trade tin breakdown with 10% waste & spatter factor.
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

        {/* Modal Body */}
        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto text-xs">
          {/* Top Quick Bar */}
          <div className="grid grid-cols-3 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-center font-mono">
            <div>
              <div className="text-slate-500 text-[11px]">Total Volume</div>
              <div className="text-base font-bold text-white">{formatVolume(totalLitres, unit)}</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Total Tins</div>
              <div className="text-base font-bold" style={{ color: config.primaryHex }}>{totalTinsCount} Tins</div>
            </div>
            <div>
              <div className="text-slate-500 text-[11px]">Paint Est. Cost</div>
              <div className="text-base font-bold text-emerald-400">
                {formatCurrency(estimate.paintMaterialCost, currency)}
              </div>
            </div>
          </div>

          {/* Paint Breakdown Cards */}
          <div className="space-y-3">
            {estimate.paintCans.length === 0 ? (
              <div className="p-6 text-center text-slate-400">
                No painted surfaces configured in the estimate.
              </div>
            ) : (
              estimate.paintCans.map((pc) => (
                <div
                  key={pc.label}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 hover:border-slate-700 transition"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: config.primaryHex }} />
                      <span className="font-bold text-white text-sm">{pc.label}</span>
                    </div>

                    <span className="font-mono font-bold text-sm" style={{ color: config.primaryHex }}>
                      {formatCurrency(pc.totalEstimatedCost, currency)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-slate-400 font-mono text-xs pt-1">
                    <div>
                      <span>Required Volume: </span>
                      <span className="text-slate-200 font-semibold">{pc.totalVolumeRequired} {volUnit}</span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-slate-400">Trade Tins:</span>
                      {pc.recommendedTins.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-xs font-bold border"
                          style={{
                            backgroundColor: `${config.primaryHex}18`,
                            borderColor: `${config.primaryHex}40`,
                            color: config.primaryHex,
                          }}
                        >
                          {t.count} × {t.size}{volUnit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Consumables box */}
          <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 flex items-start gap-3">
            <PackageCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-slate-400">
              <div className="text-slate-200 font-semibold mb-0.5">Sundries & Consumables Allowance:</div>
              <div>
                Includes Scotch blue masking tape, builder plastic sheeting, drop cloths, premium gap filler (No More Gaps), sandpaper grits (120/180/240), rags, and roller sleeves ({formatCurrency(estimate.sundriesCost, currency)}).
              </div>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-start gap-2.5 text-slate-400 text-[11px]">
            <Info className="w-4 h-4 shrink-0 mt-0.5" style={{ color: config.primaryHex }} />
            <span>
              Tin sizes automatically match International SI & trade standard containers (20L / 10L / 5L / 2.5L / 1L for SI and 15L / 10L / 4L for Metric). A 10% waste buffer is included for cutting-in trays and roller nap absorption.
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between gap-3 border-t border-slate-700">
          <button
            type="button"
            onClick={handleCopyShoppingList}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition cursor-pointer"
          >
            <Copy className="w-4 h-4" style={{ color: config.primaryHex }} />
            <span>Copy Take-Off List</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
            style={{
              backgroundColor: config.primaryHex,
              color: '#020617',
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
