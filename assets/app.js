/* Buku Program Neopreneur Matrix — E-Book */
(() => {
  'use strict';

  /* ---------- data ---------- */
  const N = 24;                       // cover + 22 pages + back cover
  const MODULE_URL = 'https://nahkilzx-create.github.io/module-neopreneur-matrix/';
  const MODULE_PAGE = 21;             // page with the module QR
  const LAST = N - 1;
  const RATIO = 1400 / 1982;          // page width / height
  const KEY_PAGE = 'nm-ebook:page';
  const KEY_FS = 'nm-ebook:fs';
  const KEY_SOUND = 'nm-ebook:sound';
  const pad = n => String(n).padStart(2, '0');
  const img = (q, i) => `pages/${q}/${pad(i + 1)}.jpg`;
  const label = i => i === 0 ? 'Cover' : i === LAST ? 'End' : pad(i);

  const TOC = [
    [0, 'Front Cover', 'Buku Program · 30 November 2026'],
    [1, 'Seuntai Kata Rektor', 'Prof Madya Dr. Mahazir Ismail'],
    [2, 'Seuntai Kata Pengetua', 'Encik Samsuddin Bin Saleeh'],
    [3, 'Ucapan Ketua Program', 'Ahmad Solehuddin Fitri Bin Sahar'],
    [4, 'Pengenalan Program', 'Tentang program & aktiviti utama'],
    [5, 'Objektif Program', 'Empat objektif utama'],
    [6, 'Entrepreneur & Branding', 'Asas keusahawanan & penjenamaan'],
    [7, 'Aturcara Program', 'Isnin, 30 November 2026 · Lokasi'],
    [8, 'Majlis Tertinggi', 'Penasihat & barisan pimpinan'],
    [9, 'Protokol & Jemputan', 'Ahli jawatankuasa'],
    [10, 'Penajaan & Makanan', 'Ahli jawatankuasa'],
    [11, 'Logistik & Teknikal', 'Ahli jawatankuasa'],
    [12, 'Multimedia & Publisiti', 'Ahli jawatankuasa'],
    [13, 'Tugas-Tugas Khas', 'Ahli jawatankuasa'],
    [14, 'Biro Aktiviti', 'Ahli jawatankuasa'],
    [15, 'Galeri Aktiviti', 'Kenangan program'],
    [16, 'Slot 1 · Introduction of Entrepreneurship', 'Knowledge Transfer · 8.30 – 9.30 pagi'],
    [17, 'Slot 2 · Branding & Digital Design', 'Build Your Brand · 9.30 – 10.30 pagi'],
    [18, 'Slot 3 · Competition of Brand Branding', 'Brand Competition · 11.00 – 12.30 tgh hari'],
    [19, 'Penghargaan Program', 'Universiti, sekolah & rakan penaja'],
    [20, 'Penaja Program', 'ZAM Empire · NUR REZEKI · Ar-Rayyan Freshmart'],
    [21, 'Modul Digital', 'Imbas QR atau tekan untuk membaca modul'],
    [22, 'Buku Program Digital', 'Imbas & kongsi e-book ini'],
    [23, 'Back Cover', 'Terima kasih']
  ];

  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* LITE mode: touch devices and low-power hardware get the same look without
     GPU-heavy effects (blur filters, frosted glass, animated glows). */
  const LITE = (() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const mem = navigator.deviceMemory || 8, cores = navigator.hardwareConcurrency || 8;
    return coarse || mem <= 4 || cores <= 4 || /[?&]lite=1/.test(location.search);
  })();
  if (LITE) document.documentElement.classList.add('lite');
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const app = $('#app'), stage = $('#stage'), zoomWrap = $('#zoomWrap'), holder = $('#bookHolder'),
        bookEl = $('#book'), panLayer = $('#panLayer'), scrim = $('#scrim');

  /* =====================================================
     INTRO — "NEOPRENEUR MATRIX" digital rain + decode
     ===================================================== */
  const intro = (() => {
    const el = $('#intro'), cv = $('#rain'), ctx = cv.getContext('2d');
    const glyphs = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789NEOPRENURMATIX$%#&+=<>*'.split('');
    const palette = ['#5ab8f5', '#ff9ccc', '#8b6cff', '#fdc93a', '#6a3fd1'];
    let w, h, cols, drops, colColor, fs, raf, done = false, t0 = performance.now();
    const DURATION = reduceMotion ? 1200 : 3600;

    function size() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fs = clamp(Math.round(w / 52), 12, 20);
      cols = Math.ceil(w / fs);
      drops = Array.from({ length: cols }, () => -Math.random() * h / fs * 1.2);
      colColor = Array.from({ length: cols }, () => palette[(Math.random() * palette.length) | 0]);
      ctx.fillStyle = '#05041a'; ctx.fillRect(0, 0, w, h);
    }
    function frame(now) {
      const t = now - t0;
      ctx.fillStyle = 'rgba(5,4,26,0.14)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `600 ${fs}px "Unbounded", monospace`;
      ctx.textAlign = 'center';
      const speed = 0.55 + Math.min(t / 1600, 1) * 0.6;
      for (let i = 0; i < cols; i++) {
        const x = i * fs + fs / 2, y = drops[i] * fs;
        const ch = glyphs[(Math.random() * glyphs.length) | 0];
        ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.95;
        ctx.fillText(ch, x, y);
        ctx.fillStyle = colColor[i]; ctx.globalAlpha = 0.75;
        ctx.fillText(glyphs[(Math.random() * glyphs.length) | 0], x, y - fs);
        ctx.globalAlpha = 1;
        drops[i] += speed;
        if (y > h + fs * 4 && Math.random() > 0.96) drops[i] = -Math.random() * 8;
      }
      if (!done) raf = requestAnimationFrame(frame);
    }
    function decode(el, delay, dur) {
      const final = el.dataset.text, chars = '01NEOMTRX#$%&*+<>/\\|';
      setTimeout(() => {
        el.classList.add('on');
        const start = performance.now();
        (function step(now) {
          const p = clamp((now - start) / dur, 0, 1);
          let out = '';
          for (let i = 0; i < final.length; i++) {
            const reveal = p * (final.length + 3) - i;
            out += reveal >= 1 ? final[i] : chars[(Math.random() * chars.length) | 0];
          }
          el.textContent = out;
          if (p < 1) requestAnimationFrame(step); else el.textContent = final;
        })(start);
      }, delay);
    }
    function finish() {
      if (done) return; done = true;
      el.classList.add('out');
      showApp();
      setTimeout(() => { cancelAnimationFrame(raf); el.remove(); }, 1000);
    }
    function start() {
      size();
      addEventListener('resize', size);
      raf = requestAnimationFrame(frame);
      if (reduceMotion) { ['#t1', '#t2', '#tag'].forEach(s => $(s).classList.add('on')); }
      else {
        decode($('#t1'), 380, 950);
        decode($('#t2'), 820, 850);
        setTimeout(() => $('#t1').classList.add('glitch'), 1450);
        setTimeout(() => $('#tag').classList.add('on'), 1500);
      }
      setTimeout(finish, DURATION);
      $('#skipIntro').addEventListener('click', finish);
    }
    return { start, finish };
  })();

  /* =====================================================
     SOUND — synthesised paper-turn
     ===================================================== */
  const sound = (() => {
    let ctx, buf, on = store.get(KEY_SOUND, '1') === '1';
    function init() {
      if (ctx) return;
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        const len = ctx.sampleRate * 0.5; buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.4);
      } catch (e) { ctx = null; }
    }
    function voice(vol) {
      const t = ctx.currentTime, src = ctx.createBufferSource(), bp = ctx.createBiquadFilter(), g = ctx.createGain(), hp = ctx.createBiquadFilter();
      src.buffer = buf; src.playbackRate.value = 0.9 + Math.random() * 0.25;
      bp.type = 'bandpass'; bp.Q.value = 0.8;
      bp.frequency.setValueAtTime(3200, t); bp.frequency.exponentialRampToValueAtTime(700, t + 0.42);
      hp.type = 'highpass'; hp.frequency.value = 300;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0001), t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.48);
      src.connect(bp).connect(hp).connect(g).connect(ctx.destination);
      src.start(t); src.stop(t + 0.5);
    }
    function play() {
      if (!on) return; init(); if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      /* start the sound just after the page starts moving, so the first animation frame is never delayed */
      setTimeout(() => { try { voice(0.22); } catch (e) {} }, 16);
    }
    function toggle() { on = !on; store.set(KEY_SOUND, on ? '1' : '0'); if (on) { init(); play(); } sync(); return on; }
    function sync() {
      $('#soundIco').setAttribute('href', on ? '#i-sound' : '#i-mute');
      $('#soundTxt').textContent = on ? 'Sound: On' : 'Sound: Off';
    }
    ['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, init, { once: true, passive: true }));
    /* warm up the audio engine while idle, so the first page turn never stalls */
    function warm() {
      if (!on) return; init(); if (!ctx) return;
      try { voice(0.0001); } catch (e) {}           /* silent run: prepares the audio filters */
      const wake = () => { if (ctx.state === 'suspended') ctx.resume(); };
      ['pointerdown', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, wake, { once: true, passive: true, capture: true }));
    }
    return { play, toggle, sync, warm };
  })();

  /* =====================================================
     BOOK
     ===================================================== */
  let pf, mode = 'spread', current = 0, pageW = 0, pageH = 0;
  const pageImgs = [];

  function buildPages() {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < N; i++) {
      const d = document.createElement('div');
      d.className = 'page' + (i === 0 || i === LAST ? ' cover-page' : '');
      if (i === 0 || i === LAST) d.dataset.density = 'hard';
      const im = new Image();
      im.alt = TOC[i][1]; im.decoding = 'async'; im.draggable = false;
      /* weak Wi-Fi at events: if a page image fails, retry a few times instead of showing a broken page */
      let tries = 0;
      im.onerror = () => {
        if (tries >= 4) return;
        const delay = 600 * Math.pow(2, tries++);
        setTimeout(() => { im.src = img('sd', i) + '?r=' + tries; }, delay);
      };
      im.src = img('sd', i);
      pageImgs[i] = im;
      d.appendChild(im);
      if (i === MODULE_PAGE) {
        /* tappable QR card: opens the module e-book (QR card sits at 23%–77% x, 44%–88% y of the page) */
        const a = document.createElement('a');
        a.className = 'page-link'; a.href = MODULE_URL; a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', 'Open Module Neopreneur Matrix');
        a.innerHTML = '<span>Tap to open the Module ›</span>';
        ['mousedown', 'touchstart', 'pointerdown'].forEach(ev => a.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
        d.appendChild(a);
      }
      frag.appendChild(d);
    }
    bookEl.appendChild(frag);
  }

  function fit() {
    const r = stage.getBoundingClientRect();
    const narrow = r.width < 760;
    const sidePad = narrow ? 12 : 86;
    const availW = Math.max(200, r.width - sidePad * 2);
    const availH = Math.max(200, r.height - (narrow ? 20 : 40));
    mode = (availW / availH > RATIO * 1.3 && r.width >= 600) ? 'spread' : 'single';
    if (mode === 'spread') {
      pageH = Math.min(availH, availW / (2 * RATIO));
      pageW = pageH * RATIO;
    } else {
      pageH = Math.min(availH, availW / RATIO);
      pageW = pageH * RATIO;
    }
    pageW = Math.floor(pageW); pageH = Math.floor(pageW / RATIO);
    const bw = mode === 'spread' ? pageW * 2 : pageW;
    bookEl.style.width = bw + 'px';
    bookEl.style.height = pageH + 'px';
    holder.style.width = bw + 'px';
    holder.style.height = pageH + 'px';
    if (pf) {
      const s = pf.getSettings();
      s.minWidth = pageW * 0.6;
      try { pf.update(); } catch (e) {}
    }
    resetZoom(false);
    shiftCover();
  }

  function shiftCover() {
    if (!pf) return;
    let x = 0;
    if (mode === 'spread' && pf.getOrientation() === 'landscape') {
      if (current === 0) x = -pageW / 2;
      else if (current >= LAST) x = pageW / 2;
    }
    holder.style.transform = x ? `translateX(${x}px)` : '';
    $('#bookShadow').style.width = (mode === 'spread' && (current === 0 || current >= LAST)) ? '42%' : '86%';
  }

  function initBook(startPage) {
    buildPages();
    fit();
    pf = new St.PageFlip(bookEl, {
      width: 1400, height: 1982, size: 'stretch',
      minWidth: pageW * 0.6, maxWidth: 4000, minHeight: 100, maxHeight: 6000,
      showCover: true, usePortrait: true, autoSize: true,
      drawShadow: true, maxShadowOpacity: LITE ? 0.4 : 0.55, flippingTime: reduceMotion ? 300 : (LITE ? 750 : 900),
      mobileScrollSupport: false, swipeDistance: 22, showPageCorners: !LITE,
      startPage: startPage, startZIndex: 1, useMouseEvents: true
    });
    pf.loadFromHTML($$('#book .page'));
    holder.style.transition = 'opacity 1s var(--ease), transform .75s var(--ease)';
    current = pf.getCurrentPageIndex();

    pf.on('flip', e => { current = e.data; onPage(); });
    pf.on('changeState', e => {
      if (e.data === 'flipping') sound.play();
      if (e.data === 'user_fold') stopAuto();
      app.classList.toggle('is-flipping', e.data !== 'read');
    });
    pf.on('changeOrientation', () => { shiftCover(); onPage(); });
    fit();
    onPage(true);
  }

  function onPage(silent) {
    const landscape = pf.getOrientation() === 'landscape';
    let txt = label(current);
    if (landscape && current > 0 && current < LAST) {
      const l = current % 2 ? current : current - 1, rr = l + 1;
      txt = rr < LAST ? `${pad(l)}–${pad(rr)}` : pad(l);
    }
    $('#pageLabel').textContent = txt;
    $('#scrub').value = current;
    $('#scrubFill').style.width = (current / LAST * 100) + '%';
    $('#btnPrev').disabled = $('#arrowPrev').disabled = $('#btnFirst').disabled = current === 0;
    $('#btnNext').disabled = $('#arrowNext').disabled = $('#btnLast').disabled = current >= LAST;
    shiftCover();
    store.set(KEY_PAGE, String(current));
    try { history.replaceState(null, '', current ? `#p=${current}` : location.pathname + location.search); } catch (e) {}
    markToc();
    markReader();
    upgradeAround(current);
    predecode(current);
    if (!silent) hideHint();
  }

  /* HD images near the current page when the screen needs it */
  const hdDone = new Set();
  /* phones: only load the 1400px images when zooming (saves memory and decode time) */
  function needHD() { return zoom.s > 1.01 || (!LITE && pageH * (window.devicePixelRatio || 1) > 1416 * 1.08); }
  /* decode the neighbouring pages ahead of time so the first turn never stutters */
  function predecode(i) {
    const run = () => { for (let k = Math.max(0, i - 2); k <= Math.min(LAST, i + 3); k++) { const im = pageImgs[k]; if (im && im.decode) im.decode().catch(() => {}); } };
    (window.requestIdleCallback || (f => setTimeout(f, 120)))(run);
  }
  function upgradeAround(i) {
    if (!needHD()) return;
    for (let k = Math.max(0, i - 1); k <= Math.min(LAST, i + 2); k++) {
      if (hdDone.has(k)) continue;
      hdDone.add(k);
      const pre = new Image();
      pre.onload = () => { if (pageImgs[k]) pageImgs[k].src = pre.src; };
      pre.src = img('hd', k);
    }
  }

  /* Realistic backward turn for single-page (portrait) view.
     The library's portrait back-flip happens off-screen, so we draw our own:
     the previous page swings back over the spine in 3D, casting a shadow. */
  let backBusy = false;
  function animateBack(target) {
    if (backBusy) return;
    backBusy = true; stopAuto();
    const layer = document.createElement('div');
    layer.className = 'backflip';
    layer.innerHTML = `<div class="bf-under"></div><div class="bf-leaf"><img alt="" src="${pageImgs[target].src}"><i class="bf-sheen"></i><i class="bf-edge"></i><i class="bf-cast"></i></div>`;
    holder.appendChild(layer);
    const leaf = layer.querySelector('.bf-leaf'), under = layer.querySelector('.bf-under'), sheen = layer.querySelector('.bf-sheen');
    const dur = reduceMotion ? 250 : 900, ease = 'cubic-bezier(.33,.0,.15,1)';
    sound.play();
    const a = leaf.animate([
      { transform: 'rotateY(-178deg) translateZ(0)' },
      { transform: 'rotateY(-95deg) translateZ(0)', offset: .42 },
      { transform: 'rotateY(-25deg) translateZ(0)', offset: .8 },
      { transform: 'rotateY(0deg) translateZ(0)' }
    ], { duration: dur, easing: ease, fill: 'forwards' });
    under.animate([{ opacity: 0 }, { opacity: .55, offset: .55 }, { opacity: 0 }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' });
    sheen.animate([{ opacity: 1 }, { opacity: .55, offset: .5 }, { opacity: 0 }], { duration: dur, easing: ease, fill: 'forwards' });
    layer.querySelector('.bf-cast').animate([{ opacity: 0 }, { opacity: 1, offset: .45 }, { opacity: 0 }], { duration: dur, easing: 'ease-in-out', fill: 'forwards' });
    a.onfinish = () => {
      pf.turnToPage(target);
      current = target; onPage();
      requestAnimationFrame(() => requestAnimationFrame(() => { layer.remove(); backBusy = false; }));
    };
  }
  const portrait = () => pf && pf.getOrientation() === 'portrait';

  function go(i) {
    i = clamp(i, 0, LAST);
    resetZoom(true);
    if (i === current) return;
    if (i < current && portrait()) { animateBack(i); return; }
    const far = Math.abs(i - current) > 2;
    if (far) { pf.flip(i, 'top'); } else if (i > current) pf.flipNext('bottom'); else pf.flipPrev('bottom');
  }
  const next = () => { if (backBusy) return; resetZoom(true); pf.flipNext('bottom'); };
  const prev = () => {
    if (backBusy) return;
    resetZoom(true);
    if (portrait()) { if (current > 0) animateBack(current - 1); return; }
    pf.flipPrev('bottom');
  };

  /* =====================================================
     ZOOM & PAN
     ===================================================== */
  const zoom = { s: 1, x: 0, y: 0 };
  const MAXZ = 4;
  function applyZoom(anim) {
    zoomWrap.classList.toggle('anim', !!anim);
    zoomWrap.style.transform = zoom.s === 1 && !zoom.x && !zoom.y ? '' : `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.s})`;
    const on = zoom.s > 1.01;
    panLayer.classList.toggle('on', on);
    $('#arrowPrev').style.opacity = $('#arrowNext').style.opacity = on ? '0' : '';
    const b = $('#zoomBadge'); b.textContent = Math.round(zoom.s * 100) + '%'; b.classList.toggle('on', on);
    $('#btnZoomOut').disabled = !on;
    $('#btnZoomIn').disabled = zoom.s >= MAXZ - 0.01;
    if (on) upgradeAround(current);
  }
  function clampPan() {
    const sw = stage.clientWidth, sh = stage.clientHeight;
    const ow = zoomWrap.offsetLeft, oh = zoomWrap.offsetTop;
    const W = zoomWrap.offsetWidth * zoom.s, H = zoomWrap.offsetHeight * zoom.s;
    // allow the whole wrap (which may include cover shift) to be explored
    const minX = Math.min(sw - ow - W - 40, (sw - W) / 2 - ow), maxX = Math.max(-ow + 40, (sw - W) / 2 - ow);
    const minY = Math.min(sh - oh - H - 40, (sh - H) / 2 - oh), maxY = Math.max(-oh + 40, (sh - H) / 2 - oh);
    zoom.x = W + 80 > sw ? clamp(zoom.x, minX, maxX) : (sw - W) / 2 - ow;
    zoom.y = H + 80 > sh ? clamp(zoom.y, minY, maxY) : (sh - H) / 2 - oh;
  }
  function zoomAt(newS, px, py, anim) {
    newS = clamp(newS, 1, MAXZ);
    if (newS <= 1.001) { resetZoom(anim); return; }
    const ox = zoomWrap.offsetLeft, oy = zoomWrap.offsetTop;
    const lx = (px - ox - zoom.x) / zoom.s, ly = (py - oy - zoom.y) / zoom.s;
    zoom.s = newS;
    zoom.x = px - ox - lx * newS; zoom.y = py - oy - ly * newS;
    clampPan(); applyZoom(anim);
  }
  function resetZoom(anim) { zoom.s = 1; zoom.x = 0; zoom.y = 0; applyZoom(anim); }
  const stageCenter = () => ({ x: stage.clientWidth / 2, y: stage.clientHeight / 2 });

  (function panHandlers() {
    const pts = new Map(); let last = null, pinch = null, moved = false;
    panLayer.addEventListener('pointerdown', e => {
      panLayer.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false;
      if (pts.size === 1) { last = { x: e.clientX, y: e.clientY }; panLayer.classList.add('drag'); }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: zoom.s }; }
    });
    panLayer.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = stage.getBoundingClientRect();
      if (pts.size >= 2 && pinch) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        zoomAt(pinch.s * d / pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, false);
        moved = true;
      } else if (last) {
        const dx = e.clientX - last.x, dy = e.clientY - last.y;
        if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
        zoom.x += dx; zoom.y += dy; last = { x: e.clientX, y: e.clientY };
        clampPan(); applyZoom(false);
      }
    });
    const up = e => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinch = null;
      if (pts.size === 1) { const p = [...pts.values()][0]; last = { x: p.x, y: p.y }; }
      if (!pts.size) { last = null; panLayer.classList.remove('drag'); }
    };
    panLayer.addEventListener('pointerup', up);
    panLayer.addEventListener('pointercancel', up);
    panLayer.addEventListener('dblclick', () => resetZoom(true));

    // double-tap on touch when zoomed
    let lastTap = 0;
    panLayer.addEventListener('pointerup', e => {
      if (e.pointerType !== 'touch' || moved) return;
      const now = Date.now(); if (now - lastTap < 300) resetZoom(true); lastTap = now;
    });

    // pinch to zoom from the un-zoomed book (touch)
    let tp = null;
    stage.addEventListener('touchstart', e => {
      if (e.touches.length === 2 && zoom.s <= 1.01) {
        const [a, b] = e.touches; tp = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), s: zoom.s };
      }
    }, { passive: true });
    stage.addEventListener('touchmove', e => {
      if (tp && e.touches.length === 2) {
        e.preventDefault();
        const [a, b] = e.touches, r = stage.getBoundingClientRect();
        const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        zoomAt(tp.s * d / tp.d, (a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top, false);
      }
    }, { passive: false });
    stage.addEventListener('touchend', e => { if (e.touches.length < 2) tp = null; }, { passive: true });

    // wheel / trackpad
    stage.addEventListener('wheel', e => {
      const r = stage.getBoundingClientRect();
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        zoomAt(zoom.s * Math.exp(-e.deltaY * 0.01), e.clientX - r.left, e.clientY - r.top, false);
      } else if (zoom.s > 1.01) {
        e.preventDefault();
        zoom.x -= e.deltaX; zoom.y -= e.deltaY; clampPan(); applyZoom(false);
      }
    }, { passive: false });
    // Safari trackpad pinch
    let gs = 1;
    stage.addEventListener('gesturestart', e => { e.preventDefault(); gs = zoom.s; });
    stage.addEventListener('gesturechange', e => { e.preventDefault(); const c = stageCenter(); zoomAt(gs * e.scale, c.x, c.y, false); });
  })();

  /* =====================================================
     PANELS / SHEETS
     ===================================================== */
  let openEl = null;
  function open(el) {
    close();
    openEl = el; el.classList.add('on'); scrim.classList.add('on');
    stopAuto();
  }
  function close() {
    if (openEl) openEl.classList.remove('on');
    openEl = null; scrim.classList.remove('on');
  }
  scrim.addEventListener('click', close);
  $$('[data-close]').forEach(b => b.addEventListener('click', close));

  /* TOC */
  function buildToc() {
    const ol = $('#tocList');
    ol.innerHTML = TOC.map(([i, t, s]) =>
      `<li><button type="button" data-go="${i}"><span class="no">${i === 0 ? '◆' : i === LAST ? '◆' : pad(i)}</span><span class="ti">${esc(t)}<small>${esc(s)}</small></span></button></li>`).join('');
    const th = $('#thumbs');
    th.innerHTML = TOC.map(([i, t]) =>
      `<button type="button" data-go="${i}" aria-label="${esc(t)}"><img loading="lazy" src="${img('thumb', i)}" alt=""><span>${label(i)}</span></button>`).join('');
    [ol, th].forEach(c => c.addEventListener('click', e => {
      const b = e.target.closest('[data-go]'); if (!b) return;
      close(); setTimeout(() => go(+b.dataset.go), 220);
    }));
    $$('.toc-tabs button').forEach(b => b.addEventListener('click', () => {
      $$('.toc-tabs button').forEach(x => x.classList.toggle('on', x === b));
      ol.hidden = b.dataset.tab !== 'list'; th.hidden = b.dataset.tab !== 'thumbs';
    }));
  }
  function markToc() {
    $$('#tocList [data-go], #thumbs [data-go]').forEach(b => {
      const i = +b.dataset.go;
      const landscape = pf && pf.getOrientation() === 'landscape';
      const vis = landscape && current > 0 && current < LAST ? [current, current + 1] : [current];
      b.classList.toggle('cur', vis.includes(i));
    });
  }

  /* =====================================================
     READING MODE (resizable text)
     ===================================================== */
  const T = window.BOOK_TEXT || [];
  const OVERRIDE = {
    7: [
      ['p', 'Isnin, 30 November 2026 · 8.00 pagi – 1.30 petang · SMK Sungai Layar'],
      ['ul', [
        '8.00 pagi — Kehadiran & pendaftaran pelajar Tingkatan 4 (ketibaan jemputan pihak sekolah · pelajar berkumpul di Makmal Sekolah)',
        '8.30 pagi — Slot 1 · Introduction of Entrepreneurship (Knowledge Transfer)',
        '9.30 pagi — Slot 2 · Branding & Digital Design (Build Your Brand)',
        '10.30 pagi — Rehat',
        '11.00 pagi — Slot 3 · Competition of Brand Branding (Brand Competition)'
      ]],
      ['h4', 'Sesi Tetamu VIP'],
      ['ul', [
        '12.30 tengah hari — Ketibaan VIP (pelajar berkumpul di Pusat Islam SMK Sungai Layar)',
        '12.40 tengah hari — Majlis Penutup: Lagu Negaraku, lagu sekolah & lagu Wawasan UiTM · bacaan doa; ucapan Pengarah Program & Wakil Sekolah; ucapan perasmian penutup oleh Rektor UiTM Kedah; penyampaian penghargaan, cenderahati & hadiah kepada peserta; tayangan montaj program SULAM & sesi bergambar',
        '1.30 petang — Majlis bersurai & makan tengah hari VIP'
      ]],
      ['h4', 'Lokasi'],
      ['p', 'SMK Sungai Layar — dari Pintu Utama UiTM Merbok, laluan rujukan K1 & 270. Peta ringkas untuk rujukan sahaja; sila gunakan aplikasi navigasi untuk arah perjalanan semasa.']
    ],
    8: [
      ['ul', [
        'Shamsinar Binti Ibrahim — Penasihat',
        'Ahmad Solehuddin — Pengarah',
        'Aina Safiyyah — Timbalan Pengarah',
        'Muhammad Amsyar — Ketua Projek',
        'Wan Danial Hazim — Setiausaha',
        'Nasran Safiy — Bendahari'
      ]]
    ]
  };
  const ROLE = /^(AHLI BIRO|PENASIHAT|PENGARAH|TIMBALAN PENGARAH|SETIAUSAHA|BENDAHARI|KETUA PROJEK|PENCERAMAH SLOT \d|PENGENDALI SLOT \d)$/i;
  function blocksFor(i) {
    if (OVERRIDE[i]) return OVERRIDE[i];
    const items = (T[i] || []).filter(x => x.s < 140);
    const out = []; let list = null, prefix = '';
    const flush = () => { if (list && list.length) out.push(['ul', list]); list = null; };
    for (const { t } of items) {
      if (/^\d{1,2}$/.test(t)) { prefix = t + ' · '; continue; }
      if (t.length > 90) { flush(); out.push(['p', prefix + t]); prefix = ''; continue; }
      const caps = t === t.toUpperCase() && /[A-Z]/.test(t);
      if (ROLE.test(t) && list && list.length) { list[list.length - 1] += ' — ' + t.charAt(0) + t.slice(1).toLowerCase(); continue; }
      if (caps && t.length <= 34 && !prefix && /^(TENTANG|PERANAN|AKTIVITI UTAMA|BIODATA|CIRI|ELEMEN|APA ITU|UNIVERSITI|RAKAN|SLOT \d+  ·|LOKASI|ANJURAN|DALAM KOLABORASI)/.test(t)) {
        flush(); out.push(['h4', t]); continue;
      }
      (list = list || []).push(prefix + t); prefix = '';
    }
    flush();
    return out;
  }
  let fs = clamp(parseFloat(store.get(KEY_FS, '1')) || 1, 0.8, 2.2);
  function setFs(v) {
    fs = clamp(Math.round(v * 10) / 10, 0.8, 2.2);
    document.documentElement.style.setProperty('--fs', fs);
    $('#fsVal').textContent = Math.round(fs * 100) + '%';
    store.set(KEY_FS, String(fs));
  }
  function hl(s, q) {
    s = esc(s);
    if (!q) return s;
    const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
    return s.replace(re, '<mark>$1</mark>');
  }
  function renderReader(q) {
    q = (q || '').trim();
    const body = $('#readerBody'); let html = '', hits = 0;
    for (let i = 0; i < N; i++) {
      const blocks = blocksFor(i);
      const plain = TOC[i][1] + ' ' + blocks.map(b => Array.isArray(b[1]) ? b[1].join(' ') : b[1]).join(' ');
      if (q && !plain.toLowerCase().includes(q.toLowerCase())) continue;
      hits++;
      html += `<section class="rpage" data-i="${i}"><div class="rno" data-go="${i}">${i === 0 ? 'FRONT COVER' : i === LAST ? 'BACK COVER' : 'PAGE ' + pad(i)}</div><h3>${hl(TOC[i][1], q)}</h3>`;
      for (const [k, v] of blocks) {
        if (k === 'ul') html += '<ul>' + v.map(x => `<li>${hl(x, q)}</li>`).join('') + '</ul>';
        else html += `<${k}>${hl(v, q)}</${k}>`;
      }
      html += '</section>';
    }
    body.innerHTML = hits ? html : `<div class="rempty">No matches for “${esc(q)}”.</div>`;
    markReader();
  }
  function markReader() {
    $$('.rpage').forEach(s => s.classList.toggle('cur', +s.dataset.i === current));
  }
  function openReader() {
    open($('#readPanel'));
    renderReader($('#readSearch').value);
    const cur = $(`.rpage[data-i="${current}"]`);
    if (cur) setTimeout(() => cur.scrollIntoView({ block: 'start', behavior: 'auto' }), 60);
  }
  $('#readerBody').addEventListener('click', e => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    close(); setTimeout(() => go(+b.dataset.go), 220);
  });
  let sT;
  $('#readSearch').addEventListener('input', e => { clearTimeout(sT); sT = setTimeout(() => renderReader(e.target.value), 160); });
  $('#fsUp').addEventListener('click', () => setFs(fs + 0.1));
  $('#fsDown').addEventListener('click', () => setFs(fs - 0.1));

  /* =====================================================
     SHARE / QR
     ===================================================== */
  function shareUrl() {
    const base = location.origin + location.pathname;
    return $('#shareHere').checked && current ? `${base}#p=${current}` : base;
  }
  function renderQR() {
    const url = shareUrl();
    $('#shareUrl').value = url;
    try {
      const q = qrcode(0, 'M'); q.addData(url); q.make();
      $('#qrBox').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true, alt: 'E-Book QR code' });
    } catch (e) { $('#qrBox').textContent = url; }
  }
  function openShare() { renderQR(); open($('#shareModal')); }
  $('#shareHere').addEventListener('change', renderQR);
  $('#copyUrl').addEventListener('click', async () => {
    const u = shareUrl();
    try { await navigator.clipboard.writeText(u); } catch (e) { const i = $('#shareUrl'); i.select(); document.execCommand('copy'); }
    toast('Link copied ✓');
  });
  if (!navigator.share) $('#nativeShare').hidden = true;
  $('#nativeShare').addEventListener('click', () => {
    navigator.share({ title: 'Buku Program Neopreneur Matrix', text: 'E-Book Buku Program Neopreneur Matrix', url: shareUrl() }).catch(() => {});
  });

  /* =====================================================
     PRINT / PDF / FULLSCREEN / AUTO
     ===================================================== */
  let printing = false;
  async function doPrint() {
    if (printing) return; printing = true;
    close();
    toast('Preparing to print…', 0);
    const area = $('#printArea');
    if (!area.childElementCount) {
      for (let i = 0; i < N; i++) { const im = new Image(); im.src = img('hd', i); im.alt = ''; area.appendChild(im); }
    }
    await Promise.race([
      Promise.all($$('#printArea img').map(im => im.complete ? 1 : new Promise(r => { im.onload = im.onerror = r; }))),
      new Promise(r => setTimeout(r, 20000))
    ]);
    hideToast();
    printing = false;
    window.print();
  }
  function pdf() {
    const a = document.createElement('a'); a.href = 'Buku-Program-Neopreneur-Matrix.pdf'; a.download = 'Buku-Program-Neopreneur-Matrix.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    toast('Downloading PDF…');
  }
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  function toggleFull() {
    const d = document.documentElement;
    if (fsEl()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else if (d.requestFullscreen || d.webkitRequestFullscreen) (d.requestFullscreen || d.webkitRequestFullscreen).call(d).catch?.(() => {});
    else toast('On iPhone: tap Share → “Add to Home Screen” for full-screen view.', 5000);
  }
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev => document.addEventListener(ev, () => {
    $('#btnFullTop use').setAttribute('href', fsEl() ? '#i-unfull' : '#i-full');
    setTimeout(fit, 120);
  }));
  let autoT = null;
  function startAuto() {
    if (current >= LAST) go(0);
    autoT = setInterval(() => { if (current >= LAST || (pf.getOrientation() === 'landscape' && current >= LAST - 1)) { stopAuto(); return; } pf.flipNext('bottom'); }, 4200);
    $('#autoIco').setAttribute('href', '#i-pause'); $('#autoTxt').textContent = 'Stop Auto';
    toast('Auto flip on');
  }
  function stopAuto() {
    if (!autoT) return; clearInterval(autoT); autoT = null;
    $('#autoIco').setAttribute('href', '#i-play'); $('#autoTxt').textContent = 'Auto Flip';
  }

  /* =====================================================
     TOAST / HINT
     ===================================================== */
  let toastT;
  function toast(html, ms = 2600, actions) {
    const t = $('#toast'); t.innerHTML = `<span>${html}</span>`;
    (actions || []).forEach(([txt, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.onclick = () => { fn(); hideToast(); }; t.appendChild(b); });
    t.classList.add('on'); clearTimeout(toastT);
    if (ms) toastT = setTimeout(hideToast, ms);
  }
  function hideToast() { $('#toast').classList.remove('on'); }
  function hideHint() { $('#hint').classList.remove('on'); }

  /* =====================================================
     WIRING
     ===================================================== */
  function wire() {
    $('#btnPrev').onclick = prev; $('#btnNext').onclick = next;
    $('#arrowPrev').onclick = prev; $('#arrowNext').onclick = next;
    $('#btnFirst').onclick = () => go(0); $('#btnLast').onclick = () => go(LAST);
    $('#btnZoomIn').onclick = () => { const c = stageCenter(); zoomAt(zoom.s * 1.5, c.x, c.y, true); };
    $('#btnZoomOut').onclick = () => { const c = stageCenter(); zoomAt(zoom.s / 1.5, c.x, c.y, true); };
    $('#btnToc').onclick = () => open($('#tocPanel'));
    $('#pagePill').onclick = () => open($('#tocPanel'));
    $('#btnRead').onclick = openReader;
    $('#btnPrint').onclick = doPrint;
    $('#btnPdf').addEventListener('click', () => toast('Downloading PDF…'));
    $('#btnShare').onclick = openShare;
    $('#btnFullTop').onclick = toggleFull;
    $('#btnMore').onclick = () => open($('#moreSheet'));
    $('#moreSheet').addEventListener('click', e => {
      if (e.target === e.currentTarget) { close(); return; }
      const b = e.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act;
      if (a === 'sound') { const on = sound.toggle(); toast(on ? 'Page-turn sound on' : 'Page-turn sound off'); return; }
      if (a === 'bar') { setBar(!barOn); toast(barOn ? 'Slider bar shown' : 'Slider bar hidden'); return; }
      close();
      setTimeout(() => ({
        toc: () => open($('#tocPanel')), read: openReader, pdf, print: doPrint, share: openShare,
        full: toggleFull, auto: () => autoT ? (stopAuto(), toast('Auto flip stopped')) : startAuto(), first: () => go(0)
      })[a](), 200);
    });

    const scrub = $('#scrub');
    scrub.addEventListener('input', () => { $('#pageLabel').textContent = label(+scrub.value); $('#scrubFill').style.width = (+scrub.value / LAST * 100) + '%'; });
    scrub.addEventListener('change', () => go(+scrub.value));

    addEventListener('keydown', e => {
      if (e.target.matches('input')) { if (e.key === 'Escape') close(); return; }
      const k = e.key;
      if (k === 'Escape') { if (openEl) close(); else resetZoom(true); return; }
      if (openEl) return;
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); next(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); prev(); }
      else if (k === 'Home') go(0);
      else if (k === 'End') go(LAST);
      else if (k === '+' || k === '=') $('#btnZoomIn').click();
      else if (k === '-' || k === '_') $('#btnZoomOut').click();
      else if (k === '0') resetZoom(true);
      else if (k === 'f' || k === 'F') toggleFull();
    });

    /* Ignore height-only jitters from the mobile address bar / keyboard: they would
       re-layout the book in the middle of a page turn and cause a visible stutter. */
    let rT, lastW = innerWidth, lastH = innerHeight;
    addEventListener('resize', () => {
      const w = innerWidth, h = innerHeight;
      if (w === lastW && Math.abs(h - lastH) < 160 && !fsEl()) return;
      lastW = w; lastH = h;
      clearTimeout(rT); rT = setTimeout(fit, 80);
    });
    addEventListener('orientationchange', () => setTimeout(fit, 250));
    addEventListener('hashchange', () => { const p = hashPage(); if (p !== null && p !== current) go(p); });
    ['pointerdown', 'keydown'].forEach(ev => stage.addEventListener(ev, () => { stopAuto(); }, { passive: true }));
  }

  let barOn = store.get('nm-ebook:bar', '0') === '1';
  function setBar(on) {
    barOn = on; store.set('nm-ebook:bar', on ? '1' : '0');
    $('#scrubWrap').hidden = !on;
    $('#barTxt').textContent = on ? 'Slider Bar: On' : 'Slider Bar: Off';
    setTimeout(fit, 30);
  }

  function hashPage() {
    const m = location.hash.match(/p=(\d+)/);
    return m ? clamp(parseInt(m[1], 10), 0, LAST) : null;
  }

  /* =====================================================
     BOOT
     ===================================================== */
  let shown = false;
  function showApp() {
    if (shown) return; shown = true;
    app.classList.remove('is-hidden');
    const fromHash = hashPage();
    const saved = clamp(parseInt(store.get(KEY_PAGE, '0'), 10) || 0, 0, LAST);
    const start = fromHash !== null ? fromHash : saved;
    initBook(start);
    requestAnimationFrame(() => setTimeout(() => app.classList.add('ready'), 60));
    setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 50)))(sound.warm, { timeout: 2500 }), 1600);
    if (fromHash === null && saved > 0) {
      setTimeout(() => toast(`Continuing from page <b>${label(saved)}</b>`, 6000, [['Start from beginning', () => go(0)]]), 900);
    } else {
      setTimeout(() => { $('#hint').classList.add('on'); setTimeout(hideHint, 4200); }, 1200);
    }
  }

  buildToc();
  setFs(fs);
  sound.sync();
  wire();
  $('#scrubWrap').hidden = !barOn;
  $('#barTxt').textContent = barOn ? 'Slider Bar: On' : 'Slider Bar: Off';
  intro.start();

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();
