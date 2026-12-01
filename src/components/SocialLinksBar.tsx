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
      label: 'WhatsApp',
      sub: 'Channel',
      href: OFFICIAL_SOCIAL_LINKS.whatsappChannel,
      icon: MessageCircle,
      pillClass:
        'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500/40',
      cardClass:
        'from-emerald-500 to-teal-600 shadow-emerald-500/15',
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
        'from-rose-600 to-red-600 shadow-rose-500/15',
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
        'from-fuchsia-600 via-pink-600 to-amber-500 shadow-pink-500/15',
    },
  ];

  if (variant === 'cards') {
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
              className={`px-3 py-1.5 rounded-xl bg-gradient-to-r ${item.cardClass} text-white shadow-sm hover:-translate-y-0.5 transition-all inline-flex items-center gap-2`}
            >
              <div className="w-6 h-6 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-bold">{item.label}</p>
                <p className="text-[10px] text-white/85">{item.sub}</p>
              </div>
              <ExternalLink className="w-3 h-3 shrink-0 opacity-85 ml-0.5" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border shadow-sm transition-all ${item.pillClass}`}
          >
            <Icon className="w-3 h-3 shrink-0" />
            <span>{item.label}</span>
          </a>
        );
      })}
    </div>
  );
};
