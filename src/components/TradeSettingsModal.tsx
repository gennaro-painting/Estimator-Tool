import React from 'react';
import {
  X,
  Sliders,
  RotateCcw,
  Coins,
  Paintbrush,
  Clock,
} from 'lucide-react';
import { TradeSettings, UnitSystem, CurrencyCode } from '../types/estimator';
import { METRIC_TRADE_DEFAULTS, INTERNATIONAL_TRADE_DEFAULTS, IMPERIAL_TRADE_DEFAULTS } from '../constants/tradeDefaults';
import { useTheme } from '../context/ThemeContext';

interface TradeSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: TradeSettings;
  onUpdateSettings: (newSettings: TradeSettings) => void;
  unit: UnitSystem;
  currency: CurrencyCode;
  showToast: (msg: string) => void;
}

export const TradeSettingsModal: React.FC<TradeSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  unit,
  currency,
  showToast,
}) => {
  const { config } = useTheme();

  if (!isOpen) return null;

  const handleFieldChange = (field: keyof TradeSettings, value: number | boolean) => {
    onUpdateSettings({
      ...settings,
      [field]: value,
    });
  };

  const handleReset = (type: 'metric' | 'international' | 'imperial') => {
    if (type === 'international') {
      onUpdateSettings(INTERNATIONAL_TRADE_DEFAULTS);
      showToast('Reset to International SI Trade Standards');
    } else if (type === 'metric') {
      onUpdateSettings(METRIC_TRADE_DEFAULTS);
      showToast('Reset to Australian Trade Standards');
    } else {
      onUpdateSettings(IMPERIAL_TRADE_DEFAULTS);
      showToast('Reset to US Trade Standards');
    }
  };

  const volUnit = unit === 'imperial' ? 'Gallon' : 'Litre';
  const areaUnit = unit === 'imperial' ? 'sq ft' : 'm²';
  const lenUnit = unit === 'imperial' ? 'ft' : 'm';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden my-8">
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
              <Sliders className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Painter Trade Rates & Cost Settings</h3>
              <p className="text-xs text-slate-400">
                Adjust hourly charge-out rates, trade paint prices, production speeds, and profit margins.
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
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs">
          {/* Section 1: Labor & Financial Margins */}
          <div>
            <div
              className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
              style={{ color: config.primaryHex }}
            >
              <Coins className="w-4 h-4" />
              <span>Labor Rate & Margins ({currency})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Painter Hourly Rate ($/hr)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-slate-500 font-mono">$</span>
                  <input
                    type="number"
                    min="20"
                    step="5"
                    value={settings.hourlyRate}
                    onChange={(e) => handleFieldChange('hourlyRate', parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-7 pr-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Profit & Overhead Margin (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="60"
                    step="1"
                    value={settings.profitMarginPercent}
                    onChange={(e) => handleFieldChange('profitMarginPercent', parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                  />
                  <span className="absolute right-3 top-2 text-slate-500 font-mono">%</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">GST / Sales Tax Rate (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="30"
                    step="0.5"
                    value={settings.taxRatePercent}
                    onChange={(e) => handleFieldChange('taxRatePercent', parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                  />
                  <span className="absolute right-3 top-2 text-slate-500 font-mono">%</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Waste / Spatter Factor (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="30"
                    step="1"
                    value={settings.wastePercent}
                    onChange={(e) => handleFieldChange('wastePercent', parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                  />
                  <span className="absolute right-3 top-2 text-slate-500 font-mono">%</span>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <label className="flex items-center gap-2 text-slate-300 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.applyTax}
                  onChange={(e) => handleFieldChange('applyTax', e.target.checked)}
                  className="rounded bg-slate-800 border-slate-700"
                  style={{ accentColor: config.primaryHex }}
                />
                <span>Include Tax / GST in total price summary</span>
              </label>
            </div>
          </div>

          {/* Section 2: Material Unit Costs */}
          <div className="pt-4 border-t border-slate-800">
            <div
              className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
              style={{ color: config.primaryHex }}
            >
              <Paintbrush className="w-4 h-4" />
              <span>Material Costs ($ / {volUnit})</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Wall Acrylic ($ / {volUnit})</label>
                <input
                  type="number"
                  step="1"
                  min="5"
                  value={settings.wallPaintCost}
                  onChange={(e) => handleFieldChange('wallPaintCost', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Ceiling Paint ($ / {volUnit})</label>
                <input
                  type="number"
                  step="1"
                  min="5"
                  value={settings.ceilingPaintCost}
                  onChange={(e) => handleFieldChange('ceilingPaintCost', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Trim / Door Enamel ($ / {volUnit})</label>
                <input
                  type="number"
                  step="1"
                  min="5"
                  value={settings.trimPaintCost}
                  onChange={(e) => handleFieldChange('trimPaintCost', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Primer / Sealer ($ / {volUnit})</label>
                <input
                  type="number"
                  step="1"
                  min="5"
                  value={settings.primerCost}
                  onChange={(e) => handleFieldChange('primerCost', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Exterior Paint ($ / {volUnit})</label>
                <input
                  type="number"
                  step="1"
                  min="5"
                  value={settings.exteriorPaintCost}
                  onChange={(e) => handleFieldChange('exteriorPaintCost', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Consumables per Room / Wall ($)</label>
                <input
                  type="number"
                  step="1"
                  min="0"
                  value={settings.sundriesPerRoom}
                  onChange={(e) => handleFieldChange('sundriesPerRoom', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Trade Productivity Rates */}
          <div className="pt-4 border-t border-slate-800">
            <div
              className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2"
              style={{ color: config.primaryHex }}
            >
              <Clock className="w-4 h-4" />
              <span>Production Speeds (Speed of Work)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Wall Painting ({areaUnit} / hr)</label>
                <input
                  type="number"
                  step="1"
                  value={settings.wallRatePerHour}
                  onChange={(e) => handleFieldChange('wallRatePerHour', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Ceiling Painting ({areaUnit} / hr)</label>
                <input
                  type="number"
                  step="1"
                  value={settings.ceilingRatePerHour}
                  onChange={(e) => handleFieldChange('ceilingRatePerHour', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Door Leaf Prep & 2-Coats (mins)</label>
                <input
                  type="number"
                  step="5"
                  value={settings.doorMinutesPerUnit}
                  onChange={(e) => handleFieldChange('doorMinutesPerUnit', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Window Frame/Sash (mins)</label>
                <input
                  type="number"
                  step="5"
                  value={settings.windowMinutesPerUnit}
                  onChange={(e) => handleFieldChange('windowMinutesPerUnit', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Skirting Boards ({lenUnit} / hr)</label>
                <input
                  type="number"
                  step="1"
                  value={settings.skirtingMetersPerHour}
                  onChange={(e) => handleFieldChange('skirtingMetersPerHour', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Exterior Weatherboard ({areaUnit} / hr)</label>
                <input
                  type="number"
                  step="1"
                  value={settings.exteriorRatePerHour}
                  onChange={(e) => handleFieldChange('exteriorRatePerHour', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => handleReset('international')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer"
              style={{
                backgroundColor: `${config.primaryHex}18`,
                borderColor: `${config.primaryHex}40`,
                color: config.primaryHex,
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>International SI (€48/hr · 20% VAT)</span>
            </button>
            <button
              type="button"
              onClick={() => handleReset('metric')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-300 text-xs transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Aussie Standards ($65 AUD/hr)</span>
            </button>
            <button
              type="button"
              onClick={() => handleReset('imperial')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-300 text-xs transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>US Standards ($55 USD/hr)</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-md transition cursor-pointer"
            style={{
              backgroundColor: config.primaryHex,
              color: '#020617',
            }}
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
