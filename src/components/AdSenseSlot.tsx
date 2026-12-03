import React, { useEffect, useRef, useState } from 'react';
import type { AdSenseConfig } from '../types.ts';

export type AdSensePlacementKey =
  | 'header'
  | 'footer'
  | 'homepage'
  | 'notes'
  | 'mcq'
  | 'quiz'
  | 'pyq';

interface AdSenseSlotProps {
  placement: AdSensePlacementKey;
  adsenseConfig?: AdSenseConfig | null;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

const PUBLISHER_ID_REGEX = /^ca-pub-\d{10,20}$/;
const SLOT_ID_REGEX = /^\d{8,16}$/;

function getSlotAndFlag(
  config: AdSenseConfig,
  placement: AdSensePlacementKey
): { slotId: string; enabled: boolean } {
  switch (placement) {
    case 'header':
      return { slotId: config.slots.headerSlotId, enabled: config.placements.headerEnabled };
    case 'footer':
      return { slotId: config.slots.footerSlotId, enabled: config.placements.footerEnabled };
    case 'homepage':
      return { slotId: config.slots.homepageSlotId, enabled: config.placements.homepageEnabled };
    case 'notes':
      return { slotId: config.slots.notesSlotId, enabled: config.placements.notesEnabled };
    case 'mcq':
      return { slotId: config.slots.mcqSlotId, enabled: config.placements.mcqEnabled };
    case 'quiz':
      return { slotId: config.slots.quizSlotId, enabled: config.placements.quizEnabled };
    case 'pyq':
      return { slotId: config.slots.pyqSlotId, enabled: config.placements.pyqEnabled };
  }
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  placement,
  adsenseConfig,
  className = '',
}) => {
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const pushedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const publisherId = (adsenseConfig?.publisherId || '').trim().toLowerCase();
  const slotInfo = adsenseConfig ? getSlotAndFlag(adsenseConfig, placement) : { slotId: '', enabled: false };
  const cleanSlotId = (slotInfo.slotId || '').trim();
  const deviceAllowed = adsenseConfig
    ? isMobileViewport
      ? adsenseConfig.mobileAdsEnabled
      : adsenseConfig.desktopAdsEnabled
    : false;

  const isEligibleToRender = Boolean(
    adsenseConfig &&
      adsenseConfig.enabled &&
      adsenseConfig.approvalStatus === 'ready_approved' &&
      adsenseConfig.manualAdsEnabled &&
      slotInfo.enabled &&
      deviceAllowed &&
      PUBLISHER_ID_REGEX.test(publisherId) &&
      SLOT_ID_REGEX.test(cleanSlotId)
  );

  const adFormat = adsenseConfig
    ? isMobileViewport
      ? adsenseConfig.mobileAdFormat
      : adsenseConfig.desktopAdFormat
    : 'auto';

  useEffect(() => {
    if (!isEligibleToRender || typeof window === 'undefined') return;
    const renderKey = `${publisherId}:${cleanSlotId}:${placement}:${adFormat}`;
    if (pushedKeyRef.current === renderKey) return;
    pushedKeyRef.current = renderKey;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors before script hydration or when blocked by client
    }
  }, [isEligibleToRender, publisherId, cleanSlotId, placement, adFormat]);

  // Never render fake boxes, placeholders, or ads when OFF or before Google approval
  if (!isEligibleToRender) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-4 w-full max-w-full overflow-hidden flex flex-col items-center no-print ${className}`}
    >
      <ins
        key={`${publisherId}-${cleanSlotId}-${adFormat}`}
        className="adsbygoogle block w-full"
        data-ad-client={publisherId}
        data-ad-slot={cleanSlotId}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </aside>
  );
};
