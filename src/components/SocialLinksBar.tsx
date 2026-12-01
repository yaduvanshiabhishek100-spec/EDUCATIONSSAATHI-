import React from 'react';
import { ExternalLink, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { OFFICIAL_SOCIAL_LINKS } from '../lib/api.ts';

interface SocialLinksBarProps {
  variant?: 'compact' | 'cards';
  className?: string;
}

export const SocialLinksBar: React.FC<SocialLinksBarProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const items = [
    {
      id: 'whatsapp',
      label: 'WhatsApp Channel',
      sub: 'Daily Notes & Updates',
      href: OFFICIAL_SOCIAL_LINKS.whatsappChannel,
      icon: MessageCircle,
      pillClass:
        'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500/40',
      cardClass:
        'from-emerald-500 to-teal-600 shadow-emerald-500/20',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      sub: '@EDUCATIONSSAATHI',
      href: OFFICIAL_SOCIAL_LINKS.youtube,
      icon: Youtube,
      pillClass:
        'bg-rose-600 hover:bg-rose-700 text-white border-rose-500/40',
      cardClass:
        'from-rose-600 to-red-600 shadow-rose-500/20',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      sub: '@educationssaathi',
      href: OFFICIAL_SOCIAL_LINKS.instagram,
      icon: Instagram,
      pillClass:
        'bg-gradient-to-r from-fuchsia-600 via-pink-600 to-amber-500 hover:opacity-95 text-white border-pink-500/40',
      cardClass:
        'from-fuchsia-600 via-pink-600 to-amber-500 shadow-pink-500/20',
    },
  ];

  if (variant === 'cards') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-3 gap-3 ${className}`}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 rounded-2xl bg-gradient-to-r ${item.cardClass} text-white shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-between gap-3`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold truncate">{item.label}</p>
                  <p className="text-[11px] text-white/90 truncate">{item.sub}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 shrink-0 opacity-90" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border shadow-sm transition-all ${item.pillClass}`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span>{item.label}</span>
          </a>
        );
      })}
    </div>
  );
};
