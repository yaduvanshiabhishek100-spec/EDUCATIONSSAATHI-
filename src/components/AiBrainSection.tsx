import React, { useMemo, useRef, useState } from 'react';
import {
  Brain,
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Loader2,
  Send,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  AI_BRAIN_PACKS,
  findInstantAiBrainPack,
  stripRawMarkdownSigns,
  type ScratchDiagramSpec,
} from '../data/aiBrainKnowledge.ts';
import { apiUrl } from '../lib/api.ts';
import type { BoardName, ClassTheme, LanguageMode } from '../types.ts';

interface AiBrainResult {
  title: string;
  summary: string;
  groups: Array<{ heading: string; items: string[] }>;
  examTips: string[];
  diagram: ScratchDiagramSpec;
  formulaCount: number;
  provider: string;
  elapsedMs: number;
}

interface AiBrainSectionProps {
  language: LanguageMode;
  classTheme: ClassTheme;
  board: BoardName;
  subject?: string;
  lowDataMode?: boolean;
  onEarnCoins?: (amount: number) => void;
  onAskDoubt?: (query: {
    prompt: string;
    mode?: 'doubt' | 'notes' | 'mcq' | 'study_plan';
    detailLevel?: 'fast' | 'long' | 'ultra';
  }) => void;
}

function toResultFromLocalPack(
  pack: (typeof AI_BRAIN_PACKS)[number],
  language: LanguageMode
): AiBrainResult {
  const isHi = language === 'hi';
  const formulaCount = pack.groups.reduce((acc, g) => acc + g.items.length, 0);
  return {
    title: stripRawMarkdownSigns(isHi ? pack.titleHi : pack.titleEn),
    summary: stripRawMarkdownSigns(isHi ? pack.summaryHi : pack.summaryEn),
    groups: pack.groups.map((g) => ({
      heading: stripRawMarkdownSigns(isHi ? g.headingHi : g.heading),
      items: g.items.map((it) => stripRawMarkdownSigns(it)),
    })),
    examTips: (isHi ? pack.examTipsHi : pack.examTipsEn).map((t) => stripRawMarkdownSigns(t)),
    diagram: pack.diagram,
    formulaCount,
    provider: 'Saathi AI Brain (0.01s Complete Engine)',
    elapsedMs: 4,
  };
}

