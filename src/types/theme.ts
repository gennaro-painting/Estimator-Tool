export type ColorTheme = 'amber-gold' | 'cyan-blue' | 'emerald-green' | 'indigo-violet' | 'rose-crimson';

export interface ThemeConfig {
  id: ColorTheme;
  name: string;
  label: string;
  badge: string;
  
  // Tailwind color names & hex
  primary: string;
  primaryHex: string;
  primaryHover: string;
  accentBg: string;
  accentBgSubtle: string;
  accentBorder: string;
  accentText: string;
  accentBadgeBg: string;
  accentBadgeBorder: string;
  accentBadgeText: string;
  buttonBg: string;
  buttonHover: string;
  buttonText: string;
  focusRing: string;
  glowShadow: string;
}

export const THEMES: Record<ColorTheme, ThemeConfig> = {
  'amber-gold': {
    id: 'amber-gold',
    name: 'Amber Gold (Trade Standard)',
    label: 'Option A · Amber Gold',
    badge: 'Option A (AU/Metric)',
    primary: 'amber',
    primaryHex: '#f59e0b',
    primaryHover: '#d97706',
    accentBg: 'bg-amber-500',
    accentBgSubtle: 'bg-amber-500/10',
    accentBorder: 'border-amber-500/30',
    accentText: 'text-amber-400',
    accentBadgeBg: 'bg-amber-950/60',
    accentBadgeBorder: 'border-amber-800/60',
    accentBadgeText: 'text-amber-400',
    buttonBg: 'bg-amber-500 hover:bg-amber-400',
    buttonHover: 'hover:bg-amber-400',
    buttonText: 'text-slate-950',
    focusRing: 'focus:border-amber-400',
    glowShadow: 'shadow-amber-500/20',
  },
  'cyan-blue': {
    id: 'cyan-blue',
    name: 'International Azure & Cyan',
    label: 'Option B · International Azure',
    badge: 'Option B (SI/Intl)',
    primary: 'cyan',
    primaryHex: '#06b6d4',
    primaryHover: '#0891b2',
    accentBg: 'bg-cyan-500',
    accentBgSubtle: 'bg-cyan-500/10',
    accentBorder: 'border-cyan-500/30',
    accentText: 'text-cyan-400',
    accentBadgeBg: 'bg-cyan-950/60',
    accentBadgeBorder: 'border-cyan-800/60',
    accentBadgeText: 'text-cyan-300',
    buttonBg: 'bg-cyan-500 hover:bg-cyan-400',
    buttonHover: 'hover:bg-cyan-400',
    buttonText: 'text-slate-950',
    focusRing: 'focus:border-cyan-400',
    glowShadow: 'shadow-cyan-500/20',
  },
  'emerald-green': {
    id: 'emerald-green',
    name: 'Emerald Pro Green',
    label: 'Emerald Mint',
    badge: 'Pro Emerald',
    primary: 'emerald',
    primaryHex: '#10b981',
    primaryHover: '#059669',
    accentBg: 'bg-emerald-500',
    accentBgSubtle: 'bg-emerald-500/10',
    accentBorder: 'border-emerald-500/30',
    accentText: 'text-emerald-400',
    accentBadgeBg: 'bg-emerald-950/60',
    accentBadgeBorder: 'border-emerald-800/60',
    accentBadgeText: 'text-emerald-300',
    buttonBg: 'bg-emerald-500 hover:bg-emerald-400',
    buttonHover: 'hover:bg-emerald-400',
    buttonText: 'text-slate-950',
    focusRing: 'focus:border-emerald-400',
    glowShadow: 'shadow-emerald-500/20',
  },
  'indigo-violet': {
    id: 'indigo-violet',
    name: 'Electric Indigo & Violet',
    label: 'Electric Indigo',
    badge: 'Cyber Indigo',
    primary: 'indigo',
    primaryHex: '#6366f1',
    primaryHover: '#4f46e5',
    accentBg: 'bg-indigo-500',
    accentBgSubtle: 'bg-indigo-500/10',
    accentBorder: 'border-indigo-500/30',
    accentText: 'text-indigo-400',
    accentBadgeBg: 'bg-indigo-950/60',
    accentBadgeBorder: 'border-indigo-800/60',
    accentBadgeText: 'text-indigo-300',
    buttonBg: 'bg-indigo-500 hover:bg-indigo-400',
    buttonHover: 'hover:bg-indigo-400',
    buttonText: 'text-white',
    focusRing: 'focus:border-indigo-400',
    glowShadow: 'shadow-indigo-500/20',
  },
  'rose-crimson': {
    id: 'rose-crimson',
    name: 'Ruby Vermillion & Carbon',
    label: 'Ruby Carbon',
    badge: 'Ruby Pro',
    primary: 'rose',
    primaryHex: '#f43f5e',
    primaryHover: '#e11d48',
    accentBg: 'bg-rose-500',
    accentBgSubtle: 'bg-rose-500/10',
    accentBorder: 'border-rose-500/30',
    accentText: 'text-rose-400',
    accentBadgeBg: 'bg-rose-950/60',
    accentBadgeBorder: 'border-rose-800/60',
    accentBadgeText: 'text-rose-300',
    buttonBg: 'bg-rose-500 hover:bg-rose-400',
    buttonHover: 'hover:bg-rose-400',
    buttonText: 'text-white',
    focusRing: 'focus:border-rose-400',
    glowShadow: 'shadow-rose-500/20',
  },
};
