/* BLOOK LIVING — site UI carried over from the previous homepage into the V7
   design: legacy anchors, the photo lightbox, the share sheet (including
   IG Story via share-story.js) and the floating contact / order button.
   Loaded after studio.js, which owns the V7 header, collection and sheets. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };

  /* ---------------------------------------------------------------
     1. Legacy anchors. Links and bookmarks from the previous design
        still point at #products / #reviews / #shop. Map them onto the
        V7 sections without losing the query string (UTM and the like).
     --------------------------------------------------------------- */
  var ALIAS = { products: 'collection', reviews: 'voices', shop: 'buy' };

  function target(hash) {
    var id = String(hash || '').replace(/^#/, '');
    return ALIAS[id] ? document.getElementById(ALIAS[id]) && ALIAS[id] : null;
  }

  function remap(smooth) {
    var to = target(location.hash);
    if (!to) return;
    history.replaceState(history.state, '',
      location.pathname + location.search + '#' + to);
    document.getElementById(to).scrollIntoView(
      { behavior: smooth ? 'smooth' : 'auto', block: 'start' });
  }

  addEventListener('hashchange', function () { remap(true); });
  // in-page links that still carry an old anchor
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var i = href.indexOf('#');
    if (i < 0) return;
    var base = href.slice(0, i);
    if (base && base !== location.pathname && base !== 'index.html' && base !== './') return;
    var to = target(href.slice(i));
    if (!to) return;
    e.preventDefault();
    location.hash = '#' + to;          // keeps ?utm_... intact
  });

  /* ---------------------------------------------------------------
     2. Lightbox — zoom on product and review photography
     --------------------------------------------------------------- */
  var lbImages = [], lbIdx = 0, lbCaps = [], lbTitle = '';

  function lbShow() {
    var img = document.getElementById('lightbox-img');
    img.src = lbImages[lbIdx];
    img.alt = [lbTitle, lbCaps[lbIdx]].filter(Boolean).join(' · ');
    var cap = document.getElementById('lb-cap');
    if (cap) cap.textContent = img.alt +
      (lbImages.length > 1 ? '  (' + (lbIdx + 1) + '/' + lbImages.length + ')' : '');
  }

  function openLightbox(i, arr, caps, title) {
    lbImages = arr || lbImages;
    if (!lbImages.length) return;
    lbCaps = caps || [];
    lbTitle = title || '';
    lbIdx = Math.max(0, Math.min(i | 0, lbImages.length - 1));
    lbShow();
    var box = document.getElementById('lightbox');
    // showModal puts it in the top layer, above the product sheet
    if (!box.open) { try { box.showModal(); } catch (e) { box.setAttribute('open', ''); } }
  }

  function closeLightbox() {
    var box = document.getElementById('lightbox');
    if (box.open) { try { box.close(); } catch (e) { box.removeAttribute('open'); } }
    else box.removeAttribute('open');
  }

  function lbNav(d) {
    if (window.event) window.event.stopPropagation();
    lbIdx = (lbIdx + d + lbImages.length) % lbImages.length;
    lbShow();
  }

  // Escape is handled natively by <dialog>; only the arrows need wiring
  document.addEventListener('keydown', function (e) {
    if (!document.getElementById('lightbox').open) return;
    if (e.key === 'ArrowLeft') lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  }, true);

  // studio.js calls this when the product photo in the sheet is tapped
  window.bkZoom = function (set, index, title) {
    if (!set || !set.length) return;
    openLightbox(index,
      set.map(function (f) { return f.src; }),
      set.map(function (f) {
        return (document.documentElement.lang === 'en' ? f.en : f.th) || '';
      }), title);
  };

  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.lbNav = lbNav;

  /* ---------------------------------------------------------------
     3. Share sheet — unchanged channels, unchanged behaviour
     --------------------------------------------------------------- */
  var SHARE_CHANNELS = [
    { k: 'line', label: 'LINE', cls: 'ss-line', svg: '<path d="M12 2C6.48 2 2 5.64 2 10.14c0 4.03 3.57 7.4 8.4 8.52.33.07.77.22.88.5.1.26.07.66.03.92l-.14.87c-.04.26-.2 1.01.88.55s5.87-3.46 8.01-5.93C21.94 13.38 22 11.74 22 10.14 22 5.64 17.52 2 12 2z"/>', url: function (u, t) { return 'https://social-plugins.line.me/lineit/share?url=' + u + '&text=' + t; } },
    { k: 'fb', label: 'Facebook', cls: 'ss-fb', svg: '<path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/>', url: function (u) { return 'https://www.facebook.com/sharer/sharer.php?u=' + u; } },
    { k: 'ig', label: 'Instagram', cls: 'ss-ig', svg: '<path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.93 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-10.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/>', copy: true },
    { k: 'tt', label: 'TikTok', cls: 'ss-tt', svg: '<path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>', copy: true },
    { k: 'wa', label: 'WhatsApp', cls: 'ss-wa', svg: '<path d="M.06 24l1.68-6.13A11.86 11.86 0 01.16 11.9C.16 5.34 5.5 0 12.06 0a11.82 11.82 0 018.41 3.49 11.82 11.82 0 013.48 8.42c0 6.56-5.34 11.9-11.9 11.9a11.9 11.9 0 01-5.69-1.45L.06 24zM6.6 20.13c1.68.99 3.28 1.59 5.4 1.59 5.45 0 9.89-4.43 9.89-9.88a9.86 9.86 0 00-9.88-9.89c-5.46 0-9.89 4.43-9.89 9.88 0 2.23.65 3.9 1.74 5.65l-.99 3.63 3.73-.98zm11.36-5.55c-.07-.12-.27-.2-.57-.35-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.42z"/>', url: function (u, t) { return 'https://wa.me/?text=' + t + '%20' + u; } },
    { k: 'mail', label: 'Email', cls: 'ss-mail', svg: '<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>', url: function (u, t) { return 'mailto:?subject=' + t + '&body=' + u; } }
  ];

  var shareCtx = { url: 'https://blookliving.com', text: 'BLOOK LIVING — The Class of Calm' };
  var EN = function () { return document.documentElement.lang === 'en'; };

  function openShare(url, text) {
    var oi = document.querySelector('meta[property="og:image"]');
    shareCtx = {
      url: url || 'https://blookliving.com',
      text: text || 'BLOOK LIVING — The Class of Calm',
      image: (oi && oi.content) || 'https://blookliving.com/assets/catalog/sofa-overview-1.jpg'
    };
    ['#share-sheet h4', '#share-sheet .ss-sub'].forEach(function (sel) {
      var el = $(sel);
      if (el && el.dataset && el.dataset.th) el.textContent = EN() ? el.dataset.en : el.dataset.th;
    });
    var ig = (SHARE_CHANNELS.filter(function (c) { return c.k === 'ig'; })[0] || {}).svg || '';
    var html = '<button class="ss-item" onclick="shareVia(\'igstory\')"><span class="ss-ic" style="background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf)"><svg viewBox="0 0 24 24">' + ig + '</svg></span>IG Story</button>';
    html += SHARE_CHANNELS.map(function (c) {
      return '<button class="ss-item" onclick="shareVia(\'' + c.k + '\')"><span class="ss-ic ' + c.cls + '"><svg viewBox="0 0 24 24">' + c.svg + '</svg></span>' + c.label + '</button>';
    }).join('');
    html += '<button class="ss-item" onclick="shareVia(\'copy\')"><span class="ss-ic ss-copy"><svg viewBox="0 0 24 24"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></span>' + (EN() ? 'Copy link' : 'คัดลอกลิงก์') + '</button>';
    document.getElementById('share-grid').innerHTML = html;
    document.getElementById('share-sheet').classList.add('open');
  }

  function closeShare() { document.getElementById('share-sheet').classList.remove('open'); }

  async function shareVia(k) {
    var u = encodeURIComponent(shareCtx.url), t = encodeURIComponent(shareCtx.text);
    var copied = EN() ? 'Link copied' : 'คัดลอกลิงก์แล้ว';
    if (k === 'igstory') {
      closeShare();
      if (window.bkIgStory) window.bkIgStory(shareCtx.image, shareCtx.text, shareCtx.url);
      else alert(EN() ? 'Preparing the Story image… please try again.' : 'กำลังเตรียมรูป Story… ลองอีกครั้งนะคะ');
      return;
    }
    if (k === 'copy') {
      try { await navigator.clipboard.writeText(shareCtx.url); alert(copied); } catch (e) { }
      closeShare(); return;
    }
    var ch = SHARE_CHANNELS.filter(function (c) { return c.k === k; })[0];
    if (!ch) return;
    if (ch.copy) {
      try {
        await navigator.clipboard.writeText(shareCtx.url);
        alert(copied + (EN() ? ' — open ' + ch.label + ' and paste to share' : ' — เปิด ' + ch.label + ' แล้ววางเพื่อแชร์'));
      } catch (e) { }
      closeShare(); return;
    }
    window.open(ch.url(u, t), '_blank', 'noopener');
    closeShare();
  }

  // Prefer the native OS share sheet (it ranks LINE / Facebook / TikTok by use);
  // fall back to the channel sheet on desktop.
  async function doShare(url, text) {
    if (navigator.share) {
      try { await navigator.share({ title: 'BLOOK LIVING', text: text, url: url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    openShare(url, text);
  }

  function shareSite() {
    var cu = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
    var ot = document.querySelector('meta[property="og:title"]');
    doShare(cu, (ot && ot.content) || document.title || 'BLOOK LIVING — The Class of Calm');
  }

  window.openShare = openShare;
  window.closeShare = closeShare;
  window.shareVia = shareVia;
  window.doShare = doShare;
  window.shareSite = shareSite;

  /* ---------------------------------------------------------------
     4. Floating button: order shortcuts are read straight off the
        "Where to buy" row, so the two lists can never drift apart.
     --------------------------------------------------------------- */
  var TINT = {
    'TikTok Shop': '#010101', 'Shopee': '#EE4D2D', 'Lazada': '#1A1A8C',
    'Etsy': '#F1641E', 'Thaimart': '#6c4a21', 'LINE': '#06C755'
  };

  function fillOrderMinis() {
    var host = document.getElementById('fab-order-mini');
    if (!host) return;
    var rows = Array.prototype.slice.call(document.querySelectorAll('#buy .where'));
    host.innerHTML = '';
    rows.forEach(function (row) {
      var name = (row.querySelector('span') || {}).textContent || '';
      if (name === 'LINE') return;              // LINE already sits in the contact row
      var art = row.querySelector('svg');
      var a = document.createElement('a');
      a.className = 'fab-mini';
      a.href = row.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.title = name;
      a.setAttribute('aria-label', name);
      a.style.background = TINT[name] || '#6c4a21';
      if (art) a.appendChild(art.cloneNode(true));
      host.appendChild(a);
    });
  }

  var fab = document.getElementById('contact-fab');
  if (fab) {
    fillOrderMinis();
    var actions = fab.querySelector('.fab-actions');
    if (actions) actions.addEventListener('click', function (e) {
      if (e.target.closest('.fab-mini')) fab.classList.remove('open');
    });
    document.addEventListener('click', function (e) {
      if (fab.classList.contains('open') && !fab.contains(e.target)) fab.classList.remove('open');
    });
    // collapse back to a single button while the page is scrolling
    addEventListener('scroll', function () {
      if (fab.classList.contains('open')) fab.classList.remove('open');
    }, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && fab.classList.contains('open')) {
        fab.classList.remove('open');
        document.getElementById('fab-toggle').focus();
      }
    });
  }

  /* ---------------------------------------------------------------
     5. Language. studio.js owns TH/EN; these panels still carry the
        site's data-th / data-en pairs, so keep them in step.
     --------------------------------------------------------------- */
  function applyLang(lang) {
    document.querySelectorAll('#share-sheet [data-th][data-en],#contact-fab [data-th][data-en]')
      .forEach(function (el) {
        var v = lang === 'th' ? el.dataset.th : el.dataset.en;
        if (v !== undefined) el.textContent = v;
      });
  }
  document.addEventListener('blook:lang', function (e) { applyLang(e.detail); });
  applyLang(EN() ? 'en' : 'th');

  remap(false);
})();
