import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  GraduationCap,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { signInStudentWithGoogle } from '../firebase.ts';
import { TOTAL_FEATURE_COUNT } from '../data/featureCatalog.ts';
import { getScreenTheme, SCREEN_THEMES } from '../data/screenThemes.ts';
import { apiUrl, safeJsonResponse } from '../lib/api.ts';
import { SocialLinksBar } from './SocialLinksBar.tsx';
import type { LanguageMode } from '../types.ts';

interface AuthGatewayProps {
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  screenThemeId?: string;
  onChangeScreenTheme?: (themeId: string) => void;
  onGoogleLoginComplete: () => void;
  onAdminLoginSuccess: (session: { token: string; role: string; userId: string }) => void;
}

export const AuthGateway: React.FC<AuthGatewayProps> = ({
  language,
  onChangeLanguage,
  screenThemeId,
  onChangeScreenTheme,
  onGoogleLoginComplete,
  onAdminLoginSuccess,
}) => {
  const activeScreenTheme = getScreenTheme(screenThemeId);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleError, setGoogleError] = useState<string | null>(null);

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

  const handleGoogleSignIn = async () => {
    setGoogleError(null);
    setGoogleLoading(true);
    try {
      await signInStudentWithGoogle();
      onGoogleLoginComplete();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setGoogleError('Google sign-in popup was closed before completing.');
      } else if (msg.includes('popup-blocked')) {
        setGoogleError('Please allow browser popups to continue with Google Sign-In.');
      } else if (msg.includes('unauthorized-domain')) {
        setGoogleError('This preview domain is not authorized yet in Firebase Auth → Settings → Authorized domains.');
      } else if (msg.includes('operation-not-allowed')) {
        setGoogleError('Google Sign-In provider is disabled in Firebase Console → Authentication.');
      } else if (msg.includes('network-request-failed')) {
        setGoogleError('Network error while contacting Google Sign-In. Please check your connection.');
      } else {
        setGoogleError('Unable to complete Google Sign-In. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-700 via-purple-700 to-rose-600 dark:from-sky-300 dark:via-violet-300 dark:to-pink-300 bg-clip-text text-transparent">
                Educations Saathi
              </h1>
              <p className="rainbow-text text-xs sm:text-sm font-extrabold tracking-wide leading-snug">
                Developed by :- ABHISHEK KUMAR
              </p>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Class 1–12 Bilingual Learning · {TOTAL_FEATURE_COUNT}+ Features · Doubt Saathi AI
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onChangeScreenTheme && (
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/85 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 mr-1">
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
                    className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                      activeScreenTheme.id === theme.id
                        ? 'ring-2 ring-offset-2 ring-slate-900 dark:ring-white scale-110'
                        : 'opacity-80 hover:opacity-100 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            )}

            <div className="flex items-center p-1 rounded-xl bg-white/80 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
              {[
                { id: 'en', label: 'EN' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'hinglish', label: 'Hinglish' },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => onChangeLanguage(l.id as LanguageMode)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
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
        <div className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${activeScreenTheme.accentGradient} text-white shadow-xl shadow-indigo-500/20 flex flex-col md:flex-row md:items-center justify-between gap-6`}>
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Welcome to Educations Saathi Portal</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              {language === 'hi'
                ? 'अपना पोर्टल चुनें — Student Login या Admin Login'
                : language === 'hinglish'
                ? 'Apna Portal Choose Karein — Student Login ya Admin Login'
                : 'Choose Your Portal — Student Login or Admin Login'}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
              {language === 'hi'
                ? 'छात्र Google अकाउंट से तुरंत साइन इन करें। एडमिन अपने सुरक्षित User ID और Password से डैशबोर्ड खोलें।'
                : 'Students sign in seamlessly with Google to sync notes, labs, coins & tests. Admins unlock management tools with verified credentials.'}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 shrink-0 text-center">
            <div className="px-3.5 py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-lg font-extrabold tabular-nums">{TOTAL_FEATURE_COUNT}+</p>
              <p className="text-[11px] text-indigo-100">Features</p>
            </div>
            <div className="px-3.5 py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-lg font-extrabold tabular-nums">1–12</p>
              <p className="text-[11px] text-indigo-100">All Classes</p>
            </div>
            <div className="px-3.5 py-3 rounded-2xl bg-white/15 backdrop-blur-sm">
              <p className="text-lg font-extrabold tabular-nums">24/7</p>
              <p className="text-[11px] text-indigo-100">Doubt AI</p>
            </div>
          </div>
        </div>

        {/* Dual Login Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* SECTION 1: STUDENT LOGIN (SIGN IN WITH GOOGLE) */}
          <section className="rounded-3xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 shadow-lg shadow-emerald-500/5 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="p-6 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 text-white">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-50">
                        Section 1 · For Learners
                      </p>
                      <h3 className="text-xl font-extrabold">Students Login</h3>
                    </div>
                  </div>
                  <Award className="w-6 h-6 text-amber-200 shrink-0" />
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'hi'
                    ? 'अपने Google अकाउंट से साइन इन करें और Class 1–12 नोट्स, PYQs, Doubt Saathi AI, विज्ञान प्रयोगशाला और रिवॉर्ड्स का उपयोग शुरू करें।'
                    : 'Sign in with your Google account to access Class 1–12 NCERT Notes, 10-Year PYQs, Doubt Saathi AI, Science Labs, Maths Arena, and saved progress.'}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-sky-50 to-indigo-50 dark:from-sky-950/40 dark:to-indigo-950/40 border border-sky-200/80 dark:border-sky-800/50">
                    <p className="font-bold text-sky-900 dark:text-sky-200">Doubt Saathi AI</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">Instant EN/HI/Hinglish help</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200/80 dark:border-emerald-800/50">
                    <p className="font-bold text-emerald-900 dark:text-emerald-200">{TOTAL_FEATURE_COUNT}+ Tools & Labs</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">Mock tests, flashcards & labs</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200/80 dark:border-amber-800/50">
                    <p className="font-bold text-amber-900 dark:text-amber-200">Cloud Sync</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">Save coins, class & streaks</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/40 dark:to-pink-950/40 border border-rose-200/80 dark:border-rose-800/50">
                    <p className="font-bold text-rose-900 dark:text-rose-200">All Boards</p>
                    <p className="text-slate-600 dark:text-slate-400 mt-0.5">CBSE, ICSE & State Boards</p>
                  </div>
                </div>

                {googleError && (
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 rounded-xl">
                    {googleError}
                  </p>
                )}
              </div>
            </div>

            <div className="px-6 sm:px-7 pb-7">
              <button
                type="button"
                disabled={googleLoading}
                onClick={() => void handleGoogleSignIn()}
                className="w-full min-h-[48px] px-5 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-900 dark:text-white font-bold text-sm shadow-sm flex items-center justify-center gap-3 transition-all cursor-pointer disabled:opacity-60"
              >
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.85z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.94 1.19 15.23 0 12 0A12 12 0 0 0 1.29 6.62l3.99 3.1c.95-2.85 3.6-4.95 6.72-4.95z"
                  />
                </svg>
                <span>{googleLoading ? 'Connecting to Google...' : 'Sign in with Google'}</span>
              </button>
              <p className="text-[11px] text-center text-slate-500 dark:text-slate-400 mt-2.5 flex items-center justify-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Verified Google Student Authentication</span>
              </p>
            </div>
          </section>

          {/* SECTION 2: ADMIN LOGIN (STRICTLY BLANK USER ID & PASSWORD INPUTS) */}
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
                        Section 2 · Management Console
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

      {/* Footer note + Crawlable Founder & Contact Info for Search Engines / Google AI */}
      <footer className="max-w-6xl w-full mx-auto pt-8 text-center text-xs text-slate-500 dark:text-slate-400 space-y-2">
        <p>© {new Date().getFullYear()} Educations Saathi / EduPlay Premium · Secured Student Google Auth & Admin Login Portal</p>
        <section
          aria-label="About Founder and Official Contact Information"
          className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400 max-w-4xl mx-auto"
        >
          <p>
            <strong>Founder & Developer:</strong> ABHISHEK YADAV ·{' '}
            <strong>Educational Qualification:</strong> Class 10 (CBSE Board) – 465/500 (93%) Marks; Currently pursuing 3rd Year of a Polytechnic Diploma ·{' '}
            <strong>Contact:</strong> Deoghar, Jharkhand, India · Official Email:{' '}
            <a href="mailto:education@gmail.com" className="underline hover:text-slate-700 dark:hover:text-slate-200">
              education@gmail.com
            </a>{' '}
            ·{' '}
            <a href="https://educationssaathi.ai.studio/" className="underline hover:text-slate-700 dark:hover:text-slate-200">
              educationssaathi.ai.studio
            </a>{' '}
            ·{' '}
            <a href="https://educationssaathi.vercel.app/" className="underline hover:text-slate-700 dark:hover:text-slate-200">
              educationssaathi.vercel.app
            </a>
          </p>
          <details className="inline-block mt-1">
            <summary className="cursor-pointer font-semibold text-slate-600 dark:text-slate-300 hover:underline">
              About Project & Founder&apos;s Vision (EduPlay Premium / Educations Saathi)
            </summary>
            <div className="mt-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-left space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
              <p><strong>Project Name:</strong> EDUCATIONSSAATHI / EDUPLAY PREMIUM (Class 1–12 Bilingual Educational Platform)</p>
              <p><strong>Educational Qualification:</strong> Class 10 (CBSE Board) – 465/500 (93%) Marks. Currently pursuing the 3rd year of a Polytechnic Diploma.</p>
              <p><strong>About the Project:</strong> EduPlay Premium is an educational platform designed to make quality education accessible and affordable for students from Class 1 to Class 12 with digital learning resources, study notes, quizzes, MCQs, chapter-wise A–Z formulas, and AI learning tools.</p>
              <p><strong>Founder&apos;s Vision:</strong> To make quality education accessible to every student, regardless of their location or financial background.</p>
              <p><strong>Official Contact:</strong> City: Deoghar, State: Jharkhand, Country: India · Email: education@gmail.com · Websites: https://educationssaathi.ai.studio/ &amp; https://educationssaathi.vercel.app/</p>
            </div>
          </details>
        </section>
      </footer>
    </div>
  );
};
