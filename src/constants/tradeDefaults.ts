import { TradeSettings, RoomItem, ElevationItem, ProjectInfo, QuickEstimatorState } from '../types/estimator';

export const METRIC_TRADE_DEFAULTS: TradeSettings = {
  hourlyRate: 65, // $65 AUD / hr standard painter charge-out rate
  profitMarginPercent: 20,
  taxRatePercent: 10, // 10% GST in Australia
  applyTax: true,
  wastePercent: 10, // 10% paint waste & roller spatter factor

  // Material costs ($ AUD / L)
  wallPaintCost: 22, // e.g. Dulux Wash & Wear / Taubmans Endure (~$220 for 10L)
  ceilingPaintCost: 17, // e.g. Ceiling White (~$170 for 10L)
  trimPaintCost: 29, // e.g. Aquanamel / Waterbased Satin Trim (~$115 for 4L)
  primerCost: 19, // 1Step / Sealer (~$190 for 10L)
  exteriorPaintCost: 26, // e.g. Weathershield (~$260 for 10L)
  sundriesPerRoom: 28, // Sandpaper, tape, plastic sheet, gap filler, caulk

  // Production rates (Metric: m² / hr or meters / hr)
  wallRatePerHour: 12, // 12 m² finished per hour (cutting in + 2 coats rolling)
  ceilingRatePerHour: 10, // 10 m² ceiling per hour
  doorMinutesPerUnit: 40, // 40 mins per door leaf (prep, sand, 2 coats enamel both sides)
  windowMinutesPerUnit: 35, // 35 mins per standard window frame/sash
  skirtingMetersPerHour: 18, // 18 linear meters per hr (sanding, masking, 2 coats enamel)
  corniceMetersPerHour: 22, // 22 linear meters per hr
  exteriorRatePerHour: 8, // 8 m² per hr exterior weatherboard/cladding
  pressureWashRatePerHour: 35, // 35 m² per hr power washing

  // Paint coverage (m² per Litre per coat)
  wallCoverage: 14,
  ceilingCoverage: 14,
  trimCoverage: 12,
  primerCoverage: 11,
  exteriorCoverage: 12,
};

export const INTERNATIONAL_TRADE_DEFAULTS: TradeSettings = {
  hourlyRate: 48, // €48 / £42 / $50 standard painter charge-out rate
  profitMarginPercent: 20,
  taxRatePercent: 20, // 20% Standard International / European VAT
  applyTax: true,
  wastePercent: 10, // 10% ISO trade spatter & nap absorption

  // Material costs (€ / £ / $ per Litre)
  wallPaintCost: 18, // Trade emulsion / vinyl matt per Litre (~€45 for 2.5L / €90 for 5L)
  ceilingPaintCost: 14, // Flat ceiling white per Litre
  trimPaintCost: 26, // Waterborne eggshell / satinwood per Litre
  primerCost: 16, // High-adhesion primer / undercoat per Litre
  exteriorPaintCost: 22, // Exterior masonry / silicone facade coating per Litre
  sundriesPerRoom: 25, // Sandpaper, masking tape, lining paper, polyfilla

  // Production rates (International SI: m² / hr)
  wallRatePerHour: 12, // 12 m² finished per hour (cutting in + 2 coats rolling)
  ceilingRatePerHour: 10, // 10 m² ceiling per hour
  doorMinutesPerUnit: 40, // 40 mins per door leaf (prep, sand, 2 coats enamel both sides)
  windowMinutesPerUnit: 35, // 35 mins per standard window frame/sash
  skirtingMetersPerHour: 18, // 18 linear meters per hr (sanding, masking, 2 coats enamel)
  corniceMetersPerHour: 22, // 22 linear meters per hr
  exteriorRatePerHour: 8, // 8 m² per hr exterior weatherboard/cladding
  pressureWashRatePerHour: 35, // 35 m² per hr power washing

  // Paint coverage (ISO standard: m² per Litre per coat)
  wallCoverage: 14,
  ceilingCoverage: 14,
  trimCoverage: 12,
  primerCoverage: 11,
  exteriorCoverage: 12,
};

