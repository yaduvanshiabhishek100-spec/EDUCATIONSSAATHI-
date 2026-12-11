import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { TOTAL_FEATURE_COUNT } from '../data/featureCatalog.ts';
import { getScreenTheme, SCREEN_THEMES } from '../data/screenThemes.ts';
import { apiUrl, safeJsonResponse } from '../lib/api.ts';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';
import { PublicLegalFooterLinks } from './PublicLegalFooterLinks.tsx';
import { SocialLinksBar } from './SocialLinksBar.tsx';
import type { LanguageMode } from '../types.ts';

interface AuthGatewayProps {
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  screenThemeId?: string;
  onChangeScreenTheme?: (themeId: string) => void;
  onAdminLoginSuccess: (session: { token: string; role: string; userId: string }) => void;
  onNavigatePath?: (path: PublicPagePath) => void;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({
  language,
  onChangeLanguage,
  screenThemeId,
  onChangeScreenTheme,
  onAdminLoginSuccess,
  onNavigatePath,
}) => {
  const activeScreenTheme = getScreenTheme(screenThemeId);

  const [authStatus, setAuthStatus] = useState<{ needsClaim: boolean; envPasscodeActive: boolean } | null>(null);
  const [userIdInput, setUserIdInput] = useState('');
  const [passcodeInput, setPasscodeInput] = useState('');
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);

