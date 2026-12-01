import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, ExternalLink, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { apiUrl } from '../lib/api.ts';
import { SocialLinksBar } from './SocialLinksBar.tsx';
import type { BoardName, ClassTheme, StudentAccount } from '../types.ts';

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
  student: StudentAccount;
  classTheme: ClassTheme;
  board: BoardName;
}

const SUPPORT_TOPICS = [
  'Doubt Saathi AI Help',
  'Chapter Notes & PYQ Request',
  'Direct UPI Payment / UTR Check',
  'Account / App Feedback',
];

export const SupportModal: React.FC<SupportModalProps> = ({
  open,
  onClose,
  student,
  classTheme,
  board,
}) => {
  const [category, setCategory] = useState(SUPPORT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketResult, setTicketResult] = useState<{
    ticketId: string;
    whatsappReady: boolean;
    connectPath: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const resp = await fetch(apiUrl('/api/support/ticket'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          studentName: student.name,
          classNum: classTheme.classNum,
          board,
          category,
          message: message.trim() || `Need assistance with ${category}.`,
        }),
      });
      if (!resp.ok) {
        setErrorMsg('Unable to submit support request right now. Please try again.');
        return;
      }
      const data = (await resp.json()) as {
        ticketId: string;
        whatsappReady: boolean;
        connectPath: string;
      };
      setTicketResult(data);
      setMessage('');
    } catch {
      setErrorMsg('Network error while connecting to support server.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setTicketResult(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 no-print">
      <div className="w-full max-w-md rounded-3xl border border-emerald-200 dark:border-emerald-800/70 bg-white dark:bg-slate-900 overflow-hidden shadow-xl">
        <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">WhatsApp Priority Support</h3>
              <p className="text-xs text-emerald-50">
                24/7 Student Help Desk · Private Encrypted Routing
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={resetAndClose}
              className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close support modal"
              className="p-1.5 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {ticketResult ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-slate-900 dark:text-slate-100">
                    Support Ticket Logged ({ticketResult.ticketId})
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ticketResult.whatsappReady
                      ? 'Your student profile & query are attached securely. Tap below to continue directly in WhatsApp.'
                      : 'Your request is saved in the Admin Support Inbox for immediate review.'}
                  </p>
                </div>
              </div>

              {ticketResult.whatsappReady && (
                <a
                  href={ticketResult.connectPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 flex items-center justify-center gap-2 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp Support Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Connecting as <span className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</span> · {classTheme.label} · {board}
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Select Support Topic
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {SUPPORT_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setCategory(topic)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer ${
                        category === topic
                          ? 'bg-emerald-600 text-white border-transparent'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Your Message (Hindi / English / Hinglish)
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Apni query, chapter request, ya payment UTR detail likhein..."
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{submitting ? 'Connecting Support...' : 'Connect via WhatsApp Support'}</span>
              </button>
            </form>
          )}

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Official Study Channels & Updates:
            </p>
            <SocialLinksBar variant="compact" />
          </div>
        </div>
      </div>
    </div>
  );
};
