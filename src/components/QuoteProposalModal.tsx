import React, { useState } from 'react';
import {
  X,
  Printer,
  Copy,
  FileSpreadsheet,
} from 'lucide-react';
import {
  ProjectEstimateResult,
  ProjectInfo,
  RoomItem,
  ElevationItem,
  UnitSystem,
  CurrencyCode,
} from '../types/estimator';
import { formatCurrency, formatArea, generateQuotePlainText } from '../utils/formatters';
import { useTheme } from '../context/ThemeContext';

interface QuoteProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  estimate: ProjectEstimateResult;
  projectInfo: ProjectInfo;
  onUpdateProjectInfo: (updates: Partial<ProjectInfo>) => void;
  rooms: RoomItem[];
  elevations: ElevationItem[];
  unit: UnitSystem;
  currency: CurrencyCode;
  showToast: (msg: string) => void;
}

export const QuoteProposalModal: React.FC<QuoteProposalModalProps> = ({
  isOpen,
  onClose,
  estimate,
  projectInfo,
  onUpdateProjectInfo,
  rooms,
  elevations,
  unit,
  currency,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'edit'>('preview');
  const { config } = useTheme();

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyQuote = () => {
    const text = generateQuotePlainText(estimate, projectInfo, rooms, elevations);
    navigator.clipboard.writeText(text);
    showToast('Quote proposal copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-8 print:border-none print:shadow-none print:my-0 print:w-full print:max-w-none print:bg-white print:text-black">
        {/* Modal Header (Hidden on Print) */}
        <div className="bg-slate-800/90 px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 print:hidden">
          <div className="flex items-center gap-2.5">
            <span
              className="p-2 rounded-lg border"
              style={{
                backgroundColor: `${config.primaryHex}18`,
                borderColor: `${config.primaryHex}40`,
                color: config.primaryHex,
              }}
            >
              <FileSpreadsheet className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Client Proposal & Estimate Sheet</h3>
              <p className="text-xs text-slate-400">
                Ready to present to client, print to PDF, or send via email.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded font-semibold transition cursor-pointer ${
                  activeTab === 'preview' ? 'text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
                style={activeTab === 'preview' ? { backgroundColor: config.primaryHex } : {}}
              >
                Preview Sheet
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={`px-3 py-1 rounded font-semibold transition cursor-pointer ${
                  activeTab === 'edit' ? 'text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                }`}
                style={activeTab === 'edit' ? { backgroundColor: config.primaryHex } : {}}
              >
                Edit Client Info
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Edit Client Info Tab */}
        {activeTab === 'edit' && (
          <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto text-xs print:hidden">
            <div className="text-sm font-bold text-white mb-2">Estimate & Client Details</div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 mb-1">Project / Job Title</label>
                <input
                  type="text"
                  value={projectInfo.title}
                  onChange={(e) => onUpdateProjectInfo({ title: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Estimate Number</label>
                <input
                  type="text"
                  value={projectInfo.estimateNumber}
                  onChange={(e) => onUpdateProjectInfo({ estimateNumber: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Client Name</label>
                <input
                  type="text"
                  value={projectInfo.clientName}
                  onChange={(e) => onUpdateProjectInfo({ clientName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Site / Job Address</label>
                <input
                  type="text"
                  value={projectInfo.clientAddress}
                  onChange={(e) => onUpdateProjectInfo({ clientAddress: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Client Phone</label>
                <input
                  type="text"
                  value={projectInfo.clientPhone}
                  onChange={(e) => onUpdateProjectInfo({ clientPhone: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Client Email</label>
                <input
                  type="email"
                  value={projectInfo.clientEmail}
                  onChange={(e) => onUpdateProjectInfo({ clientEmail: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Estimator / Business Name</label>
                <input
                  type="text"
                  value={projectInfo.estimatorName}
                  onChange={(e) => onUpdateProjectInfo({ estimatorName: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none input-focus-theme"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Date</label>
                <input
                  type="date"
                  value={projectInfo.date}
                  onChange={(e) => onUpdateProjectInfo({ date: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none input-focus-theme"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Specification & Preparation Scope Notes</label>
              <textarea
                rows={3}
                value={projectInfo.notes}
                onChange={(e) => onUpdateProjectInfo({ notes: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-white focus:outline-none input-focus-theme"
              />
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className="px-4 py-2 rounded-xl font-bold text-xs shadow-md transition cursor-pointer"
                style={{
                  backgroundColor: config.primaryHex,
                  color: '#020617',
                }}
              >
                Done & Return to Preview
              </button>
            </div>
          </div>
        )}

        {/* Preview Printable Document */}
        {activeTab === 'preview' && (
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto space-y-6 print:max-h-none print:overflow-visible print:p-0 print:text-black">
            {/* Header branding */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-slate-800 print:border-black pb-4">
              <div>
                <div
                  className="text-xl sm:text-2xl font-black print:text-black tracking-tight"
                  style={{ color: config.primaryHex }}
                >
                  {projectInfo.estimatorName || 'TYSO PAINTING ESTIMATE'}
                </div>
                <div className="text-xs text-slate-400 print:text-gray-600 mt-0.5">
                  Professional Painting Specification & Ballpark Quotation
                </div>
              </div>

              <div className="text-right font-mono text-xs text-slate-400 print:text-gray-700">
                <div>
                  <span className="font-bold text-white print:text-black">Ref: </span>
                  {projectInfo.estimateNumber}
                </div>
                <div>
                  <span className="font-bold text-white print:text-black">Date: </span>
                  {projectInfo.date}
                </div>
              </div>
            </div>

            {/* Client & Job Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 print:bg-gray-50 p-4 rounded-xl border border-slate-800 print:border-gray-300 text-xs">
              <div>
                <div
                  className="font-semibold print:text-black uppercase tracking-wider text-[11px] mb-1"
                  style={{ color: config.primaryHex }}
                >
                  Prepared For:
                </div>
                <div className="font-bold text-sm text-white print:text-black">{projectInfo.clientName}</div>
                {projectInfo.clientAddress && (
                  <div className="text-slate-300 print:text-gray-700">{projectInfo.clientAddress}</div>
                )}
                {projectInfo.clientPhone && (
                  <div className="text-slate-400 print:text-gray-600">{projectInfo.clientPhone}</div>
                )}
                {projectInfo.clientEmail && (
                  <div className="text-slate-400 print:text-gray-600">{projectInfo.clientEmail}</div>
                )}
              </div>

              <div>
                <div
                  className="font-semibold print:text-black uppercase tracking-wider text-[11px] mb-1"
                  style={{ color: config.primaryHex }}
                >
                  Project Scope:
                </div>
                <div className="font-bold text-sm text-white print:text-black">{projectInfo.title}</div>
                <div className="text-slate-300 print:text-gray-700 mt-1">
                  Total Painted Area: <span className="font-mono font-bold">{formatArea(estimate.totalNetArea, unit)}</span>
                </div>
                <div className="text-slate-300 print:text-gray-700">
                  Rooms: <span className="font-mono">{rooms.length}</span> · Exterior Walls:{' '}
                  <span className="font-mono">{elevations.length}</span>
                </div>
              </div>
            </div>

            {/* Scope Summary Table */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-300 print:text-black mb-2">
                Itemized Work Schedule
              </div>

              <div className="border border-slate-800 print:border-gray-300 rounded-xl overflow-hidden text-xs">
                <table className="w-full text-left">
                  <thead className="bg-slate-800 print:bg-gray-200 text-slate-300 print:text-black font-semibold border-b border-slate-700 print:border-gray-300">
                    <tr>
                      <th className="p-2.5">Area / Room</th>
                      <th className="p-2.5">Scope & Prep</th>
                      <th className="p-2.5 text-right">Net Area</th>
                      <th className="p-2.5 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 print:divide-gray-200 font-mono">
                    {rooms.map((room, idx) => {
                      const rCalc = estimate.roomResults[idx];
                      const items: string[] = [];
                      if (room.paintWalls) items.push(`Walls (${room.wallCoats}c)`);
                      if (room.paintCeiling) items.push(`Ceiling`);
                      if (room.doorsPaint && room.doorsCount > 0) items.push(`${room.doorsCount} Doors`);
                      if (room.windowsPaint && room.windowsCount > 0) items.push(`${room.windowsCount} Windows`);
                      if (room.skirtingPaint) items.push(`Skirtings`);

                      return (
                        <tr key={room.id} className="text-slate-300 print:text-black">
                          <td className="p-2.5 font-sans font-medium text-white print:text-black">
                            {room.name}
                          </td>
                          <td className="p-2.5 font-sans text-slate-400 print:text-gray-600">
                            {items.join(', ')} ({room.prepLevel} prep)
                          </td>
                          <td className="p-2.5 text-right">
                            {formatArea((rCalc?.wallNetArea || 0) + (rCalc?.ceilingArea || 0), unit)}
                          </td>
                          <td
                            className="p-2.5 text-right font-bold print:text-black"
                            style={{ color: config.primaryHex }}
                          >
                            {formatCurrency(rCalc?.subtotal || 0, currency)}
                          </td>
                        </tr>
                      );
                    })}

                    {elevations.map((elev, idx) => {
                      const eCalc = estimate.elevationResults[idx];
                      return (
                        <tr key={elev.id} className="text-slate-300 print:text-black">
                          <td className="p-2.5 font-sans font-medium text-white print:text-black">
                            {elev.name}
                          </td>
                          <td className="p-2.5 font-sans text-slate-400 print:text-gray-600">
                            Exterior ({elev.substrate}, {elev.coats} coats, {elev.prepLevel})
                          </td>
                          <td className="p-2.5 text-right">{formatArea(eCalc?.netArea || 0, unit)}</td>
                          <td
                            className="p-2.5 text-right font-bold print:text-black"
                            style={{ color: config.primaryHex }}
                          >
                            {formatCurrency(eCalc?.subtotal || 0, currency)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Scope Notes */}
            {projectInfo.notes && (
              <div className="bg-slate-950 print:bg-gray-50 p-4 rounded-xl border border-slate-800 print:border-gray-300 text-xs">
                <div className="font-bold text-white print:text-black mb-1">Scope & Preparation Standard:</div>
                <div className="text-slate-400 print:text-gray-700 leading-relaxed">{projectInfo.notes}</div>
              </div>
            )}

            {/* Total Block */}
            <div
              className="bg-slate-950 print:bg-gray-100 p-5 rounded-xl border print:border-black flex flex-wrap items-center justify-between gap-4"
              style={{ borderColor: `${config.primaryHex}50` }}
            >
              <div>
                <div className="text-xs font-mono text-slate-400 print:text-gray-700">
                  Estimated Labor: ~{Math.round(estimate.totalLaborHours)} hrs · Rate: {formatCurrency(estimate.unitRatePerArea, currency)} / {unit === 'imperial' ? 'sq ft' : 'm²'}
                </div>
                <div className="text-xs font-mono text-slate-400 print:text-gray-700">
                  Planning Range: {formatCurrency(estimate.priceRangeLow, currency)} – {formatCurrency(estimate.priceRangeHigh, currency)}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs uppercase tracking-wider text-slate-400 print:text-gray-700 font-mono">
                  {estimate.taxAmount > 0 ? 'Total (Inc. GST/Tax)' : 'Total Estimate'}
                </div>
                <div
                  className="text-2xl sm:text-3xl font-mono font-black print:text-black"
                  style={{ color: config.primaryHex }}
                >
                  {formatCurrency(estimate.totalIncTax, currency)}
                </div>
              </div>
            </div>

            {/* Disclaimer footer */}
            <div className="border-t border-slate-800 print:border-gray-300 pt-3 text-[11px] text-slate-500 print:text-gray-500 text-center leading-relaxed">
              Every number here is a guide estimate to plan around, not a fixed quote: a real price still needs eyes on the job. Quotation valid for {projectInfo.validDays} days from {projectInfo.date}.
            </div>
          </div>
        )}

        {/* Modal Actions (Hidden on Print) */}
        <div className="bg-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 print:hidden">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" style={{ color: config.primaryHex }} />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyQuote}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition cursor-pointer"
            >
              <Copy className="w-4 h-4" style={{ color: config.primaryHex }} />
              <span>Copy Text Proposal</span>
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
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
