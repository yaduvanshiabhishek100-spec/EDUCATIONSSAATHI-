import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Monitor,
  Power,
  RefreshCw,
  RotateCcw,
  Save,
  ShieldCheck,
  Smartphone,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { saveAdSenseConfigToFirestore } from '../firebase.ts';
import { apiUrl } from '../lib/api.ts';
import type {
  AdSenseApprovalStatus,
  AdSenseConfig,
  AdSensePlacementsConfig,
  AdSenseSlotsConfig,
  AdSenseTestResult,
  ClassTheme,
} from '../types.ts';

interface AdminAdSensePanelProps {
  token: string;
  classTheme: ClassTheme;
  initialConfig?: AdSenseConfig;
  initialAdsTxt?: string;
  onNotify: (msg: string) => void;
  onRefresh: () => Promise<void>;
}

export const DEFAULT_ADSENSE_CONFIG: AdSenseConfig = {
  enabled: false,
  approvalStatus: 'pending_approval',
  publisherId: 'ca-pub-7095445108398286',
  autoAdsEnabled: true,
  autoAdsConfigNote: 'Google AdSense Auto Ads (responsive mobile, tablet & desktop)',
  manualAdsEnabled: true,
  mobileAdsEnabled: true,
  desktopAdsEnabled: true,
  mobileAdFormat: 'auto',
  desktopAdFormat: 'auto',
  slots: {
    headerSlotId: '',
    footerSlotId: '',
    homepageSlotId: '',
    notesSlotId: '',
    mcqSlotId: '',
    quizSlotId: '',
    pyqSlotId: '',
  },
  placements: {
    headerEnabled: false,
    footerEnabled: false,
    homepageEnabled: true,
    notesEnabled: true,
    mcqEnabled: true,
    quizEnabled: true,
    pyqEnabled: true,
  },
  extraAdsTxtLines: [],
};

const SLOT_FIELDS: Array<{
  slotKey: keyof AdSenseSlotsConfig;
  placementKey: keyof AdSensePlacementsConfig;
  label: string;
  hint: string;
}> = [
  {
    slotKey: 'headerSlotId',
    placementKey: 'headerEnabled',
    label: 'Header Ad Slot ID',
    hint: 'Non-intrusive banner below workspace toolbar (never covers menu buttons)',
  },
  {
    slotKey: 'footerSlotId',
    placementKey: 'footerEnabled',
    label: 'Footer Ad Slot ID',
    hint: 'Clean display ad positioned above website footer',
  },
  {
    slotKey: 'homepageSlotId',
    placementKey: 'homepageEnabled',
    label: 'Homepage Ad Slot ID',
    hint: 'Shown cleanly between homepage study sections',
  },
  {
    slotKey: 'notesSlotId',
    placementKey: 'notesEnabled',
    label: 'Notes Page Ad Slot ID',
    hint: 'Shown between Notes chapter cards (never blocks chapter text reading)',
  },
  {
    slotKey: 'mcqSlotId',
    placementKey: 'mcqEnabled',
    label: 'MCQ Page Ad Slot ID',
    hint: 'Shown cleanly below MCQ practice sets (never between answer options)',
  },
  {
    slotKey: 'quizSlotId',
    placementKey: 'quizEnabled',
    label: 'Quiz Page Ad Slot ID',
    hint: 'Shown strictly AFTER quiz submission below the result card',
  },
  {
    slotKey: 'pyqSlotId',
    placementKey: 'pyqEnabled',
    label: 'PYQ Page Ad Slot ID',
    hint: 'Shown cleanly below PYQ paper listings',
  },
];

