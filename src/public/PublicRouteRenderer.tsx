import React from 'react';
import {
  isDedicatedPublicInfoPath,
  normalizePublicPathname,
  parseClassNumFromPathname,
  type PublicPagePath,
} from '../lib/publicPagesSeo.ts';
import { PublicChrome } from './PublicChrome.tsx';
import { PublicHomePage } from './PublicHomePage.tsx';
import {
  PublicClassesDirectoryPage,
  PublicSingleClassPage,
} from './PublicClassesPages.tsx';
import { PublicSamplesPage } from './PublicSamplesPage.tsx';
import { PublicArticlesPage } from './PublicArticlesPage.tsx';
import { PublicNotesPage } from './PublicNotesPage.tsx';
import { PublicMcqsAndQuizzesPage } from './PublicMcqsAndQuizzesPage.tsx';
import { PublicPyqsPage } from './PublicPyqsPage.tsx';
import { PublicCompetitivePage } from './PublicCompetitivePage.tsx';
import { PublicFeaturesPage } from './PublicFeaturesPage.tsx';
import { PublicLegalPages } from '../components/PublicLegalPages.tsx';
import { FounderAboutPage } from '../components/FounderAboutPage.tsx';
import type { AdSenseConfig } from '../types.ts';

interface PublicRouteRendererProps {
  pathname: string;
  screenThemeId?: string;
  darkMode?: boolean;
  onToggleDark?: () => void;
  onNavigatePath?: (path: PublicPagePath) => void;
  isAuthenticated?: boolean;
  onOpenDashboard?: () => void;
  adsenseConfig?: AdSenseConfig | null;
}

export const PublicRouteRenderer: React.FC<PublicRouteRendererProps> = ({
  pathname,
  screenThemeId,
  darkMode = false,
  onToggleDark,
  onNavigatePath,
  isAuthenticated = false,
  onOpenDashboard,
  adsenseConfig,
}) => {
  const norm = normalizePublicPathname(pathname);

  if (norm === '/about-founder') {
    return (
      <FounderAboutPage
        screenThemeId={screenThemeId}
        darkMode={darkMode}
        onToggleDark={onToggleDark}
        onNavigateHome={() => onNavigatePath?.('/')}
        onNavigatePath={onNavigatePath}
      />
    );
  }

  if (isDedicatedPublicInfoPath(norm)) {
    return (
      <PublicLegalPages
        pathname={norm}
        screenThemeId={screenThemeId}
        darkMode={darkMode}
        onToggleDark={onToggleDark}
        onNavigatePath={onNavigatePath || (() => {})}
      />
    );
  }

  const classNum = parseClassNumFromPathname(norm);

  return (
    <PublicChrome
      currentPath={norm}
      screenThemeId={screenThemeId}
      darkMode={darkMode}
      onToggleDark={onToggleDark}
      onNavigatePath={onNavigatePath}
      isAuthenticated={isAuthenticated}
      onOpenDashboard={onOpenDashboard}
      adsenseConfig={adsenseConfig}
    >
      {classNum !== null ? (
        <PublicSingleClassPage
          classNum={classNum}
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
        />
      ) : norm === '/classes' ? (
        <PublicClassesDirectoryPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
        />
      ) : norm === '/features' ? (
        <PublicFeaturesPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/notes' ? (
        <PublicNotesPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/mcqs' ? (
        <PublicMcqsAndQuizzesPage
          mode="mcqs"
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/quizzes' ? (
        <PublicMcqsAndQuizzesPage
          mode="quizzes"
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/pyqs' ? (
        <PublicPyqsPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/competitive' ? (
        <PublicCompetitivePage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      ) : norm === '/samples' ? (
        <PublicSamplesPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
        />
      ) : norm === '/articles' ? (
        <PublicArticlesPage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
        />
      ) : (
        <PublicHomePage
          screenThemeId={screenThemeId}
          onNavigatePath={onNavigatePath}
          adsenseConfig={adsenseConfig}
        />
      )}
    </PublicChrome>
  );
};
