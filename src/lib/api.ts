export const OFFICIAL_SOCIAL_LINKS = {
  whatsappChannel: 'https://whatsapp.com/channel/0029VbE12UD8kyyIEaWAoV2n',
  youtube: 'https://www.youtube.com/@EDUCATIONSSAATHI',
  instagram: 'https://www.instagram.com/educationssaathi?utm_source=qr&hvrq=MW1oYTE2dm5zdHU3Ng==',
} as const;

const RAW_API_BASE = (
  ((import.meta as unknown as { env?: Record<string, string | undefined> })?.env?.VITE_API_BASE_URL || '')
)
  .trim()
  .replace(/\/+$/, '');

export function apiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (RAW_API_BASE) {
    return `${RAW_API_BASE}${cleanPath}`;
  }
  if (
    typeof window !== 'undefined' &&
    window.location.hostname.endsWith('.vercel.app') &&
    cleanPath.startsWith('/api/') &&
    !cleanPath.startsWith('/api/index')
  ) {
    return `/api/index?route=${encodeURIComponent(cleanPath)}`;
  }
  return cleanPath;
}

export async function safeJsonResponse<T>(resp: Response): Promise<{ ok: boolean; data: T | null; errorText?: string }> {
  const contentType = resp.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await resp.text().catch(() => '');
    const looksLikeHtml = /^\s*<!doctype|^\s*<html/i.test(text);
    return {
      ok: false,
      data: null,
      errorText: looksLikeHtml
        ? 'API endpoint is unreachable on this deployment (received HTML instead of JSON). Please verify /api serverless routes or VITE_API_BASE_URL.'
        : text.slice(0, 180) || `HTTP ${resp.status}`,
    };
  }
  try {
    const parsed = (await resp.json()) as T;
    return { ok: resp.ok, data: parsed };
  } catch {
    return {
      ok: false,
      data: null,
      errorText: `Invalid JSON response (HTTP ${resp.status}).`,
    };
  }
}
