import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  Download,
  ImagePlus,
  Loader2,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  Send,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { getSubjectsForClass } from '../data/curriculum.ts';
import { stripRawMarkdownSigns } from '../data/aiBrainKnowledge.ts';
import { apiUrl } from '../lib/api.ts';
import type { AcademicStream, BoardName, ChatMessage, ClassTheme, DoubtAutoQuery, FeatureControlConfig, LanguageMode } from '../types.ts';

interface DoubtSaathiViewProps {
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  classTheme: ClassTheme;
  board: BoardName;
  stream?: AcademicStream;
  lowDataMode?: boolean;
  onSaveBookmark: (title: string, content: string) => void;
  onEarnCoins: (amount: number) => void;
  featureControls?: FeatureControlConfig;
  isPremium?: boolean;
  onGoPremium?: () => void;
  onBack?: () => void;
  autoQuery?: DoubtAutoQuery | null;
}

interface GeneratedMcq {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function renderInlineFormatted(text: string): React.ReactNode[] {
  const cleaned = stripRawMarkdownSigns(text);
  // Highlight clean "Label:" prefix cleanly without needing raw markdown stars
  const colonIdx = cleaned.indexOf(':');
  if (colonIdx > 1 && colonIdx <= 42 && !/^https?$/i.test(cleaned.slice(0, colonIdx))) {
    const label = cleaned.slice(0, colonIdx + 1);
    const rest = cleaned.slice(colonIdx + 1);
    return [
      <strong key="lbl" className="font-bold">
        {label}
      </strong>,
      <React.Fragment key="rest">{rest}</React.Fragment>,
    ];
  }
  return [<React.Fragment key="plain">{cleaned}</React.Fragment>];
}

const FormattedChatText: React.FC<{ text: string }> = ({ text }) => {
  const cleanedFull = stripRawMarkdownSigns(text);
  const lines = cleanedFull.split('\n');

  return (
    <div className="space-y-2.5 text-sm sm:text-base font-medium leading-relaxed">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        const bulletMatch = line.match(/^[•]\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span aria-hidden="true" className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
              <span>{renderInlineFormatted(bulletMatch[1])}</span>
            </div>
          );
        }

        const numMatch = line.match(/^(\d+[.)])\s+(.+)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="font-semibold tabular-nums shrink-0">{numMatch[1]}</span>
              <span>{renderInlineFormatted(numMatch[2])}</span>
            </div>
          );
        }

        if (line.endsWith(':') && line.length < 85) {
          return (
            <h4 key={idx} className="text-sm font-bold pt-1">
              {line}
            </h4>
          );
        }

        return <p key={idx}>{renderInlineFormatted(line)}</p>;
      })}
    </div>
  );
};

