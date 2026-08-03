import {
  UnitSystem,
  CurrencyCode,
  RoomItem,
  ElevationItem,
  TradeSettings,
  RoomCalculationResult,
  ElevationCalculationResult,
  PaintCanBreakdown,
  ProjectEstimateResult,
} from '../types/estimator';

export function getDoorOpeningArea(unit: UnitSystem): number {
  return unit === 'imperial' ? 18.5 : 1.7; // m² or sq ft
}

export function getWindowOpeningArea(size: 'small' | 'standard' | 'large', unit: UnitSystem): number {
  if (unit === 'imperial') {
    return size === 'small' ? 11.0 : size === 'standard' ? 21.5 : 38.0;
  }
  return size === 'small' ? 1.0 : size === 'standard' ? 2.0 : 3.5;
}

export function getExteriorGarageOpeningArea(unit: UnitSystem): number {
  return unit === 'imperial' ? 90.0 : 8.5;
}

export function calculateRoom(
  room: RoomItem,
  settings: TradeSettings,
  unit: UnitSystem
): RoomCalculationResult {
  const { length, width, height } = room;
  const floorArea = Math.max(0, length * width);
  const ceilingArea = room.paintCeiling ? floorArea : 0;
  
  const perimeter = 2 * (length + width);
  const wallGrossArea = perimeter * height;
  
  // Deductions for doors & windows
  const doorDeduction = room.doorsCount * getDoorOpeningArea(unit);
  const windowAreaEach = getWindowOpeningArea(room.windowSize, unit);
  const windowDeduction = room.windowsCount * windowAreaEach;
  const totalDeductions = Math.min(wallGrossArea * 0.7, doorDeduction + windowDeduction);
  const wallNetArea = Math.max(0, wallGrossArea - totalDeductions);
  
  // Skirting length
  const doorWidthEach = unit === 'imperial' ? 3.0 : 0.9;
  const autoSkirtingLength = Math.max(0, perimeter - (room.doorsCount * doorWidthEach));
  const skirtingLength = room.skirtingPaint
    ? (room.skirtingCustomLength !== null && room.skirtingCustomLength > 0 ? room.skirtingCustomLength : autoSkirtingLength)
    : 0;

  // Cornice length
  const corniceLength = room.cornicePaint ? perimeter : 0;

  // Prep Hours based on prep level
  const prepPer10Sq = {
    light: unit === 'imperial' ? 0.02 : 0.20,
    standard: unit === 'imperial' ? 0.04 : 0.40,
    moderate: unit === 'imperial' ? 0.085 : 0.85,
    heavy: unit === 'imperial' ? 0.14 : 1.40,
  }[room.prepLevel];

  const totalAreaForPrep = (room.paintWalls ? wallNetArea : 0) + (room.paintCeiling ? ceilingArea : 0);
  let prepLaborHours = (totalAreaForPrep / 10) * prepPer10Sq;

  // Primer needed for moderate/heavy prep
  const needsPrimer = room.prepLevel === 'moderate' || room.prepLevel === 'heavy';
  const primerAreaRatio = room.prepLevel === 'moderate' ? 0.35 : room.prepLevel === 'heavy' ? 0.85 : 0;
  const primerLitres = needsPrimer
    ? ((totalAreaForPrep * primerAreaRatio) / settings.primerCoverage) * (1 + settings.wastePercent / 100)
    : 0;

  // Wall Painting Hours & Paint volume
  let wallLaborHours = 0;
  let wallPaintLitres = 0;
  if (room.paintWalls && wallNetArea > 0) {
    // 1st coat + 2nd coat (production rate accounts for standard system)
    const coatFactor = room.wallCoats / 2;
    wallLaborHours = (wallNetArea / settings.wallRatePerHour) * coatFactor;
    wallPaintLitres = ((wallNetArea * room.wallCoats) / settings.wallCoverage) * (1 + settings.wastePercent / 100);
    
    if (room.featureWall) {
      wallLaborHours += 0.75; // Extra precision cutting in for contrasting color
    }
  }

  // Ceiling Painting Hours & Paint volume
  let ceilingLaborHours = 0;
  let ceilingPaintLitres = 0;
  if (room.paintCeiling && ceilingArea > 0) {
    const coatFactor = room.ceilingCoats / 2;
    ceilingLaborHours = (ceilingArea / settings.ceilingRatePerHour) * coatFactor;
    ceilingPaintLitres = ((ceilingArea * room.ceilingCoats) / settings.ceilingCoverage) * (1 + settings.wastePercent / 100);
  }

  // Trim Painting Hours & Paint volume (Doors, Windows, Skirtings, Architraves, Cornice)
  let trimLaborHours = 0;
  let trimPaintLitres = 0;

  if (room.doorsPaint && room.doorsCount > 0) {
    const doorTypeMultiplier = {
      flush: 1.0,
      panel: 1.25,
      french: 1.8,
      frame_only: 0.6,
    }[room.doorType];
    const doorHours = room.doorsCount * (settings.doorMinutesPerUnit / 60) * doorTypeMultiplier;
    trimLaborHours += doorHours;
    // ~1.5m² surface per door leaf both sides
    const doorAreaMetric = room.doorType === 'frame_only' ? 0.6 : 3.5;
    const doorArea = unit === 'imperial' ? doorAreaMetric * 10.76 : doorAreaMetric;
    trimPaintLitres += ((room.doorsCount * doorArea * 2) / settings.trimCoverage) * (1 + settings.wastePercent / 100);
  }

  if (room.windowsPaint && room.windowsCount > 0) {
    const winSizeMultiplier = {
      small: 0.75,
      standard: 1.0,
      large: 1.5,
    }[room.windowSize];
    const winHours = room.windowsCount * (settings.windowMinutesPerUnit / 60) * winSizeMultiplier;
    trimLaborHours += winHours;
    const winAreaMetric = 1.2 * winSizeMultiplier;
    const winArea = unit === 'imperial' ? winAreaMetric * 10.76 : winAreaMetric;
    trimPaintLitres += ((room.windowsCount * winArea * 2) / settings.trimCoverage) * (1 + settings.wastePercent / 100);
  }

  if (room.skirtingPaint && skirtingLength > 0) {
    const skirtingHours = skirtingLength / settings.skirtingMetersPerHour;
    trimLaborHours += skirtingHours;
    const skirtingArea = skirtingLength * (unit === 'imperial' ? 0.4 : 0.12);
    trimPaintLitres += ((skirtingArea * 2) / settings.trimCoverage) * (1 + settings.wastePercent / 100);
  }

  if (room.architravesPaint && room.architravesCount > 0) {
    const architraveHours = room.architravesCount * 0.35; // 21 mins per architrave set
    trimLaborHours += architraveHours;
    const archArea = room.architravesCount * (unit === 'imperial' ? 8.6 : 0.8);
    trimPaintLitres += ((archArea * 2) / settings.trimCoverage) * (1 + settings.wastePercent / 100);
  }

  if (room.cornicePaint && corniceLength > 0) {
    const corniceHours = corniceLength / settings.corniceMetersPerHour;
    trimLaborHours += corniceHours;
    const corniceArea = corniceLength * (unit === 'imperial' ? 0.5 : 0.15);
    ceilingPaintLitres += ((corniceArea * 2) / settings.ceilingCoverage) * (1 + settings.wastePercent / 100);
  }

  // High Access Multiplier (e.g. stairwell / cathedral ceiling)
  if (room.highAccess) {
    prepLaborHours *= 1.25;
    wallLaborHours *= 1.25;
    ceilingLaborHours *= 1.35;
  }

  const totalLaborHours = prepLaborHours + wallLaborHours + ceilingLaborHours + trimLaborHours;
  const laborCost = totalLaborHours * settings.hourlyRate;

  // Material Costs
  const wallCost = wallPaintLitres * settings.wallPaintCost;
  const ceilingCost = ceilingPaintLitres * settings.ceilingPaintCost;
  const trimCost = trimPaintLitres * settings.trimPaintCost;
  const primerCost = primerLitres * settings.primerCost;
  const materialCost = wallCost + ceilingCost + trimCost + primerCost + settings.sundriesPerRoom;

  const subtotal = laborCost + materialCost;

  return {
    roomId: room.id,
    name: room.name,
    floorArea,
    wallGrossArea,
    wallNetArea,
    ceilingArea,
    skirtingLength,
    wallPaintLitres,
    ceilingPaintLitres,
    trimPaintLitres,
    primerLitres,
    prepLaborHours,
    wallLaborHours,
    ceilingLaborHours,
    trimLaborHours,
    totalLaborHours,
    laborCost,
    materialCost,
    subtotal,
  };
}

