// Icon helper map
export const ICONS = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/></svg>`,
  handset: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>`,
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  'map-pin': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  'message-circle': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>`,
  link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M17 17h4"/><path d="M14 20h3"/><path d="M20 14v3"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
};

/**
 * Normalize bio slug on client
 */
export function normalizeBioSlug(slug) {
  return String(slug || '')
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Build public path and full URL for a Bio
 */
export function getBioPublicPath(slug) {
  const clean = String(slug || '').trim();
  if (!clean || clean === 'default') return '/';
  return `/u/${encodeURIComponent(clean)}`;
}

export function getBioPublicUrl(slug) {
  return `${window.location.origin}${getBioPublicPath(slug)}`;
}

/**
 * Build backend QR endpoint URL for SVG/PNG preview or download
 */
export function getBioQrEndpoint(slug, { format = 'svg', download = false, size = 400, isSaved = true } = {}) {
  const clean = String(slug || '').trim() || 'default';
  const base = isSaved ? `/api/bios/${encodeURIComponent(clean)}/qr` : '/api/qr';
  const params = new URLSearchParams({
    format,
    size: String(size),
    origin: window.location.origin,
  });
  if (!isSaved) {
    params.set('slug', clean);
  }
  if (download) {
    params.set('download', '1');
  }
  return `${base}?${params.toString()}`;
}

/**
 * Copy text to clipboard with fallback for non-secure contexts
 */
export async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  textarea.remove();
  if (!ok) {
    throw new Error('Không thể sao chép vào clipboard');
  }
  return true;
}

/**
 * Get icon SVG string
 */
export function getIcon(iconName) {
  return ICONS[iconName] || ICONS.link;
}

/**
 * Render bio card HTML
 */
export function renderBioCard(bio) {
  const coverTheme = bio.coverTheme || 'ocean';
  const name = bio.name || 'Người dùng';
  const role = bio.role || '';
  const company = bio.company || '';
  const avatarUrl = bio.avatarUrl || '/assets/images/avatar.jpg';
  const phone = bio.phone || '';
  const email = bio.email || '';
  const department = bio.department || '';

  // Action buttons
  let actionsHtml = '';
  const hasCall = bio.enableCallAction !== false && phone;
  const hasEmail = bio.enableEmailAction !== false && email;

  if (hasCall || hasEmail) {
    const singleColClass = (hasCall && !hasEmail) || (!hasCall && hasEmail) ? ' single-col' : '';
    actionsHtml = `<div class="actions${singleColClass}">`;

    if (hasCall) {
      actionsHtml += `
        <a class="btn primary" href="tel:${phone.replace(/\s+/g, '')}">
          ${ICONS.handset}
          ${bio.callActionLabel || 'Gọi điện'}
        </a>
      `;
    }

    if (hasEmail) {
      actionsHtml += `
        <a class="btn ghost" href="mailto:${email.trim()}">
          ${ICONS.email}
          ${bio.emailActionLabel || 'Gửi email'}
        </a>
      `;
    }

    actionsHtml += `</div>`;
  }

  // Info rows
  const rows = [];

  // Default contact rows if filled
  if (phone) {
    rows.push({
      label: 'Số điện thoại',
      value: phone,
      href: `tel:${phone.replace(/\s+/g, '')}`,
      icon: 'phone',
    });
  }

  if (email) {
    rows.push({
      label: 'Email',
      value: email,
      href: `mailto:${email.trim()}`,
      icon: 'email',
    });
  }

  if (department) {
    rows.push({
      label: 'Phòng ban',
      value: department,
      href: '',
      icon: 'building',
    });
  }

  // Custom additional rows
  if (Array.isArray(bio.customLinks)) {
    for (const item of bio.customLinks) {
      if (item.label || item.value) {
        rows.push({
          label: item.label,
          value: item.value,
          href: item.href,
          icon: item.icon || 'link',
        });
      }
    }
  }

  // Build rows HTML
  let rowsHtml = '';
  if (rows.length > 0) {
    rowsHtml = `<ul class="list">` + rows.map((r) => {
      const iconSvg = getIcon(r.icon);
      const content = `
        <span class="ico">${iconSvg}</span>
        <span class="txt">
          ${r.label ? `<span class="k">${escapeHtml(r.label)}</span>` : ''}
          <span class="v">${escapeHtml(r.value || r.label)}</span>
        </span>
      `;

      if (r.href && r.href.trim()) {
        const isExternal = r.href.startsWith('http://') || r.href.startsWith('https://');
        const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<li><a class="row" href="${escapeHtml(r.href)}"${targetAttr}>${content}</a></li>`;
      } else {
        return `<li><div class="row">${content}</div></li>`;
      }
    }).join('') + `</ul>`;
  }

  return `
    <main class="card" data-cover="${coverTheme}">
      <div class="cover" aria-hidden="true"></div>
      <button
        type="button"
        class="card-qr-btn"
        data-qr-trigger
        title="Mã QR chia sẻ Bio"
        aria-label="Hiển thị mã QR chia sẻ Bio"
      >
        ${ICONS.qr}
        <span>QR</span>
      </button>
      <header class="head">
        <div class="avatar">
          <img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" onerror="this.src='/assets/images/avatar.jpg'">
        </div>
        <h1>${escapeHtml(name)}</h1>
        ${role ? `<p class="role">${escapeHtml(role)}</p>` : ''}
        ${company ? `<span class="chip">${escapeHtml(company)}</span>` : ''}
      </header>
      ${actionsHtml}
      ${rowsHtml}
    </main>
  `;
}