  useEffect(() => {
    fetch(apiUrl('/api/admin/status'))
      .then((r) => safeJsonResponse<{ needsClaim: boolean; envPasscodeActive: boolean }>(r))
      .then((res) => {
        if (res.ok && res.data) {
          setAuthStatus(res.data);
        } else {
          setAuthStatus({ needsClaim: false, envPasscodeActive: false });
        }
      })
      .catch(() => setAuthStatus({ needsClaim: false, envPasscodeActive: false }));
  }, []);

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminError(null);
    if (!userIdInput.trim() || !passcodeInput) {
      setAdminError('Please enter both User ID and Password.');
      return;
    }
    setAdminLoading(true);
    const endpoint = apiUrl('/api/admin/login');
    try {
      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: userIdInput.trim(),
          passcode: passcodeInput,
          role: 'Super Admin',
        }),
      });
      const parsed = await safeJsonResponse<{
        token?: string;
        role?: string;
        userId?: string;
        error?: string;
      }>(resp);
      const data = parsed.data;
      if (!parsed.ok || !data?.token) {
        setAdminError(data?.error || parsed.errorText || 'Invalid User ID or Password.');
        return;
      }
      const resolvedUserId = data.userId || userIdInput.trim();
      setUserIdInput('');
      setPasscodeInput('');
      onAdminLoginSuccess({
        token: data.token,
        role: 'Admin',
        userId: resolvedUserId,
      });
    } catch {
      setAdminError('Network error while contacting Admin Portal. Please check your internet connection or Vercel API deployment.');
    } finally {
      setAdminLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${activeScreenTheme.authBg} text-slate-900 dark:text-slate-100 flex flex-col justify-between p-4 sm:p-8 transition-colors`}>
      {/* Top Hero Header */}
      <div className="max-w-6xl w-full mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 min-w-0 max-w-full">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-700 via-purple-700 to-rose-600 dark:from-sky-300 dark:via-violet-300 dark:to-pink-300 bg-clip-text text-transparent">
                Educations Saathi
              </h1>
              <p className="rainbow-text text-[11px] sm:text-xs font-extrabold tracking-wide leading-snug">
                DEVELOPED BY: ABHISHEK YADAV
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-slate-600 dark:text-slate-400">
                Class 1–12 Bilingual Learning · {TOTAL_FEATURE_COUNT}+ Features · Doubt Saathi AI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-full">
            <a
              href="/"
              onClick={(e) => {
                if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigatePath('/');
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-sm whitespace-nowrap"
            >
              ← Public Website
            </a>
            {onChangeScreenTheme && (
              <div className="flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/85 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm max-w-full">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mr-0.5">
                  Theme:
                </span>
                {SCREEN_THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    title={theme.name}
                    aria-label={`Select ${theme.name} theme`}
                    onClick={() => onChangeScreenTheme(theme.id)}
                    style={{ backgroundColor: theme.swatchHex }}
                    className={`w-4 h-4 rounded-full transition-transform cursor-pointer shrink-0 ${
                      activeScreenTheme.id === theme.id
                        ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white scale-110'
                        : 'opacity-80 hover:opacity-100 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center p-1 rounded-xl bg-white/80 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm max-w-full">
              {[
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'hinglish', label: 'Hinglish' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onChangeLanguage(l.id as LanguageMode)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    language === l.id
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Colorful Welcome Banner */}
        <div className={`p-5 sm:p-8 rounded-3xl bg-gradient-to-r ${activeScreenTheme.accentGradient} text-white shadow-xl shadow-indigo-500/20 flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6`}>
          <div className="space-y-2 max-w-2xl min-w-0">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Educations Saathi Admin Portal</span>
            </p>
            <h2 className="text-xl sm:text-3xl font-extrabold leading-tight">
              {language === 'hi'
                ? 'एडमिन लॉगिन पोर्टल — प्रबंधन डैशबोर्ड'
                : language === 'hinglish'
                ? 'Admin Login Portal — Management Console'
                : 'Admin Login Portal — Management Console'}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
              {language === 'hi'
                ? 'सभी Class 1–12 नोट्स, फॉर्मूला, MCQs, क्विज़, PYQs और 1,168+ फीचर्स बिना लॉगिन के सभी विद्यार्थियों के लिए खुले हैं। एडमिन अपने User ID और Password से लॉगिन करें।'
                : 'All Class 1–12 study notes, formulas, MCQs, quizzes, PYQs, and 1,168+ features are publicly open without login. Authorized Admins sign in below with User ID and Password.'}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 shrink-0 text-center">
            <div className="px-2 sm:px-3.5 py-2.5 sm:py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-base sm:text-lg font-extrabold tabular-nums">{TOTAL_FEATURE_COUNT}+</p>
              <p className="text-[10px] sm:text-[11px] text-indigo-100">Public Features</p>
            </div>
            <div className="px-2 sm:px-3.5 py-2.5 sm:py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-base sm:text-lg font-extrabold tabular-nums">1–12</p>
              <p className="text-[10px] sm:text-[11px] text-indigo-100">All Classes</p>
            </div>
            <div className="px-2 sm:px-3.5 py-2.5 sm:py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-base sm:text-lg font-extrabold tabular-nums">Open</p>
              <p className="text-[10px] sm:text-[11px] text-indigo-100">Study Access</p>
            </div>
          </div>
        </div>

        {/* Admin Login Section (Centered) */}
        <div className="max-w-lg w-full mx-auto">
          <section className="rounded-3xl border border-violet-200 dark:border-violet-800/70 bg-white dark:bg-slate-900 shadow-lg shadow-violet-500/5 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="p-6 bg-gradient-to-r from-violet-600 via-purple-600 to-rose-500 text-white">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-purple-100">
                        Management Console
                      </p>
                      <h3 className="text-xl font-extrabold">Admin Login</h3>
                    </div>
                  </div>
                  <Lock className="w-6 h-6 text-amber-200 shrink-0" />
                </div>
              </div>

              <form onSubmit={handleAdminSubmit} autoComplete="off" className="p-6 sm:p-7 space-y-4">

                <div className="space-y-1.5">
                  <label
                    htmlFor="gateway-admin-userid"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    User ID
                  </label>
                  <input
                    id="gateway-admin-userid"
                    name="admin_uid_field"
                    type="text"
                    required
                    autoComplete="off"
                    spellCheck={false}
                    value={userIdInput}
                    onChange={(e) => setUserIdInput(e.target.value)}
                    placeholder=""
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="gateway-admin-password"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    Password
                  </label>
                  <input
                    id="gateway-admin-password"
                    name="admin_secret_field"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    placeholder=""
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>

                {adminError && (
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 rounded-xl">
                    {adminError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={adminLoading}
                  className="w-full min-h-[48px] rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-rose-600 hover:from-violet-700 hover:via-purple-700 hover:to-rose-700 shadow-md shadow-violet-500/20 transition-all cursor-pointer disabled:opacity-60"
                >
                  {adminLoading
                    ? 'Verifying Credentials...'
                    : authStatus?.needsClaim
                    ? 'Initialize & Login as Admin'
                    : 'Login to Admin Panel'}
                </button>
              </form>
            </div>
          </section>
        </div>
        {/* Official Social Channels */}
        <section className="pt-2 flex flex-col items-center gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center">
            Official Channels
          </p>
          <SocialLinksBar variant="cards" className="justify-center" />
        </section>
      </div>

      {/* Footer */}
      <footer className="max-w-6xl w-full mx-auto pt-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2.5">
        <PublicLegalFooterLinks currentPath="/" onNavigatePath={onNavigatePath} />
        <p>© {new Date().getFullYear()} Educations Saathi / EduPlay Premium · Secured Admin Login Portal</p>
      </footer>
    </div>
  );
};
