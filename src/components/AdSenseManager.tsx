import React, { useEffect } from 'react';
import type { AdSenseConfig } from '../types.ts';

interface AdSenseManagerProps {
  config?: AdSenseConfig | null;
}

const PUBLISHER_ID_REGEX = /^ca-pub-\d{10,20}$/;

export const AdSenseManager: React.FC<AdSenseManagerProps> = ({ config }) => {
  useEffect(() => {
    if (typeof document === 'undefined' || !config) return;

    const cleanPubId = (config.publisherId || '').trim().toLowerCase();
    const isPubValid = PUBLISHER_ID_REGEX.test(cleanPubId);

    // Sync passive ownership verification meta tag with Admin-provided Publisher ID
    let meta = document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]');
    if (isPubValid) {
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'google-adsense-account';
        document.head.appendChild(meta);
      }
      if (meta.content !== cleanPubId) {
        meta.content = cleanPubId;
      }
    }

    const shouldLoadAdSenseScript =
      Boolean(config.enabled) &&
      config.approvalStatus === 'ready_approved' &&
      isPubValid &&
      (Boolean(config.autoAdsEnabled) || Boolean(config.manualAdsEnabled));

    const existingScripts = Array.from(
      document.querySelectorAll<HTMLScriptElement>('script[data-adsense-managed="true"], script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
    );

    if (!shouldLoadAdSenseScript) {
      // Remove dynamically managed script when Master is OFF or site is awaiting approval
      existingScripts.forEach((scriptEl) => {
        if (scriptEl.parentNode) {
          scriptEl.parentNode.removeChild(scriptEl);
        }
      });
      return;
    }

    // Prevent duplicate script loading and swap cleanly if Publisher ID changed
    const alreadyLoadedSameClient = existingScripts.some(
      (s) => s.getAttribute('data-adsense-client') === cleanPubId || s.src.includes(`client=${cleanPubId}`)
    );
    if (alreadyLoadedSameClient) {
      // Remove any stray duplicates beyond the first
      let keptFirst = false;
      existingScripts.forEach((s) => {
        const matches = s.getAttribute('data-adsense-client') === cleanPubId || s.src.includes(`client=${cleanPubId}`);
        if (matches && !keptFirst) {
          keptFirst = true;
        } else if (s.parentNode) {
          s.parentNode.removeChild(s);
        }
      });
      return;
    }

    existingScripts.forEach((s) => {
      if (s.parentNode) s.parentNode.removeChild(s);
    });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(cleanPubId)}`;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-adsense-managed', 'true');
    script.setAttribute('data-adsense-client', cleanPubId);
    document.head.appendChild(script);
  }, [
    config?.enabled,
    config?.approvalStatus,
    config?.publisherId,
    config?.autoAdsEnabled,
    config?.manualAdsEnabled,
  ]);

  return null;
};