/**
 * Open QR Code Modal for a Bio profile
 */
export function openQrModal(bio = {}, { isSaved = true } = {}) {
  const existing = document.getElementById('bio-qr-modal');
  if (existing) existing.remove();

  const coverTheme = bio.coverTheme || 'ocean';
  const name = bio.name || 'Người dùng';
  const subtitle = [bio.role, bio.company].filter(Boolean).join(' • ');
  const avatarUrl = bio.avatarUrl || '/assets/images/avatar.jpg';
  const rawSlug = String(bio.slug || '').trim();
  const slug = rawSlug === 'default' ? 'default' : normalizeBioSlug(rawSlug) || 'default';

  const publicUrl = getBioPublicUrl(slug);
  const qrPreviewUrl = getBioQrEndpoint(slug, { format: 'svg', size: 320, isSaved });
  const qrPngDownloadUrl = getBioQrEndpoint(slug, { format: 'png', download: true, size: 600, isSaved });
  const qrSvgDownloadUrl = getBioQrEndpoint(slug, { format: 'svg', download: true, size: 600, isSaved });

  const backdrop = document.createElement('div');
  backdrop.id = 'bio-qr-modal';
  backdrop.className = 'qr-modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.setAttribute('aria-label', `Mã QR của ${name}`);

  backdrop.innerHTML = `
    <div class="qr-modal" data-cover="${escapeHtml(coverTheme)}">
      <button type="button" class="qr-modal-close" aria-label="Đóng">${ICONS.close}</button>

      <div class="qr-modal-profile">
        <img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(name)}" onerror="this.src='/assets/images/avatar.jpg'">
        <div>
          <div class="qr-modal-name">${escapeHtml(name)}</div>
          ${subtitle ? `<div class="qr-modal-sub">${escapeHtml(subtitle)}</div>` : ''}
        </div>
      </div>

      <div class="qr-frame">
        <img src="${escapeHtml(qrPreviewUrl)}" alt="Mã QR cho ${escapeHtml(name)}">
      </div>
      <p class="qr-caption">Quét mã QR để mở nhanh trang Bio cá nhân</p>

      <div class="qr-url-box">
        <span class="qr-url-text" title="${escapeHtml(publicUrl)}">${escapeHtml(publicUrl)}</span>
        <button type="button" class="qr-copy-btn">
          ${ICONS.copy}
          <span>Sao chép</span>
        </button>
      </div>

      <div class="qr-modal-actions">
        <a class="btn primary" href="${escapeHtml(qrPngDownloadUrl)}" download="qr-${escapeHtml(slug)}.png">
          ${ICONS.download}
          Tải PNG
        </a>
        <a class="btn ghost" href="${escapeHtml(qrSvgDownloadUrl)}" download="qr-${escapeHtml(slug)}.svg">
          ${ICONS.download}
          Tải SVG
        </a>
      </div>
    </div>
  `;

  const closeModal = () => {
    document.removeEventListener('keydown', onKeyDown);
    backdrop.remove();
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') closeModal();
  };

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  backdrop.querySelector('.qr-modal-close').addEventListener('click', closeModal);

  const copyBtn = backdrop.querySelector('.qr-copy-btn');
  copyBtn.addEventListener('click', async () => {
    try {
      await copyTextToClipboard(publicUrl);
      const labelEl = copyBtn.querySelector('span');
      if (labelEl) labelEl.textContent = 'Đã sao chép';
      copyBtn.classList.add('copied');
      setTimeout(() => {
        if (labelEl) labelEl.textContent = 'Sao chép';
        copyBtn.classList.remove('copied');
      }, 2000);
    } catch (err) {
      console.error('Copy failed:', err);
    }
  });

  document.addEventListener('keydown', onKeyDown);
  document.body.appendChild(backdrop);
}