export function calculateElevation(
  elevation: ElevationItem,
  settings: TradeSettings,
  unit: UnitSystem
): ElevationCalculationResult {
  const { width, height, hasGable, gableHeight } = elevation;
  let grossArea = width * height;
  if (hasGable && gableHeight > 0) {
    grossArea += 0.5 * width * gableHeight;
  }

  // Deductions
  const doorArea = elevation.doorsCount * (unit === 'imperial' ? 21.5 : 2.0);
  const winArea = elevation.windowsCount * (unit === 'imperial' ? 23.5 : 2.2);
  const garageArea = elevation.garageDoorsCount * getExteriorGarageOpeningArea(unit);
  const deductions = Math.min(grossArea * 0.6, doorArea + winArea + garageArea);
  let netArea = Math.max(0, grossArea - deductions);

  // Substrate Area & Labor Multipliers
  const substrateFactors = {
    weatherboard: { areaMult: 1.15, laborMult: 1.20 }, // Lap overlap & texture
    render: { areaMult: 1.05, laborMult: 1.0 },
    brick: { areaMult: 1.20, laborMult: 1.15 }, // Mortar absorption
    cladding: { areaMult: 1.05, laborMult: 0.95 },
    timber: { areaMult: 1.10, laborMult: 1.15 },
    sheet: { areaMult: 1.0, laborMult: 0.90 },
  }[elevation.substrate];

  const effectivePaintArea = netArea * substrateFactors.areaMult;

  // Exterior Prep
  let prepLaborHours = 0;
  let primerLitres = 0;

  const washHours = grossArea / settings.pressureWashRatePerHour;
  prepLaborHours += washHours;

  if (elevation.prepLevel === 'standard_scrape') {
    prepLaborHours += (netArea / settings.exteriorRatePerHour) * 0.35;
    primerLitres = ((netArea * 0.25) / settings.primerCoverage) * (1 + settings.wastePercent / 100);
  } else if (elevation.prepLevel === 'heavy_scrape_prime') {
    prepLaborHours += (netArea / settings.exteriorRatePerHour) * 0.70;
    primerLitres = ((netArea * 0.8) / settings.primerCoverage) * (1 + settings.wastePercent / 100);
  } else if (elevation.prepLevel === 'blister_strip') {
    prepLaborHours += (netArea / settings.exteriorRatePerHour) * 1.2;
    primerLitres = ((netArea * 1.0) / settings.primerCoverage) * (1 + settings.wastePercent / 100);
  }

  // Exterior Painting Hours
  const coatFactor = elevation.coats / 2;
  let paintLaborHours = (effectivePaintArea / settings.exteriorRatePerHour) * substrateFactors.laborMult * coatFactor;
  const paintLitres = ((effectivePaintArea * elevation.coats) / settings.exteriorCoverage) * (1 + settings.wastePercent / 100);

  // Fascia & Eaves
  let trimLaborHours = 0;
  if (elevation.paintFasciaEaves && elevation.fasciaEavesLength > 0) {
    const fasciaHours = elevation.fasciaEavesLength / (unit === 'imperial' ? 45 : 14);
    trimLaborHours += fasciaHours;
  }

  // Access Staging / Ladders / Scaffold
  let accessExtraHours = 0;
  let accessEquipmentCost = 0;
  if (elevation.accessType === 'ladder') {
    accessExtraHours = (paintLaborHours + prepLaborHours) * 0.15;
  } else if (elevation.accessType === 'scaffold_needed') {
    accessExtraHours = (paintLaborHours + prepLaborHours) * 0.10;
    accessEquipmentCost = unit === 'imperial' ? 300 : 350; // Scaffolding tower hire allowance
  } else if (elevation.accessType === 'high_boom') {
    accessExtraHours = (paintLaborHours + prepLaborHours) * 0.05;
    accessEquipmentCost = unit === 'imperial' ? 550 : 650; // Boom lift hire allowance
  }

  const totalLaborHours = prepLaborHours + paintLaborHours + trimLaborHours + accessExtraHours;
  const laborCost = totalLaborHours * settings.hourlyRate;
  const paintCost = paintLitres * settings.exteriorPaintCost;
  const primerCostVal = primerLitres * settings.primerCost;
  const materialCost = paintCost + primerCostVal + settings.sundriesPerRoom;

  const subtotal = laborCost + materialCost + accessEquipmentCost;

  return {
    elevationId: elevation.id,
    name: elevation.name,
    grossArea,
    netArea,
    paintLitres,
    primerLitres,
    prepLaborHours,
    paintLaborHours,
    trimLaborHours,
    accessExtraHours,
    totalLaborHours,
    laborCost,
    materialCost,
    accessEquipmentCost,
    subtotal,
  };
}

