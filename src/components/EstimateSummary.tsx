import React, { useState } from 'react';
import {
  Coins,
  Clock,
  Layers,
  Paintbrush,
  ShieldCheck,
  FileSpreadsheet,
  Copy,
  FolderPlus,
  ChevronDown,
  ChevronUp,
  Percent,
} from 'lucide-react';
import {
  ProjectEstimateResult,
  UnitSystem,
  CurrencyCode,
  TradeSettings,
  ProjectInfo,
  RoomItem,
  ElevationItem,
} from '../types/estimator';
import { formatCurrency, formatArea, formatVolume, generateQuotePlainText } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface EstimateSummaryProps {
  estimate: ProjectEstimateResult;
  settings: TradeSettings;
  unit: UnitSystem;
  currency: CurrencyCode;
  projectInfo: ProjectInfo;
  rooms: RoomItem[];
  elevations: ElevationItem[];
  onOpenTakeoff: () => void;
  onOpenProposal: () => void;
  onSaveJob: () => void;
  showToast: (msg: string) => void;
}

export const EstimateSummary: React.FC<EstimateSummaryProps> = ({
  estimate,
  settings,
  unit,
  currency,
  projectInfo,
  rooms,
  elevations,
  onOpenTakeoff,
  onOpenProposal,
  onSaveJob,
  showToast,
}) => {
  const [showCostBreakdown, setShowCostBreakdown] = useState<boolean>(true);
  const { config } = useTheme();

  const handleCopyQuote = () => {
    const text = generateQuotePlainText(estimate, projectInfo, rooms, elevations);
    navigator.clipboard.writeText(text);
    showToast('Estimate summary copied to clipboard!');
  };

  const totalPaintVol = estimate.paintCans.reduce((acc, c) => acc + c.totalVolumeRequired, 0);

  return (
    <div className="bg-slate-900 border border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xl sticky top-24 space-y-5">
      {/* Top Headline Card */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center justify-between text-xs font-mono mb-1.5">
          <span
            className="font-bold uppercase tracking-widest text-[11px]"
            style={{ color: config.primaryHex }}
          >
            ESTIMATE TOTAL
          </span>
          <span className="text-slate-400 font-medium">
            {rooms.length} {rooms.length === 1 ? 'room' : 'rooms'} · {elevations.length} {elevations.length === 1 ? 'elevation' : 'elevations'}
          </span>
        </div>

        <div className="text-3xl sm:text-4xl font-mono font-black text-white tracking-tight">
          {formatCurrency(estimate.totalIncTax, currency)}
        </div>

        {/* Range & Unit rate */}
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <div className="text-xs font-mono text-slate-400">
            Guide: <span className="text-slate-200 font-semibold">{formatCurrency(estimate.priceRangeLow, currency)}</span> –{' '}
            <span className="text-slate-200 font-semibold">{formatCurrency(estimate.priceRangeHigh, currency)}</span>
          </div>
          <span className="text-slate-700">·</span>
          <div
            className="text-xs font-mono px-2 py-0.5 rounded border font-semibold"
            style={{
              backgroundColor: `${config.primaryHex}18`,
              borderColor: `${config.primaryHex}45`,
              color: config.primaryHex,
            }}
          >
            {formatCurrency(estimate.unitRatePerArea, currency)} / {unit === 'imperial' ? 'sq ft' : 'm²'}
          </div>
        </div>
      </div>

      {/* Key Metric Tiles */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/90">
          <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
            <Layers className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span>Painted Area</span>
          </div>
          <div className="text-sm font-mono font-bold text-white">
            {formatArea(estimate.totalNetArea, unit)}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/90">
          <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
            <Clock className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span>Labor Time</span>
          </div>
          <div className="text-sm font-mono font-bold text-white">
            ~{estimate.totalLaborHours.toFixed(1)} Hours
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/90">
          <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
            <Paintbrush className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span>Paint Volume</span>
          </div>
          <div className="text-sm font-mono font-bold text-white">
            {formatVolume(totalPaintVol, unit)}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/90">
          <div className="text-slate-400 flex items-center gap-1.5 mb-1 font-medium">
            <Coins className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span>Direct Cost</span>
          </div>
          <div className="text-sm font-mono font-bold text-white">
            {formatCurrency(estimate.directCost, currency)}
          </div>
        </div>
      </div>

      {/* Accordion: Cost Breakdown */}
      <div className="border-t border-slate-800 pt-3.5">
        <button
          type="button"
          onClick={() => setShowCostBreakdown(!showCostBreakdown)}
          className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition cursor-pointer mb-2.5"
        >
          <span>Itemized Cost Breakdown</span>
          {showCostBreakdown ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {showCostBreakdown && (
          <div className="space-y-2.5 text-xs font-mono bg-slate-950 p-3.5 rounded-xl border border-slate-800 shadow-inner">
            {/* Labor */}
            <div className="flex justify-between items-center text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: config.primaryHex }} />
                <span className="truncate">Labor ({estimate.totalLaborHours.toFixed(1)} hrs @ ${settings.hourlyRate}/hr)</span>
              </span>
              <span className="font-bold text-white shrink-0 ml-2">{formatCurrency(estimate.laborCost, currency)}</span>
            </div>

            {/* Paint Materials */}
            <div className="flex justify-between items-center text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                <span>Paint & Coatings</span>
              </span>
              <span className="font-bold text-white shrink-0 ml-2">{formatCurrency(estimate.paintMaterialCost, currency)}</span>
            </div>

            {/* Consumables */}
            <div className="flex justify-between items-center text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>Sundries & Protection</span>
              </span>
              <span className="font-bold text-white shrink-0 ml-2">{formatCurrency(estimate.sundriesCost, currency)}</span>
            </div>

            {/* Access Equipment */}
            {estimate.equipmentCost > 0 && (
              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                  <span>Access Gear Hire</span>
                </span>
                <span className="font-bold shrink-0 ml-2" style={{ color: config.primaryHex }}>{formatCurrency(estimate.equipmentCost, currency)}</span>
              </div>
            )}

            {/* Markup */}
            {estimate.markupAmount > 0 && (
              <div className="flex justify-between items-center text-slate-400 pt-1.5 border-t border-slate-800/80">
                <span className="flex items-center gap-1">
                  <Percent className="w-3 h-3" style={{ color: config.primaryHex }} />
                  <span>Margin & Overhead ({settings.profitMarginPercent}%)</span>
                </span>
                <span className="text-slate-200">{formatCurrency(estimate.markupAmount, currency)}</span>
              </div>
            )}

            {/* Tax */}
            {estimate.taxAmount > 0 && (
              <div className="flex justify-between items-center text-slate-400">
                <span>Tax / GST ({settings.taxRatePercent}%)</span>
                <span className="text-slate-200">{formatCurrency(estimate.taxAmount, currency)}</span>
              </div>
            )}

            {/* Total Inc Tax */}
            <div className="flex justify-between items-center text-white pt-2.5 border-t border-slate-800 font-bold text-sm">
              <span>Grand Total</span>
              <span
                className="font-mono text-base"
                style={{ color: config.primaryHex }}
              >
                {formatCurrency(estimate.totalIncTax, currency)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-2 border-t border-slate-800">
        <button
          type="button"
          onClick={onOpenProposal}
          className="w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer active:scale-98"
          style={{
            backgroundColor: config.primaryHex,
            color: '#020617',
            boxShadow: `0 10px 25px -5px ${config.primaryHex}40`,
          }}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Client Proposal & PDF</span>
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
            onClick={handleCopyQuote}
            className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Copy className="w-3.5 h-3.5" style={{ color: config.primaryHex }} />
            <span>Copy Quote</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onSaveJob}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
        >
          <FolderPlus className="w-3.5 h-3.5 text-slate-400" />
          <span>Save Current Job</span>
        </button>
      </div>

      {/* Assurance Tagline */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 text-center font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        <span>Trade-tested formula · No sign-up required</span>
      </div>
    </div>
  );
};
