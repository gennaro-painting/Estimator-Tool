import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  UnitSystem,
  CurrencyCode,
  EstimatorMode,
  ProjectScope,
  RoomItem,
  ElevationItem,
  TradeSettings,
  ProjectInfo,
  QuickEstimatorState,
  SavedProject,
  ProjectEstimateResult,
} from '../types/estimator';
import {
  METRIC_TRADE_DEFAULTS,
  INTERNATIONAL_TRADE_DEFAULTS,
  IMPERIAL_TRADE_DEFAULTS,
  DEFAULT_PROJECT_INFO,
  INITIAL_ROOMS_METRIC,
  INITIAL_ROOMS_IMPERIAL,
  INITIAL_ELEVATIONS_METRIC,
  INITIAL_ELEVATIONS_IMPERIAL,
  DEFAULT_QUICK_STATE,
} from '../constants/tradeDefaults';
import { calculateProject, calculateQuickEstimate } from '../utils/calculator';

const STORAGE_KEY_CURRENT = 'tyso_painting_estimator_v2_current';
const STORAGE_KEY_SAVED_LIST = 'tyso_painting_estimator_v2_saved_jobs';

export function useEstimatorState() {
  // Navigation / View state
  const [mode, setMode] = useState<EstimatorMode>('detailed');
  const [scope, setScope] = useState<ProjectScope>('both');
  const [unit, setUnit] = useState<UnitSystem>('metric');
  const [currency, setCurrency] = useState<CurrencyCode>('AUD');
  const [lastSavedTime, setLastSavedTime] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Core project data
  const [projectInfo, setProjectInfo] = useState<ProjectInfo>(DEFAULT_PROJECT_INFO);
  const [tradeSettings, setTradeSettings] = useState<TradeSettings>(METRIC_TRADE_DEFAULTS);
  const [rooms, setRooms] = useState<RoomItem[]>(INITIAL_ROOMS_METRIC);
  const [elevations, setElevations] = useState<ElevationItem[]>(INITIAL_ELEVATIONS_METRIC);
  const [quickState, setQuickState] = useState<QuickEstimatorState>(DEFAULT_QUICK_STATE);

  // Saved jobs bank
  const [savedJobs, setSavedJobs] = useState<SavedProject[]>([]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const savedListJson = localStorage.getItem(STORAGE_KEY_SAVED_LIST);
      if (savedListJson) {
        setSavedJobs(JSON.parse(savedListJson));
      }

      const currentJson = localStorage.getItem(STORAGE_KEY_CURRENT);
      if (currentJson) {
        const parsed = JSON.parse(currentJson);
        if (parsed.unit) setUnit(parsed.unit);
        if (parsed.currency) setCurrency(parsed.currency);
        if (parsed.mode) setMode(parsed.mode);
        if (parsed.scope) setScope(parsed.scope);
        if (parsed.projectInfo) setProjectInfo(parsed.projectInfo);
        if (parsed.tradeSettings) setTradeSettings(parsed.tradeSettings);
        if (parsed.rooms && Array.isArray(parsed.rooms)) setRooms(parsed.rooms);
        if (parsed.elevations && Array.isArray(parsed.elevations)) setElevations(parsed.elevations);
        if (parsed.quickState) setQuickState(parsed.quickState);
        setLastSavedTime('Restored from browser');
      }
    } catch (e) {
      console.error('Failed to restore saved estimator state', e);
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    try {
      const stateToSave = {
        unit,
        currency,
        mode,
        scope,
        projectInfo,
        tradeSettings,
        rooms,
        elevations,
        quickState,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(stateToSave));
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSavedTime(`Saved ${timeStr}`);
    } catch (e) {
      console.error('Error auto-saving state', e);
    }
  }, [unit, currency, mode, scope, projectInfo, tradeSettings, rooms, elevations, quickState]);

  // Handle unit system switch
  const handleUnitChange = useCallback((newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    setUnit(newUnit);
    if (newUnit === 'international') {
      setTradeSettings(INTERNATIONAL_TRADE_DEFAULTS);
      if (currency === 'AUD' || currency === 'USD') setCurrency('EUR');
      if (unit === 'imperial') {
        setRooms((prev) =>
          prev.map((r) => ({
            ...r,
            length: Math.round((r.length / 3.28084) * 10) / 10,
            width: Math.round((r.width / 3.28084) * 10) / 10,
            height: Math.round((r.height / 3.28084) * 10) / 10,
          }))
        );
        setElevations((prev) =>
          prev.map((e) => ({
            ...e,
            width: Math.round((e.width / 3.28084) * 10) / 10,
            height: Math.round((e.height / 3.28084) * 10) / 10,
            gableHeight: Math.round((e.gableHeight / 3.28084) * 10) / 10,
            fasciaEavesLength: Math.round((e.fasciaEavesLength / 3.28084) * 10) / 10,
          }))
        );
      }
      setQuickState((prev) => ({
        ...prev,
        wallHeight: 2.7,
      }));
      showToast('Switched to International Unit System (SI: m² / L)');
    } else if (newUnit === 'metric') {
      setTradeSettings(METRIC_TRADE_DEFAULTS);
      if (currency === 'EUR' || currency === 'USD') setCurrency('AUD');
      if (unit === 'imperial') {
        setRooms((prev) =>
          prev.map((r) => ({
            ...r,
            length: Math.round((r.length / 3.28084) * 10) / 10,
            width: Math.round((r.width / 3.28084) * 10) / 10,
            height: Math.round((r.height / 3.28084) * 10) / 10,
          }))
        );
        setElevations((prev) =>
          prev.map((e) => ({
            ...e,
            width: Math.round((e.width / 3.28084) * 10) / 10,
            height: Math.round((e.height / 3.28084) * 10) / 10,
            gableHeight: Math.round((e.gableHeight / 3.28084) * 10) / 10,
            fasciaEavesLength: Math.round((e.fasciaEavesLength / 3.28084) * 10) / 10,
          }))
        );
      }
      setQuickState((prev) => ({
        ...prev,
        wallHeight: 2.7,
      }));
      showToast('Switched to Regional Metric (m² / L)');
    } else {
      setTradeSettings(IMPERIAL_TRADE_DEFAULTS);
      if (currency === 'AUD') setCurrency('USD');
      setRooms((prev) =>
        prev.map((r) => ({
          ...r,
          length: Math.round(r.length * 3.28084 * 10) / 10,
          width: Math.round(r.width * 3.28084 * 10) / 10,
          height: Math.round(r.height * 3.28084 * 10) / 10,
        }))
      );
      setElevations((prev) =>
        prev.map((e) => ({
          ...e,
          width: Math.round(e.width * 3.28084 * 10) / 10,
          height: Math.round(e.height * 3.28084 * 10) / 10,
          gableHeight: Math.round(e.gableHeight * 3.28084 * 10) / 10,
          fasciaEavesLength: Math.round(e.fasciaEavesLength * 3.28084 * 10) / 10,
        }))
      );
      setQuickState((prev) => ({
        ...prev,
        wallHeight: 9,
      }));
      showToast('Switched to Imperial (ft / sq ft / Gallons)');
    }
  }, [unit, currency, showToast]);

  // Active rooms & elevations based on scope filter
  const activeRooms = useMemo(() => {
    if (scope === 'exterior') return [];
    return rooms;
  }, [scope, rooms]);

  const activeElevations = useMemo(() => {
    if (scope === 'interior') return [];
    return elevations;
  }, [scope, elevations]);

  // Calculations
  const detailedEstimate: ProjectEstimateResult = useMemo(() => {
    return calculateProject(activeRooms, activeElevations, tradeSettings, unit, currency);
  }, [activeRooms, activeElevations, tradeSettings, unit, currency]);

  const quickEstimate: ProjectEstimateResult = useMemo(() => {
    return calculateQuickEstimate(
      quickState.roomCount,
      quickState.averageRoomSize,
      quickState.wallHeight,
      quickState.paintWalls,
      quickState.paintCeilings,
      quickState.paintTrims,
      quickState.prepCondition,
      quickState.includeExterior,
      quickState.exteriorWallCount,
      quickState.exteriorCondition,
      tradeSettings,
      unit,
      currency
    );
  }, [quickState, tradeSettings, unit, currency]);

  const currentEstimate = mode === 'quick' ? quickEstimate : detailedEstimate;

  // Actions for Rooms
  const addRoom = useCallback((template?: Partial<RoomItem>) => {
    const newId = `room-${Date.now()}`;
    const defaultLength = unit === 'metric' ? 3.8 : 12;
    const defaultWidth = unit === 'metric' ? 3.4 : 11;
    const defaultHeight = unit === 'metric' ? 2.7 : 9;

    const newRoom: RoomItem = {
      id: newId,
      name: template?.name || `Room ${rooms.length + 1}`,
      length: template?.length ?? defaultLength,
      width: template?.width ?? defaultWidth,
      height: template?.height ?? defaultHeight,
      paintWalls: template?.paintWalls ?? true,
      wallCoats: template?.wallCoats ?? 2,
      wallFinish: template?.wallFinish || 'Low Sheen Acrylic',
      paintCeiling: template?.paintCeiling ?? true,
      ceilingCoats: template?.ceilingCoats ?? 2,
      ceilingFinish: template?.ceilingFinish || 'Flat Ceiling White',
      doorsCount: template?.doorsCount ?? 1,
      doorsPaint: template?.doorsPaint ?? true,
      doorType: template?.doorType || 'flush',
      windowsCount: template?.windowsCount ?? 1,
      windowsPaint: template?.windowsPaint ?? true,
      windowSize: template?.windowSize || 'standard',
      skirtingPaint: template?.skirtingPaint ?? true,
      skirtingCustomLength: template?.skirtingCustomLength ?? null,
      architravesCount: template?.architravesCount ?? 2,
      architravesPaint: template?.architravesPaint ?? true,
      cornicePaint: template?.cornicePaint ?? true,
      prepLevel: template?.prepLevel || 'standard',
      featureWall: template?.featureWall ?? false,
      highAccess: template?.highAccess ?? false,
      notes: template?.notes || '',
    };

    setRooms((prev) => [...prev, newRoom]);
    showToast(`Added ${newRoom.name}`);
  }, [rooms.length, unit, showToast]);

  const updateRoom = useCallback((id: string, updates: Partial<RoomItem>) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  }, []);

  const duplicateRoom = useCallback((id: string) => {
    const target = rooms.find((r) => r.id === id);
    if (!target) return;
    const cloned: RoomItem = {
      ...target,
      id: `room-${Date.now()}`,
      name: `${target.name} (Copy)`,
    };
    setRooms((prev) => [...prev, cloned]);
    showToast(`Duplicated ${target.name}`);
  }, [rooms, showToast]);

  const deleteRoom = useCallback((id: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== id));
    showToast('Room deleted');
  }, [showToast]);

  // Actions for Elevations
  const addElevation = useCallback((template?: Partial<ElevationItem>) => {
    const newId = `elev-${Date.now()}`;
    const defaultWidth = unit === 'metric' ? 10.0 : 32.0;
    const defaultHeight = unit === 'metric' ? 3.0 : 10.0;

    const newElev: ElevationItem = {
      id: newId,
      name: template?.name || `Elevation ${elevations.length + 1}`,
      width: template?.width ?? defaultWidth,
      height: template?.height ?? defaultHeight,
      hasGable: template?.hasGable ?? false,
      gableHeight: template?.gableHeight ?? (unit === 'metric' ? 1.5 : 5.0),
      substrate: template?.substrate || 'weatherboard',
      coats: template?.coats ?? 2,
      doorsCount: template?.doorsCount ?? 1,
      windowsCount: template?.windowsCount ?? 2,
      garageDoorsCount: template?.garageDoorsCount ?? 0,
      fasciaEavesLength: template?.fasciaEavesLength ?? defaultWidth,
      paintFasciaEaves: template?.paintFasciaEaves ?? true,
      prepLevel: template?.prepLevel || 'standard_scrape',
      accessType: template?.accessType || 'ground',
      notes: template?.notes || '',
    };

    setElevations((prev) => [...prev, newElev]);
    showToast(`Added ${newElev.name}`);
  }, [elevations.length, unit, showToast]);

  const updateElevation = useCallback((id: string, updates: Partial<ElevationItem>) => {
    setElevations((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  }, []);

  const duplicateElevation = useCallback((id: string) => {
    const target = elevations.find((e) => e.id === id);
    if (!target) return;
    const cloned: ElevationItem = {
      ...target,
      id: `elev-${Date.now()}`,
      name: `${target.name} (Copy)`,
    };
    setElevations((prev) => [...prev, cloned]);
    showToast(`Duplicated ${target.name}`);
  }, [elevations, showToast]);

  const deleteElevation = useCallback((id: string) => {
    setElevations((prev) => prev.filter((e) => e.id !== id));
    showToast('Elevation deleted');
  }, [showToast]);

  // Convert Quick Estimate into Detailed Walk
  const convertQuickToDetailed = useCallback(() => {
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
    const size = unit === 'metric' ? sizeMapMetric[quickState.averageRoomSize] : sizeMapImperial[quickState.averageRoomSize];

    const newRooms: RoomItem[] = Array.from({ length: quickState.roomCount }).map((_, i) => ({
      id: `room-${Date.now()}-${i}`,
      name: quickState.roomCount === 1 ? 'Main Living Area' : `Room ${i + 1}`,
      length: size.l,
      width: size.w,
      height: quickState.wallHeight,
      paintWalls: quickState.paintWalls,
      wallCoats: 2,
      wallFinish: 'Low Sheen Acrylic',
      paintCeiling: quickState.paintCeilings,
      ceilingCoats: 2,
      ceilingFinish: 'Flat Ceiling White',
      doorsCount: 1,
      doorsPaint: quickState.paintTrims,
      doorType: 'flush',
      windowsCount: 1,
      windowsPaint: quickState.paintTrims,
      windowSize: 'standard',
      skirtingPaint: quickState.paintTrims,
      skirtingCustomLength: null,
      architravesCount: 2,
      architravesPaint: quickState.paintTrims,
      cornicePaint: quickState.paintCeilings,
      prepLevel: quickState.prepCondition,
      featureWall: false,
      highAccess: false,
      notes: 'Generated from Quick Estimate',
    }));

    setRooms(newRooms);

    if (quickState.includeExterior && quickState.exteriorWallCount > 0) {
      const extW = unit === 'metric' ? 12 : 40;
      const extH = unit === 'metric' ? 3.0 : 10;
      const newElevs: ElevationItem[] = [];
      for (let j = 0; j < quickState.exteriorWallCount; j++) {
        newElevs.push({
          id: `elev-${Date.now()}-${j}`,
          name: `Exterior Elevation ${j + 1}`,
          width: extW,
          height: extH,
          hasGable: j === 0,
          gableHeight: unit === 'metric' ? 1.5 : 5,
          substrate: 'weatherboard',
          coats: 2,
          doorsCount: 1,
          windowsCount: 2,
          garageDoorsCount: j === 0 ? 1 : 0,
          fasciaEavesLength: extW,
          paintFasciaEaves: true,
          prepLevel: quickState.exteriorCondition,
          accessType: 'ground',
          notes: 'Generated from Quick Estimate',
        });
      }
      setElevations(newElevs);
      setScope('both');
    } else {
      setScope('interior');
    }

    setMode('detailed');
    showToast('Loaded into Detailed Job Walk!');
  }, [unit, quickState, showToast]);

  // Save current project to Saved Jobs
  const saveProjectAs = useCallback((customName?: string) => {
    const jobName = customName || projectInfo.title || 'Untitled Estimate';
    const newSavedJob: SavedProject = {
      id: `saved-${Date.now()}`,
      name: jobName,
      updatedAt: new Date().toISOString(),
      unit,
      currency,
      scope,
      projectInfo: { ...projectInfo, title: jobName },
      rooms,
      elevations,
      tradeSettings,
      quickState,
    };

    setSavedJobs((prev) => {
      const filtered = prev.filter((j) => j.name !== jobName);
      const updated = [newSavedJob, ...filtered];
      localStorage.setItem(STORAGE_KEY_SAVED_LIST, JSON.stringify(updated));
      return updated;
    });

    showToast(`Saved "${jobName}"`);
  }, [unit, currency, scope, projectInfo, rooms, elevations, tradeSettings, quickState, showToast]);

  // Load a saved job
  const loadSavedJob = useCallback((job: SavedProject) => {
    setUnit(job.unit);
    setCurrency(job.currency);
    setScope(job.scope);
    setProjectInfo(job.projectInfo);
    setTradeSettings(job.tradeSettings);
    setRooms(job.rooms);
    setElevations(job.elevations);
    if (job.quickState) setQuickState(job.quickState);
    showToast(`Loaded "${job.name}"`);
  }, [showToast]);

  // Delete saved job
  const deleteSavedJob = useCallback((id: string) => {
    setSavedJobs((prev) => {
      const updated = prev.filter((j) => j.id !== id);
      localStorage.setItem(STORAGE_KEY_SAVED_LIST, JSON.stringify(updated));
      return updated;
    });
    showToast('Deleted from saved list');
  }, [showToast]);

  // Reset to default
  const resetToDefaults = useCallback((presetType: 'standard_metric' | 'standard_international' | 'standard_imperial' | 'empty') => {
    if (presetType === 'standard_international') {
      setUnit('international');
      setCurrency('EUR');
      setTradeSettings(INTERNATIONAL_TRADE_DEFAULTS);
      setRooms(INITIAL_ROOMS_METRIC);
      setElevations(INITIAL_ELEVATIONS_METRIC);
      setScope('both');
    } else if (presetType === 'standard_metric') {
      setUnit('metric');
      setCurrency('AUD');
      setTradeSettings(METRIC_TRADE_DEFAULTS);
      setRooms(INITIAL_ROOMS_METRIC);
      setElevations(INITIAL_ELEVATIONS_METRIC);
      setScope('both');
    } else if (presetType === 'standard_imperial') {
      setUnit('imperial');
      setCurrency('USD');
      setTradeSettings(IMPERIAL_TRADE_DEFAULTS);
      setRooms(INITIAL_ROOMS_IMPERIAL);
      setElevations(INITIAL_ELEVATIONS_IMPERIAL);
      setScope('both');
    } else {
      setRooms([]);
      setElevations([]);
    }
    setProjectInfo(DEFAULT_PROJECT_INFO);
    setQuickState(DEFAULT_QUICK_STATE);
    showToast('Estimator reset to template');
  }, [showToast]);

  return {
    mode,
    setMode,
    scope,
    setScope,
    unit,
    setUnit: handleUnitChange,
    currency,
    setCurrency,
    lastSavedTime,
    toastMessage,
    showToast,
    projectInfo,
    setProjectInfo,
    tradeSettings,
    setTradeSettings,
    rooms,
    elevations,
    quickState,
    setQuickState,
    savedJobs,
    detailedEstimate,
    quickEstimate,
    currentEstimate,
    addRoom,
    updateRoom,
    duplicateRoom,
    deleteRoom,
    addElevation,
    updateElevation,
    duplicateElevation,
    deleteElevation,
    convertQuickToDetailed,
    saveProjectAs,
    loadSavedJob,
    deleteSavedJob,
    resetToDefaults,
  };
}