export function optimizePaintTins(
  totalVolume: number,
  costPerUnit: number,
  unit: UnitSystem,
  typeLabel: string,
  typeKey: 'wall' | 'ceiling' | 'trim' | 'primer' | 'exterior'
): PaintCanBreakdown {
  if (totalVolume <= 0) {
    return {
      label: typeLabel,
      type: typeKey,
      totalVolumeRequired: 0,
      recommendedTins: [],
      totalEstimatedCost: 0,
    };
  }

  const roundedVol = Math.ceil(totalVolume * 10) / 10;
  const recommendedTins: { size: number; count: number; unitPrice: number }[] = [];
  let totalCost = 0;

  if (unit === 'international') {
    // Standard International SI paint container sizes: 20L drums, 10L buckets, 5L trade cans, 2.5L tins, 1L tins
    let remaining = roundedVol;

    const tinSizes = [
      { size: 20, baseMultiplier: 17.5 }, // 20L bulk drum discount
      { size: 10, baseMultiplier: 9.4 },  // 10L trade tub
      { size: 5, baseMultiplier: 4.85 },  // 5L standard international can
      { size: 2.5, baseMultiplier: 2.55 },// 2.5L international medium tin
      { size: 1, baseMultiplier: 1.2 },   // 1L touch-up tin
    ];

    for (const tin of tinSizes) {
      if (remaining >= tin.size * 0.8) {
        const count = Math.floor(remaining / tin.size);
        if (count > 0) {
          const unitPrice = tin.baseMultiplier * costPerUnit;
          recommendedTins.push({ size: tin.size, count, unitPrice });
          remaining -= count * tin.size;
          totalCost += count * unitPrice;
        }
      }
    }

    if (remaining > 0) {
      // Pick the smallest international SI tin that covers remainder
      const fittingTin =
        remaining <= 1
          ? tinSizes[4]
          : remaining <= 2.5
          ? tinSizes[3]
          : remaining <= 5
          ? tinSizes[2]
          : tinSizes[1];
      const unitPrice = fittingTin.baseMultiplier * costPerUnit;
      recommendedTins.push({ size: fittingTin.size, count: 1, unitPrice });
      totalCost += unitPrice;
    }
  } else if (unit === 'metric') {
    // Standard Aussie trade paint tin sizes: 15L, 10L, 4L, 1L
    let remaining = roundedVol;

    const tinSizes = [
      { size: 15, baseMultiplier: 13.5 }, // slight volume discount
      { size: 10, baseMultiplier: 9.5 },
      { size: 4, baseMultiplier: 4.2 },
      { size: 1, baseMultiplier: 1.3 },
    ];

    for (const tin of tinSizes) {
      if (remaining >= tin.size * 0.75) {
        const count = Math.floor(remaining / tin.size);
        if (count > 0) {
          const unitPrice = tin.baseMultiplier * costPerUnit;
          recommendedTins.push({ size: tin.size, count, unitPrice });
          remaining -= count * tin.size;
          totalCost += count * unitPrice;
        }
      }
    }

    if (remaining > 0) {
      // Pick the smallest tin that covers the remainder
      const fittingTin = remaining <= 1 ? tinSizes[3] : remaining <= 4 ? tinSizes[2] : tinSizes[1];
      const unitPrice = fittingTin.baseMultiplier * costPerUnit;
      recommendedTins.push({ size: fittingTin.size, count: 1, unitPrice });
      totalCost += unitPrice;
    }
  } else {
    // Standard US paint container sizes: 5-gallon pails, 1-gallon cans, 1-quart (0.25 gal)
    let remaining = roundedVol;
    const pailPrice = 4.7 * costPerUnit;
    const canPrice = costPerUnit;
    const quartPrice = 0.35 * costPerUnit;

    if (remaining >= 4.0) {
      const pails = Math.floor(remaining / 5.0);
      if (pails > 0) {
        recommendedTins.push({ size: 5, count: pails, unitPrice: pailPrice });
        remaining -= pails * 5.0;
        totalCost += pails * pailPrice;
      }
    }

    if (remaining >= 0.8) {
      const cans = Math.floor(remaining / 1.0);
      if (cans > 0) {
        recommendedTins.push({ size: 1, count: cans, unitPrice: canPrice });
        remaining -= cans * 1.0;
        totalCost += cans * canPrice;
      }
    }

    if (remaining > 0) {
      if (remaining <= 0.3) {
        recommendedTins.push({ size: 0.25, count: 1, unitPrice: quartPrice });
        totalCost += quartPrice;
      } else {
        recommendedTins.push({ size: 1, count: 1, unitPrice: canPrice });
        totalCost += canPrice;
      }
    }
  }

  return {
    label: typeLabel,
    type: typeKey,
    totalVolumeRequired: roundedVol,
    recommendedTins,
    totalEstimatedCost: Math.round(totalCost),
  };
}