export const IMPERIAL_TRADE_DEFAULTS: TradeSettings = {
  hourlyRate: 55, // $55 USD / hr
  profitMarginPercent: 20,
  taxRatePercent: 7.5,
  applyTax: true,
  wastePercent: 10,

  // Material costs ($ USD / Gallon)
  wallPaintCost: 65, // High-grade interior latex per gallon
  ceilingPaintCost: 45, // Flat ceiling paint per gallon
  trimPaintCost: 78, // Semi-gloss / satin trim enamel per gallon
  primerCost: 50, // Multi-surface primer per gallon
  exteriorPaintCost: 75, // Exterior 100% acrylic per gallon
  sundriesPerRoom: 24,

  // Production rates (Imperial: sq ft / hr or ft / hr)
  wallRatePerHour: 130, // ~130 sq ft / hr
  ceilingRatePerHour: 110, // ~110 sq ft / hr
  doorMinutesPerUnit: 40,
  windowMinutesPerUnit: 35,
  skirtingMetersPerHour: 60, // 60 linear ft / hr
  corniceMetersPerHour: 70, // 70 linear ft / hr
  exteriorRatePerHour: 90, // 90 sq ft / hr
  pressureWashRatePerHour: 380,

  // Paint coverage (sq ft per Gallon per coat)
  wallCoverage: 375,
  ceilingCoverage: 375,
  trimCoverage: 320,
  primerCoverage: 300,
  exteriorCoverage: 320,
};