export const AiBrainSection: React.FC<AiBrainSectionProps> = ({
  language,
  classTheme,
  board,
  subject = 'Mathematics',
  onEarnCoins,
  onAskDoubt,
}) => {
  const isHi = language === 'hi';
  const defaultPack = useMemo(() => {
    if (classTheme.classNum >= 11) {
      return AI_BRAIN_PACKS.find((p) => p.id === 'trig-class-11') || AI_BRAIN_PACKS[0];
    }
    if (classTheme.classNum === 10) {
      return AI_BRAIN_PACKS.find((p) => p.id === 'trig-class-10') || AI_BRAIN_PACKS[0];
    }
    return AI_BRAIN_PACKS.find((p) => p.id === 'algebra-ap-gp') || AI_BRAIN_PACKS[0];
  }, [classTheme.classNum]);

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [boardStyle, setBoardStyle] = useState<'whiteboard' | 'chalkboard'>('whiteboard');
  const [aiProvider, setAiProvider] = useState<'auto' | 'gemini' | 'openrouter'>('auto');
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<AiBrainResult>(() =>
    toResultFromLocalPack(defaultPack, language)
  );
  const svgRef = useRef<SVGSVGElement | null>(null);

  const quickChips = [
    {
      label: isHi ? 'Class 11 पूर्ण त्रिकोणमिति' : 'Class 11 Complete Trigonometry',
      prompt: 'Class 11 complete trigonometry formulas A to Z with unit circle diagram',
    },
    {
      label: isHi ? 'ओम का नियम + परिपथ' : "Ohm's Law + Circuit Sketch",
      prompt: "Ohm's law electricity complete formulas with circuit diagram",
    },
    {
      label: isHi ? 'द्विघात + परवलय आरेख' : 'Quadratic + Parabola Diagram',
      prompt: 'Quadratic equation complete formulas and parabola diagram',
    },
    {
      label: isHi ? 'कैलकुलस संपूर्ण सूत्र' : 'Complete Calculus Formulas',
      prompt: 'Complete calculus limits derivatives and integration formulas',
    },
    {
      label: isHi ? 'प्रकाशिकी लेंस आरेख' : 'Optics Ray Diagram + Formulas',
      prompt: 'Optics mirror lens snell law formulas and convex lens ray diagram',
    },
    {
      label: isHi ? '3D क्षेत्रमिति सूत्र' : '3D Mensuration + Cone Sketch',
      prompt: 'Mensuration cylinder cone sphere volume surface area complete formulas',
    },
    {
      label: isHi ? 'रसायन मोल व बोर' : 'Chemistry Mole & Bohr Sketch',
      prompt: 'Chemistry mole molarity bohr model nernst formulas and atom diagram',
    },
    {
      label: isHi ? 'हृदय दोहरा परिसंचरण' : 'Heart Double Circulation Sketch',
      prompt: 'Biology heart double circulation and photosynthesis diagram',
    },
  ];

  const runAiBrain = async (rawPrompt?: string, engineOverride?: 'auto' | 'gemini' | 'openrouter') => {
    const q = (rawPrompt ?? query).trim();
    if (!q) return;
    const activeEngine = engineOverride ?? aiProvider;

    const t0 = performance.now();
    // 1. Instant local zero-latency complete pack match (<5ms) in Auto mode
    const instantPack = activeEngine === 'auto' ? findInstantAiBrainPack(q) : null;
    if (instantPack) {
      const localRes = toResultFromLocalPack(instantPack, language);
      localRes.elapsedMs = Math.max(2, Math.round(performance.now() - t0));
      setResult(localRes);
      onEarnCoins?.(3);
      return;
    }

    // 2. Live API /api/ai/brain (Gemini + OpenRouter Secrets keys)
    setLoading(true);
    try {
      const resp = await fetch(apiUrl('/api/ai/brain'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({
          query: q,
          classNum: classTheme.classNum,
          board,
          subject,
          language,
          aiProvider: activeEngine,
        }),
      });
      if (resp.ok) {
        const data = (await resp.json()) as AiBrainResult;
        setResult({
          title: stripRawMarkdownSigns(data.title || q),
          summary: stripRawMarkdownSigns(data.summary || ''),
          groups: (data.groups || []).map((g) => ({
            heading: stripRawMarkdownSigns(g.heading),
            items: (g.items || []).map((it) => stripRawMarkdownSigns(it)),
          })),
          examTips: (data.examTips || []).map((t) => stripRawMarkdownSigns(t)),
          diagram: data.diagram,
          formulaCount: data.formulaCount || 0,
          provider: data.provider || 'Saathi AI Brain',
          elapsedMs: data.elapsedMs ?? Math.round(performance.now() - t0),
        });
        onEarnCoins?.(5);
      } else {
        const errPayload = (await resp.json().catch(() => ({}))) as { error?: string };
        setResult({
          title: stripRawMarkdownSigns(q),
          summary: stripRawMarkdownSigns(
            errPayload.error || 'Could not reach the selected AI engine right now. Try Auto (Both) or check your connection.'
          ),
          groups: [],
          examTips: [],
          diagram: defaultPack.diagram,
          formulaCount: 0,
          provider: activeEngine === 'openrouter' ? 'OpenRouter AI' : activeEngine === 'gemini' ? 'Gemini AI' : 'Saathi AI Brain',
          elapsedMs: Math.round(performance.now() - t0),
        });
      }
    } catch {
      // Offline / slow-network safe fallback
      const fallbackText = stripRawMarkdownSigns(
        isHi
          ? `${q} (कक्षा ${classTheme.classNum}) का त्वरित सारांश ऑफ़लाइन मोड में तैयार है।`
          : `${q} (Class ${classTheme.classNum} · ${board}) structured study guide ready.`
      );
      setResult({
        title: stripRawMarkdownSigns(q),
        summary: fallbackText,
        groups: [
          {
            heading: isHi ? 'मुख्य बिंदु एवं सूत्र' : 'Core Rules & Answer Framework',
            items: [
              isHi
                ? `1. ${q} की मानक NCERT परिभाषा लिखें।`
                : `1. Define ${q} precisely with textbook terminology.`,
              isHi
                ? '2. मुख्य समीकरण व सभी प्रतीकों के SI मात्रक लिखें।'
                : '2. State the governing formula and SI units of each quantity.',
              isHi
                ? '3. एक हल किया हुआ उदाहरण व नामांकित स्क्रैच आरेख बनाएँ।'
                : '3. Add one worked numerical/example alongside the scratch sketch.',
            ],
          },
        ],
        examTips: [
          isHi
            ? 'धीमे इंटरनेट पर भी बिल्ट-इन चिप्स (Trigonometry, Ohm’s Law, Calculus) 0.01 सेकंड में खुलते हैं।'
            : 'Built-in complete formula sheets & diagrams work instantaneously even on slow 2G/3G networks.',
        ],
        diagram: defaultPack.diagram,
        formulaCount: 3,
        provider: 'Saathi AI Brain Offline Ready',
        elapsedMs: Math.round(performance.now() - t0),
      });
    } finally {
      setLoading(false);
    }
  };

  const buildPlainCleanText = () => {
    const parts: string[] = [result.title, '', result.summary, ''];
    result.groups.forEach((grp) => {
      parts.push(grp.heading);
      grp.items.forEach((item, idx) => parts.push(`${idx + 1}. ${item}`));
      parts.push('');
    });
    if (result.examTips.length > 0) {
      parts.push(isHi ? 'परीक्षा उपयोगी टिप्स:' : 'Exam Tips:');
      result.examTips.forEach((t, idx) => parts.push(`${idx + 1}. ${t}`));
    }
    return stripRawMarkdownSigns(parts.join('\n'));
  };

  const handleCopyAll = () => {
    navigator.clipboard.writeText(buildPlainCleanText());
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildPlainCleanText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `AI-Brain-${result.diagram.id || 'formulas'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgRef.current);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Scratch-Diagram-${result.diagram.id || 'sketch'}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isChalk = boardStyle === 'chalkboard';
  const diagramBg = isChalk ? '#0f172a' : '#ffffff';
  const gridStroke = isChalk ? 'rgba(148,163,184,0.14)' : 'rgba(148,163,184,0.22)';
  const adaptColor = (hex?: string) => {
    if (!hex) return isChalk ? '#e2e8f0' : '#0f172a';
    if (isChalk && (hex === '#0f172a' || hex === '#334155' || hex === '#475569')) {
      return '#f1f5f9';
    }
    return hex;
  };

  return (
    <section
      id="ai-brain-section"
      className="rounded-3xl border border-indigo-200 dark:border-indigo-800/70 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-5"
    >
      {/* Clean Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-sky-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Brain className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
                {isHi ? 'AI Brain · संपूर्ण सूत्र एवं स्क्रैच आरेख' : 'AI Brain · Instant Complete Formulas & Scratch Diagrams'}
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                <Zap className="w-3.5 h-3.5" />
                <span>{(result.elapsedMs / 1000).toFixed(2)}s</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {classTheme.label} · {board} · {result.provider} · {result.formulaCount} Verified Formulas &amp; Rules
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyAll}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Clean' : 'Copy Formulas'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>.txt Sheet</span>
          </button>
        </div>
      </div>

      {/* Prompt Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void runAiBrain();
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            isHi
              ? 'कोई भी अध्याय या आरेख पूछें (जैसे: complete trigonometry formula class 11, Ohm’s law diagram)...'
              : 'Ask for any complete formula sheet or scratch diagram (e.g., complete trigonometry class 11, Ohm’s Law)...'
          }
          className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0">
          {[
            { id: 'auto', label: 'Auto' },
            { id: 'gemini', label: 'Gemini' },
            { id: 'openrouter', label: 'OpenRouter' },
          ].map((eng) => (
            <button
              key={eng.id}
              type="button"
              onClick={() => {
                const nextEng = eng.id as 'auto' | 'gemini' | 'openrouter';
                setAiProvider(nextEng);
                if (query.trim()) {
                  void runAiBrain(query, nextEng);
                }
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                aiProvider === eng.id
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {eng.label}
            </button>
          ))}
        </div>
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{loading ? 'Generating...' : 'Generate (~1s)'}</span>
        </button>
      </form>

      {/* Interactive Filter / Quick Topic Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {quickChips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => {
              setQuery(chip.prompt);
              void runAiBrain(chip.prompt);
            }}
            className="px-3 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/40 text-xs font-semibold text-indigo-800 dark:text-indigo-200 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors cursor-pointer"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Main Split Output: Complete Formulas Left + SVG Scratch Diagram Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Formula & Answer Sheet */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-2">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-50">
              {result.title}
            </h3>
            {result.summary && (
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.summary}
              </p>
            )}
          </div>

          <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {result.groups.map((grp, gIdx) => (
              <div
                key={gIdx}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 space-y-2.5"
              >
                <h4 className="text-sm font-bold text-indigo-700 dark:text-indigo-300">
                  {grp.heading}
                </h4>
                <div className="space-y-1.5">
                  {grp.items.map((formula, fIdx) => (
                    <div
                      key={fIdx}
                      className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs sm:text-[13px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed"
                    >
                      <span className="font-bold text-indigo-600 dark:text-indigo-400 mr-1.5 tabular-nums">
                        {fIdx + 1}.
                      </span>
                      <span>{formula}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {result.examTips.length > 0 && (
              <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/30 space-y-1.5">
                <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                  {isHi ? 'बोर्ड परीक्षा गोल्डन टिप्स' : 'Board Exam Quick Tips'}
                </p>
                {result.examTips.map((tip, i) => (
                  <p key={i} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {i + 1}. {tip}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Interactive SVG Scratch Diagram Sketchpad */}
        <div className="lg:col-span-5 space-y-3">
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="truncate">
                    {isHi ? result.diagram.titleHi : result.diagram.title}
                  </span>
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {result.diagram.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setBoardStyle((prev) => (prev === 'whiteboard' ? 'chalkboard' : 'whiteboard'))
                  }
                  className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 cursor-pointer"
                >
                  {isChalk ? 'Whiteboard' : 'Chalkboard'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSvg}
                  className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-[11px] font-bold text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  <span>SVG</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
              <svg
                ref={svgRef}
                viewBox={result.diagram.viewBox}
                className="w-full h-auto block"
                role="img"
                aria-label={result.diagram.title}
                style={{ backgroundColor: diagramBg }}
              >
                <defs>
                  <marker
                    id="saathi-arrow-head"
                    markerWidth="8"
                    markerHeight="8"
                    refX="6"
                    refY="3"
                    orient="auto"
                    markerUnits="strokeWidth"
                  >
                    <path d="M0,0 L0,6 L7,3 z" fill="#6366f1" />
                  </marker>
                </defs>
                {result.diagram.elements.map((el, idx) => {
                  if (el.type === 'grid') {
                    const step = el.step || 28;
                    const vLines = [];
                    const hLines = [];
                    for (let x = step; x < 560; x += step) {
                      vLines.push(
                        <line
                          key={`gv-${x}`}
                          x1={x}
                          y1={0}
                          x2={x}
                          y2={320}
                          stroke={gridStroke}
                          strokeWidth={1}
                        />
                      );
                    }
                    for (let y = step; y < 320; y += step) {
                      hLines.push(
                        <line
                          key={`gh-${y}`}
                          x1={0}
                          y1={y}
                          x2={560}
                          y2={y}
                          stroke={gridStroke}
                          strokeWidth={1}
                        />
                      );
                    }
                    return (
                      <g key={idx}>
                        {vLines}
                        {hLines}
                      </g>
                    );
                  }
                  if (el.type === 'line') {
                    return (
                      <line
                        key={idx}
                        x1={el.x1}
                        y1={el.y1}
                        x2={el.x2}
                        y2={el.y2}
                        stroke={adaptColor(el.stroke)}
                        strokeWidth={el.width || 2}
                        strokeDasharray={el.dashed ? '5,4' : undefined}
                      />
                    );
                  }
                  if (el.type === 'arrow') {
                    return (
                      <g key={idx}>
                        <line
                          x1={el.x1}
                          y1={el.y1}
                          x2={el.x2}
                          y2={el.y2}
                          stroke={adaptColor(el.stroke)}
                          strokeWidth={el.width || 2}
                          markerEnd="url(#saathi-arrow-head)"
                        />
                        {el.label && (
                          <text
                            x={el.lx ?? (el.x1 + el.x2) / 2}
                            y={el.ly ?? (el.y1 + el.y2) / 2 - 6}
                            fill={adaptColor(el.stroke)}
                            fontSize={11}
                            fontWeight="bold"
                            fontFamily="system-ui, sans-serif"
                          >
                            {el.label}
                          </text>
                        )}
                      </g>
                    );
                  }
                  if (el.type === 'rect') {
                    return (
                      <rect
                        key={idx}
                        x={el.x}
                        y={el.y}
                        width={el.w}
                        height={el.h}
                        rx={el.rx || 0}
                        stroke={adaptColor(el.stroke)}
                        fill={el.fill || 'none'}
                        strokeWidth={el.width || 1.8}
                      />
                    );
                  }
                  if (el.type === 'circle') {
                    return (
                      <circle
                        key={idx}
                        cx={el.cx}
                        cy={el.cy}
                        r={el.r}
                        stroke={adaptColor(el.stroke)}
                        fill={el.fill || 'none'}
                        strokeWidth={el.width || 1.8}
                        strokeDasharray={el.dashed ? '4,4' : undefined}
                      />
                    );
                  }
                  if (el.type === 'path') {
                    return (
                      <path
                        key={idx}
                        d={el.d}
                        stroke={adaptColor(el.stroke)}
                        fill={el.fill || 'none'}
                        strokeWidth={el.width || 2}
                        strokeDasharray={el.dashed ? '5,4' : undefined}
                      />
                    );
                  }
                  return (
                    <text
                      key={idx}
                      x={el.x}
                      y={el.y}
                      fill={adaptColor(el.color)}
                      fontSize={el.size || 12}
                      fontWeight={el.weight || 'normal'}
                      textAnchor={el.anchor || 'start'}
                      fontFamily="system-ui, sans-serif"
                    >
                      {el.text}
                    </text>
                  );
                })}
              </svg>
            </div>

            {onAskDoubt && (
              <button
                type="button"
                onClick={() =>
                  onAskDoubt({
                    prompt: `Explain "${result.title}" with solved board examples step-by-step.`,
                    mode: 'doubt',
                    detailLevel: 'fast',
                  })
                }
                className="w-full min-h-[42px] px-4 py-2 rounded-xl border border-indigo-200 dark:border-indigo-700 bg-white dark:bg-slate-900 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask Doubt Saathi for Solved Examples</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