export function calculateProject(
  rooms: RoomItem[],
  elevations: ElevationItem[],
  settings: TradeSettings,
  unit: UnitSystem,
  currency: CurrencyCode
): ProjectEstimateResult {
  const roomResults = rooms.map((r) => calculateRoom(r, settings, unit));
  const elevationResults = elevations.map((e) => calculateElevation(e, settings, unit));

  let totalGrossArea = 0;
  let totalNetArea = 0;
  let totalFloorArea = 0;

  let totalLaborHours = 0;
  let prepLaborHours = 0;
  let paintingLaborHours = 0;
  let trimLaborHours = 0;
  let accessLaborHours = 0;

  let totalWallLitres = 0;
  let totalCeilingLitres = 0;
  let totalTrimLitres = 0;
  let totalPrimerLitres = 0;
  let totalExteriorLitres = 0;

  let totalLaborCost = 0;
  let totalMaterialCost = 0;
  let totalEquipmentCost = 0;

  roomResults.forEach((r) => {
    totalGrossArea += r.wallGrossArea + r.ceilingArea;
    totalNetArea += r.wallNetArea + r.ceilingArea;
    totalFloorArea += r.floorArea;

    prepLaborHours += r.prepLaborHours;
    paintingLaborHours += r.wallLaborHours + r.ceilingLaborHours;
    trimLaborHours += r.trimLaborHours;
    totalLaborHours += r.totalLaborHours;

    totalWallLitres += r.wallPaintLitres;
    totalCeilingLitres += r.ceilingPaintLitres;
    totalTrimLitres += r.trimPaintLitres;
    totalPrimerLitres += r.primerLitres;

    totalLaborCost += r.laborCost;
    totalMaterialCost += r.materialCost;
  });

  elevationResults.forEach((e) => {
    totalGrossArea += e.grossArea;
    totalNetArea += e.netArea;

    prepLaborHours += e.prepLaborHours;
    paintingLaborHours += e.paintLaborHours;
    trimLaborHours += e.trimLaborHours;
    accessLaborHours += e.accessExtraHours;
    totalLaborHours += e.totalLaborHours;

    totalExteriorLitres += e.paintLitres;
    totalPrimerLitres += e.primerLitres;

    totalLaborCost += e.laborCost;
    totalMaterialCost += e.materialCost;
    totalEquipmentCost += e.accessEquipmentCost;
  });

  const sundriesCost = (rooms.length + elevations.length) * settings.sundriesPerRoom;
  const paintMaterialCost = Math.max(0, totalMaterialCost - sundriesCost);
  const directCost = totalLaborCost + totalMaterialCost + totalEquipmentCost;

  // Margin / Markup calculation
  const markupAmount = directCost * (settings.profitMarginPercent / 100);
  const subtotalExTax = directCost + markupAmount;
  const taxAmount = settings.applyTax ? subtotalExTax * (settings.taxRatePercent / 100) : 0;
  const totalIncTax = subtotalExTax + taxAmount;

  // Ballpark range calculation
  const priceRangeLow = Math.round(totalIncTax * 0.92);
  const priceRangeHigh = Math.round(totalIncTax * 1.12);

  const unitRatePerArea = totalNetArea > 0 ? totalIncTax / totalNetArea : 0;

  // Paint Cans Optimization
  const paintCans: PaintCanBreakdown[] = [
    optimizePaintTins(totalWallLitres, settings.wallPaintCost, unit, 'Interior Wall Paint (Low Sheen)', 'wall'),
    optimizePaintTins(totalCeilingLitres, settings.ceilingPaintCost, unit, 'Ceiling Paint (Flat White)', 'ceiling'),
    optimizePaintTins(totalTrimLitres, settings.trimPaintCost, unit, 'Doors & Trim Enamel (Satin/Gloss)', 'trim'),
    optimizePaintTins(totalExteriorLitres, settings.exteriorPaintCost, unit, 'Exterior Acrylic / Membrane', 'exterior'),
    optimizePaintTins(totalPrimerLitres, settings.primerCost, unit, 'Sealer / Stainblock Primer', 'primer'),
  ].filter((p) => p.totalVolumeRequired > 0);

  return {
    unit,
    currency,
    totalGrossArea,
    totalNetArea,
    totalFloorArea,
    totalLaborHours,
    prepLaborHours,
    paintingLaborHours,
    trimLaborHours,
    accessLaborHours,
    laborCost: totalLaborCost,
    paintMaterialCost,
    sundriesCost,
    equipmentCost: totalEquipmentCost,
    directCost,
    markupAmount,
    subtotalExTax,
    taxAmount,
    totalIncTax,
    priceRangeLow,
    priceRangeHigh,
    unitRatePerArea,
    roomResults,
    elevationResults,
    paintCans,
  };
}