export const AdminAdSensePanel: React.FC<AdminAdSensePanelProps> = ({
  token,
  classTheme,
  initialConfig,
  initialAdsTxt,
  onNotify,
  onRefresh,
}) => {
  const [config, setConfig] = useState<AdSenseConfig>(initialConfig || DEFAULT_ADSENSE_CONFIG);
  const [extraLinesText, setExtraLinesText] = useState<string>(
    (initialConfig?.extraAdsTxtLines || []).join('\n')
  );
  const [adsTxtPreview, setAdsTxtPreview] = useState<string>(initialAdsTxt || '');
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [verifyingAdsTxt, setVerifyingAdsTxt] = useState(false);
  const [adsTxtLiveCheck, setAdsTxtLiveCheck] = useState<{ ok: boolean; content: string } | null>(null);
  const [testResult, setTestResult] = useState<AdSenseTestResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (initialConfig) {
      setConfig(initialConfig);
      setExtraLinesText((initialConfig.extraAdsTxtLines || []).join('\n'));
    }
  }, [initialConfig]);

  useEffect(() => {
    if (typeof initialAdsTxt === 'string') {
      setAdsTxtPreview(initialAdsTxt);
    }
  }, [initialAdsTxt]);

  const computedGoogleAdsTxtLine = /^ca-pub-\d{10,20}$/.test(config.publisherId.trim().toLowerCase())
    ? `google.com, ${config.publisherId.trim().toLowerCase().replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0`
    : 'Enter a valid Publisher ID (ca-pub-XXXXXXXXXXXXXXXX) to generate your Google ads.txt line.';

  const configuredSlotsCount = SLOT_FIELDS.filter((f) =>
    /^\d{8,16}$/.test((config.slots[f.slotKey] || '').trim())
  ).length;

  const persistConfig = async (nextConfig: AdSenseConfig, customBanner?: string) => {
    setSaving(true);
    setErrorMsg(null);
    const parsedExtras = extraLinesText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const payload: AdSenseConfig = {
      ...nextConfig,
      publisherId: nextConfig.publisherId.trim().toLowerCase(),
      extraAdsTxtLines: parsedExtras,
    };
    try {
      const resp = await fetch(apiUrl('/api/admin/adsense-config'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        adsenseConfig?: AdSenseConfig;
        adsTxtContent?: string;
        error?: string;
      };
      if (!resp.ok || !data.adsenseConfig) {
        const msg = data.error || 'Could not save Google AdSense settings.';
        setErrorMsg(msg);
        onNotify(msg);
        return;
      }
      setConfig(data.adsenseConfig);
      if (typeof data.adsTxtContent === 'string') {
        setAdsTxtPreview(data.adsTxtContent);
      }
      try {
        await saveAdSenseConfigToFirestore(data.adsenseConfig);
      } catch {
        // Non-fatal if admin is authenticated via passcode without Google Auth
      }
      onNotify(customBanner || 'Google AdSense settings & ads.txt saved persistently!');
      await onRefresh();
    } catch {
      const msg = 'Network error while saving AdSense settings.';
      setErrorMsg(msg);
      onNotify(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleMaster = async () => {
    const nextEnabled = !config.enabled;
    await persistConfig(
      { ...config, enabled: nextEnabled },
      nextEnabled
        ? config.approvalStatus === 'ready_approved'
          ? 'GOOGLE ADSENSE turned ON (Approved mode).'
          : 'GOOGLE ADSENSE turned ON (Policy Guard active: ads remain hidden until status is Ready / Approved by Google).'
        : 'GOOGLE ADSENSE turned OFF — all advertisements stopped immediately across the website.'
    );
  };

  const handleTestConfiguration = async () => {
    setTesting(true);
    setErrorMsg(null);
    try {
      const resp = await fetch(apiUrl('/api/admin/adsense-config/test'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          adsenseConfig: {
            ...config,
            extraAdsTxtLines: extraLinesText
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter(Boolean),
          },
        }),
      });
      const data = (await resp.json().catch(() => ({}))) as AdSenseTestResult & {
        adsTxtContent?: string;
        error?: string;
      };
      if (!resp.ok) {
        setErrorMsg(data.error || 'Configuration test failed.');
        return;
      }
      setTestResult({
        ok: Boolean(data.ok),
        summary: data.summary || 'Test completed.',
        checkedAt: data.checkedAt || new Date().toISOString(),
        checks: Array.isArray(data.checks) ? data.checks : [],
      });
      if (typeof data.adsTxtContent === 'string') {
        setAdsTxtPreview(data.adsTxtContent);
      }
      onNotify(data.ok ? 'AdSense configuration test passed!' : 'AdSense configuration test found items to review.');
    } catch {
      setErrorMsg('Network error running configuration test.');
    } finally {
      setTesting(false);
    }
  };

  const handleVerifyLiveAdsTxt = async () => {
    setVerifyingAdsTxt(true);
    try {
      const resp = await fetch('/ads.txt', { cache: 'no-store' });
      const text = await resp.text();
      const hasValidGoogleEntry = /^google\.com,\s*pub-\d{10,20},\s*DIRECT,\s*f08c47fec0942fa0/im.test(text);
      setAdsTxtLiveCheck({
        ok: resp.ok && hasValidGoogleEntry,
        content: text.trim() || '(empty)',
      });
      onNotify(resp.ok && hasValidGoogleEntry ? '/ads.txt verified live!' : '/ads.txt check finished.');
    } catch {
      setAdsTxtLiveCheck({ ok: false, content: 'Unable to reach /ads.txt endpoint.' });
    } finally {
      setVerifyingAdsTxt(false);
    }
  };

  const handleReset = async () => {
    setSaving(true);
    setErrorMsg(null);
    try {
      const resp = await fetch(apiUrl('/api/admin/adsense-config'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ reset: true }),
      });
      const data = (await resp.json().catch(() => ({}))) as {
        adsenseConfig?: AdSenseConfig;
        adsTxtContent?: string;
        error?: string;
      };
      if (resp.ok && data.adsenseConfig) {
        setConfig(data.adsenseConfig);
        setExtraLinesText((data.adsenseConfig.extraAdsTxtLines || []).join('\n'));
        if (typeof data.adsTxtContent === 'string') setAdsTxtPreview(data.adsTxtContent);
        setTestResult(null);
        onNotify('AdSense settings reset to safe default state (Master OFF, Pending Approval).');
        await onRefresh();
      } else {
        setErrorMsg(data.error || 'Could not reset AdSense settings.');
      }
    } catch {
      setErrorMsg('Network error while resetting AdSense settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Master Switch Banner */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              <span>GOOGLE ADSENSE &amp; ADVERTISEMENT SETTINGS</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Admin-only live control over Publisher ID, Auto Ads, 7 Ad Slot IDs, mobile/desktop formats, and automatic /ads.txt without code edits.
            </p>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleToggleMaster}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-60 ${
              config.enabled
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>GOOGLE ADSENSE: {config.enabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Status Overview Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Master Status</p>
            <p className={`text-sm font-extrabold mt-0.5 ${config.enabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`}>
              {config.enabled ? 'ON' : 'OFF (Paused)'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Google Approval</p>
            <p
              className={`text-sm font-extrabold mt-0.5 ${
                config.approvalStatus === 'ready_approved'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : config.approvalStatus === 'rejected'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {config.approvalStatus === 'ready_approved'
                ? 'Ready / Approved'
                : config.approvalStatus === 'rejected'
                ? 'Rejected / Paused'
                : 'Pending Approval'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Active Ad Serving</p>
            <p className="text-sm font-extrabold mt-0.5 text-slate-800 dark:text-slate-100">
              {config.enabled && config.approvalStatus === 'ready_approved'
                ? 'Eligible (Live)'
                : 'Blocked (Policy Guard)'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Configured Slots</p>
            <p className="text-sm font-extrabold mt-0.5 text-indigo-600 dark:text-indigo-400">
              {configuredSlotsCount} / 7 Slots Ready
            </p>
          </div>
        </div>

        {/* Google Policy & Approval Gate */}
        <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs text-amber-900 dark:text-amber-200">
              <p className="font-bold">Google AdSense Approval &amp; Policy Safeguard</p>
              <p className="leading-relaxed">
                Ads and AdSense scripts never render while the site status is <strong>Pending Approval</strong> or <strong>Rejected</strong>. Only switch Google Approval Status to <strong>Ready / Approved by Google</strong> after Google AdSense marks your domain <strong>Ready</strong>. Never generate fake clicks or encourage students to click ads.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'pending_approval', label: 'Awaiting Google Approval' },
                { id: 'ready_approved', label: 'Ready / Approved by Google' },
                { id: 'rejected', label: 'Rejected / Suspended' },
              ] as Array<{ id: AdSenseApprovalStatus; label: string }>
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setConfig((prev) => ({ ...prev, approvalStatus: opt.id }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                  config.approvalStatus === opt.id
                    ? opt.id === 'ready_approved'
                      ? 'bg-emerald-600 text-white border-transparent'
                      : opt.id === 'rejected'
                      ? 'bg-rose-600 text-white border-transparent'
                      : 'bg-amber-600 text-white border-transparent'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* 1. Publisher ID & Auto Ads */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          1. Publisher ID &amp; Automatic Ads Configuration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Google AdSense Publisher ID (ca-pub-XXXXXXXXXXXXXXX)
            </label>
            <input
              type="text"
              value={config.publisherId}
              onChange={(e) => setConfig((prev) => ({ ...prev, publisherId: e.target.value }))}
              placeholder="ca-pub-7095445108398286"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
            />
            <p className="text-[11px] text-slate-500">
              Passive ownership meta tag &amp; /ads.txt update automatically from this genuine ID.
            </p>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Auto Ads Configuration Note
            </label>
            <input
              type="text"
              value={config.autoAdsConfigNote}
              onChange={(e) => setConfig((prev) => ({ ...prev, autoAdsConfigNote: e.target.value }))}
              placeholder="Google AdSense Auto Ads (responsive)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-900 dark:text-slate-100"
            />
            <p className="text-[11px] text-slate-500">
              Official script loads once without duplicates only when Master ON &amp; Ready.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Auto Ads</p>
              <p className="text-[11px] text-slate-500">
                Loads official Google AdSense Auto Ads script dynamically
              </p>
            </div>
            <input
              type="checkbox"
              checked={config.autoAdsEnabled}
              onChange={(e) => setConfig((prev) => ({ ...prev, autoAdsEnabled: e.target.checked }))}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Manual Ad Placements</p>
              <p className="text-[11px] text-slate-500">
                Master toggle for Header, Footer, Home, Notes, MCQ, Quiz &amp; PYQ slots
              </p>
            </div>
            <input
              type="checkbox"
              checked={config.manualAdsEnabled}
              onChange={(e) => setConfig((prev) => ({ ...prev, manualAdsEnabled: e.target.checked }))}
              className="w-4 h-4 accent-indigo-600 cursor-pointer"
            />
          </label>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-[11px] overflow-x-auto">
          <p className="text-slate-400 mb-1">Active Auto Ads Script Preview (injected dynamically when ON &amp; Approved):</p>
          <code>
            {`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${config.publisherId.trim() || 'ca-pub-XXXXXXXXXXXXXXXX'}" crossorigin="anonymous"></script>`}
          </code>
        </div>
      </div>

      {/* 2. Mobile & Desktop Ad Settings */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          2. Mobile &amp; Desktop Responsive Ad Settings
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-indigo-500" />
                <span>Mobile Ads (&lt; 768px)</span>
              </span>
              <input
                type="checkbox"
                checked={config.mobileAdsEnabled}
                onChange={(e) => setConfig((prev) => ({ ...prev, mobileAdsEnabled: e.target.checked }))}
                className="w-4 h-4 accent-indigo-600 cursor-pointer"
              />
            </div>
            <select
              value={config.mobileAdFormat}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  mobileAdFormat: e.target.value as AdSenseConfig['mobileAdFormat'],
                }))
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
            >
              <option value="auto">Responsive Auto (Recommended)</option>
              <option value="fluid">In-Feed Fluid</option>
              <option value="rectangle">Responsive Rectangle</option>
            </select>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                <Monitor className="w-4 h-4 text-indigo-500" />
                <span>Desktop &amp; Tablet Ads (≥ 768px)</span>
              </span>
              <input
                type="checkbox"
                checked={config.desktopAdsEnabled}
                onChange={(e) => setConfig((prev) => ({ ...prev, desktopAdsEnabled: e.target.checked }))}
                className="w-4 h-4 accent-indigo-600 cursor-pointer"
              />
            </div>
            <select
              value={config.desktopAdFormat}
              onChange={(e) =>
                setConfig((prev) => ({
                  ...prev,
                  desktopAdFormat: e.target.value as AdSenseConfig['desktopAdFormat'],
                }))
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold"
            >
              <option value="auto">Responsive Auto (Recommended)</option>
              <option value="horizontal">Horizontal Banner</option>
              <option value="rectangle">Responsive Rectangle</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Manual Ad Placements & Slot IDs */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              3. Manual Ad Placements &amp; Ad Slot IDs
            </h3>
            <p className="text-xs text-slate-500">
              Each placement uses its own numeric AdSense Slot ID and is positioned cleanly so it never blocks studying, clicking, or answering questions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SLOT_FIELDS.map((field) => {
            const slotVal = config.slots[field.slotKey];
            const isEnabled = config.placements[field.placementKey];
            const validSlot = /^\d{8,16}$/.test(slotVal.trim());
            return (
              <div
                key={field.slotKey}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                    {field.label}
                  </span>
                  <label className="inline-flex items-center gap-1.5 text-[11px] font-bold cursor-pointer">
                    <span className={isEnabled ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}>
                      {isEnabled ? 'ON' : 'OFF'}
                    </span>
                    <input
                      type="checkbox"
                      checked={isEnabled}
                      onChange={(e) =>
                        setConfig((prev) => ({
                          ...prev,
                          placements: {
                            ...prev.placements,
                            [field.placementKey]: e.target.checked,
                          },
                        }))
                      }
                      className="w-4 h-4 accent-indigo-600 cursor-pointer"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  value={slotVal}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      slots: {
                        ...prev.slots,
                        [field.slotKey]: e.target.value,
                      },
                    }))
                  }
                  placeholder="Enter 10-digit Ad Slot ID (e.g. 1234567890)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono text-xs text-slate-900 dark:text-slate-100"
                />
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-slate-500">{field.hint}</span>
                  {slotVal.trim() && (
                    <span className={validSlot ? 'text-emerald-600 font-bold shrink-0' : 'text-rose-600 font-bold shrink-0'}>
                      {validSlot ? 'Valid Slot' : '8–16 digits'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Automatic ads.txt Setup */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-indigo-500" />
              <span>4. Automatic /ads.txt Setup &amp; Preservation</span>
            </h3>
            <p className="text-xs text-slate-500">
              Automatically generates the official Google line from your Publisher ID and preserves any existing extra authorized seller entries.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/ads.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <span>Open /ads.txt</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              disabled={verifyingAdsTxt}
              onClick={handleVerifyLiveAdsTxt}
              className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${verifyingAdsTxt ? 'animate-spin' : ''}`} />
              <span>Verify /ads.txt</span>
            </button>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto">
          {computedGoogleAdsTxtLine}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Preserved Extra Authorized Seller Entries (Optional — one per line)
          </label>
          <textarea
            rows={2}
            value={extraLinesText}
            onChange={(e) => setExtraLinesText(e.target.value)}
            placeholder="Any existing non-Google authorized seller entries stay preserved here..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs text-slate-900 dark:text-slate-100"
          />
        </div>

        {adsTxtPreview && (
          <div className="text-[11px] text-slate-500">
            <span className="font-bold">Current Saved /ads.txt Output:</span>{' '}
            <code className="font-mono text-slate-700 dark:text-slate-300">{adsTxtPreview.trim()}</code>
          </div>
        )}

        {adsTxtLiveCheck && (
          <div
            className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
              adsTxtLiveCheck.ok
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
            }`}
          >
            {adsTxtLiveCheck.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div className="min-w-0">
              <p className="font-bold">Live /ads.txt HTTP Response:</p>
              <pre className="font-mono text-[11px] whitespace-pre-wrap break-all mt-1">{adsTxtLiveCheck.content}</pre>
            </div>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
          <p className="font-bold text-slate-800 dark:text-slate-100">
            Why AdSense can temporarily show &ldquo;Ads.txt status: Not found&rdquo;:
          </p>
          <p>
            1. Add <span className="font-mono font-semibold">educationssaathi.vercel.app</span> in AdSense (do not add <span className="font-mono">www.</span>).
          </p>
          <p>
            2. Once <span className="font-mono">/ads.txt</span> returns HTTP 200 above, Google&apos;s <span className="font-mono">Google-adstxt</span> crawler usually updates the status within <strong>24–48 hours</strong> (or after you click <strong>Check for updates</strong> under AdSense → Sites).
          </p>
        </div>
      </div>

      {/* 5. Save, Test & Reset Action Controls */}
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={saving}
              onClick={() => persistConfig(config)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white inline-flex items-center gap-2 cursor-pointer disabled:opacity-60 ${classTheme.accentBg}`}
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Saving...' : 'Save Settings'}</span>
            </button>

            <button
              type="button"
              disabled={testing}
              onClick={handleTestConfiguration}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck className="w-4 h-4 text-indigo-500" />
              <span>{testing ? 'Testing...' : 'Test Configuration'}</span>
            </button>
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Ad Settings</span>
          </button>
        </div>

        {testResult && (
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100">
                Configuration Test Report — {testResult.summary}
              </p>
              <span className="text-[11px] font-mono text-slate-400">
                {new Date(testResult.checkedAt).toLocaleTimeString()}
              </span>
            </div>
            <div className="space-y-2">
              {testResult.checks.map((chk, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs">
                  {chk.ok ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{chk.label}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{chk.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
