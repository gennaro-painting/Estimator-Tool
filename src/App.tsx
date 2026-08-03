import { useState } from 'react';
import { useEstimatorState } from './hooks/useEstimatorState';
import { Header } from './components/Header';
import { OptionPreviewBar } from './components/OptionPreviewBar';
import { DetailedEstimator } from './components/DetailedEstimator';
import { QuickEstimator } from './components/QuickEstimator';
import { EstimateSummary } from './components/EstimateSummary';
import { TradeSettingsModal } from './components/TradeSettingsModal';
import { PaintTakeoffModal } from './components/PaintTakeoffModal';
import { QuoteProposalModal } from './components/QuoteProposalModal';
import { SavedJobsModal } from './components/SavedJobsModal';
import { PresetsModal } from './components/PresetsModal';
import { TradeGuideFooter } from './components/TradeGuideFooter';
import { Toast } from './components/Toast';
import { formatCurrency } from './utils/formatters';
import { useTheme } from './context/ThemeContext';
import { FileSpreadsheet, Paintbrush, Sliders, ChevronUp } from 'lucide-react';

export function App() {
  const {
    mode,
    setMode,
    scope,
    setScope,
    unit,
    setUnit,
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
  } = useEstimatorState();

  const { config, setTheme } = useTheme();

  // Modals state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isTakeoffOpen, setIsTakeoffOpen] = useState<boolean>(false);
  const [isProposalOpen, setIsProposalOpen] = useState<boolean>(false);
  const [isSavedJobsOpen, setIsSavedJobsOpen] = useState<boolean>(false);
  const [isPresetsOpen, setIsPresetsOpen] = useState<boolean>(false);
  const [showMobileSummary, setShowMobileSummary] = useState<boolean>(false);

  const activeOption = unit === 'international' ? 'option-b' : 'option-a';

  const handleSelectOption = (opt: 'option-a' | 'option-b') => {
    if (opt === 'option-b') {
      resetToDefaults('standard_international');
      setTheme('cyan-blue');
    } else {
      resetToDefaults('standard_metric');
      setTheme('amber-gold');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Option Preview UI Bar */}
      <OptionPreviewBar
        currentOption={activeOption}
        onSelectOption={handleSelectOption}
      />

      {/* Top Header */}
      <Header
        mode={mode}
        setMode={setMode}
        scope={scope}
        setScope={setScope}
        unit={unit}
        setUnit={setUnit}
        currency={currency}
        setCurrency={setCurrency}
        lastSavedTime={lastSavedTime}
        estimate={currentEstimate}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenTakeoff={() => setIsTakeoffOpen(true)}
        onOpenProposal={() => setIsProposalOpen(true)}
        onOpenSavedJobs={() => setIsSavedJobsOpen(true)}
        onOpenPresets={() => setIsPresetsOpen(true)}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {mode === 'quick' ? (
          <QuickEstimator
            state={quickState}
            onChange={(updates) => setQuickState((prev) => ({ ...prev, ...updates }))}
            settings={tradeSettings}
            unit={unit}
            currency={currency}
            estimate={currentEstimate}
            onConvertToDetailed={convertQuickToDetailed}
            onOpenProposal={() => setIsProposalOpen(true)}
            onOpenTakeoff={() => setIsTakeoffOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Room & Elevation Builder */}
            <div className="lg:col-span-8 space-y-6">
              <DetailedEstimator
                scope={scope}
                setScope={setScope}
                rooms={rooms}
                elevations={elevations}
                unit={unit}
                currency={currency}
                estimate={currentEstimate}
                onAddRoom={addRoom}
                onUpdateRoom={updateRoom}
                onDuplicateRoom={duplicateRoom}
                onDeleteRoom={deleteRoom}
                onAddElevation={addElevation}
                onUpdateElevation={updateElevation}
                onDuplicateElevation={duplicateElevation}
                onDeleteElevation={deleteElevation}
              />
            </div>

            {/* Right Column: Live Sticky Summary */}
            <div className="hidden lg:block lg:col-span-4">
              <EstimateSummary
                estimate={currentEstimate}
                settings={tradeSettings}
                unit={unit}
                currency={currency}
                projectInfo={projectInfo}
                rooms={rooms}
                elevations={elevations}
                onOpenTakeoff={() => setIsTakeoffOpen(true)}
                onOpenProposal={() => setIsProposalOpen(true)}
                onSaveJob={() => saveProjectAs(projectInfo.title)}
                showToast={showToast}
              />
            </div>
          </div>
        )}
      </main>

      {/* Mobile Floating Sticky Bar (shown on smaller screens) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900 border-t border-slate-800 p-3 shadow-2xl">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div
            onClick={() => setShowMobileSummary(!showMobileSummary)}
            className="cursor-pointer"
          >
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400 flex items-center gap-1">
              <span>Total Estimate</span>
              <ChevronUp
                className={`w-3 h-3 transition transform ${showMobileSummary ? 'rotate-180' : ''}`}
                style={{ color: config.primaryHex }}
              />
            </div>
            <div
              className="text-xl font-mono font-black leading-none"
              style={{ color: config.primaryHex }}
            >
              {formatCurrency(currentEstimate.totalIncTax, currency)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsTakeoffOpen(true)}
              className="p-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700"
              title="Paint Take-Off"
            >
              <Paintbrush className="w-4 h-4" style={{ color: config.primaryHex }} />
            </button>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 rounded-xl bg-slate-800 text-slate-200 border border-slate-700"
              title="Trade Settings"
            >
              <Sliders className="w-4 h-4" style={{ color: config.primaryHex }} />
            </button>
            <button
              onClick={() => setIsProposalOpen(true)}
              className="px-3.5 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md text-slate-950"
              style={{ backgroundColor: config.primaryHex }}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Quote</span>
            </button>
          </div>
        </div>

        {/* Mobile Expanded Summary Drawer */}
        {showMobileSummary && (
          <div className="mt-3 pt-3 border-t border-slate-800 max-h-80 overflow-y-auto">
            <EstimateSummary
              estimate={currentEstimate}
              settings={tradeSettings}
              unit={unit}
              currency={currency}
              projectInfo={projectInfo}
              rooms={rooms}
              elevations={elevations}
              onOpenTakeoff={() => {
                setShowMobileSummary(false);
                setIsTakeoffOpen(true);
              }}
              onOpenProposal={() => {
                setShowMobileSummary(false);
                setIsProposalOpen(true);
              }}
              onSaveJob={() => saveProjectAs(projectInfo.title)}
              showToast={showToast}
            />
          </div>
        )}
      </div>

      {/* Footer trade guide & philosophy */}
      <TradeGuideFooter />

      {/* Modals */}
      <TradeSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={tradeSettings}
        onUpdateSettings={setTradeSettings}
        unit={unit}
        currency={currency}
        showToast={showToast}
      />

      <PaintTakeoffModal
        isOpen={isTakeoffOpen}
        onClose={() => setIsTakeoffOpen(false)}
        estimate={currentEstimate}
        unit={unit}
        currency={currency}
        showToast={showToast}
      />

      <QuoteProposalModal
        isOpen={isProposalOpen}
        onClose={() => setIsProposalOpen(false)}
        estimate={currentEstimate}
        projectInfo={projectInfo}
        onUpdateProjectInfo={(updates) => setProjectInfo((prev) => ({ ...prev, ...updates }))}
        rooms={rooms}
        elevations={elevations}
        unit={unit}
        currency={currency}
        showToast={showToast}
      />

      <SavedJobsModal
        isOpen={isSavedJobsOpen}
        onClose={() => setIsSavedJobsOpen(false)}
        savedJobs={savedJobs}
        currentJobName={projectInfo.title}
        onSaveCurrentAs={saveProjectAs}
        onLoadJob={loadSavedJob}
        onDeleteJob={deleteSavedJob}
        unit={unit}
        currency={currency}
        showToast={showToast}
      />

      <PresetsModal
        isOpen={isPresetsOpen}
        onClose={() => setIsPresetsOpen(false)}
        onSelectPreset={resetToDefaults}
        unit={unit}
      />

      {/* Toast Notification */}
      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