/**
 * Delegate clicks on [data-qr-trigger] inside a container
 */
export function bindQrTriggers(container, getBio, options = {}) {
  if (!container) return;
  container.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-qr-trigger]');
    if (!trigger) return;
    const bio = typeof getBio === 'function' ? getBio() : getBio;
    const isSaved = typeof options.isSaved === 'function'
      ? options.isSaved(bio)
      : (options.isSaved !== false);
    openQrModal(bio, { isSaved });
  });
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Fetch and display Bio profile on page load
 */
export async function initBioPage() {
  const container = document.getElementById('bio-container');
  if (!container) return;

  // Determine requested slug
  let slug = '';
  const pathname = window.location.pathname;
  if (pathname.startsWith('/u/')) {
    slug = pathname.replace('/u/', '').trim();
  } else {
    const params = new URLSearchParams(window.location.search);
    slug = params.get('u') || params.get('slug') || '';
  }

  const endpoint = slug ? `/api/bios/${encodeURIComponent(slug)}` : '/api/bios/default';

  try {
    const res = await fetch(endpoint);
    const json = await res.json();

    if (!res.ok || !json.data) {
      throw new Error(json.message || 'Không tìm thấy hồ sơ người dùng');
    }

    const bio = json.data;
    document.title = `${bio.name || 'Bio'} – ${bio.company || bio.role || 'Trang cá nhân'}`;
    document.body.setAttribute('data-cover', bio.coverTheme || 'ocean');

    container.innerHTML = renderBioCard(bio);
    bindQrTriggers(container, () => bio, { isSaved: true });
  } catch (error) {
    console.error('Lỗi khi tải thông tin Bio:', error);
    container.innerHTML = `
      <main class="card" style="padding: 32px 24px; text-align: center; display: flex; flex-direction: column; justify-content: center; align-items: center;">
        <div style="font-size: 40px; margin-bottom: 12px;">🔍</div>
        <h2 style="font-size: 20px; margin-bottom: 8px;">Không tìm thấy hồ sơ</h2>
        <p style="color: var(--muted); font-size: 14px; margin-bottom: 24px;">${escapeHtml(error.message)}</p>
        <a class="btn primary" href="/admin" style="display: inline-flex;">Vào trang Admin</a>
      </main>
    `;
  }
}