export const DoubtSaathiView: React.FC<DoubtSaathiViewProps> = ({
  language,
  onChangeLanguage,
  classTheme,
  board,
  stream = 'Science',
  lowDataMode = false,
  onSaveBookmark,
  onEarnCoins,
  featureControls,
  onBack,
  autoQuery,
}) => {
  const aiModeState = featureControls?.modules.doubtAi || 'enabled';
  const aiControls = featureControls?.aiControls || {
    allowImageUpload: true,
    allowVoiceInput: true,
    allowLongNotes: true,
    maxMcqQuestions: 15,
  };
  const subjects = getSubjectsForClass(classTheme.classNum, stream);
  const [mode, setMode] = useState<'doubt' | 'notes' | 'mcq' | 'study_plan'>('doubt');
  const [detailLevel, setDetailLevel] = useState<'fast' | 'long' | 'ultra'>('fast');
  const [aiProvider, setAiProvider] = useState<'auto' | 'gemini' | 'openrouter'>('auto');
  const [questionCount, setQuestionCount] = useState<number>(Math.min(10, aiControls.maxMcqQuestions));
  const [subject, setSubject] = useState<string>(subjects[0] || 'Science');
  const [prompt, setPrompt] = useState('');
  const [lastElapsedMs, setLastElapsedMs] = useState<number | null>(null);
  const [isChatFullScreen, setIsChatFullScreen] = useState<boolean>(false);

  useEffect(() => {
    if (subjects.length > 0 && !subjects.includes(subject)) {
      setSubject(subjects[0]);
    }
  }, [classTheme.classNum, subjects, subject]);

  useEffect(() => {
    if (!aiControls.allowLongNotes && detailLevel === 'ultra') {
      setDetailLevel('fast');
    }
  }, [aiControls.allowLongNotes, detailLevel]);

  useEffect(() => {
    if (questionCount > aiControls.maxMcqQuestions) {
      setQuestionCount(aiControls.maxMcqQuestions);
    }
  }, [aiControls.maxMcqQuestions, questionCount]);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [providerLabel, setProviderLabel] = useState<string>('100% Free · 1-Sec Instant AI');
  const [emblemError, setEmblemError] = useState(false);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      text:
        language === 'hi'
          ? `नमस्ते! मैं आपका Doubt Saathi हूँ। कक्षा ${classTheme.classNum} (${board}) के किसी भी विषय पर विस्तृत लॉन्ग नोट्स, उदाहरणों सहित हल, या 10–15 प्रश्न पाने के लिए अपना सवाल लिखें, बोलें या फोटो लगाएं।`
          : `Namaste! I am Doubt Saathi, your Class ${classTheme.classNum} (${board}) tutor. Ask any question for in-depth long notes with solved examples, deep step-by-step explanations, or 10–15 board-level practice questions.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  // Interactive generated MCQs state
  const [generatedMcqs, setGeneratedMcqs] = useState<{
    topic: string;
    questions: GeneratedMcq[];
  } | null>(null);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2_000_000) {
      setMessages((prev) => [
        ...prev,
        {
          id: `warn-${Date.now()}`,
          role: 'assistant',
          text: 'Please choose an image smaller than 2 MB (PNG, JPG, or WebP).',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleVoiceInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setPrompt((prev) => prev || 'Explain Ohm’s Law with an example');
      return;
    }
    if (listening) {
      setListening(false);
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      rec.interimResults = false;
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setPrompt((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      setListening(true);
      rec.start();
    } catch {
      setListening(false);
    }
  };

  const executeQuery = async (override?: {
    promptText: string;
    modeOverride?: 'doubt' | 'notes' | 'mcq' | 'study_plan';
    detailOverride?: 'fast' | 'long' | 'ultra';
    imgOverride?: string | null;
  }) => {
    const activePrompt = (override?.promptText ?? prompt).trim();
    const activeImage = override ? override.imgOverride ?? null : imageDataUrl;
    const activeMode = override?.modeOverride ?? mode;
    const activeDetail = override?.detailOverride ?? detailLevel;

    if (!activePrompt && !activeImage) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: activePrompt || 'Solve the attached question image step by step.',
      imagePreview: activeImage || undefined,
      mode: activeMode,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const assistantMsgId = `a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const t0 = performance.now();

    setMessages((prev) => [...prev, userMsg]);
    if (!override) {
      setPrompt('');
      setImageDataUrl(null);
    }
    setLoading(true);
    setLastElapsedMs(null);

    const wantsMcqJson =
      activeMode === 'mcq' ||
      /(^|\s)(mcq|mcqs|quiz|objective|objective questions|बहुविकल्पीय|क्विज़)(\s|$|[.,!?])/i.test(activePrompt);

    try {
      if (wantsMcqJson) {
        const resp = await fetch(apiUrl('/api/ai/chat'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: activeMode,
            language,
            classNum: classTheme.classNum,
            board,
            subject,
            prompt: activePrompt,
            imageDataUrl: activeImage,
            detailLevel: activeDetail,
            questionCount,
            aiProvider,
          }),
        });
        const data = (await resp.json()) as {
          reply?: string;
          provider?: string;
          resolvedMode?: string;
          elapsedMs?: number;
          error?: string;
        };
        if (data.provider) setProviderLabel(data.provider);
        setLastElapsedMs(Math.round(data.elapsedMs ?? (performance.now() - t0)));

        if (!resp.ok || data.error) {
          setMessages((prev) => [
            ...prev,
            {
              id: `err-${Date.now()}`,
              role: 'assistant',
              text: data.error || 'Could not reach the AI service right now. Please try again.',
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            },
          ]);
          return;
        }

        const effectiveMode = data.resolvedMode || activeMode;
        let replyText = data.reply || 'Could not process the question right now.';
        if (effectiveMode === 'mcq') {
          try {
            const jsonMatch = replyText.match(/\{[\s\S]*\}/);
            const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : replyText) as {
              topic: string;
              questions: GeneratedMcq[];
            };
            if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
              setGeneratedMcqs(parsed);
              setMcqAnswers({});
              setMode('mcq');
              replyText = `Generated ${parsed.questions.length} interactive MCQs for "${parsed.topic}". Practice them in the quiz panel above!`;
            }
          } catch {
            // Keep as regular message if JSON parse fails
          }
        }

        setMessages((prev) => [
          ...prev,
          {
            id: assistantMsgId,
            role: 'assistant',
            text: stripRawMarkdownSigns(replyText),
            mode: effectiveMode,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        onEarnCoins(5);
        return;
      }

      // Ultra-fast SSE Streaming path (/api/ai/stream)
      const resp = await fetch(apiUrl('/api/ai/stream'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: activeMode,
          language,
          classNum: classTheme.classNum,
          board,
          subject,
          prompt: activePrompt,
          imageDataUrl: activeImage,
          detailLevel: activeDetail,
          questionCount,
          aiProvider,
        }),
      });

      if (!resp.ok || !resp.body) {
        const errPayload = (await resp.json().catch(() => ({}))) as { error?: string };
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: errPayload.error || 'Could not reach Doubt Saathi right now. Please try again.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        return;
      }

      // Insert live streaming placeholder bubble
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: 'assistant',
          text: '',
          mode: activeMode,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = '';
      let assembled = '';
      let streamError: string | null = null;

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split('\n\n');
        sseBuffer = events.pop() || '';

        for (const ev of events) {
          const line = ev.split('\n').find((l) => l.startsWith('data:'));
          if (!line) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;
          try {
            const parsed = JSON.parse(jsonStr) as {
              chunk?: string;
              done?: boolean;
              finalText?: string;
              provider?: string;
              resolvedMode?: string;
              elapsedMs?: number;
              error?: string;
            };
            if (parsed.error) {
              streamError = parsed.error;
              continue;
            }
            if (parsed.chunk) {
              assembled += parsed.chunk;
              const liveClean = stripRawMarkdownSigns(assembled);
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantMsgId ? { ...m, text: liveClean } : m))
              );
            }
            if (parsed.done) {
              if (parsed.provider) setProviderLabel(parsed.provider);
              const finalText = stripRawMarkdownSigns(parsed.finalText || assembled);
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantMsgId
                    ? { ...m, text: finalText, mode: parsed.resolvedMode || m.mode }
                    : m
                )
              );
              setLastElapsedMs(Math.round(parsed.elapsedMs ?? (performance.now() - t0)));
            }
          } catch {
            // Ignore partial JSON frames
          }
        }
      }

      if (streamError) {
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantMsgId ? { ...m, text: streamError! } : m))
        );
        return;
      }

      onEarnCoins(5);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Connection issue while reaching Doubt Saathi. Please check your network and try again.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const lastHandledNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (autoQuery && autoQuery.nonce !== lastHandledNonceRef.current) {
      lastHandledNonceRef.current = autoQuery.nonce;
      const nextMode = autoQuery.mode || 'doubt';
      const nextDetail = autoQuery.detailLevel || (nextMode === 'notes' ? 'long' : 'fast');
      setMode(nextMode);
      setDetailLevel(nextDetail);
      setPrompt('');
      void executeQuery({
        promptText: autoQuery.prompt,
        modeOverride: nextMode,
        detailOverride: nextDetail,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoQuery]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await executeQuery();
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(stripRawMarkdownSigns(text));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDownloadNotes = (text: string) => {
    const blob = new Blob([stripRawMarkdownSigns(text)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `DoubtSaathi-Class${classTheme.classNum}-${subject.replace(/\s+/g, '')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const samplePrompts =
    classTheme.classNum >= 11 && stream === 'Commerce'
      ? [
          'Partnership Goodwill & Reconstitution Journal Entries ke long notes aur numericals do',
          'Henry Fayol 14 Principles of Management explain karo Hindi aur English mein',
          'Law of Demand & Price Elasticity ke formulas aur graph explain karo',
          'Class 12 Accountancy & Business Studies par 12 board MCQs banao',
        ]
      : classTheme.classNum >= 11 && stream === 'Arts'
      ? [
          'Harappan Civilization (Bricks, Beads and Bones) ke detailed notes do',
          'Fundamental Rights (Articles 14–32) aur Constitution ke main points samjhao',
          'Human Geography: Nature and Scope ke notes aur 10 important questions do',
          'Class 12 History & Political Science par 12 board MCQs banao',
        ]
      : [
          'Light: Reflection & Refraction ke long notes aur 3 solved examples do',
          'Quadratic Equations full notes formulas aur 10 important questions ke saath do',
          'Explain Ohm’s Law deeply with derivations, numericals & practice questions',
          'Chemical Reactions & Equations par 12 board MCQs banao',
        ];

  if (aiModeState === 'disabled') {
    return (
      <div className="max-w-xl mx-auto p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Doubt Saathi AI Temporarily Paused
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The Admin has temporarily disabled Doubt Saathi AI from the Feature Control Center.
        </p>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        )}
      </div>
    );
  }

  const allowedQuestionCounts = [5, 10, 12, 15, 20].filter((c) => c <= aiControls.maxMcqQuestions);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Config & History Sidebar */}
      <aside className="lg:col-span-4 space-y-5">
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          )}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 shrink-0 bg-indigo-950 flex items-center justify-center">
              {!emblemError && !lowDataMode ? (
                <img
                  src="/src/assets/images/doubt_saathi_emblem_1795928661630.jpg"
                  alt="Doubt Saathi AI Emblem"
                  referrerPolicy="no-referrer"
                  onError={() => setEmblemError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Sparkles className="w-6 h-6 text-amber-400" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Doubt Saathi AI
                </h2>
                <span className="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                  FREE · 1s FAST
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {providerLabel} · {classTheme.label} · {board}
              </p>
            </div>
          </div>

          {/* Mode Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              AI Tutor Mode
            </label>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {[
                { id: 'doubt', label: 'Doubt Solver' },
                { id: 'notes', label: 'Notes Maker' },
                { id: 'mcq', label: 'MCQ Creator' },
                { id: 'study_plan', label: 'Study Plan' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as typeof mode)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === m.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Picker */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Subject Context
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          {/* Answer Speed & Depth Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Speed & Answer Depth (100% Free)
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {[
                { id: 'fast', label: '⚡ 1-Sec Fast' },
                { id: 'long', label: 'Long Notes' },
                { id: 'ultra', label: 'Master Ultra', hidden: !aiControls.allowLongNotes },
              ]
                .filter((d) => !d.hidden)
                .map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setDetailLevel(d.id as 'fast' | 'long' | 'ultra')}
                    className={`px-2 py-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      detailLevel === d.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
            </div>
          </div>

          {/* AI Engine Selector (Uses Google AI Studio Secrets for Gemini & OpenRouter) */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              AI Engine (Gemini + OpenRouter)
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {[
                { id: 'auto', label: 'Auto (Both)' },
                { id: 'gemini', label: 'Gemini AI' },
                { id: 'openrouter', label: 'OpenRouter' },
              ].map((eng) => (
                <button
                  key={eng.id}
                  type="button"
                  onClick={() => setAiProvider(eng.id as 'auto' | 'gemini' | 'openrouter')}
                  className={`px-2 py-2 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                    aiProvider === eng.id
                      ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {eng.label}
                </button>
              ))}
            </div>
          </div>

          {/* MCQ Question Count Selector */}
          {mode === 'mcq' && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Number of Questions (Max {aiControls.maxMcqQuestions})
              </label>
              <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {(allowedQuestionCounts.length > 0 ? allowedQuestionCounts.slice(0, 3) : [aiControls.maxMcqQuestions]).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      questionCount === cnt
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Language Mode */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
              Answer Language
            </label>
            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              {[
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिन्दी' },
                { id: 'hinglish', label: 'Hinglish' },
              ].map((lang) => (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onChangeLanguage(lang.id as LanguageMode)}
                  className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    language === lang.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Prompts */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Try Sample Prompts
            </p>
            <div className="space-y-1.5">
              {samplePrompts.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setPrompt(sp)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat & Interactive Output Workspace */}
      <div
        className={
          isChatFullScreen
            ? 'fixed inset-0 z-50 bg-white dark:bg-slate-900 flex flex-col overflow-hidden'
            : 'lg:col-span-8 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden'
        }
      >
        {/* Workspace Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100">
                {mode === 'doubt' && 'Instant 1-Second Step-by-Step Doubt Solver'}
                {mode === 'notes' && 'AI Chapter Notes & Key Questions Generator'}
                {mode === 'mcq' && 'AI Interactive MCQ & Quiz Creator'}
                {mode === 'study_plan' && 'Personalized Study Plan Builder'}
              </h3>
              {lastElapsedMs !== null && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold tabular-nums">
                  <Zap className="w-3 h-3" />
                  <span>{(lastElapsedMs / 1000).toFixed(2)}s</span>
                </span>
              )}
            </div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {subject} · Class {classTheme.classNum} · {board} · Unlimited Free Access
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsChatFullScreen((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                isChatFullScreen
                  ? 'border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                  : `${classTheme.accentBg} text-white`
              }`}
            >
              {isChatFullScreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isChatFullScreen ? 'Exit Full Screen' : 'Full Screen'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMessages(messages.slice(0, 1));
                setGeneratedMcqs(null);
              }}
              className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Chat</span>
            </button>
          </div>
        </div>

        {/* Interactive MCQ Runner if MCQ Creator returned structured questions */}
        {generatedMcqs && mode === 'mcq' && (
          <div
            className={`p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-4 overflow-y-auto ${
              isChatFullScreen ? 'flex-1' : 'max-h-[540px]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Interactive Practice Set: {generatedMcqs.topic} ({generatedMcqs.questions.length} Qs)
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Score:{' '}
                  {
                    generatedMcqs.questions.filter(
                      (q, idx) => mcqAnswers[idx] !== undefined && mcqAnswers[idx] === q.correctIndex
                    ).length
                  }{' '}
                  / {Object.keys(mcqAnswers).length} answered
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGeneratedMcqs(null)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 cursor-pointer"
              >
                Close Quiz
              </button>
            </div>
            <div className="space-y-4">
              {generatedMcqs.questions.map((q, qi) => {
                const picked = mcqAnswers[qi];
                const answered = picked !== undefined;
                return (
                  <div key={qi} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {qi + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oi) => {
                        const isCorrect = oi === q.correctIndex;
                        const isPicked = picked === oi;
                        let style = 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                        if (answered) {
                          if (isCorrect) style = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300';
                          else if (isPicked) style = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300';
                        }
                        return (
                          <button
                            key={oi}
                            type="button"
                            disabled={answered}
                            onClick={() => setMcqAnswers((prev) => ({ ...prev, [qi]: oi }))}
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">
                        Explanation: {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Messages Feed */}
        <div
          className={`p-5 sm:p-6 space-y-5 overflow-y-auto ${
            isChatFullScreen ? 'flex-1' : 'max-h-[720px]'
          }`}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-5 py-4 ${
                  msg.role === 'user'
                    ? `${classTheme.accentClass} text-white text-sm leading-relaxed whitespace-pre-wrap`
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                }`}
              >
                {msg.imagePreview && (
                  <img
                    src={msg.imagePreview}
                    alt="Uploaded question"
                    referrerPolicy="no-referrer"
                    className="max-h-48 rounded-xl mb-3 object-contain bg-white"
                  />
                )}
                {msg.role === 'assistant' ? <FormattedChatText text={msg.text} /> : msg.text}
              </div>

              <div className="mt-1.5 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span className="tabular-nums">{msg.timestamp}</span>
                {msg.role === 'assistant' && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSaveBookmark(`Doubt Saathi · ${subject}`, stripRawMarkdownSigns(msg.text))}
                      className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadNotes(msg.text)}
                      className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .txt</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Doubt Saathi is writing comprehensive long notes, examples & questions...</span>
            </div>
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 space-y-3"
        >
          {imageDataUrl && (
            <div className="flex items-center gap-3 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 w-fit">
              <img
                src={imageDataUrl}
                alt="Question preview"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-lg object-cover"
              />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Question photo attached
              </span>
              <button
                type="button"
                onClick={() => setImageDataUrl(null)}
                className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                aria-label="Remove attached photo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex flex-wrap sm:flex-nowrap items-end gap-2">
            {aiControls.allowImageUpload && (
              <>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Upload question photo"
                  className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ImagePlus className="w-5 h-5" />
                </button>
              </>
            )}

            {aiControls.allowVoiceInput && (
              <button
                type="button"
                onClick={toggleVoiceInput}
                title="Voice input"
                className={`min-h-[44px] min-w-[44px] rounded-xl border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  listening
                    ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-600'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
            )}

            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void handleSubmit();
                }
              }}
              placeholder={
                mode === 'notes'
                  ? 'Enter chapter or topic name for smart notes...'
                  : mode === 'mcq'
                  ? 'Enter topic name to generate board-level MCQs...'
                  : 'Type your question in English, Hindi, or Hinglish...'
              }
              className="flex-1 min-w-[140px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            <button
              type="submit"
              disabled={loading || (!prompt.trim() && !imageDataUrl)}
              className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold text-white flex items-center gap-2 shrink-0 disabled:opacity-50 cursor-pointer ${classTheme.accentBg}`}
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
