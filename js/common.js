/* Shared helpers: theme, nav, music, floating hearts, confetti, tabs, image fallback */
(function () {
  'use strict';
  const C = window.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const rep = s => String(s).replace(/\{her\}/g, C.herName).replace(/\{you\}/g, C.yourName);
  const t = s => esc(rep(s));                       // safe text with {her}/{you} replaced
  const rnd = (a, b) => Math.random() * (b - a) + a;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const mkStore = st => ({
    get(k, d) { try { const v = st.getItem('hb_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { st.setItem('hb_' + k, JSON.stringify(v)); } catch (e) { } }
  });
  const store = mkStore((function () { try { return window.localStorage; } catch (e) { return { getItem() { return null; }, setItem() { } }; } })());
  const sess = mkStore((function () { try { return window.sessionStorage; } catch (e) { return { getItem() { return null; }, setItem() { } }; } })());

  const page = document.body.dataset.page || 'home';
  document.title = rep(C.pageTitle);

  /* ---------- Theme ---------- */
  const THEMES = [['pink', '🌸 Dreamy Pink'], ['night', '🌙 Night Sky'], ['scrapbook', '📒 Scrapbook'], ['rosegold', '✨ Rose Gold']];
  function currentTheme() {
    const s = store.get('theme', null);
    if (s && s.base === C.theme && THEMES.some(x => x[0] === s.t)) return s.t;
    return THEMES.some(x => x[0] === C.theme) ? C.theme : 'pink';
  }
  document.documentElement.dataset.theme = currentTheme();

  /* ---------- Images (auto fallback if file missing) ---------- */
  function imgFail(im) {
    const emo = im.dataset.emoji;
    const d = document.createElement('div');
    d.className = (im.className || '') + ' ph';
    d.innerHTML = emo ? `<span class="emo">${emo}</span>`
      : `<span class="emo">💖</span>` + (C.showPlaceholderHints ? `<small>${esc(im.getAttribute('src') || '')}</small>` : '');
    im.replaceWith(d);
  }
  function img(src, alt, cls, o) {
    o = o || {};
    return `<img class="${cls || ''}" src="${esc(src)}" alt="${esc(alt || '')}" ${o.eager ? '' : 'loading="lazy"'} decoding="async"${o.emoji ? ` data-emoji="${o.emoji}"` : ''} onerror="HB.imgFail(this)">`;
  }

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    let el = $('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.append(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- Confetti ---------- */
  function confetti(n) {
    n = n || 150;
    const cv = document.createElement('canvas');
    cv.className = 'confetti'; document.body.append(cv);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.width = innerWidth * dpr, H = cv.height = innerHeight * dpr;
    const x = cv.getContext('2d');
    const cols = ['#ff4d8d', '#ffd166', '#c06cff', '#4dd0e1', '#ff8fab', '#fff', '#7bed9f'];
    const ps = Array.from({ length: n }, () => ({
      x: rnd(0, W), y: rnd(-H * .5, 0), r: rnd(4, 9) * dpr, c: pick(cols), vy: rnd(2, 6) * dpr, vx: rnd(-2, 2) * dpr,
      a: rnd(0, 6.28), va: rnd(-.2, .2), h: Math.random() > .6
    }));
    let f = 0;
    (function loop() {
      x.clearRect(0, 0, W, H);
      ps.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.a += p.va; p.vy += .03 * dpr;
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c;
        if (p.h) { x.font = (p.r * 2.4) + 'px serif'; x.fillText('💖', 0, 0); } else x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        x.restore();
      });
      if (++f < 260) requestAnimationFrame(loop); else cv.remove();
    })();
  }

  /* ---------- Tabs (with #hash support) ---------- */
  function tabs(root, items) {
    const bar = document.createElement('div'); bar.className = 'tabs';
    const panel = document.createElement('div'); panel.className = 'panel';
    root.append(bar, panel);
    let cleanup = null;
    function go(id) {
      const it = items.find(x => x.id === id) || items[0];
      if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
      $$('button', bar).forEach(b => b.classList.toggle('on', b.dataset.id === it.id));
      panel.innerHTML = ''; panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
      cleanup = it.render(panel) || null;
      try { history.replaceState(null, '', '#' + it.id); } catch (e) { }
    }
    items.forEach(it => {
      const b = document.createElement('button'); b.dataset.id = it.id; b.textContent = it.label;
      b.addEventListener('click', () => go(it.id)); bar.append(b);
    });
    go((location.hash || '').slice(1) || items[0].id);
    addEventListener('hashchange', () => {
      const id = (location.hash || '').slice(1);
      const cur = $('.tabs button.on', root);
      if (id && items.some(x => x.id === id) && (!cur || cur.dataset.id !== id)) go(id);
    });
  }

  /* ---------- Navigation ---------- */
  const PAGES = [
    ['home', 'index.html', '🏠', 'Home'], ['cake', 'cake.html', '🎂', 'Cake'], ['memories', 'memories.html', '📸', 'Yaadein'],
    ['letter', 'letter.html', '💌', 'Letter'], ['games', 'games.html', '🎮', 'Games'], ['surprise', 'surprises.html', '🎁', 'Surprise']
  ];
  const nav = document.createElement('nav'); nav.className = 'nav';
  nav.innerHTML = PAGES.map(p => `<a href="${p[1]}" class="${p[0] === page ? 'on' : ''}"><b>${p[2]}</b>${p[3]}</a>`).join('');
  document.body.append(nav);

  function finish() {
    const i = PAGES.findIndex(p => p[0] === page), last = i === PAGES.length - 1;
    const nxt = PAGES[(i + 1) % PAGES.length];
    $('#app').insertAdjacentHTML('beforeend',
      `<div class="nextwrap"><a class="btn" href="${nxt[1]}">${last ? 'Phir se shuru karo ✨' : 'Aage chalo → ' + nxt[3] + ' ' + nxt[2]}</a><p class="sign">Made with 💖 by ${esc(C.yourName)}</p></div>`);
  }

  /* ---------- Floating emojis ---------- */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fl = document.createElement('div'); fl.className = 'floaters'; fl.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('span');
      s.textContent = pick(C.floaters || ['💖']);
      s.style.left = rnd(0, 96) + '%'; s.style.fontSize = rnd(14, 30) + 'px';
      s.style.animationDuration = rnd(9, 18) + 's'; s.style.animationDelay = (-rnd(0, 18)) + 's';
      fl.append(s);
    }
    document.body.prepend(fl);
  }

  /* ---------- Floating buttons: music + theme ---------- */
  const fab = document.createElement('div'); fab.className = 'fabs';
  const mBtn = document.createElement('button'); mBtn.className = 'fab'; mBtn.hidden = true; mBtn.textContent = '🎵'; mBtn.setAttribute('aria-label', 'Music on/off');
  const tBtn = document.createElement('button'); tBtn.className = 'fab'; tBtn.textContent = '🎨'; tBtn.setAttribute('aria-label', 'Change theme');
  fab.append(mBtn, tBtn); document.body.append(fab);

  tBtn.addEventListener('click', () => {
    const cur = document.documentElement.dataset.theme;
    const nx = THEMES[(THEMES.findIndex(x => x[0] === cur) + 1) % THEMES.length];
    document.documentElement.dataset.theme = nx[0];
    store.set('theme', { base: C.theme, t: nx[0] });
    toast(nx[1]);
  });

  /* ---------- Music: 2 tracks ----------
     Home + Cake      -> audio/birthday.mp3 (Happy Birthday). If this file is missing, a built-in
                         Happy Birthday tune is played instead, so it always works.
     All other pages  -> C.music.file (audio/music.mp3)                                        */
  const BDAY_FILE = 'audio/birthday.mp3';
  const group = (page === 'home' || page === 'cake') ? 'bday' : 'main';

  function synthBirthday() {                         // built-in "Happy Birthday" melody (no file needed)
    const N = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
    const tune = [['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
      ['G4', .75], ['G4', .25], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
      ['G4', .75], ['G4', .25], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 2],
      ['F5', .75], ['F5', .25], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2]];
    const beat = .5, total = tune.reduce((a, n) => a + n[1], 0) * beat + 1.5;
    let ac = null, timer = null, t0 = 0;
    function schedule() {
      let at = ac.currentTime + .05;
      tune.forEach(([n, d]) => {
        const len = d * beat, o = ac.createOscillator(), g = ac.createGain();
        o.type = 'triangle'; o.frequency.value = N[n];
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.22, at + .03);
        g.gain.exponentialRampToValueAtTime(.001, at + len * .95);
        o.connect(g).connect(ac.destination); o.start(at); o.stop(at + len);
        at += len;
      });
      timer = setTimeout(schedule, total * 1000);
    }
    return {
      loop: true, error: false, _synth: true,
      get paused() { return !ac; },
      get currentTime() { return ac ? ac.currentTime - t0 : 0; },
      set currentTime(v) { },
      addEventListener() { },
      play() {
        if (ac) return Promise.resolve();
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return Promise.reject();
        ac = new AC(); t0 = ac.currentTime;
        const ok = Promise.race([ac.resume(), new Promise(r => setTimeout(r, 400))]).then(() => {
          if (!ac || ac.state !== 'running') throw new Error('blocked');
          schedule();
        });
        return ok.catch(e => { this.pause(); throw e; });
      },
      pause() { clearTimeout(timer); if (ac) { try { ac.close(); } catch (e) { } ac = null; } }
    };
  }

  let audio = new Audio();
  audio.loop = true; audio.preload = 'auto';
  const TKEY = 'musicT_' + group;
  const music = {
    start() { sess.set('music', true); audio.play().then(sync).catch(() => { }); },
    stop() { sess.set('music', false); audio.pause(); sync(); }
  };
  function sync() { mBtn.classList.toggle('on', !audio.paused); }
  function resumeIfWanted() {
    if (sess.get('music', false) && audio.paused) {
      audio.play().then(sync).catch(() => {
        document.addEventListener('pointerdown', () => { if (sess.get('music', false)) audio.play().then(sync).catch(() => { }); }, { once: true });
      });
    }
  }
  function onReady() {
    mBtn.hidden = false;
    const saved = sess.get(TKEY, 0); if (saved && audio.currentTime < 1) { try { audio.currentTime = saved; } catch (e) { } }
    resumeIfWanted();
  }
  function useSynth() { audio = synthBirthday(); onReady(); }
  audio.addEventListener('canplay', onReady, { once: true });
  audio.addEventListener('error', () => { if (group === 'bday') useSynth(); else mBtn.hidden = true; });
  audio.src = group === 'bday' ? BDAY_FILE : C.music.file;
  mBtn.addEventListener('click', () => audio.paused ? music.start() : music.stop());
  addEventListener('pagehide', () => sess.set(TKEY, audio._synth ? 0 : (audio.currentTime || 0)));

  window.HB = { C, $, $$, esc, rep, t, rnd, pick, shuffle, store, sess, img, imgFail, toast, confetti, tabs, finish, music, page };
})();
