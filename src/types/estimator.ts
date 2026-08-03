export type UnitSystem = 'metric' | 'international' | 'imperial';
export type CurrencyCode = 'AUD' | 'USD' | 'GBP' | 'EUR' | 'NZD' | 'CAD';
export type EstimatorMode = 'detailed' | 'quick';
export type ProjectScope = 'interior' | 'exterior' | 'both';

export type PrepLevelInterior = 'light' | 'standard' | 'moderate' | 'heavy';
export type PrepLevelExterior = 'wash_only' | 'standard_scrape' | 'heavy_scrape_prime' | 'blister_strip';
export type AccessType = 'ground' | 'ladder' | 'scaffold_needed' | 'high_boom';
export type SubstrateType = 'weatherboard' | 'render' | 'brick' | 'cladding' | 'timber' | 'sheet';
export type DoorType = 'flush' | 'panel' | 'french' | 'frame_only';
export type WindowSize = 'small' | 'standard' | 'large';

export interface RoomItem {
  id: string;
  name: string;
  length: number; // m or ft
  width: number; // m or ft
  height: number; // m or ft
  
  // Wall configuration
  paintWalls: boolean;
  wallCoats: number;
  wallFinish: string;
  
  // Ceiling configuration
  paintCeiling: boolean;
  ceilingCoats: number;
  ceilingFinish: string;
  
  // Openings & Trims
  doorsCount: number;
  doorsPaint: boolean;
  doorType: DoorType;
  
  windowsCount: number;
  windowsPaint: boolean;
  windowSize: WindowSize;
  
  skirtingPaint: boolean;
  skirtingCustomLength: number | null; // if null, auto-calculated
  
  architravesCount: number;
  architravesPaint: boolean;
  
  cornicePaint: boolean;
  
  // Condition & Extras
  prepLevel: PrepLevelInterior;
  featureWall: boolean;
  highAccess: boolean; // cathedral ceiling or stairwell
  notes: string;
}

export interface ElevationItem {
  id: string;
  name: string;
  width: number; // m or ft
  height: number; // m or ft
  hasGable: boolean;
  gableHeight: number; // extra peak height
  substrate: SubstrateType;
  coats: number;
  
  // Openings
  doorsCount: number;
  windowsCount: number;
  garageDoorsCount: number;
  
  // Trims & Details
  fasciaEavesLength: number; // m or ft
  paintFasciaEaves: boolean;
  
  // Prep & Access
  prepLevel: PrepLevelExterior;
  accessType: AccessType;
  notes: string;
}

export interface TradeSettings {
  hourlyRate: number; // Labor charge per hour
  profitMarginPercent: number; // e.g. 20%
  taxRatePercent: number; // e.g. 10% GST
  applyTax: boolean;
  wastePercent: number; // e.g. 10%
  
  // Material costs per unit (Litre or Gallon)
  wallPaintCost: number;
  ceilingPaintCost: number;
  trimPaintCost: number;
  primerCost: number;
  exteriorPaintCost: number;
  sundriesPerRoom: number; // Tape, plastic, filler, sandpaper allowance
  
  // Production rates (m² / hr or sqft / hr)
  wallRatePerHour: number;
  ceilingRatePerHour: number;
  doorMinutesPerUnit: number;
  windowMinutesPerUnit: number;
  skirtingMetersPerHour: number;
  corniceMetersPerHour: number;
  exteriorRatePerHour: number;
  pressureWashRatePerHour: number;
  
  // Paint coverage per unit volume (m²/L or sqft/gal)
  wallCoverage: number;
  ceilingCoverage: number;
  trimCoverage: number;
  primerCoverage: number;
  exteriorCoverage: number;
}

export interface ProjectInfo {
  title: string;
  clientName: string;
  clientAddress: string;
  clientPhone: string;
  clientEmail: string;
  estimatorName: string;
  estimateNumber: string;
  date: string;
  validDays: number;
  notes: string;
}

export interface RoomCalculationResult {
  roomId: string;
  name: string;
  floorArea: number;
  wallGrossArea: number;
  wallNetArea: number;
  ceilingArea: number;
  skirtingLength: number;
  
  wallPaintLitres: number;
  ceilingPaintLitres: number;
  trimPaintLitres: number;
  primerLitres: number;
  
  prepLaborHours: number;
  wallLaborHours: number;
  ceilingLaborHours: number;
  trimLaborHours: number;
  totalLaborHours: number;
  
  laborCost: number;
  materialCost: number;
  subtotal: number;
}

export interface ElevationCalculationResult {
  elevationId: string;
  name: string;
  grossArea: number;
  netArea: number;
  paintLitres: number;
  primerLitres: number;
  
  prepLaborHours: number;
  paintLaborHours: number;
  trimLaborHours: number;
  accessExtraHours: number;
  totalLaborHours: number;
  
  laborCost: number;
  materialCost: number;
  accessEquipmentCost: number;
  subtotal: number;
}

export interface PaintCanBreakdown {
  label: string;
  type: 'wall' | 'ceiling' | 'trim' | 'primer' | 'exterior';
  totalVolumeRequired: number; // Litres or Gallons
  recommendedTins: {
    size: number;
    count: number;
    unitPrice: number;
  }[];
  totalEstimatedCost: number;
}

export interface ProjectEstimateResult {
  unit: UnitSystem;
  currency: CurrencyCode;
  
  // Totals
  totalGrossArea: number;
  totalNetArea: number;
  totalFloorArea: number;
  
  // Hours
  totalLaborHours: number;
  prepLaborHours: number;
  paintingLaborHours: number;
  trimLaborHours: number;
  accessLaborHours: number;
  
  // Costs
  laborCost: number;
  paintMaterialCost: number;
  sundriesCost: number;
  equipmentCost: number;
  directCost: number; // Labor + Materials + Sundries + Equipment
  
  markupAmount: number;
  subtotalExTax: number;
  taxAmount: number;
  totalIncTax: number;
  
  // Range guide
  priceRangeLow: number;
  priceRangeHigh: number;
  unitRatePerArea: number;
  
  // Breakdowns
  roomResults: RoomCalculationResult[];
  elevationResults: ElevationCalculationResult[];
  paintCans: PaintCanBreakdown[];
}

export interface SavedProject {
  id: string;
  name: string;
  updatedAt: string;
  unit: UnitSystem;
  currency: CurrencyCode;
  scope: ProjectScope;
  projectInfo: ProjectInfo;
  rooms: RoomItem[];
  elevations: ElevationItem[];
  tradeSettings: TradeSettings;
  quickState?: QuickEstimatorState;
}

export interface QuickEstimatorState {
  roomCount: number;
  averageRoomSize: 'small' | 'medium' | 'large' | 'huge';
  wallHeight: number;
  paintWalls: boolean;
  paintCeilings: boolean;
  paintTrims: boolean;
  prepCondition: PrepLevelInterior;
  includeExterior: boolean;
  exteriorWallCount: number;
  exteriorCondition: PrepLevelExterior;
}
