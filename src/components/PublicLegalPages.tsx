import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  GraduationCap,
  HelpCircle,
  Lock,
  Mail,
  Moon,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { getScreenTheme } from '../data/screenThemes.ts';
import { apiUrl, safeJsonResponse } from '../lib/api.ts';
import {
  normalizePublicPathname,
  OFFICIAL_CONTACT_EMAIL,
  type PublicPagePath,
} from '../lib/publicPagesSeo.ts';
import { PublicLegalFooterLinks } from './PublicLegalFooterLinks.tsx';
import { SocialLinksBar } from './SocialLinksBar.tsx';

interface PublicLegalPagesProps {
  pathname: string;
  screenThemeId?: string;
  darkMode?: boolean;
  onToggleDark?: () => void;
  onNavigatePath: (path: PublicPagePath) => void;
}

interface ContactStatusResponse {
  emailServiceConfigured: boolean;
  provider: 'resend' | 'smtp' | 'none';
  recipientEmail: string;
  requiredConfig: string[];
}

interface ContactSubmitResponse {
  ok?: boolean;
  configured?: boolean;
  message?: string;
  error?: string;
  requiredConfig?: string[];
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const AboutUsView: React.FC<{
  accentGradient: string;
  onNavigatePath: (path: PublicPagePath) => void;
}> = ({ accentGradient, onNavigatePath }) => (
  <div className="space-y-6">
    <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${accentGradient} text-white shadow-xl space-y-3`}>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <GraduationCap className="w-6 h-6" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            About Us
          </h1>
        </div>
      </div>
      <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-3xl">
        EducationSaathi (EduPlay Premium) is an independent digital educational platform built to make structured, affordable, and bilingual study support accessible for students from Class 1 to Class 12.
      </p>
    </section>

    <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
      <div className="flex items-center gap-2.5">
        <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Platform Overview &amp; Classes 1–12 Resources
        </h2>
      </div>
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        EducationSaathi provides structured digital learning resources tailored for school students across Classes 1 through 12 in English, Hindi, and Hinglish. Our platform combines chapter-wise revision materials with interactive practice so students can revise concepts at their own pace from mobile, tablet, or desktop devices.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
        {[
          {
            title: 'Structured Study Notes',
            desc: 'Chapter-wise notes, key formulas, definitions, and concept summaries for Classes 1–12 across Science, Commerce, and Arts streams.',
          },
          {
            title: 'MCQs & Interactive Quizzes',
            desc: 'Chapter-level multiple-choice questions, timed practice quizzes, and instant self-evaluation feedback to strengthen exam readiness.',
          },
          {
            title: 'Previous Year Questions (PYQs)',
            desc: 'Important question banks and previous-year question patterns aligned with NCERT, CBSE, JAC, Bihar, UP, MP, Rajasthan, ICSE, and Maharashtra syllabi.',
          },
          {
            title: 'AI Doubt & Learning Tools',
            desc: 'Concept explanation assistants, interactive simulations, study planners, and low-data revision modes designed for everyday learners.',
          },
        ].map((card) => (
          <div
            key={card.title}
            className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 space-y-1.5"
          >
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">
              {card.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>

    <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="p-5 sm:p-6 rounded-3xl border border-emerald-200 dark:border-emerald-800/70 bg-gradient-to-br from-emerald-50 via-teal-50/70 to-sky-50 dark:from-emerald-950/35 dark:via-slate-900 dark:to-sky-950/30 shadow-sm space-y-2.5">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <h2 className="text-base sm:text-lg font-extrabold text-emerald-900 dark:text-emerald-200">
            Our Mission
          </h2>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          To help students across towns, villages, and cities study effectively through clear, affordable online notes, practice quizzes, and technology-assisted revision tools without language barriers.
        </p>
      </div>

      <div className="p-5 sm:p-6 rounded-3xl border border-indigo-200 dark:border-indigo-800/70 bg-gradient-to-br from-indigo-50 via-sky-50/70 to-violet-50 dark:from-indigo-950/35 dark:via-slate-900 dark:to-violet-950/30 shadow-sm space-y-2.5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <h2 className="text-base sm:text-lg font-extrabold text-indigo-900 dark:text-indigo-200">
            Our Vision
          </h2>
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          To make quality educational materials, structured self-practice, and digital exam preparation accessible to every Class 1–12 student regardless of location or financial background.
        </p>
      </div>
    </section>

    <section className="p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-4">
      <div className="flex items-center gap-2.5">
        <Award className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Founder &amp; Developer Profile
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Founder &amp; Developer
          </p>
          <p className="text-base font-extrabold text-slate-900 dark:text-slate-100">
            Abhishek Yadav
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Academic Background
          </p>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-relaxed">
            Class 10 (CBSE Board) — 465/500 (93%) marks. Currently pursuing the 3rd year of a Polytechnic Diploma.
          </p>
        </div>
      </div>
      <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        Abhishek Yadav created EducationSaathi / EduPlay Premium to organize syllabus-focused notes, chapter MCQs, practice quizzes, and previous-year questions into a unified web application tailored for Indian school students. You can also view the{' '}
        <a
          href="/about-founder"
          onClick={(e) => {
            e.preventDefault();
            onNavigatePath('/about-founder');
          }}
          className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Founder Profile page
        </a>{' '}
        or reach out via{' '}
        <a
          href={`mailto:${OFFICIAL_CONTACT_EMAIL}`}
          className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          {OFFICIAL_CONTACT_EMAIL}
        </a>
        .
      </p>
    </section>

    <section className="p-5 sm:p-6 rounded-3xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/20 space-y-2">
      <h2 className="text-base font-extrabold text-amber-900 dark:text-amber-200">
        Independent Educational Platform Notice
      </h2>
      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
        EducationSaathi / EduPlay Premium is an independent private educational platform created strictly for learning and exam practice. It is not affiliated with, endorsed by, sponsored by, or officially partnered with NCERT, CBSE, ICSE, any State Education Board, or any Government organization.
      </p>
    </section>
  </div>
);

const ContactUsView: React.FC<{
  accentGradient: string;
}> = ({ accentGradient }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [serviceStatus, setServiceStatus] = useState<ContactStatusResponse | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const resp = await fetch(apiUrl('/api/contact/status'));
        const parsed = await safeJsonResponse<ContactStatusResponse>(resp);
        if (active && parsed.ok && parsed.data) {
          setServiceStatus(parsed.data);
        }
      } catch {
        // Handle gracefully in UI on submit
      } finally {
        if (active) setStatusLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const cleanName = fullName.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2 || cleanName.length > 100) {
      setFormError('Please enter your Full Name (between 2 and 100 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError('Please enter a valid Email Address.');
      return;
    }
    if (cleanSubject.length < 3 || cleanSubject.length > 150) {
      setFormError('Please enter a Subject (at least 3 characters).');
      return;
    }
    if (cleanMessage.length < 10 || cleanMessage.length > 2500) {
      setFormError('Please enter a Message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch(apiUrl('/api/contact'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });
      const parsed = await safeJsonResponse<ContactSubmitResponse>(resp);
      if (parsed.ok && parsed.data?.ok) {
        setFormSuccess(
          parsed.data.message ||
            `Your message has been delivered to ${OFFICIAL_CONTACT_EMAIL}. Thank you for contacting EducationSaathi.`
        );
        setFullName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        const errMsg =
          parsed.data?.error ||
          parsed.errorText ||
          `Unable to submit the contact form right now. Please email ${OFFICIAL_CONTACT_EMAIL} directly.`;
        setFormError(errMsg);
      }
    } catch {
      setFormError(
        `Network error while sending your message. Please email ${OFFICIAL_CONTACT_EMAIL} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoPreFilledHref = `mailto:${OFFICIAL_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || 'EducationSaathi Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${fullName.trim() || ''}\nEmail: ${email.trim() || ''}\n\n${message.trim() || ''}`
  )}`;

  return (
    <div className="space-y-6">
      <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${accentGradient} text-white shadow-xl space-y-3`}>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
            <Mail className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
              EDUCATIONSSAATHI / EDUPLAY PREMIUM
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Contact Us
            </h1>
          </div>
        </div>
        <p className="text-sm sm:text-base text-white/95 leading-relaxed max-w-3xl">
          Have a question about Class 1–12 study materials, account access, payment verification, or website policies? Reach our team via official email or the contact form below.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <section className="lg:col-span-2 p-5 sm:p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-5 h-fit">
          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
              Official Contact Email
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              For student support, syllabus suggestions, privacy/deletion requests, copyright queries, or general inquiries, contact us directly at:
            </p>
          </div>

          <a
            href={`mailto:${OFFICIAL_CONTACT_EMAIL}`}
            className="flex items-center gap-3 p-4 rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/70 dark:bg-indigo-950/30 hover:bg-indigo-100/80 dark:hover:bg-indigo-950/50 transition-colors group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Email Support
              </p>
              <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100 break-all group-hover:underline">
                {OFFICIAL_CONTACT_EMAIL}
              </p>
            </div>
          </a>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <h3 className="font-extrabold text-slate-900 dark:text-slate-100">
              Helpful Details to Include
            </h3>
            <ul className="list-disc pl-4 space-y-1">
              <li>Your registered student email (if asking about an account or batch)</li>
              <li>Your Class (1–12), Education Board, or Subject name</li>
              <li>UTR reference number if inquiring about a manual UPI payment verification</li>
            </ul>
          </div>
        </section>

        <section className="lg:col-span-3 p-5 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-5">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100">
              Send Us a Message
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Messages submitted through this form are routed to{' '}
              <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                {OFFICIAL_CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          {!statusLoading && serviceStatus && !serviceStatus.emailServiceConfigured && (
            <div className="p-4 rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/35 text-xs text-amber-900 dark:text-amber-200 space-y-2">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div className="space-y-1">
                  <p className="font-bold">
                    Server Email Delivery Configuration Pending
                  </p>
                  <p className="leading-relaxed">
                    Automated form delivery is waiting for server mail credentials (
                    <code className="font-mono">RESEND_API_KEY</code> or{' '}
                    <code className="font-mono">SMTP_HOST</code>,{' '}
                    <code className="font-mono">SMTP_USER</code>, and{' '}
                    <code className="font-mono">SMTP_PASS</code>
                    ). Submitting will verify status live; meanwhile, you can also message us directly via email.
                  </p>
                </div>
              </div>
              <a
                href={mailtoPreFilledHref}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email {OFFICIAL_CONTACT_EMAIL} Directly</span>
              </a>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-full-name"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                >
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Subject <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                minLength={3}
                maxLength={150}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Class 10 Notes Inquiry / Payment Verification Help"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                minLength={10}
                maxLength={2500}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question or inquiry in detail (minimum 10 characters)..."
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {formError && (
              <div
                role="alert"
                className="p-3.5 rounded-2xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="font-semibold leading-relaxed">{formError}</p>
                  <a
                    href={mailtoPreFilledHref}
                    className="inline-flex items-center gap-1 font-bold underline"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open mail app for {OFFICIAL_CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>
            )}

            {formSuccess && (
              <div
                role="status"
                className="p-3.5 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-xs text-emerald-800 dark:text-emerald-200 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="font-semibold leading-relaxed">{formSuccess}</p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className={`px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r ${accentGradient} inline-flex items-center gap-2 shadow-md hover:opacity-95 cursor-pointer disabled:opacity-60`}
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending Message...' : 'Submit Message'}</span>
              </button>

              <a
                href={`mailto:${OFFICIAL_CONTACT_EMAIL}`}
                className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline"
              >
                Direct Email: {OFFICIAL_CONTACT_EMAIL}
              </a>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

const PrivacyPolicyView: React.FC<{ accentGradient: string }> = ({ accentGradient }) => (
  <div className="space-y-6">
    <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${accentGradient} text-white shadow-xl space-y-2.5`}>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <Lock className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM · LAST UPDATED: DECEMBER 2026
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Privacy Policy
          </h1>
        </div>
      </div>
      <p className="text-sm text-white/95 leading-relaxed max-w-3xl">
        This Privacy Policy explains how EducationSaathi collects, uses, protects, and stores information when you access educationssaathi.vercel.app.
      </p>
    </section>

    <article className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          1. Information Collection and Usage
        </h2>
        <p>
          When you visit public pages of EducationSaathi, standard technical request logs (such as browser type, device viewport, IP routing metadata, and requested URLs) may be processed by our hosting infrastructure to deliver pages reliably and protect against abuse. When you sign in or submit a form, we collect only the information required to provide educational features and support.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          2. Student Account Information
        </h2>
        <p>
          Student accounts use Firebase Google Authentication. When you sign in with Google, we receive your Google display name, email address, unique user identifier, and optional profile photo URL. Inside your workspace, we store your chosen student display name, Class (1–12), Education Board (such as CBSE, JAC, Bihar, ICSE, UP, MP, Rajasthan, or Maharashtra), Academic Stream (for Classes 11–12), language preference, completed chapters, quiz attempts, study coins/streaks, and manually submitted UPI payment verification references (UTR numbers and optional payment screenshots).
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          3. Cookies &amp; Browser Storage
        </h2>
        <p>
          EducationSaathi uses browser local storage, session storage, and authentication cookies/tokens to keep you signed in, remember your Class, Board, Language, screen theme, optional App PIN lock, bookmarks, and offline cached chapters. Essential authentication and preference storage is necessary for core website features.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          4. Google AdSense &amp; Third-Party Advertising
        </h2>
        <p>
          EducationSaathi integrates Google AdSense (Publisher ID: <code className="font-mono text-xs">ca-pub-7095445108398286</code>). Advertisements are controlled through administrative controls and are displayed only when enabled and eligible under Google AdSense policies. Third-party vendors, including Google, may use cookies and similar technologies to serve ads based on your prior visits to this website or other websites on the internet.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          5. Advertising Cookies &amp; Personalized Ads
        </h2>
        <p>
          Where applicable and permitted, Google&apos;s use of advertising cookies enables Google and its partners to serve relevant or personalized ads based on browsing activity. Users may opt out of personalized advertising at any time by visiting{' '}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Google Ads Settings
          </a>{' '}
          or learn more about third-party advertising opt-outs at{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            aboutads.info
          </a>
          . You can also manage or block cookies directly in your browser settings.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          6. Data Protection &amp; Security
        </h2>
        <p>
          We protect data in transit using HTTPS encryption, authenticate student accounts through Firebase Authentication, and restrict administrative actions behind server-side verification and Firestore Security Rules. For paid subscriptions or batches, payments are processed manually via Direct UPI—EducationSaathi never collects or stores bank passwords, credit/debit card numbers, CVV codes, or UPI PINs.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          7. Data Retention
        </h2>
        <p>
          Student profile data, learning progress, and payment verification logs are retained for as long as your account remains active or as needed to maintain paid batch access, resolve support requests, and enforce platform integrity. Local browser caches remain on your device until cleared by you or via sign-out.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          8. Third-Party Services
        </h2>
        <p>
          Our platform relies on trusted infrastructure and service providers, including Google Firebase (Authentication and Cloud Firestore), Vercel (web hosting), Google AdSense (advertising when enabled), AI API providers (when students actively submit study doubts), and optional external links to our official YouTube, Instagram, and WhatsApp channels. Each third-party service operates under its own privacy policy.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          9. Children&apos;s Privacy
        </h2>
        <p>
          EducationSaathi serves school students across Classes 1–12. Students under the age of 13 (or the applicable age of digital consent in their jurisdiction) should create accounts, sign in with Google, or submit inquiries only with parental or legal guardian consent and supervision. If a parent or guardian believes a child has provided personal information without supervision, please email{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>{' '}
          for review and removal.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          10. Your Rights
        </h2>
        <p>
          You have the right to view or update your Class, Board, Stream, and Display Name inside your profile, clear local browser storage, opt out of personalized ads, or request deletion of your stored student profile and support messages by contacting us.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          11. Policy Updates &amp; Contact Information
        </h2>
        <p>
          We may update this Privacy Policy periodically as platform features or legal/advertising requirements evolve. Any updates will be published on this page with an updated effective date. For any privacy questions or data deletion requests, contact us at{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </article>
  </div>
);

const TermsAndConditionsView: React.FC<{ accentGradient: string }> = ({ accentGradient }) => (
  <div className="space-y-6">
    <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${accentGradient} text-white shadow-xl space-y-2.5`}>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <Scale className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM · EFFECTIVE DECEMBER 2026
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Terms &amp; Conditions
          </h1>
        </div>
      </div>
      <p className="text-sm text-white/95 leading-relaxed max-w-3xl">
        Please read these Terms &amp; Conditions carefully before using the EducationSaathi website, educational tools, or paid courses.
      </p>
    </section>

    <article className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using EducationSaathi / EduPlay Premium (<code className="font-mono text-xs">educationssaathi.vercel.app</code>), you agree to comply with and be bound by these Terms &amp; Conditions and our Privacy Policy. If you do not agree with these terms, please discontinue using the platform.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          2. Student Account Responsibilities
        </h2>
        <p>
          Students signing in via Firebase Google Authentication are responsible for maintaining the security of their Google account, device, and optional App PIN. You agree to provide accurate profile information (such as your name, Class, and Board) and use the platform responsibly under parental guidance if you are a minor.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          3. Educational Content Usage
        </h2>
        <p>
          All Class 1–12 study notes, MCQs, practice quizzes, previous-year questions (PYQs), formula sheets, and AI tools are provided strictly for personal, non-commercial educational study and exam preparation.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          4. Copyright &amp; Intellectual Property
        </h2>
        <p>
          Original platform design, compiled study notes, question sets, interactive tools, graphics, and branding belong to EducationSaathi and its founder Abhishek Yadav, unless otherwise noted for general educational syllabus concepts. Copying, republishing, scraping, or commercially reselling platform content without prior written permission is strictly prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          5. Prohibited Activities
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Attempting unauthorized access to admin panels, server endpoints, or other user accounts.</li>
          <li>Submitting fabricated, duplicate, or fraudulent UTR transaction IDs or payment screenshots.</li>
          <li>Scraping, automated bulk harvesting, or distributing spam/abusive content inside study tools.</li>
          <li>Circumventing access controls, interfering with site availability, or tampering with advertising scripts.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          6. Paid Course &amp; Plan Access (Direct UPI)
        </h2>
        <p>
          Optional premium plans and paid subject/class batches on EducationSaathi are unlocked using our manual Direct UPI workflow. Students send the displayed fee to the verified merchant UPI ID and submit their valid 12-digit UTR / transaction reference (and optional screenshot) through the portal. Access is activated only after manual verification by our Admin team.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          7. Actual Payment &amp; Refund Policy
        </h2>
        <p>
          Because EducationSaathi provides digital educational content, notes, question banks, and batch materials that become immediately accessible once verified, <strong>we do not offer automatic or guaranteed refunds</strong> after a payment has been verified and access has been activated.
        </p>
        <p>
          If your payment is rejected during verification, if an accidental duplicate transaction occurred, or if a verified technical billing issue prevented access from unlocking, please write to{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>{' '}
          with your registered email and UTR reference number for manual review and resolution.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          8. Account Suspension
        </h2>
        <p>
          EducationSaathi reserves the right to temporarily restrict or permanently suspend any student account that violates these Terms, submits fraudulent payment details, abuses platform resources, or engages in harmful behavior.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          9. Third-Party Links &amp; Services
        </h2>
        <p>
          Our website includes links to external platforms (such as YouTube, Instagram, WhatsApp Channel, UPI apps, and third-party advertisements when enabled). EducationSaathi is not responsible for the content, availability, or policies of external websites.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          10. Limitation of Liability &amp; Contact
        </h2>
        <p>
          EducationSaathi is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. To the fullest extent permitted by law, EducationSaathi and its founder shall not be liable for any indirect, incidental, or consequential damages arising from platform downtime, third-party outages, or reliance on study materials. For questions regarding these Terms, email{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </article>
  </div>
);

const DisclaimerView: React.FC<{ accentGradient: string }> = ({ accentGradient }) => (
  <div className="space-y-6">
    <section className={`p-6 sm:p-8 rounded-3xl bg-gradient-to-r ${accentGradient} text-white shadow-xl space-y-2.5`}>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-amber-200">
            EDUCATIONSSAATHI / EDUPLAY PREMIUM
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Disclaimer
          </h1>
        </div>
      </div>
      <p className="text-sm text-white/95 leading-relaxed max-w-3xl">
        Important information regarding educational use, accuracy, syllabus references, and independent platform status on EducationSaathi.
      </p>
    </section>

    <article className="p-5 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          1. Educational Purpose Only
        </h2>
        <p>
          All content published on EducationSaathi / EduPlay Premium—including Class 1–12 notes, MCQs, practice quizzes, previous-year questions (PYQs), formula sheets, calculators, and AI doubt explanations—is provided solely for general educational reference, practice, and student self-study.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          2. Content Accuracy
        </h2>
        <p>
          While we take sincere care to keep study notes, answers, and explanations accurate and up to date, inadvertent typographical, syllabus, or computational errors may occasionally occur. AI-assisted answers generated inside Doubt Saathi AI may also contain inaccuracies; students should verify important academic facts with official school textbooks and teachers.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          3. No Guaranteed Examination Results
        </h2>
        <p>
          Using free or paid resources on EducationSaathi supports regular study and revision, but does not guarantee specific examination scores, board percentages, ranks, or academic outcomes. Final exam performance depends on each student&apos;s own preparation and official examination evaluation.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          4. Educational Board Information
        </h2>
        <p>
          Mentions of NCERT, CBSE, ICSE, JAC (Jharkhand Academic Council), Bihar Board (BSEB), UP Board, MP Board, Rajasthan Board, and Maharashtra Board are solely to help students identify syllabus alignment. Official notifications, date sheets, question paper blueprints, and official textbooks should always be confirmed directly on the respective board&apos;s official website.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          5. Independent Educational Platform Status
        </h2>
        <p>
          <strong>EducationSaathi / EduPlay Premium is an independent educational platform</strong> developed and maintained by Abhishek Yadav. It is <strong>not affiliated with, authorized by, endorsed by, or officially connected to any government entity, ministry, NCERT, CBSE, or state education board</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          6. Third-Party Links &amp; Advertisements
        </h2>
        <p>
          Our website may contain external links (including YouTube, Instagram, WhatsApp Channel, and third-party Google AdSense advertisements when active). EducationSaathi has no control over, and assumes no responsibility for, the content, accuracy, or privacy practices of any external sites or advertised products/services.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
          7. Copyright &amp; Limitation of Liability
        </h2>
        <p>
          If you believe any content on EducationSaathi requires correction or raises a copyright concern, please notify us immediately at{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>
          . Under no circumstances shall EducationSaathi or its founder be liable for any loss or damage resulting from reliance on information published on this platform.
        </p>
      </section>

      <section className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
        <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
        <p className="text-xs sm:text-sm">
          Questions or corrections? Write to us anytime at{' '}
          <a href={`mailto:${OFFICIAL_CONTACT_EMAIL}`} className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            {OFFICIAL_CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </article>
  </div>
);

export const PublicLegalPages: React.FC<PublicLegalPagesProps> = ({
  pathname,
  screenThemeId,
  darkMode = false,
  onToggleDark,
  onNavigatePath,
}) => {
  const screenTheme = getScreenTheme(screenThemeId);
  const normalizedPath = normalizePublicPathname(pathname);

  const navQuickLinks: Array<{ label: string; path: PublicPagePath; icon: React.ComponentType<{ className?: string }> }> = [
    { label: 'About', path: '/about', icon: BookOpen },
    { label: 'Contact', path: '/contact', icon: Mail },
    { label: 'Privacy', path: '/privacy-policy', icon: ShieldCheck },
    { label: 'Terms', path: '/terms-and-conditions', icon: FileText },
    { label: 'Disclaimer', path: '/disclaimer', icon: ShieldAlert },
  ];

  return (
    <div className={`min-h-screen ${screenTheme.appBg} text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors`}>
      <header className={`sticky top-0 z-40 border-b ${screenTheme.headerBg} backdrop-blur-md`}>
        <div className="max-w-5xl mx-auto px-3 sm:px-6 min-h-16 py-2 flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePath('/');
            }}
            className="text-left min-w-0 cursor-pointer"
          >
            <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-none">
              Educations Saathi
            </span>
            <span className="block text-[10px] sm:text-xs font-extrabold rainbow-text tracking-wide leading-tight mt-0.5">
              DEVELOPED BY: ABHISHEK YADAV
            </span>
          </a>

          <nav aria-label="Public Pages" className="hidden md:flex items-center gap-2">
            {navQuickLinks.map((item) => {
              const Icon = item.icon;
              const active = normalizedPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePath(item.path);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                    active
                      ? `bg-gradient-to-r ${screenTheme.accentGradient} text-white shadow-sm`
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onToggleDark && (
              <button
                type="button"
                onClick={onToggleDark}
                aria-label="Toggle Dark Mode"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigatePath('/');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${screenTheme.accentGradient} inline-flex items-center gap-1.5 shadow-sm hover:opacity-95 cursor-pointer`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl w-full mx-auto px-3 sm:px-6 py-7 sm:py-11 flex-1">
        {normalizedPath === '/about' && (
          <AboutUsView accentGradient={screenTheme.accentGradient} onNavigatePath={onNavigatePath} />
        )}
        {normalizedPath === '/contact' && (
          <ContactUsView accentGradient={screenTheme.accentGradient} />
        )}
        {normalizedPath === '/privacy-policy' && (
          <PrivacyPolicyView accentGradient={screenTheme.accentGradient} />
        )}
        {normalizedPath === '/terms-and-conditions' && (
          <TermsAndConditionsView accentGradient={screenTheme.accentGradient} />
        )}
        {normalizedPath === '/disclaimer' && (
          <DisclaimerView accentGradient={screenTheme.accentGradient} />
        )}
      </main>

      <footer className="max-w-5xl w-full mx-auto px-3 sm:px-6 py-7 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} EDUCATIONSSAATHI / EDUPLAY PREMIUM · Contact:{' '}
            <a
              href={`mailto:${OFFICIAL_CONTACT_EMAIL}`}
              className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              {OFFICIAL_CONTACT_EMAIL}
            </a>
          </p>
          <PublicLegalFooterLinks currentPath={normalizedPath} onNavigatePath={onNavigatePath} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/70">
          <span className="font-semibold text-slate-600 dark:text-slate-300">Official Channels:</span>
          <SocialLinksBar variant="compact" />
        </div>
      </footer>
    </div>
  );
};