export const DEFAULT_PROJECT_INFO: ProjectInfo = {
  title: 'Interior & Exterior Painting Estimate',
  clientName: 'Homeowner',
  clientAddress: '14 Elmwood Crescent',
  clientPhone: '0412 345 678',
  clientEmail: 'client@example.com',
  estimatorName: 'Tyso Painting Services',
  estimateNumber: `EST-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
  date: new Date().toISOString().split('T')[0],
  validDays: 30,
  notes: 'All surfaces will be thoroughly wiped down, holes and hairline cracks filled with premium acrylic filler, spot-primed, and finished with 2 coats of premium low-sheen acrylic on walls and flat white on ceilings. Trims to receive 2 coats of satin enamel.',
};

export const INITIAL_ROOMS_METRIC: RoomItem[] = [
  {
    id: 'room-1',
    name: 'Master Bedroom',
    length: 4.2,
    width: 3.8,
    height: 2.7,
    paintWalls: true,
    wallCoats: 2,
    wallFinish: 'Low Sheen Acrylic (Wash & Wear)',
    paintCeiling: true,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 2, // Bedroom door + Ensuite door
    doorsPaint: true,
    doorType: 'flush',
    windowsCount: 1,
    windowsPaint: true,
    windowSize: 'standard',
    skirtingPaint: true,
    skirtingCustomLength: null,
    architravesCount: 3,
    architravesPaint: true,
    cornicePaint: true,
    prepLevel: 'standard',
    featureWall: false,
    highAccess: false,
    notes: 'Patch picture hanging holes on north wall.',
  },
  {
    id: 'room-2',
    name: 'Open Living & Dining',
    length: 6.5,
    width: 4.5,
    height: 2.7,
    paintWalls: true,
    wallCoats: 2,
    wallFinish: 'Low Sheen Acrylic (Wash & Wear)',
    paintCeiling: true,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 2,
    doorsPaint: true,
    doorType: 'flush',
    windowsCount: 2,
    windowsPaint: true,
    windowSize: 'large',
    skirtingPaint: true,
    skirtingCustomLength: null,
    architravesCount: 4,
    architravesPaint: true,
    cornicePaint: true,
    prepLevel: 'standard',
    featureWall: true,
    highAccess: false,
    notes: 'Feature accent wall in navy behind media console.',
  },
  {
    id: 'room-3',
    name: 'Hallway & Entry',
    length: 5.0,
    width: 1.4,
    height: 2.7,
    paintWalls: true,
    wallCoats: 2,
    wallFinish: 'Low Sheen Acrylic (Wash & Wear)',
    paintCeiling: true,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 4,
    doorsPaint: true,
    doorType: 'flush',
    windowsCount: 0,
    windowsPaint: false,
    windowSize: 'standard',
    skirtingPaint: true,
    skirtingCustomLength: null,
    architravesCount: 4,
    architravesPaint: true,
    cornicePaint: true,
    prepLevel: 'moderate',
    featureWall: false,
    highAccess: false,
    notes: 'High traffic scuffs, requires spot primer.',
  }
];

export const INITIAL_ROOMS_IMPERIAL: RoomItem[] = [
  {
    id: 'room-1',
    name: 'Master Bedroom',
    length: 14,
    width: 12,
    height: 9,
    paintWalls: true,
    wallCoats: 2,
    wallFinish: 'Eggshell / Low-Sheen Latex',
    paintCeiling: true,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 2,
    doorsPaint: true,
    doorType: 'panel',
    windowsCount: 1,
    windowsPaint: true,
    windowSize: 'standard',
    skirtingPaint: true,
    skirtingCustomLength: null,
    architravesCount: 3,
    architravesPaint: true,
    cornicePaint: true,
    prepLevel: 'standard',
    featureWall: false,
    highAccess: false,
    notes: 'Standard prep & 2 coats.',
  },
  {
    id: 'room-2',
    name: 'Living Room',
    length: 20,
    width: 15,
    height: 9,
    paintWalls: true,
    wallCoats: 2,
    wallFinish: 'Eggshell / Low-Sheen Latex',
    paintCeiling: true,
    ceilingCoats: 2,
    ceilingFinish: 'Flat Ceiling White',
    doorsCount: 2,
    doorsPaint: true,
    doorType: 'panel',
    windowsCount: 2,
    windowsPaint: true,
    windowSize: 'large',
    skirtingPaint: true,
    skirtingCustomLength: null,
    architravesCount: 4,
    architravesPaint: true,
    cornicePaint: true,
    prepLevel: 'standard',
    featureWall: true,
    highAccess: false,
    notes: 'Feature accent wall.',
  }
];

export const INITIAL_ELEVATIONS_METRIC: ElevationItem[] = [
  {
    id: 'elev-1',
    name: 'Front Elevation (Street Facing)',
    width: 12.0,
    height: 3.2,
    hasGable: true,
    gableHeight: 1.6,
    substrate: 'weatherboard',
    coats: 2,
    doorsCount: 1,
    windowsCount: 3,
    garageDoorsCount: 1,
    fasciaEavesLength: 14.0,
    paintFasciaEaves: true,
    prepLevel: 'standard_scrape',
    accessType: 'ground',
    notes: 'Power wash, scrape loose paint, prime bare timber.',
  },
  {
    id: 'elev-2',
    name: 'Rear Elevation & Patio',
    width: 14.0,
    height: 3.0,
    hasGable: false,
    gableHeight: 0,
    substrate: 'render',
    coats: 2,
    doorsCount: 2,
    windowsCount: 2,
    garageDoorsCount: 0,
    fasciaEavesLength: 14.0,
    paintFasciaEaves: true,
    prepLevel: 'wash_only',
    accessType: 'ground',
    notes: 'AcraTex exterior membrane 2 coats.',
  }
];

export const INITIAL_ELEVATIONS_IMPERIAL: ElevationItem[] = [
  {
    id: 'elev-1',
    name: 'Front Elevation',
    width: 40.0,
    height: 10.0,
    hasGable: true,
    gableHeight: 5.0,
    substrate: 'weatherboard',
    coats: 2,
    doorsCount: 1,
    windowsCount: 3,
    garageDoorsCount: 1,
    fasciaEavesLength: 45.0,
    paintFasciaEaves: true,
    prepLevel: 'standard_scrape',
    accessType: 'ground',
    notes: 'Power wash and 2 coats exterior satin.',
  }
];

export const DEFAULT_QUICK_STATE: QuickEstimatorState = {
  roomCount: 3,
  averageRoomSize: 'medium',
  wallHeight: 2.7,
  paintWalls: true,
  paintCeilings: true,
  paintTrims: true,
  prepCondition: 'standard',
  includeExterior: false,
  exteriorWallCount: 2,
  exteriorCondition: 'standard_scrape',
};

export const PRESET_ROOM_TEMPLATES = [
  { name: 'Master Bedroom', length: 4.2, width: 3.8, height: 2.7, doors: 2, windows: 1, architraves: 3, cornice: true, skirting: true },
  { name: 'Bedroom 2 / Guest', length: 3.6, width: 3.2, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Bedroom 3 / Kids', length: 3.4, width: 3.0, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Living Room', length: 5.8, width: 4.5, height: 2.7, doors: 2, windows: 2, architraves: 4, cornice: true, skirting: true },
  { name: 'Dining Room', length: 4.0, width: 3.5, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Kitchen', length: 4.5, width: 3.6, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Bathroom / Ensuite', length: 2.8, width: 2.2, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Hallway / Corridor', length: 6.0, width: 1.2, height: 2.7, doors: 5, windows: 0, architraves: 5, cornice: true, skirting: true },
  { name: 'Laundry', length: 2.5, width: 2.0, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Home Office / Study', length: 3.5, width: 3.0, height: 2.7, doors: 1, windows: 1, architraves: 2, cornice: true, skirting: true },
  { name: 'Garage / Storage', length: 6.0, width: 6.0, height: 2.7, doors: 2, windows: 1, architraves: 2, cornice: false, skirting: false },
];
