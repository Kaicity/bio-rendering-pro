import express from 'express';
import { getBioBySlugOrId, getDefaultBio } from '../services/bioService.js';
import {
  buildBioPublicUrl,
  generateQrDataUrl,
  generateQrPng,
  generateQrSvg,
  normalizeSlug,
  resolveRequestOrigin,
} from '../services/qrService.js';

const router = express.Router();

async function sendQrResponse(req, res, targetUrl, filenameSlug) {
  const format = String(req.query.format || 'png').toLowerCase();
  const download = req.query.download === '1' || req.query.download === 'true';
  const safeName = normalizeSlug(filenameSlug) || 'bio';
  const options = {
    size: req.query.size,
    color: req.query.color,
  };

  res.setHeader('Cache-Control', 'no-store');

  if (format === 'json') {
    const [dataUrl, svg] = await Promise.all([
      generateQrDataUrl(targetUrl, options),
      generateQrSvg(targetUrl, options),
    ]);
    return res.json({
      success: true,
      url: targetUrl,
      dataUrl,
      svg,
    });
  }

  if (format === 'svg') {
    const svg = await generateQrSvg(targetUrl, options);
    res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
    if (download) {
      res.setHeader('Content-Disposition', `attachment; filename="qr-${safeName}.svg"`);
    }
    return res.send(svg);
  }

  const buffer = await generateQrPng(targetUrl, options);
  res.setHeader('Content-Type', 'image/png');
  if (download) {
    res.setHeader('Content-Disposition', `attachment; filename="qr-${safeName}.png"`);
  }
  return res.send(buffer);
}

/**
 * Preview/generate QR code directly from a slug (useful for live admin preview before saving)
 */
router.get('/qr', async (req, res) => {
  try {
    const rawSlug = String(req.query.slug || '').trim();
    const slug = rawSlug === 'default' ? 'default' : normalizeSlug(rawSlug) || 'default';
    const origin = resolveRequestOrigin(req);
    const targetUrl = buildBioPublicUrl(origin, slug);

    await sendQrResponse(req, res, targetUrl, slug);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

/**
 * Auto-generate QR code for a specific saved Bio by slug or ID
 */
router.get('/bios/:slugOrId/qr', async (req, res) => {
  try {
    const { slugOrId } = req.params;
    const bio = slugOrId === 'default'
      ? await getDefaultBio()
      : await getBioBySlugOrId(slugOrId);

    if (!bio) {
      return res.status(404).json({
        success: false,
        message: `Không tìm thấy Bio với mã: ${slugOrId}`,
      });
    }

    const origin = resolveRequestOrigin(req);
    const targetUrl = buildBioPublicUrl(origin, bio.slug);

    await sendQrResponse(req, res, targetUrl, bio.slug);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
