import React from 'react';
import { Sparkles, Globe, Compass, Check, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ColorTheme, THEMES } from '../types/theme';

interface OptionPreviewBarProps {
  currentOption: 'option-a' | 'option-b';
  onSelectOption: (option: 'option-a' | 'option-b') => void;
}

export const OptionPreviewBar: React.FC<OptionPreviewBarProps> = ({
  currentOption,
  onSelectOption,
}) => {
  const { theme, setTheme, config } = useTheme();

  return (
    <div className="bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-slate-200 px-4 py-2.5 text-xs sticky top-0 z-40 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left side label */}
        <div className="flex items-center gap-2 text-slate-300">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold text-[11px] tracking-wide border shadow-sm transition-all"
            style={{
              backgroundColor: `${config.primaryHex}18`,
              borderColor: `${config.primaryHex}45`,
              color: config.primaryHex,
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>THEME & SPECIFICATION PRESET</span>
          </div>
          <span className="text-slate-600 hidden lg:inline">•</span>
          <span className="text-slate-400 text-xs hidden lg:inline">
            Active: <span className="text-white font-semibold">{currentOption === 'option-a' ? 'Option A (Metric Trade)' : 'Option B (International SI)'}</span>
          </span>
        </div>

        {/* Right side: Option A / B Switcher + Quick Palette dots */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-center md:justify-end">
          {/* Palette Switcher Dots */}
          <div className="flex items-center gap-1.5 bg-slate-950/80 px-2.5 py-1 rounded-xl border border-slate-800">
            <Palette className="w-3 h-3 text-slate-400 mr-1" />
            {(Object.keys(THEMES) as ColorTheme[]).map((thmKey) => {
              const thm = THEMES[thmKey];
              const isActive = theme === thmKey;
              return (
                <button
                  key={thmKey}
                  type="button"
                  onClick={() => setTheme(thmKey)}
                  title={thm.name}
                  className={`w-4 h-4 rounded-full transition-transform cursor-pointer border ${
                    isActive ? 'scale-125 ring-2 ring-white border-transparent' : 'opacity-70 hover:opacity-100 border-white/20'
                  }`}
                  style={{ backgroundColor: thm.primaryHex }}
                />
              );
            })}
          </div>

          {/* Option A button */}
          <button
            type="button"
            onClick={() => {
              onSelectOption('option-a');
              setTheme('amber-gold');
            }}
            className={`flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              currentOption === 'option-a'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/80'
                : 'bg-slate-800/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/80'
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${currentOption === 'option-a' ? 'text-slate-950' : 'text-amber-400'}`} />
            <span>Option A: Metric Trade ($ AUD · m² · L)</span>
            {currentOption === 'option-a' && <Check className="w-3.5 h-3.5 ml-0.5 stroke-[3]" />}
          </button>

          {/* Option B button */}
          <button
            type="button"
            onClick={() => {
              onSelectOption('option-b');
              setTheme('cyan-blue');
            }}
            className={`flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              currentOption === 'option-b'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/25 ring-2 ring-cyan-400/80'
                : 'bg-slate-800/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-700/80'
            }`}
          >
            <Globe className={`w-3.5 h-3.5 ${currentOption === 'option-b' ? 'text-slate-950' : 'text-cyan-400'}`} />
            <span>Option B: International SI (€ EUR · SI m² · ISO L)</span>
            {currentOption === 'option-b' && <Check className="w-3.5 h-3.5 ml-0.5 stroke-[3]" />}
          </button>
        </div>
      </div>
    </div>
  );
};
