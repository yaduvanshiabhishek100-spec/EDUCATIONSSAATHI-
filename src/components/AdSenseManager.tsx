import React, { useEffect } from 'react';
import type { AdSenseConfig } from '../types.ts';

interface AdSenseManagerProps {
  config?: AdSenseConfig | null;
  isPrivate?: boolean;
}

const PUBLISHER_ID_REGEX = /^ca-pub-\d{10,20}$/;
const DEFAULT_PUBLISHER_ID = 'ca-pub-7095445108398286';

export const AdSenseManager: React.FC<AdSenseManagerProps> = ({ config, isPrivate = false }) => {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    const rawPubId = (config?.publisherId || DEFAULT_PUBLISHER_ID).trim().toLowerCase();
    const cleanPubId = PUBLISHER_ID_REGEX.test(rawPubId) ? rawPubId : DEFAULT_PUBLISHER_ID;

    // Sync passive ownership verification meta tag
    let meta = document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'google-adsense-account';
      document.head.appendChild(meta);
    }
    if (meta.content !== cleanPubId) {
      meta.content = cleanPubId;
    }

    const existingScripts = Array.from(
      document.querySelectorAll<HTMLScriptElement>(
        'script[data-adsense-managed="true"], script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
      )
    );

    if (isPrivate) {
      existingScripts.forEach((scriptEl) => {
        if (scriptEl.parentNode) {
          scriptEl.parentNode.removeChild(scriptEl);
        }
      });
      return;
    }

    // Ensure the AdSense verification / Auto Ads script appears ONLY ONCE in <head> on public pages
    let keptFirst = false;
    existingScripts.forEach((s) => {
      const matches =
        s.getAttribute('data-adsense-client') === cleanPubId || s.src.includes(`client=${cleanPubId}`);
      if (matches && !keptFirst && s.parentNode === document.head) {
        keptFirst = true;
      } else if (s.parentNode) {
        s.parentNode.removeChild(s);
      }
    });

    if (!keptFirst) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cleanPubId)}`;
      script.crossOrigin = 'anonymous';
      script.setAttribute('data-adsense-managed', 'true');
      script.setAttribute('data-adsense-client', cleanPubId);
      document.head.appendChild(script);
    }
  }, [
    isPrivate,
    config?.publisherId,
  ]);

  return null;
};