export function calculateQuickEstimate(
  roomCount: number,
  averageRoomSize: 'small' | 'medium' | 'large' | 'huge',
  wallHeight: number,
  paintWalls: boolean,
  paintCeilings: boolean,
  paintTrims: boolean,
  prepCondition: 'light' | 'standard' | 'moderate' | 'heavy',
  includeExterior: boolean,
  exteriorWallCount: number,
  exteriorCondition: 'wash_only' | 'standard_scrape' | 'heavy_scrape_prime' | 'blister_strip',
  settings: TradeSettings,
  unit: UnitSystem,
  currency: CurrencyCode
): ProjectEstimateResult {
  // Generate dummy rooms matching the quick criteria
  const sizeMapMetric = {
    small: { l: 3.2, w: 3.0 },
    medium: { l: 4.2, w: 3.8 },
    large: { l: 5.5, w: 4.5 },
    huge: { l: 7.0, w: 5.5 },
  };

  const sizeMapImperial = {
    small: { l: 11, w: 10 },
    medium: { l: 14, w: 12 },
    large: { l: 18, w: 15 },
    huge: { l: 23, w: 18 },
  };

  const size = unit === 'imperial' ? sizeMapImperial[averageRoomSize] : sizeMapMetric[averageRoomSize];

  const generatedRooms: RoomItem[] = Array.from({ length: roomCount }).map((_, i) => ({
    id: `quick-room-${i + 1}`,
    name: roomCount === 1 ? 'Main Room' : `Room ${i + 1}`,
    length: size.l,
    width: size.w,
    height: wallHeight,
    paintWalls,
    wallCoats: 2,
    wallFinish: 'Low Sheen Acrylic',
    paintCeiling: paintCeilings,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 1,
    doorsPaint: paintTrims,
    doorType: 'flush',
    windowsCount: 1,
    windowsPaint: paintTrims,
    windowSize: 'standard',
    skirtingPaint: paintTrims,
    skirtingCustomLength: null,
    architravesCount: 2,
    architravesPaint: paintTrims,
    cornicePaint: paintCeilings,
    prepLevel: prepCondition,
    featureWall: false,
    highAccess: false,
    notes: '',
  }));

  const generatedElevations: ElevationItem[] = [];
  if (includeExterior && exteriorWallCount > 0) {
    const extW = unit === 'imperial' ? 40 : 12;
    const extH = unit === 'imperial' ? 10 : 3.0;
    for (let j = 0; j < exteriorWallCount; j++) {
      generatedElevations.push({
        id: `quick-elev-${j + 1}`,
        name: `Exterior Wall ${j + 1}`,
        width: extW,
        height: extH,
        hasGable: j === 0,
        gableHeight: unit === 'imperial' ? 5 : 1.5,
        substrate: 'weatherboard',
        coats: 2,
        doorsCount: 1,
        windowsCount: 2,
        garageDoorsCount: j === 0 ? 1 : 0,
        fasciaEavesLength: extW,
        paintFasciaEaves: true,
        prepLevel: exteriorCondition,
        accessType: 'ground',
        notes: '',
      });
    }
  }

  return calculateProject(generatedRooms, generatedElevations, settings, unit, currency);
}
