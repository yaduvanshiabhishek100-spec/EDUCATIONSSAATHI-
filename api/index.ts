import type { Request, Response } from 'express';
import { createApiApp } from '../server.ts';

const app = createApiApp();

export default function handler(req: Request, res: Response) {
  try {
    const rawUrl = req.url || '/';
    const parsed = new URL(rawUrl, 'http://localhost');
    const routeParam = parsed.searchParams.get('route') || parsed.searchParams.get('__path');
    if (routeParam) {
      parsed.searchParams.delete('route');
      parsed.searchParams.delete('__path');
      const passthroughRoots = ['/ads.txt', '/ads.txt/', '/Ads.txt', '/.well-known/ads.txt', '/robots.txt', '/sitemap.xml'];
      const normalized = passthroughRoots.includes(routeParam)
        ? routeParam
        : routeParam.startsWith('/api/')
        ? routeParam
        : `/api/${routeParam.replace(/^\/+/, '')}`;
      const extraQs = parsed.searchParams.toString();
      req.url = extraQs
        ? `${normalized}${normalized.includes('?') ? '&' : '?'}${extraQs}`
        : normalized;
    }
    const anyReq = req as Request & { _body?: boolean };
    if (anyReq.body && typeof anyReq.body === 'object' && !Buffer.isBuffer(anyReq.body)) {
      anyReq._body = true;
    }
  } catch {
    // Keep original req.url if URL parsing fails
  }
  return app(req, res);
}
