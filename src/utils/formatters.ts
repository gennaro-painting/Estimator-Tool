import { CurrencyCode, UnitSystem, ProjectEstimateResult, ProjectInfo, RoomItem, ElevationItem } from '../types/estimator';

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  AUD: '$',
  USD: '$',
  GBP: '£',
  EUR: '€',
  NZD: '$',
  CAD: '$',
};

export const CURRENCY_LABELS: Record<CurrencyCode, string> = {
  AUD: 'AUD ($)',
  USD: 'USD ($)',
  GBP: 'GBP (£)',
  EUR: 'EUR (€)',
  NZD: 'NZD ($)',
  CAD: 'CAD ($)',
};

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  return `${symbol}${Math.round(amount).toLocaleString('en-US')}`;
}

export function formatArea(val: number, unit: UnitSystem): string {
  const rounded = Math.round(val * 10) / 10;
  return `${rounded.toLocaleString('en-US')} ${unit === 'imperial' ? 'sq ft' : 'm²'}`;
}

export function formatLength(val: number, unit: UnitSystem): string {
  const rounded = Math.round(val * 10) / 10;
  return `${rounded.toLocaleString('en-US')} ${unit === 'imperial' ? 'ft' : 'm'}`;
}

export function formatVolume(val: number, unit: UnitSystem): string {
  const rounded = Math.round(val * 10) / 10;
  return `${rounded.toLocaleString('en-US')} ${unit === 'imperial' ? 'gal' : 'L'}`;
}

export function generateQuotePlainText(
  result: ProjectEstimateResult,
  projectInfo: ProjectInfo,
  rooms: RoomItem[],
  elevations: ElevationItem[]
): string {
  const symbol = CURRENCY_SYMBOLS[result.currency];
  const unitStr = result.unit === 'imperial' ? 'sq ft' : 'm²';
  const volStr = result.unit === 'imperial' ? 'gal' : 'L';

  const lines: string[] = [];
  lines.push(`=========================================`);
  lines.push(`PAINTING ESTIMATE SUMMARY`);
  lines.push(`=========================================`);
  lines.push(`Job / Project: ${projectInfo.title}`);
  lines.push(`Client: ${projectInfo.clientName}`);
  if (projectInfo.clientAddress) lines.push(`Site Address: ${projectInfo.clientAddress}`);
  lines.push(`Date: ${projectInfo.date}`);
  lines.push(`Estimate Ref: ${projectInfo.estimateNumber}`);
  lines.push(`Prepared By: ${projectInfo.estimatorName}`);
  lines.push(`-----------------------------------------`);
  lines.push(`TOTAL ESTIMATE: ${symbol}${Math.round(result.totalIncTax).toLocaleString()} ${result.currency}`);
  lines.push(`Guide Range: ${symbol}${result.priceRangeLow.toLocaleString()} – ${symbol}${result.priceRangeHigh.toLocaleString()}`);
  lines.push(`Effective Rate: ${symbol}${result.unitRatePerArea.toFixed(2)} / ${unitStr}`);
  lines.push(`-----------------------------------------`);
  lines.push(`SCOPE OF WORK:`);
  lines.push(`Total Net Painted Area: ${Math.round(result.totalNetArea)} ${unitStr}`);
  lines.push(`Estimated Labor Time: ~${Math.round(result.totalLaborHours)} hours`);
  lines.push(``);

  if (rooms.length > 0) {
    lines.push(`INTERIOR ROOMS (${rooms.length}):`);
    rooms.forEach((r, idx) => {
      const rRes = result.roomResults[idx];
      const items: string[] = [];
      if (r.paintWalls) items.push(`Walls (${r.wallCoats} coats)`);
      if (r.paintCeiling) items.push(`Ceiling (${r.ceilingCoats} coats)`);
      if (r.doorsPaint && r.doorsCount > 0) items.push(`${r.doorsCount} Doors`);
      if (r.windowsPaint && r.windowsCount > 0) items.push(`${r.windowsCount} Windows`);
      if (r.skirtingPaint) items.push(`Skirtings`);
      if (r.cornicePaint) items.push(`Cornices`);
      lines.push(` • ${r.name}: ${Math.round(rRes ? rRes.wallNetArea + rRes.ceilingArea : 0)} ${unitStr} | ${items.join(', ')} — ${symbol}${Math.round(rRes ? rRes.subtotal : 0)}`);
    });
    lines.push(``);
  }

  if (elevations.length > 0) {
    lines.push(`EXTERIOR ELEVATIONS (${elevations.length}):`);
    elevations.forEach((e, idx) => {
      const eRes = result.elevationResults[idx];
      lines.push(` • ${e.name}: ${Math.round(eRes ? eRes.netArea : 0)} ${unitStr} (${e.substrate}) — ${symbol}${Math.round(eRes ? eRes.subtotal : 0)}`);
    });
    lines.push(``);
  }

  lines.push(`MATERIALS & PAINT TAKE-OFF:`);
  result.paintCans.forEach((pc) => {
    const tinsDesc = pc.recommendedTins.map((t) => `${t.count} × ${t.size}${volStr}`).join(' + ');
    lines.push(` • ${pc.label}: ${pc.totalVolumeRequired} ${volStr} (${tinsDesc}) ~ ${symbol}${pc.totalEstimatedCost}`);
  });
  lines.push(``);

  lines.push(`COST BREAKDOWN:`);
  lines.push(` • Labor: ${symbol}${Math.round(result.laborCost).toLocaleString()} (${Math.round(result.totalLaborHours)} hrs)`);
  lines.push(` • Paint & Materials: ${symbol}${Math.round(result.paintMaterialCost).toLocaleString()}`);
  lines.push(` • Consumables & Prep Sundries: ${symbol}${Math.round(result.sundriesCost).toLocaleString()}`);
  if (result.equipmentCost > 0) lines.push(` • Access & Equipment Hire: ${symbol}${Math.round(result.equipmentCost).toLocaleString()}`);
  lines.push(` • Margin / Overhead (${Math.round((result.markupAmount / (result.directCost || 1)) * 100)}%): ${symbol}${Math.round(result.markupAmount).toLocaleString()}`);
  if (result.taxAmount > 0) lines.push(` • GST / Tax: ${symbol}${Math.round(result.taxAmount).toLocaleString()}`);
  lines.push(` • TOTAL (Inc. Tax): ${symbol}${Math.round(result.totalIncTax).toLocaleString()} ${result.currency}`);
  lines.push(`-----------------------------------------`);
  lines.push(`NOTE: Every number here is a guide estimate to plan around, not a fixed quote. A formal fixed price requires on-site inspection.`);
  lines.push(`=========================================`);

  return lines.join('\n');
}
