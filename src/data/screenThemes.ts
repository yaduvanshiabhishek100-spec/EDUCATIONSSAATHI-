export interface ScreenTheme {
  id: string;
  name: string;
  swatchHex: string;
  appBg: string;
  authBg: string;
  headerBg: string;
  toolbarBg: string;
  accentGradient: string;
  badgeText: string;
}

export const SCREEN_THEMES: ScreenTheme[] = [
  {
    id: 'ocean',
    name: 'Ocean Indigo',
    swatchHex: '#4f46e5',
    appBg: 'bg-gradient-to-br from-indigo-50/80 via-sky-50/70 to-blue-50/80 dark:from-slate-950 dark:via-indigo-950/45 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-indigo-50 via-sky-50 to-blue-100 dark:from-slate-950 dark:via-indigo-950/60 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-indigo-200/80 dark:border-indigo-900/60',
    toolbarBg: 'bg-indigo-50/60 dark:bg-slate-900/95 border-indigo-200/70 dark:border-indigo-900/50',
    accentGradient: 'from-indigo-600 to-blue-600',
    badgeText: 'text-indigo-700 dark:text-indigo-300',
  },
  {
    id: 'emerald',
    name: 'Emerald Mint',
    swatchHex: '#059669',
    appBg: 'bg-gradient-to-br from-emerald-50/85 via-teal-50/70 to-green-50/80 dark:from-slate-950 dark:via-emerald-950/40 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100 dark:from-slate-950 dark:via-emerald-950/55 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-emerald-200/80 dark:border-emerald-900/60',
    toolbarBg: 'bg-emerald-50/60 dark:bg-slate-900/95 border-emerald-200/70 dark:border-emerald-900/50',
    accentGradient: 'from-emerald-600 to-teal-600',
    badgeText: 'text-emerald-700 dark:text-emerald-300',
  },
  {
    id: 'violet',
    name: 'Royal Violet',
    swatchHex: '#7c3aed',
    appBg: 'bg-gradient-to-br from-violet-50/85 via-purple-50/75 to-fuchsia-50/80 dark:from-slate-950 dark:via-purple-950/45 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-100 dark:from-slate-950 dark:via-purple-950/60 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-violet-200/80 dark:border-violet-900/60',
    toolbarBg: 'bg-violet-50/60 dark:bg-slate-900/95 border-violet-200/70 dark:border-violet-900/50',
    accentGradient: 'from-violet-600 to-purple-600',
    badgeText: 'text-violet-700 dark:text-violet-300',
  },
  {
    id: 'saffron',
    name: 'Sunset Saffron',
    swatchHex: '#ea580c',
    appBg: 'bg-gradient-to-br from-orange-50/85 via-amber-50/75 to-rose-50/80 dark:from-slate-950 dark:via-orange-950/40 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-orange-50 via-amber-50 to-rose-100 dark:from-slate-950 dark:via-orange-950/50 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-orange-200/80 dark:border-orange-900/60',
    toolbarBg: 'bg-orange-50/60 dark:bg-slate-900/95 border-orange-200/70 dark:border-orange-900/50',
    accentGradient: 'from-orange-500 to-amber-600',
    badgeText: 'text-orange-700 dark:text-orange-300',
  },
  {
    id: 'rose',
    name: 'Rose Blossom',
    swatchHex: '#e11d48',
    appBg: 'bg-gradient-to-br from-rose-50/85 via-pink-50/75 to-fuchsia-50/75 dark:from-slate-950 dark:via-rose-950/40 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-100 dark:from-slate-950 dark:via-rose-950/55 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-rose-200/80 dark:border-rose-900/60',
    toolbarBg: 'bg-rose-50/60 dark:bg-slate-900/95 border-rose-200/70 dark:border-rose-900/50',
    accentGradient: 'from-rose-500 to-pink-600',
    badgeText: 'text-rose-700 dark:text-rose-300',
  },
  {
    id: 'teal',
    name: 'Teal Lagoon',
    swatchHex: '#0d9488',
    appBg: 'bg-gradient-to-br from-teal-50/85 via-cyan-50/75 to-sky-50/80 dark:from-slate-950 dark:via-teal-950/45 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-teal-50 via-cyan-50 to-sky-100 dark:from-slate-950 dark:via-teal-950/55 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-teal-200/80 dark:border-teal-900/60',
    toolbarBg: 'bg-teal-50/60 dark:bg-slate-900/95 border-teal-200/70 dark:border-teal-900/50',
    accentGradient: 'from-teal-600 to-cyan-600',
    badgeText: 'text-teal-700 dark:text-teal-300',
  },
  {
    id: 'berry',
    name: 'Midnight Berry',
    swatchHex: '#c026d3',
    appBg: 'bg-gradient-to-br from-fuchsia-50/80 via-indigo-50/75 to-purple-50/85 dark:from-slate-950 dark:via-fuchsia-950/45 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-fuchsia-50 via-indigo-50 to-purple-100 dark:from-slate-950 dark:via-fuchsia-950/55 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-fuchsia-200/80 dark:border-fuchsia-900/60',
    toolbarBg: 'bg-fuchsia-50/55 dark:bg-slate-900/95 border-fuchsia-200/70 dark:border-fuchsia-900/50',
    accentGradient: 'from-fuchsia-600 to-indigo-600',
    badgeText: 'text-fuchsia-700 dark:text-fuchsia-300',
  },
  {
    id: 'cyan',
    name: 'Sky Cyan',
    swatchHex: '#0284c7',
    appBg: 'bg-gradient-to-br from-sky-50/90 via-cyan-50/75 to-blue-50/80 dark:from-slate-950 dark:via-sky-950/45 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-sky-50 via-cyan-50 to-blue-100 dark:from-slate-950 dark:via-sky-950/60 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-sky-200/80 dark:border-sky-900/60',
    toolbarBg: 'bg-sky-50/60 dark:bg-slate-900/95 border-sky-200/70 dark:border-sky-900/50',
    accentGradient: 'from-sky-500 to-cyan-600',
    badgeText: 'text-sky-700 dark:text-sky-300',
  },
  {
    id: 'golden',
    name: 'Golden Amber',
    swatchHex: '#d97706',
    appBg: 'bg-gradient-to-br from-yellow-50/80 via-amber-50/75 to-orange-50/75 dark:from-slate-950 dark:via-amber-950/40 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-100 dark:from-slate-950 dark:via-amber-950/50 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-amber-200/80 dark:border-amber-900/60',
    toolbarBg: 'bg-amber-50/60 dark:bg-slate-900/95 border-amber-200/70 dark:border-amber-900/50',
    accentGradient: 'from-amber-500 to-yellow-600',
    badgeText: 'text-amber-700 dark:text-amber-300',
  },
  {
    id: 'coral',
    name: 'Ruby Coral',
    swatchHex: '#dc2626',
    appBg: 'bg-gradient-to-br from-red-50/75 via-rose-50/75 to-orange-50/80 dark:from-slate-950 dark:via-red-950/35 dark:to-slate-950',
    authBg: 'bg-gradient-to-br from-red-50 via-rose-50 to-orange-100 dark:from-slate-950 dark:via-red-950/45 dark:to-slate-950',
    headerBg: 'bg-white/90 dark:bg-slate-900/95 border-red-200/80 dark:border-red-900/60',
    toolbarBg: 'bg-red-50/55 dark:bg-slate-900/95 border-red-200/70 dark:border-red-900/50',
    accentGradient: 'from-red-500 to-rose-600',
    badgeText: 'text-red-700 dark:text-red-300',
  },
];

export function getScreenTheme(id?: string | null): ScreenTheme {
  return SCREEN_THEMES.find((t) => t.id === id) || SCREEN_THEMES[0];
}
