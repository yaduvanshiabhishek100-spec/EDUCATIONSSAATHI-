import React from 'react';
import type { PublicPagePath } from '../lib/publicPagesSeo.ts';

interface PublicLegalFooterLinksProps {
  currentPath?: string;
  onNavigatePath?: (path: PublicPagePath) => void;
  className?: string;
}

const FOOTER_LINKS: Array<{ label: string; path: PublicPagePath }> = [
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Disclaimer', path: '/disclaimer' },
];

export const PublicLegalFooterLinks: React.FC<PublicLegalFooterLinksProps> = ({
  currentPath,
  onNavigatePath,
  className = '',
}) => {
  const normalizedCurrent = (currentPath || '').replace(/\/+$/, '') || '/';

  return (
    <nav
      aria-label="Legal and Public Information"
      className={`flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-xs ${className}`}
    >
      {FOOTER_LINKS.map((item, idx) => {
        const isActive = normalizedCurrent === item.path;
        return (
          <React.Fragment key={item.path}>
            {idx > 0 && (
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 select-none">
                |
              </span>
            )}
            <a
              href={item.path}
              onClick={(e) => {
                if (onNavigatePath && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onNavigatePath(item.path);
                }
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`px-1 py-0.5 rounded transition-colors ${
                isActive
                  ? 'font-bold text-indigo-600 dark:text-indigo-400 underline underline-offset-4'
                  : 'font-medium text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline underline-offset-4'
              }`}
            >
              {item.label}
            </a>
          </React.Fragment>
        );
      })}
    </nav>
  );
};
