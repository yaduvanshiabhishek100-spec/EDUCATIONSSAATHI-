import fs from 'node:fs';
import path from 'node:path';
import { renderFullDocumentHtml } from '../src/ssr/renderPublicRoute.tsx';
import type { AdSenseConfig } from '../src/types.ts';

const PRERENDER_ROUTES: string[] = [
  '/',
  '/features',
  '/classes',
  ...Array.from({ length: 12 }, (_, i) => `/class-${i + 1}`),
  '/notes',
  '/mcqs',
  '/quizzes',
  '/pyqs',
  '/competitive',
  '/samples',
  '/articles',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
  '/disclaimer',
  '/about-founder',
  '/login',
];

function readOptionalStoreAdSenseConfig(): AdSenseConfig | null {
  try {
    const storePath = path.resolve(process.cwd(), 'data', 'store.json');
    if (!fs.existsSync(storePath)) return null;
    const raw = fs.readFileSync(storePath, 'utf-8');
    const parsed = JSON.parse(raw) as { adsenseConfig?: AdSenseConfig };
    return parsed.adsenseConfig || null;
  } catch {
    return null;
  }
}

function main() {
  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error(`Cannot prerender: ${templatePath} not found. Run vite build first.`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const adsenseConfig = readOptionalStoreAdSenseConfig();

  for (const routePath of PRERENDER_ROUTES) {
    const renderedHtml = renderFullDocumentHtml({
      templateHtml,
      rawPathname: routePath,
      adsenseConfig,
    });

    const targetFile =
      routePath === '/'
        ? templatePath
        : path.join(distDir, routePath.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, renderedHtml, 'utf-8');
  }

  console.log(`Prerendered ${PRERENDER_ROUTES.length} routes into ${distDir}`);
}

main();
