import QRCode from 'qrcode';

const DEFAULT_DARK_COLOR = '#13293d';
const DEFAULT_LIGHT_COLOR = '#ffffff';
const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

/**
 * Resolve public origin from query override or request headers
 */
export function resolveRequestOrigin(req) {
  const candidate = req.query?.origin || req.query?.baseUrl;
  if (candidate && typeof candidate === 'string') {
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      // Ignore invalid origin query and fall back to request headers
    }
  }

  const forwardedProto = req.headers['x-forwarded-proto'];
  const proto = (Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto)
    ?.split(',')[0]
    ?.trim() || req.protocol || 'http';

  const forwardedHost = req.headers['x-forwarded-host'];
  const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost)
    ?.split(',')[0]
    ?.trim() || req.get('host');

  if (!host) {
    return 'http://localhost:3000';
  }

  return `${proto}://${host}`;
}

/**
 * Normalize a bio slug into a safe URL-friendly token
 */
export function normalizeSlug(rawSlug) {
  return String(rawSlug || '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Build canonical public URL for a user bio
 */
export function buildBioPublicUrl(origin, slug) {
  const cleanOrigin = String(origin || '').replace(/\/+$/, '');
  const cleanSlug = String(slug || '').trim();
  if (!cleanSlug || cleanSlug === 'default') {
    return `${cleanOrigin}/`;
  }
  return `${cleanOrigin}/u/${encodeURIComponent(cleanSlug)}`;
}

function normalizeQrOptions(options = {}) {
  const parsedSize = Number(options.size);
  const width = Number.isFinite(parsedSize)
    ? Math.min(1024, Math.max(128, Math.round(parsedSize)))
    : 400;

  const dark = typeof options.color === 'string' && HEX_COLOR_RE.test(options.color.trim())
    ? options.color.trim()
    : DEFAULT_DARK_COLOR;

  return {
    width,
    margin: 2,
    errorCorrectionLevel: 'M',
    color: {
      dark,
      light: DEFAULT_LIGHT_COLOR,
    },
  };
}

export async function generateQrPng(targetUrl, options = {}) {
  return QRCode.toBuffer(targetUrl, {
    ...normalizeQrOptions(options),
    type: 'png',
  });
}

export async function generateQrSvg(targetUrl, options = {}) {
  return QRCode.toString(targetUrl, {
    ...normalizeQrOptions(options),
    type: 'svg',
  });
}

export async function generateQrDataUrl(targetUrl, options = {}) {
  return QRCode.toDataURL(targetUrl, normalizeQrOptions(options));
}
