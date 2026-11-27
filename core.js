window.NeonCore = (() => {
  'use strict';

  const STORAGE_KEY = 'neon_keepsake_studio_v3';
  const DB_NAME = 'NeonKeepsakeDB_v3';
  const DB_STORE = 'media';
  const FOOTER_HANDLE = '@thedarkgeekdc';
  const FOOTER_URL = 'https://thedarkgeekdc2.github.io/';
  const EXPORT_WM = 'THEDARKGEEKDC';

  function formatToday() {
    const d = new Date();
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    return `${String(d.getDate()).padStart(2,'0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }

  // =========================================================================
  // 1. ALL 6 TEMPLATES (COVER + PRE-WRITTEN LETTER + CLOSING DEFAULTS)
  // =========================================================================
  const TEMPLATES = {
    love: {
      id: 'love',
      name: 'Couple Love',
      accent: '#ff1e42',
      accent2: '#ff6b8b',
      bg: '#000000',
      frame: 'heart',
      wave: 'ecg',
      title: 'I Love You',
      subtitle: 'Partner 1 ♥ Partner 2',
      date: formatToday(),
      labels: ['You', 'Me', 'Our Heart'],
      fpColors: ['#ff1e42', '#ff1e42', '#ff1e42', '#ff385c'],
      showMilestone: false,
      specialAction: null,
      letter: {
        salutation: 'Dear Baby,',
        body: 'Every single heartbeat reminds me how lucky I am to have you in my life. From your smile that lights up my darkest days to the quiet moments we share, you mean the entire world to me. Thank you for being my safe place, my best friend, and my forever love.',
        closing: 'Yours lovingly,',
        signature: 'DKC'
      },
      closing: {
        badge: 'FOREVER & ALWAYS',
        heading: 'Thank You For Being Mine',
        message: 'May our story stay bright, warm, and endless — today, tomorrow, and every heartbeat after.'
      }
    },
    birthday: {
      id: 'birthday',
      name: 'Birthday Special',
      accent: '#ff2e93',
      accent2: '#ffb703',
      bg: '#06040c',
      frame: 'cake',
      wave: 'sparkle',
      title: 'Happy Birthday',
      subtitle: 'Dear Baby ✨',
      date: formatToday(),
      labels: ['Wisher', 'Birthday Star', 'Wish Seal'],
      fpColors: ['#ff2e93', '#ffb703', '#ff2e93', '#ffb703'],
      showMilestone: false,
      specialAction: {
        idleTitle: '🎂 Press & Hold to Blow Candles',
        idleSub: 'Make a wish & hold for 1.5 seconds',
        doneTitle: '🎉 Wish Made! Happy Birthday!',
        doneSub: 'Tap Clear Stamps to relight the candles'
      },
      letter: {
        salutation: 'Dear Baby,',
        body: 'Wishing you a very Happy Birthday! May this special year bring you endless laughter, unforgettable memories, and every dream your heart wishes for. Keep shining just the way you do — you make every day around you brighter and happier.',
        closing: 'Yours lovingly,',
        signature: 'DKC'
      },
      closing: {
        badge: 'MAKE A WISH ✨',
        heading: 'Once Again, Happy Birthday!',
        message: 'Thank you for being so wonderful. Cheers to another amazing year of joy, love, and success!'
      }
    },
    anniversary: {
      id: 'anniversary',
      name: 'Marriage Anniversary',
      accent: '#f5c542',
      accent2: '#ff6b8b',
      bg: '#050406',
      frame: 'anniversary',
      wave: 'infinity',
      title: 'Happy Anniversary',
      subtitle: 'Husband ♥ Wife',
      date: formatToday(),
      milestone: '5TH YEAR',
      labels: ['Husband', 'Wife', 'Forever'],
      fpColors: ['#f5c542', '#ff6b8b', '#f5c542', '#ff6b8b'],
      showMilestone: true,
      specialAction: null,
      letter: {
        salutation: 'My Dearest Partner,',
        body: 'Happy Marriage Anniversary! Looking back at every milestone we have crossed together fills my heart with gratitude. Through every season of life, your love and support have been my greatest blessing. Here is to a lifetime more of walking hand in hand.',
        closing: 'Forever yours,',
        signature: 'DKC'
      },
      closing: {
        badge: 'TOGETHER FOREVER ∞',
        heading: 'Happy Anniversary Once Again',
        message: 'Thank you for every beautiful memory. May your bond grow deeper and brighter with every passing year.'
      }
    },
    friends: {
      id: 'friends',
      name: 'Best Friends',
      accent: '#00e5ff',
      accent2: '#b44cff',
      bg: '#04070d',
      frame: 'hexagon',
      wave: 'vibe',
      title: 'Best Friends Forever',
      subtitle: 'Dost 1 ★ Dost 2',
      date: formatToday(),
      labels: ['Friend 1', 'Friend 2', 'BFF Bond'],
      fpColors: ['#00e5ff', '#b44cff', '#00e5ff', '#b44cff'],
      showMilestone: false,
      specialAction: null,
      letter: {
        salutation: 'Hey Bestie,',
        body: 'Thank you for being the kind of friend who turns ordinary days into the funniest stories. Whether it is late-night talks, crazy laughs, or standing by each other without saying a word, life is ten times better with you on my team. No distance can ever change our bond!',
        closing: 'Always your partner-in-crime,',
        signature: 'DKC'
      },
      closing: {
        badge: 'BFF FOR LIFE ⚡',
        heading: 'Thank You For Always Being There',
        message: 'Stay crazy, stay awesome, and let us keep making legendary memories together!'
      }
    },
    festive: {
      id: 'festive',
      name: 'Festive Wishes',
      accent: '#ff9e00',
      accent2: '#ffd166',
      bg: '#0a0502',
      frame: 'arch',
      wave: 'diya',
      title: 'Happy Diwali',
      subtitle: 'Warm Wishes From Family ✨',
      date: formatToday(),
      labels: ['Blessings', 'Love', 'Family Seal'],
      fpColors: ['#ff9e00', '#ffd166', '#ff9e00', '#ffd166'],
      showMilestone: false,
      specialAction: {
        idleTitle: '🪔 Press & Hold to Light the Diya',
        idleSub: 'Hold 1.5s to ignite festive glow',
        doneTitle: '✨ Diya Lit! May Light Fill Your Home',
        doneSub: 'Tap Clear Stamps to light again'
      },
      letter: {
        salutation: 'Dear Family & Friends,',
        body: 'May the warm glow of diyas illuminate your home with peace, prosperity, and endless happiness. Wishing you and your loved ones good health, bright beginnings, and sweet moments of celebration throughout the year ahead.',
        closing: 'With warm regards & blessings,',
        signature: 'DKC'
      },
      closing: {
        badge: 'FESTIVE BLESSINGS 🪔',
        heading: 'Warm Festive Wishes Again!',
        message: 'Thank you for filling our lives with warmth and togetherness. Stay blessed and radiant always.'
      }
    },
    custom: {
      id: 'custom',
      name: 'Custom Studio',
      accent: '#ff1e42',
      accent2: '#ff758f',
      bg: '#030306',
      frame: 'heart',
      wave: 'ecg',
      title: 'Special Memory',
      subtitle: 'Your Custom Names ✨',
      date: formatToday(),
      labels: ['Stamp 1', 'Stamp 2', 'Together'],
      fpColors: ['#ff1e42', '#ff758f', '#ff1e42', '#ff758f'],
      showMilestone: false,
      specialAction: null,
      letter: {
        salutation: 'Dear Special One,',
        body: 'This little keepsake was crafted just for you. Some moments deserve to be remembered forever, and this card holds a piece of our story, warmth, and gratitude. Keep smiling and keep shining wherever life takes you.',
        closing: 'With lots of love,',
        signature: 'DKC'
      },
      closing: {
        badge: 'MADE WITH LOVE ✨',
        heading: 'Thank You!',
        message: 'Wishing you happiness, peace, and countless beautiful moments ahead.'
      }
    }
  };

  // =========================================================================
  // 2. STATE MANAGEMENT (LOCALSTORAGE + INDEXEDDB FOR HD PHOTO & VOICE)
  // =========================================================================
  function createDefaultState() {
    const texts = {};
    const letters = {};
    const closings = {};
    Object.keys(TEMPLATES).forEach(k => {
      const t = TEMPLATES[k];
      texts[k] = {
        title: t.title,
        subtitle: t.subtitle,
        date: t.date,
        milestone: t.milestone || '5TH YEAR'
      };
      letters[k] = { ...t.letter };
      closings[k] = { ...t.closing };
    });

    return {
      templateId: 'love',
      photoX: 0,
      photoY: 0,
      photoZoom: 1,
      feather: 12,
      innerRim: true,
      showDate: true,
      showBottom: true,
      useSpecialAction: false,
      ritualDone: false,
      letterWatermarkOpacity: 0.17,
      letterFont: 'serif', // 'serif' | 'script' | 'clean'
      musicEnabled: true,
      ttsInStory: true,
      custom: {
        accent: '#ff1e42',
        accent2: '#ff758f',
        frame: 'heart',
        wave: 'ecg',
        label1: 'Stamp 1',
        label2: 'Stamp 2'
      },
      stamps: { b1: 0, b2: 0, b3L: 0, b3R: 0 },
      texts,
      letters,
      closings
    };
  }

  function loadState() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      const merged = {
        ...def,
        ...parsed,
        custom: { ...def.custom, ...(parsed.custom || {}) },
        stamps: { ...def.stamps, ...(parsed.stamps || {}) },
        texts: { ...def.texts },
        letters: { ...def.letters },
        closings: { ...def.closings }
      };
      Object.keys(TEMPLATES).forEach(k => {
        if (parsed.texts && parsed.texts[k]) merged.texts[k] = { ...def.texts[k], ...parsed.texts[k] };
        if (parsed.letters && parsed.letters[k]) merged.letters[k] = { ...def.letters[k], ...parsed.letters[k] };
        if (parsed.closings && parsed.closings[k]) merged.closings[k] = { ...def.closings[k], ...parsed.closings[k] };
      });
      return merged;
    } catch (_) {
      return def;
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    } catch (err) {
      console.warn('State save warning:', err);
    }
  }

  // =========================================================================
  // BULLETPROOF 3-LAYER MEDIA PERSISTENCE (INDEXEDDB + LOCALSTORAGE + SESSION)
  // Stores plain DataURL strings / ArrayBuffers — NEVER raw File handles!
  // =========================================================================
  const LS_PHOTO_KEYS = {
    current: 'neon_keepsake_photo_cur_v4',
    original: 'neon_keepsake_photo_orig_v4'
  };

  let cachedDbPromise = null;
  function openMediaDB() {
    if (cachedDbPromise) return cachedDbPromise;
    cachedDbPromise = new Promise((resolve, reject) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(DB_STORE)) {
            db.createObjectStore(DB_STORE);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => { cachedDbPromise = null; reject(req.error); };
      } catch (e) {
        cachedDbPromise = null;
        reject(e);
      }
    });
    return cachedDbPromise;
  }

  async function saveMediaBlob(key, value) {
    try {
      let payload = value;
      // Convert Blobs (like voice recordings) into plain { __kind, type, buffer } so Safari/Android IDB never fails
      if (value && typeof Blob !== 'undefined' && value instanceof Blob) {
        const buf = await value.arrayBuffer();
        payload = { __kind: 'bin', type: value.type || 'application/octet-stream', buffer: buf };
      }
      const db = await openMediaDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readwrite');
        if (payload === null || payload === undefined) tx.objectStore(DB_STORE).delete(key);
        else tx.objectStore(DB_STORE).put(payload, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.warn('IndexedDB save fallback:', err);
      return false;
    }
  }

  async function loadMediaBlob(key) {
    try {
      const db = await openMediaDB();
      const raw = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, 'readonly');
        const req = tx.objectStore(DB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (!raw) return null;
      if (raw && raw.__kind === 'bin' && raw.buffer) {
        return new Blob([raw.buffer], { type: raw.type || 'application/octet-stream' });
      }
      return raw;
    } catch (err) {
      console.warn('IndexedDB load fallback:', err);
      return null;
    }
  }

  function dataUrlToImage(src) {
    return new Promise((resolve, reject) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = async () => {
        try { if (img.decode) await img.decode(); } catch (_) {}
        if ((img.naturalWidth || img.width) > 0) resolve(img);
        else reject(new Error('Decoded image has 0 width'));
      };
      img.onerror = e => reject(e);
      img.src = src;
    });
  }

  function blobToImage(blobOrStr) {
    if (!blobOrStr) return Promise.resolve(null);
    if (typeof blobOrStr === 'string') return dataUrlToImage(blobOrStr);
    // Prefer FileReader DataURL first (works reliably in Android WebViews & avoids temporary picker URL issues)
    return new Promise((resolve, reject) => {
      try {
        const reader = new FileReader();
        reader.onload = () => {
          dataUrlToImage(reader.result).then(resolve).catch(reject);
        };
        reader.onerror = () => {
          // Fallback to ObjectURL
          const url = URL.createObjectURL(blobOrStr);
          dataUrlToImage(url)
            .then(img => { URL.revokeObjectURL(url); resolve(img); })
            .catch(err => { URL.revokeObjectURL(url); reject(err); });
        };
        reader.readAsDataURL(blobOrStr);
      } catch (err) {
        reject(err);
      }
    });
  }

  function canvasToBoundedDataUrl(srcCanvasOrImg, preferPng, maxDim, jpegQuality = 0.88) {
    const sw = srcCanvasOrImg.naturalWidth || srcCanvasOrImg.width || 0;
    const sh = srcCanvasOrImg.naturalHeight || srcCanvasOrImg.height || 0;
    if (!sw || !sh) return null;
    const scale = Math.min(1, maxDim / Math.max(sw, sh));
    const w = Math.max(1, Math.round(sw * scale));
    const h = Math.max(1, Math.round(sh * scale));
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    c.getContext('2d').drawImage(srcCanvasOrImg, 0, 0, w, h);
    if (preferPng) return c.toDataURL('image/png');
    return c.toDataURL('image/jpeg', jpegQuality);
  }

  function safeWriteWebStorage(key, dataUrl) {
    if (!dataUrl) {
      try { localStorage.removeItem(key); } catch (_) {}
      try { sessionStorage.removeItem(key); } catch (_) {}
      return true;
    }
    try {
      localStorage.setItem(key, dataUrl);
      return true;
    } catch (_) {
      try {
        sessionStorage.setItem(key, dataUrl);
        return true;
      } catch (__) {
        return false;
      }
    }
  }

  function safeReadWebStorage(key) {
    try {
      const v = localStorage.getItem(key);
      if (v) return v;
    } catch (_) {}
    try {
      const v = sessionStorage.getItem(key);
      if (v) return v;
    } catch (_) {}
    return null;
  }

  // Saves photo SYNCHRONOUSLY to localStorage/sessionStorage (instant cross-page sync!)
  // AND asynchronously at full quality to IndexedDB as a plain DataURL string.
  async function savePhotoData(slot, canvasOrImg, preferPng = false) {
    const idbKey = slot === 'original' ? 'photoOriginal' : 'photoCurrent';
    const lsKey = LS_PHOTO_KEYS[slot] || LS_PHOTO_KEYS.current;

    if (!canvasOrImg) {
      safeWriteWebStorage(lsKey, null);
      await saveMediaBlob(idbKey, null);
      return true;
    }

    // Full-quality string for IndexedDB (up to 960px)
    const fullUrl = canvasToBoundedDataUrl(canvasOrImg, preferPng, 960, 0.90);
    // Compact backup for localStorage (guaranteed to fit comfortably inside 5MB quota!)
    let compactUrl = fullUrl;
    if (compactUrl && compactUrl.length > 1800000) {
      compactUrl = canvasToBoundedDataUrl(canvasOrImg, preferPng, 640, 0.84);
    }
    if (compactUrl && compactUrl.length > 1800000) {
      compactUrl = canvasToBoundedDataUrl(canvasOrImg, false, 640, 0.80);
    }

    // 1. Synchronous immediate write (never aborted if user immediately clicks Page 2!)
    safeWriteWebStorage(lsKey, compactUrl);

    // 2. Full-quality IndexedDB write (plain String, immune to Android/Safari File cloning bugs!)
    await saveMediaBlob(idbKey, fullUrl);
    return true;
  }

  // Loads photo reliably from IndexedDB -> localStorage -> sessionStorage
  async function loadPhotoImage(slot = 'current') {
    const idbKey = slot === 'original' ? 'photoOriginal' : 'photoCurrent';
    const lsKey = LS_PHOTO_KEYS[slot] || LS_PHOTO_KEYS.current;

    // Try IndexedDB first (highest resolution & full transparency)
    const idbVal = await loadMediaBlob(idbKey);
    if (idbVal) {
      try {
        const img = await blobToImage(idbVal);
        if (img && (img.naturalWidth || img.width) > 0) return img;
      } catch (e) {
        console.warn('IDB photo decode failed, trying web storage backup:', e);
      }
    }

    // Fallback to localStorage / sessionStorage
    const lsVal = safeReadWebStorage(lsKey);
    if (lsVal) {
      try {
        const img = await dataUrlToImage(lsVal);
        if (img && (img.naturalWidth || img.width) > 0) return img;
      } catch (e) {
        console.warn('Web storage photo decode failed:', e);
      }
    }
    return null;
  }

  function getActiveConfig(st) {
    const base = TEMPLATES[st.templateId] || TEMPLATES.love;
    if (st.templateId !== 'custom') return base;
    return {
      ...base,
      accent: st.custom.accent,
      accent2: st.custom.accent2,
      frame: st.custom.frame,
      wave: st.custom.wave,
      labels: [st.custom.label1 || 'Stamp 1', st.custom.label2 || 'Stamp 2', 'Together'],
      fpColors: [st.custom.accent, st.custom.accent2, st.custom.accent, st.custom.accent2]
    };
  }

  function hexToRgba(hex, alpha) {
    const h = (hex || '#ff1e42').replace('#', '');
    const full = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
    const num = parseInt(full, 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  }

  function applyThemeCSS(cfg) {
    const root = document.documentElement;
    root.style.setProperty('--accent', cfg.accent);
    root.style.setProperty('--accent2', cfg.accent2);
    root.style.setProperty('--accent-glow', hexToRgba(cfg.accent, 0.45));
    root.style.setProperty('--card-bg', cfg.bg);
  }

  // =========================================================================
  // 3. SHARED GRAPHICS: FRAMES, PHOTO CLIPPING, WAVES & PROCEDURAL FINGERPRINTS
  // =========================================================================
  function traceFramePath(ctx, type, cx, cy, size) {
    ctx.beginPath();
    if (type === 'heart' || type === 'anniversary') {
      const s = size * 0.48;
      const topY = cy - s * 0.36;
      ctx.moveTo(cx, cy + s * 0.96);
      ctx.bezierCurveTo(cx - s * 1.18, cy + s * 0.34, cx - s * 1.16, topY - s * 0.56, cx - s * 0.54, topY - s * 0.56);
      ctx.bezierCurveTo(cx - s * 0.16, topY - s * 0.56, cx, topY - s * 0.14, cx, topY + s * 0.04);
      ctx.bezierCurveTo(cx, topY - s * 0.14, cx + s * 0.16, topY - s * 0.56, cx + s * 0.54, topY - s * 0.56);
      ctx.bezierCurveTo(cx + s * 1.16, topY - s * 0.56, cx + s * 1.18, cy + s * 0.34, cx, cy + s * 0.96);
      ctx.closePath();
    } else if (type === 'cake') {
      const w = size * 0.82;
      const h = size * 0.64;
      const left = cx - w / 2;
      const top = cy - h / 2 + size * 0.11;
      const r = size * 0.09;
      ctx.moveTo(left + r, top);
      ctx.lineTo(left + w - r, top);
      ctx.quadraticCurveTo(left + w, top, left + w, top + r);
      ctx.lineTo(left + w, top + h - r * 0.7);
      ctx.quadraticCurveTo(left + w, top + h, left + w - r, top + h);
      ctx.lineTo(left + r, top + h);
      ctx.quadraticCurveTo(left, top + h, left, top + h - r * 0.7);
      ctx.lineTo(left, top + r);
      ctx.quadraticCurveTo(left, top, left + r, top);
      ctx.closePath();
    } else if (type === 'hexagon') {
      const rx = size * 0.45;
      const ry = size * 0.47;
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        const px = cx + Math.cos(a) * rx;
        const py = cy + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    } else if (type === 'arch') {
      const w = size * 0.78;
      const h = size * 0.84;
      const left = cx - w / 2;
      const right = cx + w / 2;
      const bottom = cy + h / 2;
      const archStart = cy - h * 0.04;
      const top = cy - h / 2;
      ctx.moveTo(left, bottom - size * 0.05);
      ctx.lineTo(left, archStart);
      ctx.quadraticCurveTo(left, top + size * 0.1, cx, top);
      ctx.quadraticCurveTo(right, top + size * 0.1, right, archStart);
      ctx.lineTo(right, bottom - size * 0.05);
      ctx.quadraticCurveTo(right, bottom, right - size * 0.05, bottom);
      ctx.lineTo(left + size * 0.05, bottom);
      ctx.quadraticCurveTo(left, bottom, left, bottom - size * 0.05);
      ctx.closePath();
    } else if (type === 'circle') {
      ctx.arc(cx, cy, size * 0.44, 0, Math.PI * 2);
      ctx.closePath();
    } else {
      const s = size * 0.82;
      ctx.roundRect(cx - s / 2, cy - s / 2, s, s, size * 0.13);
      ctx.closePath();
    }
  }

  function drawCakeDetails(ctx, cx, cy, size, scale, c1, c2, time, blownOut) {
    const w = size * 0.82;
    const h = size * 0.64;
    const left = cx - w / 2;
    const top = cy - h / 2 + size * 0.11;
    const bottom = top + h;

    ctx.save();
    ctx.beginPath();
    const drips = 7;
    const step = w / drips;
    ctx.moveTo(left + 4 * scale, top + 6 * scale);
    for (let i = 0; i < drips; i++) {
      const x1 = left + i * step;
      const drop = (i % 2 === 0 ? 18 : 12) * scale;
      ctx.quadraticCurveTo(x1 + step * 0.5, top + drop, x1 + step, top + 6 * scale);
    }
    ctx.shadowColor = c2;
    ctx.shadowBlur = 12 * scale;
    ctx.strokeStyle = c2;
    ctx.lineWidth = 2.6 * scale;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx - w * 0.58, bottom + 4 * scale);
    ctx.lineTo(cx + w * 0.58, bottom + 4 * scale);
    ctx.strokeStyle = c2;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();

    const candleOffsets = [-w * 0.22, 0, w * 0.22];
    const candleHeights = [size * 0.15, size * 0.19, size * 0.15];
    const cw = size * 0.048;

    candleOffsets.forEach((dx, idx) => {
      const ch = candleHeights[idx];
      const x = cx + dx - cw / 2;
      const y = top - ch;

      ctx.shadowColor = idx === 1 ? c1 : c2;
      ctx.shadowBlur = 10 * scale;
      ctx.fillStyle = 'rgba(18, 10, 24, 0.9)';
      ctx.strokeStyle = idx === 1 ? c1 : c2;
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.roundRect(x, y, cw, ch, 3 * scale);
      ctx.fill();
      ctx.stroke();

      const fx = cx + dx;
      const fy = y - 5 * scale;
      if (!blownOut) {
        const flicker = Math.sin(time * 9 + idx * 2.1) * 2.2 * scale;
        const fh = (15 + Math.sin(time * 13 + idx) * 2) * scale;
        ctx.save();
        ctx.shadowColor = '#ffbe0b';
        ctx.shadowBlur = 18 * scale;
        ctx.beginPath();
        ctx.moveTo(fx, fy + 2 * scale);
        ctx.bezierCurveTo(fx - 7 * scale, fy - 4 * scale, fx - 5 * scale + flicker * 0.4, fy - fh * 0.7, fx + flicker, fy - fh);
        ctx.bezierCurveTo(fx + 5 * scale + flicker * 0.4, fy - fh * 0.7, fx + 7 * scale, fy - 4 * scale, fx, fy + 2 * scale);
        const grad = ctx.createRadialGradient(fx, fy - fh * 0.3, 1, fx, fy - fh * 0.45, fh);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.35, '#ffe066');
        grad.addColorStop(0.75, '#ff7b00');
        grad.addColorStop(1, 'rgba(255,46,147,0.6)');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      } else {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.6 * scale;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        const sway = Math.sin(time * 3 + idx) * 5 * scale;
        ctx.bezierCurveTo(fx - 4 * scale, fy - 10 * scale, fx + sway, fy - 18 * scale, fx - sway * 0.6, fy - 28 * scale);
        ctx.stroke();
        ctx.restore();
      }
    });
    ctx.restore();
  }

  function drawAnniversaryRings(ctx, cx, cy, size, scale, c1, c2) {
    const ry = cy + size * 0.42;
    const r = size * 0.055;
    ctx.save();
    ctx.lineWidth = 2.6 * scale;
    ctx.shadowColor = c1;
    ctx.shadowBlur = 12 * scale;
    ctx.strokeStyle = c1;
    ctx.beginPath();
    ctx.arc(cx - r * 0.72, ry, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.shadowColor = c2;
    ctx.strokeStyle = c2;
    ctx.beginPath();
    ctx.arc(cx + r * 0.72, ry, r, 0, Math.PI * 2);
    ctx.stroke();

    const dx = cx + r * 0.72;
    const dy = ry - r - 2 * scale;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#ffffff';
    ctx.shadowBlur = 8 * scale;
    ctx.beginPath();
    ctx.moveTo(dx, dy - 4 * scale);
    ctx.lineTo(dx + 3 * scale, dy);
    ctx.lineTo(dx, dy + 4 * scale);
    ctx.lineTo(dx - 3 * scale, dy);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawArchDiyaCrest(ctx, cx, cy, size, scale, c1, c2, time, litBoost) {
    const dy = cy + size * 0.42;
    const w = size * 0.14;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - w, dy);
    ctx.quadraticCurveTo(cx, dy + w * 0.85, cx + w, dy);
    ctx.quadraticCurveTo(cx, dy + w * 0.25, cx - w, dy);
    ctx.closePath();
    ctx.fillStyle = '#241102';
    ctx.shadowColor = c1;
    ctx.shadowBlur = 14 * scale;
    ctx.fill();
    ctx.strokeStyle = c2;
    ctx.lineWidth = 2.2 * scale;
    ctx.stroke();

    const boost = litBoost ? 1.38 : 1;
    const fh = (15 * boost + Math.sin(time * 10) * 1.8) * scale;
    const sway = Math.sin(time * 7) * 1.6 * scale;
    ctx.beginPath();
    ctx.moveTo(cx, dy - 1 * scale);
    ctx.bezierCurveTo(cx - 7 * scale * boost, dy - 6 * scale, cx - 4 * scale, dy - fh * 0.75, cx + sway, dy - fh);
    ctx.bezierCurveTo(cx + 4 * scale, dy - fh * 0.75, cx + 7 * scale * boost, dy - 6 * scale, cx, dy - 1 * scale);
    const g = ctx.createRadialGradient(cx, dy - fh * 0.35, 1, cx, dy - fh * 0.45, fh);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.45, '#ffd166');
    g.addColorStop(1, '#ff7b00');
    ctx.shadowColor = '#ffb703';
    ctx.shadowBlur = (litBoost ? 26 : 16) * scale;
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  function drawHexagonCorners(ctx, cx, cy, size, scale, c1, c2) {
    const rx = size * 0.45;
    const ry = size * 0.47;
    ctx.save();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 3.2 * scale, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#ffffff' : c2;
      ctx.shadowColor = i % 2 === 0 ? c1 : c2;
      ctx.shadowBlur = 10 * scale;
      ctx.fill();
    }
    ctx.restore();
  }

  function drawNeonBorder(ctx, cfg, st, cx, cy, size, scale, time) {
    const type = cfg.frame;
    const c1 = cfg.accent;
    const c2 = cfg.accent2;

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    traceFramePath(ctx, type, cx, cy, size);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.lineWidth = 10 * scale;
    ctx.stroke();

    traceFramePath(ctx, type, cx, cy, size);
    ctx.shadowColor = c1;
    ctx.shadowBlur = 28 * scale;
    ctx.strokeStyle = hexToRgba(c1, 0.55);
    ctx.lineWidth = 7.5 * scale;
    ctx.stroke();

    traceFramePath(ctx, type, cx, cy, size);
    ctx.shadowColor = c1;
    ctx.shadowBlur = 14 * scale;
    ctx.strokeStyle = c1;
    ctx.lineWidth = 3.8 * scale;
    ctx.stroke();

    traceFramePath(ctx, type, cx, cy, size);
    ctx.shadowBlur = 4 * scale;
    ctx.strokeStyle = '#ffffff';
    ctx.globalAlpha = 0.82;
    ctx.lineWidth = 1.3 * scale;
    ctx.stroke();
    ctx.globalAlpha = 1;

    if (st.innerRim) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(0.955, 0.955);
      ctx.translate(-cx, -cy);
      traceFramePath(ctx, type, cx, cy, size);
      ctx.shadowColor = c2;
      ctx.shadowBlur = 6 * scale;
      ctx.strokeStyle = hexToRgba(c2, 0.45);
      ctx.lineWidth = 1.1 * scale;
      ctx.stroke();
      ctx.restore();
    }

    if (type === 'cake') drawCakeDetails(ctx, cx, cy, size, scale, c1, c2, time, st.ritualDone);
    else if (type === 'anniversary') drawAnniversaryRings(ctx, cx, cy, size, scale, c1, c2);
    else if (type === 'arch') drawArchDiyaCrest(ctx, cx, cy, size, scale, c1, c2, time, st.ritualDone);
    else if (type === 'hexagon') drawHexagonCorners(ctx, cx, cy, size, scale, c1, c2);

    ctx.restore();
  }

  function drawPhotoInsideFrame(ctx, cfg, st, photoImg, cx, cy, size, scale) {
    if (!photoImg) return;
    const iw = photoImg.naturalWidth || photoImg.width || 0;
    const ih = photoImg.naturalHeight || photoImg.height || 0;
    if (!iw || !ih) return;
    const fitScale = Math.max((size * 0.96) / iw, (size * 0.96) / ih);
    const drawW = iw * fitScale * st.photoZoom;
    const drawH = ih * fitScale * st.photoZoom;
    const ox = st.photoX * (size / 260);
    const oy = st.photoY * (size / 260);

    ctx.save();
    traceFramePath(ctx, cfg.frame, cx, cy, size);
    ctx.clip();

    ctx.fillStyle = cfg.bg;
    ctx.fillRect(cx - size * 0.6, cy - size * 0.6, size * 1.2, size * 1.2);
    ctx.drawImage(photoImg, cx - drawW / 2 + ox, cy - drawH / 2 + oy, drawW, drawH);

    if (st.feather > 0) {
      const f = st.feather * scale;
      ctx.save();
      traceFramePath(ctx, cfg.frame, cx, cy, size);
      ctx.strokeStyle = cfg.bg;
      ctx.shadowColor = cfg.bg;
      ctx.shadowBlur = f * 1.65;
      ctx.lineWidth = f * 1.35;
      ctx.stroke();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawCenteredMiniHeart(ctx, cx, cy, r, c1, c2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.moveTo(0, r * 0.72);
    ctx.bezierCurveTo(-r * 1.15, r * 0.08, -r * 1.05, -r * 0.88, -r * 0.48, -r * 0.88);
    ctx.bezierCurveTo(-r * 0.14, -r * 0.88, 0, -r * 0.45, 0, -r * 0.30);
    ctx.bezierCurveTo(0, -r * 0.45, r * 0.14, -r * 0.88, r * 0.48, -r * 0.88);
    ctx.bezierCurveTo(r * 1.05, -r * 0.88, r * 1.15, r * 0.08, 0, r * 0.72);
    ctx.closePath();

    const grad = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r * 1.1);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.28, c2);
    grad.addColorStop(1, c1);
    ctx.shadowColor = c1;
    ctx.shadowBlur = r * 1.25;
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  function drawFourPointStar(ctx, cx, cy, r, c1, c2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r : r * 0.34;
      if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.shadowColor = c2;
    ctx.shadowBlur = r * 1.1;
    ctx.fillStyle = c1;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawMiddleWave(ctx, w, h, cfg, phase, excited) {
    const cy = h * 0.5;
    const cx = w * 0.5;
    const scale = h / 54;
    const c1 = cfg.accent;
    const c2 = cfg.accent2;
    const waveType = cfg.wave;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const padX = w * 0.05;
    const span = w - padX * 2;
    const beatPulse = excited
      ? (1 + Math.sin(phase * 10) * 0.16)
      : (1 + Math.pow(Math.max(0, Math.sin(phase * 4.2)), 6) * 0.18);

    if (waveType === 'ecg') {
      const amp = h * 0.34;
      ctx.beginPath();
      const steps = 160;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = padX + u * span;
        const scroll = ((u * 2.2 - phase * 0.38) % 1 + 1) % 1;
        let yOff = 0;
        if (scroll > 0.18 && scroll < 0.28) yOff = -Math.sin(((scroll - 0.18) / 0.10) * Math.PI) * 0.18;
        else if (scroll >= 0.34 && scroll < 0.38) yOff = ((scroll - 0.34) / 0.04) * 0.24;
        else if (scroll >= 0.38 && scroll < 0.43) yOff = 0.24 - ((scroll - 0.38) / 0.05) * 1.24;
        else if (scroll >= 0.43 && scroll < 0.48) yOff = -1.0 + ((scroll - 0.43) / 0.05) * 1.38;
        else if (scroll >= 0.48 && scroll < 0.52) yOff = 0.38 - ((scroll - 0.48) / 0.04) * 0.38;
        else if (scroll >= 0.58 && scroll < 0.72) yOff = -Math.sin(((scroll - 0.58) / 0.14) * Math.PI) * 0.26;

        const edgeFade = Math.sin(u * Math.PI);
        const distCenter = Math.abs(u - 0.5);
        const centerFade = distCenter < 0.07 ? 0 : Math.min(1, (distCenter - 0.07) / 0.06);
        const y = cy + yOff * amp * Math.min(1, edgeFade * 2.5) * centerFade;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.shadowColor = c1;
      ctx.shadowBlur = 12 * scale;
      ctx.strokeStyle = c1;
      ctx.lineWidth = 2.4 * scale;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 0.9 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 15 * scale, 0, Math.PI * 2);
      ctx.fillStyle = cfg.bg;
      ctx.fill();
      drawCenteredMiniHeart(ctx, cx, cy, 13.5 * scale * beatPulse, c1, c2);
    } else if (waveType === 'infinity') {
      const grad = ctx.createLinearGradient(padX, cy, w - padX, cy);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.35, c1);
      grad.addColorStop(0.65, c2);
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.moveTo(padX, cy);
      ctx.lineTo(w - padX, cy);
      ctx.strokeStyle = grad;
      ctx.shadowColor = c1;
      ctx.shadowBlur = 10 * scale;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, 28 * scale, 16 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = cfg.bg;
      ctx.fill();

      const rx = 18 * scale * beatPulse;
      const ry = 10 * scale * beatPulse;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = (i / 80) * Math.PI * 2;
        const denom = 1 + Math.sin(t) * Math.sin(t);
        const px = cx + (rx * Math.cos(t)) / denom;
        const py = cy + (ry * Math.sin(t) * Math.cos(t) * 1.9) / denom;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.shadowColor = c1;
      ctx.shadowBlur = 14 * scale;
      ctx.strokeStyle = c1;
      ctx.lineWidth = 2.8 * scale;
      ctx.stroke();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 0.9 * scale;
      ctx.stroke();
    } else if (waveType === 'sparkle' || waveType === 'diya') {
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const x = padX + u * span;
        const env = Math.sin(u * Math.PI);
        const y = cy + Math.sin(u * Math.PI * 8 - phase * 3.5) * (6 * scale) * env;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const grad = ctx.createLinearGradient(padX, cy, w - padX, cy);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, c2);
      grad.addColorStop(1, 'transparent');
      ctx.strokeStyle = grad;
      ctx.shadowColor = c1;
      ctx.shadowBlur = 10 * scale;
      ctx.lineWidth = 2 * scale;
      ctx.stroke();

      for (let k = 1; k <= 6; k++) {
        if (k === 3 || k === 4) continue;
        const x = padX + (k / 7) * span;
        const r = (2 + Math.abs(Math.sin(phase * 4 + k)) * 2) * scale;
        ctx.beginPath();
        ctx.arc(x, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = k % 2 === 0 ? c2 : c1;
        ctx.shadowColor = c2;
        ctx.shadowBlur = 8 * scale;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 15 * scale, 0, Math.PI * 2);
      ctx.fillStyle = cfg.bg;
      ctx.fill();
      drawFourPointStar(ctx, cx, cy, 14 * scale * beatPulse, c2, c1);
    } else if (waveType === 'vibe') {
      const bars = 24;
      const barSpan = span * 0.86;
      const startX = cx - barSpan / 2;
      for (let i = 0; i < bars; i++) {
        const u = i / (bars - 1);
        const x = startX + u * barSpan;
        if (Math.abs(x - cx) < 18 * scale) continue;
        const env = Math.sin(u * Math.PI);
        const bh = (6 + Math.abs(Math.sin(phase * 5 + i * 0.7)) * 22 * env) * scale;
        ctx.strokeStyle = i % 2 === 0 ? c1 : c2;
        ctx.shadowColor = i % 2 === 0 ? c1 : c2;
        ctx.shadowBlur = 8 * scale;
        ctx.lineWidth = 3 * scale;
        ctx.beginPath();
        ctx.moveTo(x, cy - bh / 2);
        ctx.lineTo(x, cy + bh / 2);
        ctx.stroke();
      }
      drawFourPointStar(ctx, cx, cy, 13 * scale * beatPulse, c1, c2);
    } else {
      const grad = ctx.createLinearGradient(padX, cy, w - padX, cy);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, c1);
      grad.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.moveTo(padX, cy);
      ctx.lineTo(w - padX, cy);
      ctx.strokeStyle = grad;
      ctx.shadowColor = c1;
      ctx.shadowBlur = 10 * scale;
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5 * scale, 0, Math.PI * 2);
      ctx.fillStyle = '#fff';
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFingerprintStamp(ctx, cx, cy, rx, ry, angleRad, color, progress, seed, showGuide) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angleRad);

    if (showGuide && progress < 0.99) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * 0.92, ry * 0.92, 0, 0, Math.PI * 2);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = hexToRgba(color, 0.32);
      ctx.lineWidth = Math.max(1, rx * 0.04);
      ctx.stroke();
      ctx.restore();
    }

    if (progress <= 0.01) {
      ctx.restore();
      return;
    }

    const bleed = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, ry * 1.05);
    bleed.addColorStop(0, hexToRgba(color, 0.22 * progress));
    bleed.addColorStop(0.7, hexToRgba(color, 0.08 * progress));
    bleed.addColorStop(1, 'transparent');
    ctx.fillStyle = bleed;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 1.02, ry * 1.02, 0, 0, Math.PI * 2);
    ctx.fill();

    const grow = 0.28 + 0.72 * Math.min(1, progress);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * grow, ry * grow, 0, 0, Math.PI * 2);
    ctx.clip();

    const ridgeCount = 13;
    ctx.lineCap = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = Math.max(2, rx * 0.12) * progress;

    for (let r = 1; r <= ridgeCount; r++) {
      const frac = r / ridgeCount;
      const a = rx * frac * 0.96;
      const b = ry * frac * 0.98;
      const coreShiftY = (seed % 2 === 0 ? 1 : -1) * ry * 0.08 * (1 - frac);
      const segments = 36;
      ctx.strokeStyle = hexToRgba(color, (0.55 + 0.42 * progress) * (1 - frac * 0.18));
      ctx.lineWidth = Math.max(1.1, (rx / 24) * (1.25 - frac * 0.28));

      let drawing = false;
      ctx.beginPath();
      for (let s = 0; s <= segments; s++) {
        const theta = (s / segments) * Math.PI * 2;
        const wave = Math.sin(theta * 3 + r * 0.9 + seed) * (rx * 0.032) +
                     Math.cos(theta * 5 - r * 0.6 + seed * 2) * (rx * 0.018);
        const px = Math.cos(theta) * (a + wave);
        const py = Math.sin(theta) * (b + wave * 1.15) + coreShiftY;
        const noise = Math.sin(s * 12.9898 + r * 78.233 + seed * 37.7) * 43758.5453;
        const fracNoise = noise - Math.floor(noise);
        const isGap = (fracNoise > 0.86) || (r > 7 && py > ry * 0.62 && Math.abs(px) < rx * 0.25);

        if (isGap) drawing = false;
        else {
          if (!drawing) { ctx.moveTo(px, py); drawing = true; }
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // =========================================================================
  // 4. SPEC-COMPLIANT PURE-JS QR CODE GENERATOR (VERIFIED FOR GITHUB URL)
  // =========================================================================
  const QR_EXP = new Uint8Array(512);
  const QR_LOG = new Uint8Array(256);
  (() => {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      QR_EXP[i] = x;
      QR_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) QR_EXP[i] = QR_EXP[i - 255];
  })();

  function gfMul(a, b) {
    return (a === 0 || b === 0) ? 0 : QR_EXP[QR_LOG[a] + QR_LOG[b]];
  }

  function rsEncode(data, ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const nxt = new Array(poly.length + 1).fill(0);
      const factor = QR_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        nxt[j] ^= poly[j];
        nxt[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = nxt;
    }
    const res = data.concat(new Array(ecLen).fill(0));
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 1; j < poly.length; j++) {
          res[i + j] ^= gfMul(poly[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  const qrCache = {};
  function generateQRMatrix(text) {
    if (qrCache[text]) return qrCache[text];
    const raw = Array.from(new TextEncoder().encode(text));
    const v3 = raw.length <= 42;
    const size = v3 ? 29 : 33;
    const dataCw = v3 ? 44 : 80;
    const ecCw = v3 ? 26 : 20;
    const align = v3 ? [6, 22] : [6, 26];
    const eccBits = v3 ? 0b00 : 0b01;

    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(raw.length, 8);
    raw.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, dataCw * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }
    const pads = [0xEC, 0x11];
    for (let p = 0; codewords.length < dataCw; p++) codewords.push(pads[p % 2]);

    const allCw = codewords.concat(rsEncode(codewords, ecCw));
    const mat = Array.from({ length: size }, () => new Uint8Array(size));
    const func = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        mat[r][c] = val ? 1 : 0;
        func[r][c] = 1;
      }
    };

    const drawFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const inO = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          const dark = inO && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFunc(tr + dr, tc + dc, dark);
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    for (const ar of align) {
      for (const ac of align) {
        if ((ar === 6 && ac === 6) || (ar === 6 && ac === align[align.length - 1]) || (ar === align[align.length - 1] && ac === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
          }
        }
      }
    }

    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (!func[8][i]) setFunc(8, i, false);
      if (!func[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }

    const stream = [];
    allCw.forEach(cw => { for (let b = 7; b >= 0; b--) stream.push((cw >> b) & 1); });

    let bi = 0, up = true;
    for (let c = size - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (let idx = 0; idx < size; idx++) {
        const r = up ? (size - 1 - idx) : idx;
        for (let dc = 0; dc >= -1; dc--) {
          const cc = c + dc;
          if (!func[r][cc]) {
            mat[r][cc] = bi < stream.length ? stream[bi++] : 0;
          }
        }
      }
      up = !up;
    }

    const maskCond = (m, r, c) => {
      if (m === 0) return (r + c) % 2 === 0;
      if (m === 1) return r % 2 === 0;
      if (m === 2) return c % 3 === 0;
      if (m === 3) return (r + c) % 3 === 0;
      if (m === 4) return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      if (m === 5) return ((r * c) % 2) + ((r * c) % 3) === 0;
      if (m === 6) return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    };

    const formatBits = (eccB, m) => {
      const data = (eccB << 3) | m;
      let rem = data;
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) ? 0x537 : 0);
      return ((data << 10) | rem) ^ 0x5412;
    };

    const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    const coords2 = [
      [size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],
      [8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]
    ];

    let bestMat = null, bestPen = 1e9;
    for (let m = 0; m < 8; m++) {
      const cand = mat.map(row => new Uint8Array(row));
      let dark = 0;
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!func[r][c] && maskCond(m, r, c)) cand[r][c] ^= 1;
          dark += cand[r][c];
        }
      }
      const fb = formatBits(eccBits, m);
      for (let i = 0; i < 15; i++) {
        const bit = (fb >> (14 - i)) & 1;
        cand[coords1[i][0]][coords1[i][1]] = bit;
        cand[coords2[i][0]][coords2[i][1]] = bit;
      }
      let pen = Math.abs(Math.floor((dark * 100) / (size * size)) - 50) * 10;
      for (let r = 0; r < size; r++) {
        let run = 1;
        for (let c = 1; c < size; c++) {
          if (cand[r][c] === cand[r][c - 1]) { run++; if (run === 5) pen += 3; else if (run > 5) pen += 1; }
          else run = 1;
        }
      }
      if (pen < bestPen) { bestPen = pen; bestMat = cand; }
    }

    qrCache[text] = bestMat;
    return bestMat;
  }

  function drawQRCode(ctx, text, x, y, boxSize) {
    const mat = generateQRMatrix(text);
    const n = mat.length;
    const quiet = 2;
    const cell = boxSize / (n + quiet * 2);

    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, boxSize, boxSize, boxSize * 0.08);
    ctx.fill();

    ctx.fillStyle = '#09090d';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (mat[r][c]) {
          ctx.fillRect(
            x + (c + quiet) * cell,
            y + (r + quiet) * cell,
            Math.ceil(cell),
            Math.ceil(cell)
          );
        }
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // 5. FULL 9:16 PAGE RENDERERS (PAGE 1, PAGE 2 LETTER, PAGE 3 CLOSING)
  // =========================================================================
  function drawSubtleExportWatermark(ctx, W, H) {
    ctx.save();
    ctx.font = `600 ${Math.round(W * 0.0176)}px Montserrat, sans-serif`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.075)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(EXPORT_WM, W - W * 0.032, H - H * 0.014);
    ctx.restore();
  }

  function drawExportBox(ctx, x, y, w, h, cfg, label, done, s) {
    ctx.save();
    ctx.fillStyle = 'rgba(14, 8, 12, 0.78)';
    ctx.strokeStyle = done ? cfg.accent : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 3.5 * s;
    if (done) {
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = 22 * s;
    }
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 34 * s);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.font = `600 ${Math.round(22 * s)}px Montserrat, sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.74)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText((label || '').toUpperCase(), x + w / 2, y + h - 18 * s);
    ctx.restore();
  }

  // PAGE 1 RENDERER
  function renderPage1(ctx, W, H, st, photoImg, timeSec, opts = {}) {
    const s = W / 1080;
    const cfg = getActiveConfig(st);
    const txt = st.texts[st.templateId];

    ctx.save();
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);

    const amb = ctx.createRadialGradient(W * 0.5, H * 0.28, 40 * s, W * 0.5, H * 0.28, W * 0.68);
    amb.addColorStop(0, hexToRgba(cfg.accent, 0.24));
    amb.addColorStop(1, 'transparent');
    ctx.fillStyle = amb;
    ctx.fillRect(0, 0, W, H);

    // Top Photo + Neon Border strictly ON TOP
    const frameSize = 800 * s;
    const frameCx = W * 0.5;
    const frameCy = (st.showBottom ? 510 : 610) * s;
    const frameScale = frameSize / 270;

    drawPhotoInsideFrame(ctx, cfg, st, photoImg, frameCx, frameCy, frameSize, frameScale);
    drawNeonBorder(ctx, cfg, st, frameCx, frameCy, frameSize, frameScale, timeSec);

    if (cfg.showMilestone && txt.milestone && txt.milestone.trim()) {
      ctx.save();
      const badgeText = txt.milestone.trim().toUpperCase();
      ctx.font = `700 ${Math.round(28 * s)}px Montserrat, sans-serif`;
      const tw = ctx.measureText(badgeText).width;
      const bw = Math.max(180 * s, tw + 56 * s);
      const bh = 56 * s;
      const bx = W * 0.5 - bw / 2;
      const by = frameCy - frameSize * 0.52;
      ctx.fillStyle = 'rgba(12,10,14,0.9)';
      ctx.strokeStyle = cfg.accent;
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = 22 * s;
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 28 * s);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = cfg.accent2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badgeText, W * 0.5, by + bh / 2 + s);
      ctx.restore();
    }

    // Middle Typography
    let curY = (st.showBottom ? 1020 : 1170) * s;

    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `400 ${Math.round(112 * s)}px "Great Vibes", cursive`;
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = 34 * s;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(txt.title || '', W * 0.5, curY);
    ctx.restore();
    curY += 86 * s;

    if (txt.subtitle && txt.subtitle.trim()) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.round(40 * s)}px "Playfair Display", Georgia, serif`;
      ctx.shadowColor = hexToRgba(cfg.accent, 0.7);
      ctx.shadowBlur = 16 * s;
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      ctx.fillText(txt.subtitle.trim(), W * 0.5, curY);
      ctx.restore();
      curY += 54 * s;
    }

    if (st.showDate && txt.date && txt.date.trim()) {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `600 ${Math.round(28 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = cfg.accent2;
      ctx.fillText(txt.date.trim().toUpperCase(), W * 0.5, curY);
      ctx.restore();
      curY += 34 * s;
    }

    // Centered Wave
    const waveW = W - 120 * s;
    const waveH = 148 * s;
    ctx.save();
    ctx.translate(60 * s, curY + 8 * s);
    drawMiddleWave(ctx, waveW, waveH, cfg, timeSec, Boolean(opts.excited));
    ctx.restore();

    // Bottom Interactive Section
    if (st.showBottom) {
      const showRitual = Boolean(cfg.specialAction) && st.useSpecialAction;
      const botY = 1445 * s;

      if (!showRitual) {
        const b1W = 248 * s, b1H = 292 * s;
        const b3W = 324 * s, b3H = 310 * s;
        const gap = 58 * s;
        const totalW = b1W + gap + b1W + gap + b3W;
        const startX = (W - totalW) / 2;
        const x1 = startX;
        const x2 = x1 + b1W + gap;
        const x3 = x2 + b1W + gap;
        const y1 = botY + (b3H - b1H) / 2;

        drawExportBox(ctx, x1, y1, b1W, b1H, cfg, cfg.labels[0], st.stamps.b1 >= 1, s);
        drawExportBox(ctx, x2, y1, b1W, b1H, cfg, cfg.labels[1], st.stamps.b2 >= 1, s);
        drawExportBox(ctx, x3, botY, b3W, b3H, cfg, cfg.labels[2], st.stamps.b3L >= 1 && st.stamps.b3R >= 1, s);

        ctx.save();
        ctx.font = `700 ${Math.round(54 * s)}px Montserrat, sans-serif`;
        ctx.fillStyle = cfg.accent2;
        ctx.shadowColor = cfg.accent;
        ctx.shadowBlur = 18 * s;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', x1 + b1W + gap / 2, botY + b3H / 2);
        ctx.fillText('=', x2 + b1W + gap / 2, botY + b3H / 2);
        ctx.restore();

        if (st.stamps.b1 > 0.01) drawFingerprintStamp(ctx, x1 + b1W * 0.5, y1 + b1H * 0.44, b1W * 0.30, b1H * 0.34, -0.06, cfg.fpColors[0], st.stamps.b1, 11, false);
        if (st.stamps.b2 > 0.01) drawFingerprintStamp(ctx, x2 + b1W * 0.5, y1 + b1H * 0.44, b1W * 0.30, b1H * 0.34, 0.06, cfg.fpColors[1], st.stamps.b2, 23, false);
        const rx3 = b3W * 0.22, ry3 = b3H * 0.32, sp3 = b3W * 0.125;
        if (st.stamps.b3L > 0.01) drawFingerprintStamp(ctx, x3 + b3W * 0.5 - sp3, botY + b3H * 0.45, rx3, ry3, -0.52, cfg.fpColors[2], st.stamps.b3L, 11, false);
        if (st.stamps.b3R > 0.01) drawFingerprintStamp(ctx, x3 + b3W * 0.5 + sp3, botY + b3H * 0.45, rx3, ry3, 0.52, cfg.fpColors[3], st.stamps.b3R, 23, false);
      } else {
        const pw = 820 * s, ph = 200 * s;
        const px = (W - pw) / 2, py = botY + 50 * s;
        ctx.save();
        ctx.fillStyle = 'rgba(16, 10, 16, 0.84)';
        ctx.strokeStyle = cfg.accent;
        ctx.shadowColor = cfg.accent;
        ctx.shadowBlur = 24 * s;
        ctx.lineWidth = 3 * s;
        ctx.beginPath();
        ctx.roundRect(px, py, pw, ph, 36 * s);
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 12 * s;
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${Math.round(40 * s)}px Montserrat, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(st.ritualDone ? cfg.specialAction.doneTitle : txt.title, W * 0.5, py + ph / 2);
        ctx.restore();
      }
    }

    if (opts.watermark) drawSubtleExportWatermark(ctx, W, H);
    ctx.restore();
  }

  // Helper: Word wrap text cleanly on canvas
  function wrapParagraphs(ctx, text, maxWidth) {
    const paragraphs = (text || '').split('\n');
    const lines = [];
    paragraphs.forEach((para, pIdx) => {
      const words = para.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        lines.push('');
        return;
      }
      let cur = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = cur + ' ' + words[i];
        if (ctx.measureText(test).width <= maxWidth) cur = test;
        else {
          lines.push(cur);
          cur = words[i];
        }
      }
      lines.push(cur);
      if (pIdx < paragraphs.length - 1) lines.push('');
    });
    return lines;
  }

  // PAGE 2 RENDERER (CENTERED LOW-OPACITY WATERMARK PHOTO+FRAME + EDITABLE LETTER)
  function renderPage2(ctx, W, H, st, photoImg, timeSec, opts = {}) {
    const s = W / 1080;
    const cfg = getActiveConfig(st);
    const letData = st.letters[st.templateId];
    const txt = st.texts[st.templateId];
    const revealRatio = typeof opts.revealRatio === 'number' ? Math.max(0, Math.min(1, opts.revealRatio)) : 1;

    ctx.save();
    // Pitch dark backdrop + soft radial glow
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);

    const amb = ctx.createRadialGradient(W * 0.5, H * 0.5, 40 * s, W * 0.5, H * 0.5, W * 0.78);
    amb.addColorStop(0, hexToRgba(cfg.accent, 0.18));
    amb.addColorStop(1, 'transparent');
    ctx.fillStyle = amb;
    ctx.fillRect(0, 0, W, H);

    // Elegant neon stationery outer border with inner frame
    const pad = 48 * s;
    ctx.save();
    ctx.strokeStyle = hexToRgba(cfg.accent, 0.52);
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = 18 * s;
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, 42 * s);
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = hexToRgba(cfg.accent2, 0.24);
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.roundRect(pad + 16 * s, pad + 16 * s, W - (pad + 16 * s) * 2, H - (pad + 16 * s) * 2, 30 * s);
    ctx.stroke();
    ctx.restore();

    // CENTERED LOW-OPACITY WATERMARK: Page 1 Photo + Template Frame (Heart, Cake, Arch, etc.)!
    const wmAlpha = Math.max(0.05, Math.min(0.45, st.letterWatermarkOpacity || 0.17));
    const wmSize = 840 * s;
    const wmCx = W * 0.5;
    const wmCy = H * 0.51;
    const wmScale = wmSize / 270;

    ctx.save();
    ctx.globalAlpha = wmAlpha;
    drawPhotoInsideFrame(ctx, cfg, st, photoImg, wmCx, wmCy, wmSize, wmScale);
    drawNeonBorder(ctx, cfg, st, wmCx, wmCy, wmSize, wmScale, timeSec);
    ctx.restore();

    // Subtle dark vignette veil over center so letter text remains crisp & readable
    const veil = ctx.createRadialGradient(W * 0.5, H * 0.5, 100 * s, W * 0.5, H * 0.5, W * 0.85);
    veil.addColorStop(0, 'rgba(0,0,0,0.34)');
    veil.addColorStop(1, 'rgba(0,0,0,0.12)');
    ctx.fillStyle = veil;
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Top small header label & subtle decorative line
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(24 * s)}px Montserrat, sans-serif`;
    ctx.fillStyle = cfg.accent2;
    ctx.letterSpacing = `${4 * s}px`;
    const topHeading = (txt.title || cfg.name).toUpperCase();
    ctx.fillText(topHeading, W * 0.5, 138 * s);

    if (st.showDate && txt.date && txt.date.trim()) {
      ctx.font = `500 ${Math.round(20 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.fillText(txt.date.trim().toUpperCase(), W * 0.5, 178 * s);
    }

    // Center accent divider
    const divGrad = ctx.createLinearGradient(220 * s, 218 * s, W - 220 * s, 218 * s);
    divGrad.addColorStop(0, 'transparent');
    divGrad.addColorStop(0.5, cfg.accent);
    divGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(220 * s, 218 * s);
    ctx.lineTo(W - 220 * s, 218 * s);
    ctx.stroke();
    ctx.restore();

    // Font family selection for Letter body
    let salFont = `400 ${Math.round(78 * s)}px "Great Vibes", cursive`;
    let bodyFont = `italic 600 ${Math.round(37 * s)}px "Playfair Display", Georgia, serif`;
    let bodyLineH = 62 * s;
    if (st.letterFont === 'script') {
      bodyFont = `400 ${Math.round(52 * s)}px "Great Vibes", cursive`;
      bodyLineH = 68 * s;
    } else if (st.letterFont === 'clean') {
      bodyFont = `500 ${Math.round(33 * s)}px Montserrat, sans-serif`;
      bodyLineH = 58 * s;
    }

    const leftX = 122 * s;
    const maxTextW = W - leftX * 2;

    // Salutation ("Dear Baby,")
    const salFull = letData.salutation || '';
    const bodyFull = letData.body || '';
    const closingFull = letData.closing || '';
    const sigFull = letData.signature || '';

    // Progressive character reveal across salutation -> body -> closing -> signature
    const totalChars = Math.max(1, salFull.length + bodyFull.length + closingFull.length + sigFull.length);
    let budget = Math.ceil(totalChars * revealRatio);

    const salVis = salFull.slice(0, budget);
    budget = Math.max(0, budget - salFull.length);
    const bodyVis = bodyFull.slice(0, budget);
    budget = Math.max(0, budget - bodyFull.length);
    const closingVis = closingFull.slice(0, budget);
    budget = Math.max(0, budget - closingFull.length);
    const sigVis = sigFull.slice(0, budget);

    let y = 345 * s;

    // Draw Salutation
    ctx.save();
    ctx.font = salFont;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = 20 * s;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(salVis, leftX, y);
    ctx.restore();

    y += 96 * s;

    // Draw Letter Body wrapped nicely
    ctx.save();
    ctx.font = bodyFont;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 10 * s;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    const lines = wrapParagraphs(ctx, bodyVis, maxTextW);
    const maxBodyY = 1410 * s;
    for (let i = 0; i < lines.length; i++) {
      if (y > maxBodyY) break;
      ctx.fillText(lines[i], leftX, y);
      y += lines[i] === '' ? bodyLineH * 0.55 : bodyLineH;
    }
    ctx.restore();

    // Closing & Signature aligned neatly on bottom-right
    const signBaseY = Math.max(y + 85 * s, 1480 * s);
    ctx.save();
    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `italic 600 ${Math.round(36 * s)}px "Playfair Display", Georgia, serif`;
    ctx.fillStyle = cfg.accent2;
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 8 * s;
    ctx.fillText(closingVis, W - leftX, Math.min(signBaseY, 1615 * s));

    ctx.font = `400 ${Math.round(84 * s)}px "Great Vibes", cursive`;
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = 22 * s;
    ctx.fillText(sigVis, W - leftX, Math.min(signBaseY + 96 * s, 1715 * s));
    ctx.restore();

    // Tiny page indicator at bottom center
    ctx.save();
    ctx.font = `600 ${Math.round(18 * s)}px Montserrat, sans-serif`;
    ctx.fillStyle = 'rgba(255,255,255,0.34)';
    ctx.textAlign = 'center';
    ctx.fillText('•  II  •', W * 0.5, H - 82 * s);
    ctx.restore();

    if (opts.watermark) drawSubtleExportWatermark(ctx, W, H);
    ctx.restore();
  }

  // PAGE 3 RENDERER (ANIMATED CLOSING WISH + PAGE 1 NAMES + @thedarkgeekdc & QR FOOTER)
  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function easeOutBack(t) {
    const c1 = 1.55;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function renderPage3(ctx, W, H, st, photoImg, timeSec, opts = {}) {
    const s = W / 1080;
    const cfg = getActiveConfig(st);
    const txt = st.texts[st.templateId];
    const cl = st.closings[st.templateId];
    const anim = typeof opts.animProgress === 'number' ? clamp01(opts.animProgress) : 1;

    ctx.save();
    ctx.fillStyle = cfg.bg;
    ctx.fillRect(0, 0, W, H);

    // Rich animated breathing radial backdrop glow
    const glowPulse = 0.25 + 0.08 * Math.sin(timeSec * 3.2);
    const amb1 = ctx.createRadialGradient(W * 0.5, H * 0.34, 40 * s, W * 0.5, H * 0.34, W * 0.76);
    amb1.addColorStop(0, hexToRgba(cfg.accent, glowPulse));
    amb1.addColorStop(1, 'transparent');
    ctx.fillStyle = amb1;
    ctx.fillRect(0, 0, W, H);

    const amb2 = ctx.createRadialGradient(W * 0.5, H * 0.85, 20 * s, W * 0.5, H * 0.85, W * 0.6);
    amb2.addColorStop(0, hexToRgba(cfg.accent2, 0.16 + 0.05 * Math.cos(timeSec * 2.6)));
    amb2.addColorStop(1, 'transparent');
    ctx.fillStyle = amb2;
    ctx.fillRect(0, 0, W, H);

    // Outer luxury frame with subtle pulsing neon glow
    const pad = 48 * s;
    ctx.save();
    ctx.strokeStyle = hexToRgba(cfg.accent, 0.5 + 0.18 * Math.sin(timeSec * 3.5));
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = (18 + 8 * Math.sin(timeSec * 3.5)) * s;
    ctx.lineWidth = 2.8 * s;
    ctx.beginPath();
    ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, 42 * s);
    ctx.stroke();
    ctx.restore();

    // Continuously rising & twinkling celebratory sparkles + mini neon hearts!
    for (let i = 0; i < 26; i++) {
      const baseX = (0.09 + ((i * 37) % 82) / 100) * W;
      const sway = Math.sin(timeSec * 1.8 + i * 1.1) * 18 * s;
      const speed = 0.065 + (i % 4) * 0.025;
      const yFrac = (((i * 0.173) - timeSec * speed) % 1 + 1) % 1;
      const sx = baseX + sway;
      const sy = (0.06 + yFrac * 0.72) * H;
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(timeSec * 3.8 + i * 1.4));

      ctx.save();
      ctx.globalAlpha = tw * 0.85;
      if (i % 5 === 0) {
        drawCenteredMiniHeart(ctx, sx, sy, (8.5 + (i % 3) * 2.5) * s, cfg.accent, cfg.accent2);
      } else if (i % 4 === 0) {
        drawFourPointStar(ctx, sx, sy, (7.5 + (i % 3) * 2.5) * s, cfg.accent2, cfg.accent);
      } else {
        ctx.fillStyle = i % 2 === 0 ? cfg.accent2 : '#ffffff';
        ctx.shadowColor = i % 2 === 0 ? cfg.accent : '#ffffff';
        ctx.shadowBlur = 10 * s;
        ctx.beginPath();
        ctx.arc(sx, sy, (3.2 + (i % 3) * 1.6) * s, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 1) Top Glowing Occasion Emblem (scales in smoothly + animated halo ring pulse)
    const embT = easeOutBack(clamp01(anim / 0.28));
    const embScale = (0.62 + 0.38 * embT) * (1 + 0.03 * Math.sin(timeSec * 4.2));
    const embCx = W * 0.5;
    const embCy = 305 * s;
    const embSize = 240 * s;

    // Expanding celebration halo ring behind emblem
    const ringPhase = (timeSec * 0.75) % 1;
    ctx.save();
    ctx.globalAlpha = (1 - ringPhase) * 0.42 * clamp01(anim / 0.2);
    ctx.strokeStyle = cfg.accent2;
    ctx.shadowColor = cfg.accent;
    ctx.shadowBlur = 16 * s;
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.arc(embCx, embCy, (105 + ringPhase * 95) * s, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = clamp01(anim / 0.18);
    ctx.translate(embCx, embCy);
    ctx.scale(embScale, embScale);
    ctx.translate(-embCx, -embCy);
    if (photoImg) {
      ctx.save();
      ctx.globalAlpha = 0.36;
      drawPhotoInsideFrame(ctx, cfg, st, photoImg, embCx, embCy, embSize, embSize / 270);
      ctx.restore();
    }
    drawNeonBorder(ctx, cfg, st, embCx, embCy, embSize, embSize / 270, timeSec);
    ctx.restore();

    // 2) Badge Pill (fades & rises in)
    const badgeT = easeOutCubic(clamp01((anim - 0.12) / 0.22));
    const badgeY = 488 * s + (1 - badgeT) * 32 * s;
    const badge = (cl.badge || 'THANK YOU').toUpperCase();
    if (badgeT > 0.01) {
      ctx.save();
      ctx.globalAlpha = badgeT;
      ctx.font = `700 ${Math.round(24 * s)}px Montserrat, sans-serif`;
      const btw = ctx.measureText(badge).width;
      const bbw = Math.max(260 * s, btw + 68 * s);
      const bbh = 54 * s;
      ctx.fillStyle = 'rgba(14, 10, 18, 0.88)';
      ctx.strokeStyle = cfg.accent;
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = 18 * s;
      ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - bbw / 2, badgeY, bbw, bbh, 27 * s);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = cfg.accent2;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badge, W * 0.5, badgeY + bbh / 2 + s);
      ctx.restore();
    }

    // 3) Closing Heading (smooth fade + gentle rise)
    const headT = easeOutCubic(clamp01((anim - 0.20) / 0.24));
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `400 ${Math.round(92 * s)}px "Great Vibes", cursive`;
    const headLines = wrapParagraphs(ctx, cl.heading || 'Thank You!', W - 180 * s);
    let hy = 640 * s;
    if (headT > 0.01) {
      ctx.globalAlpha = headT;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = (26 + 8 * Math.sin(timeSec * 4)) * s;
      headLines.slice(0, 2).forEach(line => {
        ctx.fillText(line, W * 0.5, hy + (1 - headT) * 36 * s);
        hy += 102 * s;
      });
    } else {
      hy += Math.min(2, headLines.length) * 102 * s;
    }
    ctx.restore();

    // 4) Highlighted Names FROM PAGE 1 (pops in with animated neon border glow)
    const namesFromP1 = (txt.subtitle || '').trim();
    const nameBoxY = hy + 20 * s;
    const nameT = easeOutBack(clamp01((anim - 0.32) / 0.25));
    if (namesFromP1 && anim > 0.32) {
      ctx.save();
      ctx.font = `600 ${Math.round(44 * s)}px "Playfair Display", Georgia, serif`;
      const nw = ctx.measureText(namesFromP1).width;
      const pillW = Math.min(W - 160 * s, Math.max(420 * s, nw + 100 * s));
      const pillH = 92 * s;
      const nCx = W * 0.5;
      const nCy = nameBoxY + pillH / 2;

      ctx.globalAlpha = clamp01((anim - 0.32) / 0.16);
      ctx.translate(nCx, nCy);
      ctx.scale(0.82 + 0.18 * nameT, 0.82 + 0.18 * nameT);
      ctx.translate(-nCx, -nCy);

      ctx.fillStyle = hexToRgba(cfg.accent, 0.16);
      ctx.strokeStyle = hexToRgba(cfg.accent2, 0.72);
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = (22 + 10 * Math.sin(timeSec * 4.5)) * s;
      ctx.lineWidth = 2.8 * s;
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - pillW / 2, nameBoxY, pillW, pillH, 46 * s);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 12 * s;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(namesFromP1, W * 0.5, nCy + s);
      ctx.restore();
    }

    // 5) Date + Closing Wish Message (progressive reveal!)
    let msgStartY = nameBoxY + (namesFromP1 ? 148 * s : 35 * s);
    const msgT = clamp01((anim - 0.44) / 0.28);
    if (st.showDate && txt.date && txt.date.trim() && msgT > 0.01) {
      ctx.save();
      ctx.globalAlpha = easeOutCubic(msgT);
      ctx.font = `600 ${Math.round(24 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = cfg.accent2;
      ctx.textAlign = 'center';
      ctx.fillText(txt.date.trim().toUpperCase(), W * 0.5, msgStartY - 12 * s);
      ctx.restore();
    }
    if (st.showDate && txt.date && txt.date.trim()) msgStartY += 42 * s;

    if (msgT > 0.01) {
      ctx.save();
      ctx.globalAlpha = easeOutCubic(Math.min(1, msgT * 1.4));
      const fullMsg = (cl.message || '').slice(0, 250);
      const isLong = fullMsg.length > 130;
      const fSize = isLong ? 27 : 35;
      const lineH = isLong ? 40 : 54;
      ctx.font = `italic 500 ${Math.round(fSize * s)}px "Playfair Display", Georgia, serif`;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const visMsg = anim >= 0.98 ? fullMsg : fullMsg.slice(0, Math.ceil(fullMsg.length * msgT));
      const msgLines = wrapParagraphs(ctx, visMsg, W - (isLong ? 150 : 210) * s);
      msgLines.slice(0, 7).forEach(line => {
        ctx.fillText(line, W * 0.5, msgStartY);
        msgStartY += lineH * s;
      });
      ctx.restore();
    }

    // 6) Animated Wave Divider above Footer (excited pulse!)
    const waveT = easeOutCubic(clamp01((anim - 0.48) / 0.2));
    if (waveT > 0.01) {
      ctx.save();
      ctx.globalAlpha = waveT;
      ctx.translate(90 * s, 1345 * s);
      drawMiddleWave(ctx, W - 180 * s, 96 * s, cfg, timeSec * 1.4, true);
      ctx.restore();
    }

    // 7) SLEEK ANIMATED FOOTER: @thedarkgeekdc + SCANNABLE QR CODE (https://thedarkgeekdc2.github.io/)
    const footT = easeOutCubic(clamp01((anim - 0.54) / 0.28));
    if (footT > 0.01) {
      const footX = 86 * s;
      const footY = 1485 * s + (1 - footT) * 58 * s;
      const footW = W - footX * 2;
      const footH = 315 * s;

      ctx.save();
      ctx.globalAlpha = footT;

      ctx.save();
      ctx.fillStyle = 'rgba(12, 10, 18, 0.88)';
      ctx.strokeStyle = hexToRgba(cfg.accent, 0.55);
      ctx.shadowColor = hexToRgba(cfg.accent, 0.42);
      ctx.shadowBlur = 24 * s;
      ctx.lineWidth = 2.4 * s;
      ctx.beginPath();
      ctx.roundRect(footX, footY, footW, footH, 32 * s);
      ctx.fill();
      ctx.stroke();

      // Animated diagonal neon shimmer sweep across footer box
      ctx.clip();
      const sweepPos = ((timeSec * 0.55) % 1.6) - 0.3;
      const sx0 = footX + sweepPos * footW;
      const sheen = ctx.createLinearGradient(sx0 - 120 * s, footY, sx0 + 120 * s, footY + footH);
      sheen.addColorStop(0, 'transparent');
      sheen.addColorStop(0.5, hexToRgba(cfg.accent2, 0.16));
      sheen.addColorStop(1, 'transparent');
      ctx.fillStyle = sheen;
      ctx.fillRect(footX, footY, footW, footH);
      ctx.restore();

      // QR Code on right side of footer
      const qrSize = 236 * s;
      const qrX = footX + footW - qrSize - 40 * s;
      const qrY = footY + (footH - qrSize) / 2;
      drawQRCode(ctx, FOOTER_URL, qrX, qrY, qrSize);

      // Credit text on left side of footer
      const txLeft = footX + 46 * s;
      ctx.save();
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      ctx.font = `600 ${Math.round(21 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText('CRAFTED WITH ♥ BY', txLeft, footY + 76 * s);

      ctx.font = `700 ${Math.round(44 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = cfg.accent;
      ctx.shadowBlur = 16 * s;
      ctx.fillText(FOOTER_HANDLE, txLeft, footY + 138 * s);

      ctx.shadowBlur = 0;
      ctx.font = `500 ${Math.round(23 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = cfg.accent2;
      ctx.fillText('thedarkgeekdc2.github.io', txLeft, footY + 198 * s);

      ctx.font = `500 ${Math.round(19 * s)}px Montserrat, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.fillText('Scan QR to create your own card →', txLeft, footY + 248 * s);
      ctx.restore();

      ctx.restore();
    }

    if (opts.watermark) drawSubtleExportWatermark(ctx, W, H);
    ctx.restore();
  }

  // =========================================================================
  // 6. REALISTIC 3D BOOK PAGE-TURN TRANSITION
  // =========================================================================
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function renderPageTurn(ctx, W, H, fromCanvas, toCanvas, rawT) {
    const t = easeInOutCubic(Math.max(0, Math.min(1, rawT)));
    // Underneath: incoming next page revealed as current page peels away right-to-left
    ctx.drawImage(toCanvas, 0, 0, W, H);

    // Shadow cast onto next page near the moving fold crease
    const foldX = W * (1 - t);
    const shadowW = Math.min(W * 0.28, Math.sin(t * Math.PI) * W * 0.32 + 24);
    const shGrad = ctx.createLinearGradient(foldX, 0, foldX + shadowW, 0);
    shGrad.addColorStop(0, `rgba(0,0,0,${0.78 * Math.sin(t * Math.PI) + 0.15})`);
    shGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shGrad;
    ctx.fillRect(foldX, 0, shadowW, H);

    if (foldX > 1) {
      // Remaining left portion of outgoing page with slight 3D perspective compression near spine
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, foldX, H);
      ctx.clip();
      ctx.drawImage(fromCanvas, 0, 0, W, H);

      // Curved paper-curl lighting strip on the turning edge
      const curlW = Math.min(foldX, Math.sin(t * Math.PI) * W * 0.16 + 18);
      const curlGrad = ctx.createLinearGradient(foldX - curlW, 0, foldX, 0);
      curlGrad.addColorStop(0, 'rgba(0,0,0,0)');
      curlGrad.addColorStop(0.55, 'rgba(255,255,255,0.16)');
      curlGrad.addColorStop(0.88, 'rgba(255,255,255,0.28)');
      curlGrad.addColorStop(1, 'rgba(0,0,0,0.45)');
      ctx.fillStyle = curlGrad;
      ctx.fillRect(foldX - curlW, 0, curlW, H);
      ctx.restore();
    }
  }

  // =========================================================================
  // 7. PURE-JS GIF89a + LZW ENCODER (VERIFIED PIXEL-EXACT)
  // =========================================================================
  function buildGifPalette() {
    const pal = [];
    const levels = [0, 51, 102, 153, 204, 255];
    for (const r of levels) {
      for (const g of levels) {
        for (const b of levels) pal.push(r, g, b);
      }
    }
    for (let i = 0; i < 40; i++) {
      const v = Math.round((i * 255) / 39);
      pal.push(v, v, v);
    }
    return pal;
  }

  function rgbaToIndices(rgba) {
    const n = rgba.length / 4;
    const out = new Uint8Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
      if (Math.abs(r - g) < 10 && Math.abs(g - b) < 10) {
        const avg = (r + g + b) / 3;
        out[i] = 216 + Math.min(39, Math.round((avg * 39) / 255));
      } else {
        const ri = Math.round((r * 5) / 255);
        const gi = Math.round((g * 5) / 255);
        const bi = Math.round((b * 5) / 255);
        out[i] = ri * 36 + gi * 6 + bi;
      }
    }
    return out;
  }

  function lzwEncode(indices, minCodeSize = 8) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    const table = new Map();
    const out = [];
    let bitBuf = 0, bitCount = 0;

    const emit = code => {
      bitBuf |= (code << bitCount);
      bitCount += codeSize;
      while (bitCount >= 8) {
        out.push(bitBuf & 0xFF);
        bitBuf >>= 8;
        bitCount -= 8;
      }
    };

    emit(clearCode);
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const found = table.get(key);
      if (found !== undefined) {
        prefix = found;
      } else {
        emit(prefix);
        if (nextCode < 4096) {
          table.set(key, nextCode);
          if (nextCode === (1 << codeSize) && codeSize < 12) codeSize++;
          nextCode++;
        } else {
          emit(clearCode);
          table.clear();
          codeSize = minCodeSize + 1;
          nextCode = eoiCode + 1;
        }
        prefix = k;
      }
    }
    emit(prefix);
    emit(eoiCode);
    if (bitCount > 0) out.push(bitBuf & 0xFF);
    return out;
  }

  async function exportStoryGif(st, photoImg, onProgress) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    const W = 360, H = 640;
    const mainCanvas = document.createElement('canvas');
    mainCanvas.width = W; mainCanvas.height = H;
    const ctx = mainCanvas.getContext('2d', { willReadFrequently: true });

    const c1 = document.createElement('canvas'); c1.width = W; c1.height = H;
    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
    const c3 = document.createElement('canvas'); c3.width = W; c3.height = H;
    const ctx1 = c1.getContext('2d');
    const ctx2 = c2.getContext('2d');
    const ctx3 = c3.getContext('2d');

    const pal = buildGifPalette();
    const chunks = [];
    const pushBytes = arr => chunks.push(new Uint8Array(arr));

    // GIF89a Header + LSD + Global Color Table + Netscape Infinite Loop
    pushBytes([
      0x47,0x49,0x46,0x38,0x39,0x61,
      W & 0xFF, (W >> 8) & 0xFF, H & 0xFF, (H >> 8) & 0xFF,
      0xF7, 0x00, 0x00
    ]);
    pushBytes(pal);
    pushBytes([0x21,0xFF,0x0B, 0x4E,0x45,0x54,0x53,0x43,0x41,0x50,0x45,0x32,0x2E,0x30, 0x03,0x01,0x00,0x00,0x00]);

    // Pre-render clean snapshots for both 3D page turns
    renderPage1(ctx1, W, H, st, photoImg, 1.8, { watermark: true, excited: true });
    renderPage2(ctx2, W, H, st, photoImg, 2.4, { watermark: true, revealRatio: 0.06 });

    const plan = [];
    // Page 1: 8 lively frames
    for (let i = 0; i < 8; i++) plan.push({ kind: 'p1', time: i * 0.24, delay: 18 });
    // Turn 1 -> 2: 7 smooth 3D page curl frames
    for (let i = 1; i <= 7; i++) plan.push({ kind: 'turn12', t: i / 8, time: 1.9 + i * 0.1, delay: 8 });
    // Page 2: 10 typewriter reveal frames + reading pause
    for (let i = 1; i <= 10; i++) plan.push({ kind: 'p2', reveal: i / 10, time: 2.6 + i * 0.26, delay: i === 10 ? 140 : 20 });
    // Turn 2 -> 3: 7 smooth 3D page curl frames
    for (let i = 1; i <= 7; i++) plan.push({ kind: 'turn23', t: i / 8, time: 5.4 + i * 0.1, delay: 8 });
    // Page 3: 14 FULL ANIMATED FRAMES (emblem pop-in, heading & names rise, message reveal, QR footer slide-up + shimmer + dancing sparkles!)
    for (let i = 1; i <= 14; i++) {
      const animP = Math.min(1, i / 10);
      plan.push({
        kind: 'p3',
        anim: animP,
        time: 6.2 + i * 0.28,
        delay: i === 14 ? 190 : 18
      });
    }

    let preparedTurn23 = false;

    for (let idx = 0; idx < plan.length; idx++) {
      const f = plan[idx];
      if (f.kind === 'p1') {
        renderPage1(ctx, W, H, st, photoImg, f.time, { watermark: true, excited: true });
      } else if (f.kind === 'turn12') {
        renderPageTurn(ctx, W, H, c1, c2, f.t);
      } else if (f.kind === 'p2') {
        renderPage2(ctx, W, H, st, photoImg, f.time, { watermark: true, revealRatio: f.reveal });
      } else if (f.kind === 'turn23') {
        if (!preparedTurn23) {
          preparedTurn23 = true;
          renderPage2(ctx2, W, H, st, photoImg, f.time, { watermark: true, revealRatio: 1 });
          renderPage3(ctx3, W, H, st, photoImg, f.time, { watermark: true, animProgress: 0.14 });
        }
        renderPageTurn(ctx, W, H, c2, c3, f.t);
      } else {
        renderPage3(ctx, W, H, st, photoImg, f.time, { watermark: true, animProgress: f.anim });
      }

      const rgba = ctx.getImageData(0, 0, W, H).data;
      const indices = rgbaToIndices(rgba);
      const lzw = lzwEncode(indices, 8);

      pushBytes([
        0x21, 0xF9, 0x04, 0x00, f.delay & 0xFF, (f.delay >> 8) & 0xFF, 0x00, 0x00,
        0x2C, 0x00, 0x00, 0x00, 0x00, W & 0xFF, (W >> 8) & 0xFF, H & 0xFF, (H >> 8) & 0xFF, 0x00,
        0x08
      ]);

      for (let pos = 0; pos < lzw.length; pos += 255) {
        const sub = lzw.slice(pos, pos + 255);
        pushBytes([sub.length]);
        pushBytes(sub);
      }
      pushBytes([0x00]);

      if (onProgress) onProgress((idx + 1) / plan.length);
      await new Promise(r => setTimeout(r, 0));
    }

    pushBytes([0x3B]);
    const blob = new Blob(chunks, { type: 'image/gif' });
    triggerDownload(blob, `keepsake-${st.templateId}-story.gif`);
    return blob;
  }

  // =========================================================================
  // 8. WEB AUDIO API BUILT-IN MUSIC-BOX MELODY SYNTHESIZER
  // =========================================================================
  function scheduleMelody(audioCtx, targetNode, templateId, totalDurationSec, volumeScale = 1) {
    const master = audioCtx.createGain();
    master.gain.value = 0.22 * volumeScale;
    master.connect(targetNode);

    // Note frequencies (Hz)
    const N = {
      C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00, A4:440.00, Bb4:466.16, B4:493.88,
      C5:523.25, D5:587.33, E5:659.25, F5:698.46, G5:783.99, A5:880.00
    };

    let sequence;
    if (templateId === 'birthday') {
      // Gentle Happy Birthday music-box melody!
      sequence = [
        [N.G4,0.45],[N.G4,0.25],[N.A4,0.7],[N.G4,0.7],[N.C5,0.7],[N.B4,1.3],
        [N.G4,0.45],[N.G4,0.25],[N.A4,0.7],[N.G4,0.7],[N.D5,0.7],[N.C5,1.3],
        [N.G4,0.45],[N.G4,0.25],[N.G5,0.7],[N.E5,0.7],[N.C5,0.7],[N.B4,0.7],[N.A4,1.1],
        [N.F5,0.45],[N.F5,0.25],[N.E5,0.7],[N.C5,0.7],[N.D5,0.7],[N.C5,1.4]
      ];
    } else if (templateId === 'love' || templateId === 'anniversary') {
      // Dreamy romantic piano/music-box arpeggio (C - Am - F - G)
      sequence = [
        [N.C4,0.6],[N.E4,0.6],[N.G4,0.6],[N.C5,0.9],[N.B4,0.5],[N.G4,0.8],
        [N.A4,0.6],[N.C5,0.6],[N.E5,0.9],[N.D5,0.5],[N.C5,0.8],
        [N.F4,0.6],[N.A4,0.6],[N.C5,0.9],[N.A4,0.5],[N.G4,0.8],
        [N.G4,0.6],[N.B4,0.6],[N.D5,0.9],[N.C5,1.1]
      ];
    } else {
      // Bright uplifting celebratory chime melody (Friends / Festive / Custom)
      sequence = [
        [N.C5,0.5],[N.E5,0.5],[N.G5,0.7],[N.E5,0.5],[N.D5,0.6],[N.C5,0.7],
        [N.D5,0.5],[N.F5,0.5],[N.A5,0.7],[N.G5,0.6],[N.E5,0.8],
        [N.C5,0.5],[N.D5,0.5],[N.E5,0.7],[N.G5,0.7],[N.C5,1.0]
      ];
    }

    const startTime = audioCtx.currentTime + 0.05;
    let cursor = 0;
    let idx = 0;
    const oscs = [];

    while (cursor < totalDurationSec - 0.3) {
      const [freq, dur] = sequence[idx % sequence.length];
      const t0 = startTime + cursor;
      const osc = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const env = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, t0);

      const overtoneGain = audioCtx.createGain();
      overtoneGain.gain.value = 0.14;

      env.gain.setValueAtTime(0.0001, t0);
      env.gain.exponentialRampToValueAtTime(0.85, t0 + 0.03);
      env.gain.exponentialRampToValueAtTime(0.001, t0 + Math.min(dur * 1.35, 1.8));

      osc.connect(env);
      osc2.connect(overtoneGain);
      overtoneGain.connect(env);
      env.connect(master);

      osc.start(t0);
      osc2.start(t0);
      osc.stop(t0 + Math.min(dur * 1.4, 1.9));
      osc2.stop(t0 + Math.min(dur * 1.4, 1.9));
      oscs.push(osc, osc2);

      cursor += dur;
      idx++;
    }

    // Soft fade out at end
    master.gain.setValueAtTime(0.22 * volumeScale, startTime + Math.max(0.2, totalDurationSec - 1.2));
    master.gain.linearRampToValueAtTime(0.0001, startTime + totalDurationSec);

    return () => {
      try {
        master.disconnect();
        oscs.forEach(o => { try { o.stop(); } catch (_) {} });
      } catch (_) {}
    };
  }

  // =========================================================================
  // 9. ANIMATED MP4 VIDEO EXPORTER (WEBCODECS TRUE MP4 + MEDIARECORDER MP4 FALLBACK)
  // =========================================================================
  let cachedMp4MuxerMod = null;
  async function loadMp4Muxer() {
    if (cachedMp4MuxerMod) return cachedMp4MuxerMod;
    const urls = [
      'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.mjs',
      'https://esm.sh/mp4-muxer@5.1.3'
    ];
    for (const url of urls) {
      try {
        const mod = await import(url);
        if (mod && mod.Muxer && mod.ArrayBufferTarget) {
          cachedMp4MuxerMod = mod;
          return mod;
        }
      } catch (_) {}
    }
    return null;
  }

  function renderStoryTimelineFrame(ctx, W, H, st, photoImg, elapsed, times, c1, c2, c3, ctx1, ctx2, ctx3, snapState) {
    let stageLabel = 'Page 1 of 3 • Cover & Stamps';
    if (elapsed < times.tP1) {
      stageLabel = 'Page 1 of 3 • Cover & Stamps';
      renderPage1(ctx, W, H, st, photoImg, elapsed, { watermark: true, excited: elapsed > 1.3 });
    } else if (elapsed < times.letterStart) {
      stageLabel = 'Turning to Page 2...';
      if (!snapState.s12) {
        snapState.s12 = true;
        renderPage1(ctx1, W, H, st, photoImg, elapsed, { watermark: true, excited: true });
        renderPage2(ctx2, W, H, st, photoImg, elapsed, { watermark: true, revealRatio: 0.04 });
      }
      const u = (elapsed - times.tP1) / times.tTurn12;
      renderPageTurn(ctx, W, H, c1, c2, u);
    } else if (elapsed < times.turn23Start) {
      stageLabel = 'Page 2 of 3 • Watermark Letter';
      const p2Elapsed = elapsed - times.letterStart;
      const reveal = Math.min(1, p2Elapsed / Math.max(1.5, times.tP2 - 1.3));
      renderPage2(ctx, W, H, st, photoImg, elapsed, { watermark: true, revealRatio: reveal });
    } else if (elapsed < times.p3Start) {
      stageLabel = 'Turning to Page 3...';
      if (!snapState.s23) {
        snapState.s23 = true;
        renderPage2(ctx2, W, H, st, photoImg, elapsed, { watermark: true, revealRatio: 1 });
        renderPage3(ctx3, W, H, st, photoImg, elapsed, { watermark: true, animProgress: 0.14 });
      }
      const u = (elapsed - times.turn23Start) / times.tTurn23;
      renderPageTurn(ctx, W, H, c2, c3, u);
    } else {
      stageLabel = 'Page 3 of 3 • Closing & QR Footer';
      const p3Elapsed = elapsed - times.p3Start;
      const p3Anim = Math.min(1, 0.14 + (p3Elapsed / 2.6) * 0.86);
      renderPage3(ctx, W, H, st, photoImg, elapsed, { watermark: true, animProgress: p3Anim });
    }
    return stageLabel;
  }

  function buildTimeline(voiceDurSec) {
    const tP1 = 3.0;
    const tTurn12 = 0.95;
    const letterStart = tP1 + tTurn12;
    const tP2 = voiceDurSec ? Math.max(5.8, Math.min(61, voiceDurSec + 1.0)) : 6.0;
    const turn23Start = letterStart + tP2;
    const tTurn23 = 0.95;
    const p3Start = turn23Start + tTurn23;
    const tP3 = 5.2;
    const totalSec = p3Start + tP3;
    return { tP1, tTurn12, letterStart, tP2, turn23Start, tTurn23, p3Start, tP3, totalSec };
  }

  // TIER 1: True Fast-Start H.264 + AAC .MP4 via WebCodecs + mp4-muxer (100% WhatsApp/iPhone/Android Ready!)
  async function exportMp4ViaWebCodecs(st, photoImg, voiceBlob, onProgress, liveCanvas) {
    if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') return null;

    const muxerMod = await loadMp4Muxer();
    if (!muxerMod) return null;

    // 576x1024 = exact 9:16 AND both multiples of 16 (prevents Android H.264 encoder green-bar bugs!)
    const W = 576, H = 1024, fps = 30;
    const vCodecs = ['avc1.42001f', 'avc1.4d001f', 'avc1.64001f', 'avc1.42E01E'];
    let chosenVCodec = null;
    for (const vc of vCodecs) {
      try {
        const sup = await VideoEncoder.isConfigSupported({
          codec: vc,
          width: W,
          height: H,
          bitrate: 2800000,
          framerate: fps,
          avc: { format: 'avc' }
        });
        if (sup && sup.supported) { chosenVCodec = vc; break; }
      } catch (_) {}
    }
    if (!chosenVCodec) return null;

    // Check AAC AudioEncoder support
    const wantsAudio = Boolean(st.musicEnabled || voiceBlob);
    let canEncodeAac = false;
    let sampleRate = 44100;
    if (wantsAudio && typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined') {
      for (const sr of [44100, 48000]) {
        try {
          const aSup = await AudioEncoder.isConfigSupported({
            codec: 'mp4a.40.2',
            numberOfChannels: 2,
            sampleRate: sr,
            bitrate: 128000
          });
          if (aSup && aSup.supported) {
            canEncodeAac = true;
            sampleRate = sr;
            break;
          }
        } catch (_) {}
      }
      // If user wants audio but browser lacks AAC AudioEncoder, fall back to Tier 2 (MediaRecorder MP4)
      if (!canEncodeAac) return null;
    }

    // Decode voice blob first (if attached) to compute exact timeline duration
    let voiceArrBuf = null;
    let voiceDur = 0;
    if (voiceBlob) {
      try {
        voiceArrBuf = await voiceBlob.arrayBuffer();
        const probeCtx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(2, sampleRate, sampleRate);
        const decoded = await probeCtx.decodeAudioData(voiceArrBuf.slice(0));
        voiceDur = decoded.duration || 0;
      } catch (e) {
        console.warn('Voice probe warning:', e);
        voiceArrBuf = null;
      }
    }

    const times = buildTimeline(voiceDur);
    const totalFrames = Math.ceil(times.totalSec * fps);

    const canvas = liveCanvas || document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const c1 = document.createElement('canvas'); c1.width = W; c1.height = H;
    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
    const c3 = document.createElement('canvas'); c3.width = W; c3.height = H;
    const ctx1 = c1.getContext('2d');
    const ctx2 = c2.getContext('2d');
    const ctx3 = c3.getContext('2d');

    const target = new muxerMod.ArrayBufferTarget();
    const muxer = new muxerMod.Muxer({
      target,
      video: { codec: 'avc', width: W, height: H },
      audio: (wantsAudio && canEncodeAac) ? { codec: 'aac', numberOfChannels: 2, sampleRate } : undefined,
      fastStart: 'in-memory',
      firstTimestampBehavior: 'offset'
    });

    let fatalErr = null;
    const videoEncoder = new VideoEncoder({
      output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
      error: e => { fatalErr = e; }
    });
    videoEncoder.configure({
      codec: chosenVCodec,
      width: W,
      height: H,
      bitrate: 2800000,
      framerate: fps,
      avc: { format: 'avc' }
    });

    let audioEncoder = null;
    if (wantsAudio && canEncodeAac) {
      if (onProgress) onProgress(0.02, 'Mixing MP4 Audio (Melody + Voice)...');
      const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const totalSamples = Math.ceil(times.totalSec * sampleRate);
      const offCtx = new OfflineCtx(2, totalSamples, sampleRate);

      let voiceBuf = null;
      if (voiceArrBuf) {
        try { voiceBuf = await offCtx.decodeAudioData(voiceArrBuf.slice(0)); } catch (_) {}
      }
      if (st.musicEnabled) {
        scheduleMelody(offCtx, offCtx.destination, st.templateId, times.totalSec, voiceBuf ? 0.36 : 1.0);
      }
      if (voiceBuf) {
        const src = offCtx.createBufferSource();
        src.buffer = voiceBuf;
        const g = offCtx.createGain();
        g.gain.value = 1.0;
        src.connect(g);
        g.connect(offCtx.destination);
        src.start(times.letterStart + 0.15);
      }

      const renderedAudio = await offCtx.startRendering();

      audioEncoder = new AudioEncoder({
        output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
        error: e => { fatalErr = e; }
      });
      audioEncoder.configure({
        codec: 'mp4a.40.2',
        numberOfChannels: 2,
        sampleRate,
        bitrate: 128000
      });

      const left = renderedAudio.getChannelData(0);
      const right = renderedAudio.numberOfChannels > 1 ? renderedAudio.getChannelData(1) : left;
      const chunkFrames = 4096;
      for (let off = 0; off < renderedAudio.length; off += chunkFrames) {
        if (fatalErr) throw fatalErr;
        const count = Math.min(chunkFrames, renderedAudio.length - off);
        const planar = new Float32Array(count * 2);
        planar.set(left.subarray(off, off + count), 0);
        planar.set(right.subarray(off, off + count), count);
        const aData = new AudioData({
          format: 'f32-planar',
          sampleRate,
          numberOfFrames: count,
          numberOfChannels: 2,
          timestamp: Math.round((off / sampleRate) * 1000000),
          data: planar
        });
        audioEncoder.encode(aData);
        aData.close();
      }
    }

    // Deterministic 30fps video encoding — ZERO dropped frames, Page 3 100% guaranteed!
    const snapState = { s12: false, s23: false };
    const frameDurUs = Math.round(1000000 / fps);

    for (let fIdx = 0; fIdx < totalFrames; fIdx++) {
      if (fatalErr) throw fatalErr;
      const elapsed = fIdx / fps;
      const stageLabel = renderStoryTimelineFrame(
        ctx, W, H, st, photoImg, elapsed, times, c1, c2, c3, ctx1, ctx2, ctx3, snapState
      );

      const vFrame = new VideoFrame(canvas, {
        timestamp: Math.round(elapsed * 1000000),
        duration: frameDurUs
      });
      videoEncoder.encode(vFrame, { keyFrame: fIdx % (fps * 2) === 0 });
      vFrame.close();

      while (videoEncoder.encodeQueueSize > 8) {
        await new Promise(r => setTimeout(r, 8));
      }

      if (fIdx % 2 === 0) {
        if (onProgress) onProgress(0.05 + 0.90 * (fIdx / totalFrames), `${stageLabel} (MP4)`);
        await new Promise(r => setTimeout(r, 0));
      }
    }

    if (onProgress) onProgress(0.97, 'Finalizing MP4 file...');
    await videoEncoder.flush();
    videoEncoder.close();
    if (audioEncoder) {
      await audioEncoder.flush();
      audioEncoder.close();
    }
    if (fatalErr) throw fatalErr;

    muxer.finalize();
    const blob = new Blob([target.buffer], { type: 'video/mp4' });
    triggerDownload(blob, `keepsake-${st.templateId}-story.mp4`);
    if (onProgress) onProgress(1, 'MP4 Ready ✓');
    return { blob, ext: 'mp4', engine: 'webcodecs' };
  }

  // TIER 2 (Native MP4 MediaRecorder) & TIER 3 (Legacy WebM Fallback only if browser has zero MP4 support)
  async function exportViaMediaRecorder(st, photoImg, voiceBlob, onProgress, liveCanvas) {
    const W = 576, H = 1024;
    const canvas = liveCanvas || document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    let tempMounted = false;
    if (!canvas.parentNode) {
      canvas.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0.01;pointer-events:none;';
      document.body.appendChild(canvas);
      tempMounted = true;
    }

    const c1 = document.createElement('canvas'); c1.width = W; c1.height = H;
    const c2 = document.createElement('canvas'); c2.width = W; c2.height = H;
    const c3 = document.createElement('canvas'); c3.width = W; c3.height = H;
    const ctx1 = c1.getContext('2d');
    const ctx2 = c2.getContext('2d');
    const ctx3 = c3.getContext('2d');

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') await audioCtx.resume();
    const audioDest = audioCtx.createMediaStreamDestination();

    const keepaliveOsc = audioCtx.createOscillator();
    const keepaliveGain = audioCtx.createGain();
    keepaliveOsc.frequency.value = 440;
    keepaliveGain.gain.value = 0.00001;
    keepaliveOsc.connect(keepaliveGain);
    keepaliveGain.connect(audioDest);
    keepaliveOsc.start();

    let voiceBuffer = null;
    if (voiceBlob) {
      try {
        const arrBuf = await voiceBlob.arrayBuffer();
        voiceBuffer = await audioCtx.decodeAudioData(arrBuf);
      } catch (e) {
        console.warn('Could not decode attached voice audio:', e);
      }
    }

    const times = buildTimeline(voiceBuffer ? voiceBuffer.duration : 0);
    const tailSec = 0.55;

    let stopMelody = null;
    if (st.musicEnabled) {
      stopMelody = scheduleMelody(audioCtx, audioDest, st.templateId, times.totalSec + tailSec, voiceBuffer ? 0.36 : 1.0);
    }

    let voiceSrc = null;
    if (voiceBuffer) {
      voiceSrc = audioCtx.createBufferSource();
      voiceSrc.buffer = voiceBuffer;
      const vGain = audioCtx.createGain();
      vGain.gain.value = 1.0;
      voiceSrc.connect(vGain);
      vGain.connect(audioDest);
      voiceSrc.start(audioCtx.currentTime + times.letterStart + 0.15);
    }

    renderPage1(ctx, W, H, st, photoImg, 0, { watermark: true, excited: false });

    const videoStream = canvas.captureStream(30);
    const mixedTracks = [...videoStream.getVideoTracks(), ...audioDest.stream.getAudioTracks()];
    const combinedStream = new MediaStream(mixedTracks);

    // Strictly prioritize MP4 codecs first!
    const mimeCandidates = [
      'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
      'video/mp4;codecs=avc1.4d001f,mp4a.40.2',
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4;codecs=h264,aac',
      'video/mp4',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9,opus',
      'video/webm'
    ];
    let mimeType = '';
    for (const m of mimeCandidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)) {
        mimeType = m;
        break;
      }
    }

    const chunks = [];
    const recorder = new MediaRecorder(combinedStream, mimeType ? { mimeType, videoBitsPerSecond: 3000000 } : undefined);
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const donePromise = new Promise((resolve, reject) => {
      recorder.onstop = () => {
        if (stopMelody) stopMelody();
        if (voiceSrc) { try { voiceSrc.stop(); } catch (_) {} }
        try { keepaliveOsc.stop(); } catch (_) {}
        audioCtx.close().catch(() => {});
        if (tempMounted && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        const isMp4 = mimeType.includes('mp4');
        const ext = isMp4 ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: mimeType || (isMp4 ? 'video/mp4' : 'video/webm') });
        triggerDownload(blob, `keepsake-${st.templateId}-story.${ext}`);
        resolve({ blob, ext, engine: 'mediarecorder' });
      };
      recorder.onerror = err => {
        if (tempMounted && canvas.parentNode) canvas.parentNode.removeChild(canvas);
        reject(err);
      };
    });

    recorder.start(200);

    const snapState = { s12: false, s23: false };
    let elapsed = 0;
    let lastNow = performance.now();

    await new Promise(resolve => {
      function frameLoop(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
        lastNow = now;
        elapsed += dt;

        const stageLabel = renderStoryTimelineFrame(
          ctx, W, H, st, photoImg, elapsed, times, c1, c2, c3, ctx1, ctx2, ctx3, snapState
        );
        if (onProgress) onProgress(Math.min(1, elapsed / times.totalSec), stageLabel);

        if (elapsed < times.totalSec + tailSec) {
          requestAnimationFrame(frameLoop);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(frameLoop);
    });

    try { recorder.requestData(); } catch (_) {}
    await new Promise(r => setTimeout(r, 260));
    recorder.stop();
    return donePromise;
  }

  async function exportStoryVideo(st, photoImg, voiceBlob, onProgress, liveCanvas) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;

    // Tier 1: True fast-start H.264/AAC .MP4 (offline audio mix + deterministic 30fps)
    try {
      const mp4Res = await exportMp4ViaWebCodecs(st, photoImg, voiceBlob, onProgress, liveCanvas);
      if (mp4Res) return mp4Res;
    } catch (err) {
      console.warn('WebCodecs MP4 encoder fallback -> MediaRecorder MP4:', err);
    }

    // Tier 2/3: Native MediaRecorder MP4 (with WebM fallback only on very old browsers)
    return exportViaMediaRecorder(st, photoImg, voiceBlob, onProgress, liveCanvas);
  }

  // =========================================================================
  // 10. DOWNLOAD HELPERS (PNGs)
  // =========================================================================
  function triggerDownload(blobOrDataUrl, filename) {
    const link = document.createElement('a');
    link.download = filename;
    if (typeof blobOrDataUrl === 'string') {
      link.href = blobOrDataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      const url = URL.createObjectURL(blobOrDataUrl);
      link.href = url;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    }
  }

  async function downloadPagePNG(pageNum, st, photoImg) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const W = 1080, H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const t = performance.now() / 1000;

    if (pageNum === 1) renderPage1(ctx, W, H, st, photoImg, t, { watermark: true, excited: true });
    else if (pageNum === 2) renderPage2(ctx, W, H, st, photoImg, t, { watermark: true, revealRatio: 1 });
    else renderPage3(ctx, W, H, st, photoImg, t, { watermark: true });

    const fname = `keepsake-${st.templateId}-page${pageNum}.png`;
    triggerDownload(canvas.toDataURL('image/png', 1.0), fname);
    return fname;
  }

  return {
    TEMPLATES,
    FOOTER_HANDLE,
    FOOTER_URL,
    loadState,
    saveState,
    saveMediaBlob,
    loadMediaBlob,
    savePhotoData,
    loadPhotoImage,
    blobToImage,
    getActiveConfig,
    hexToRgba,
    applyThemeCSS,
    traceFramePath,
    drawNeonBorder,
    drawPhotoInsideFrame,
    drawMiddleWave,
    drawCenteredMiniHeart,
    drawFingerprintStamp,
    drawQRCode,
    renderPage1,
    renderPage2,
    renderPage3,
    renderPageTurn,
    scheduleMelody,
    exportStoryGif,
    exportStoryVideo,
    downloadPagePNG
  };
})();
