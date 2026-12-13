(function () {
  const { C, $, $$, t, img, tabs, finish, sess, esc } = HB;

  /* 🔒 Photo lock: photo8 opens only with this password (not case sensitive) */
  const LOCK = { file: 'photo8', password: 'vishnika' };
  const app = $('#app');
  app.innerHTML = `<h1 class="script center">Hamari Yaadein 📸</h1><p class="center muted">Har photo ke peeche ek pyaari si kahani hai 💕</p><div id="m"></div>`;

  /* ---- Story ---- */
  function story(p) {
    p.innerHTML = `<div class="tl">${C.timeline.map(e => `
      <div class="tl-item"><div class="dot">💗</div><div class="card">
        <small class="muted">${t(e.date)}</small><h3>${t(e.title)}</h3>
        ${e.img ? img(e.img, e.title, 'tl-img') : ''}<p style="margin:0">${t(e.text)}</p>
      </div></div>`).join('')}</div>`;
  }

  /* ---- Gallery + lightbox ---- */
  function gallery(p) {
    const G = C.images.gallery;
    const lockedIdx = G.findIndex(g => g.src.indexOf(LOCK.file) !== -1);
    let granted = false;                       // true only while the viewer is showing the unlocked photo
    const isLocked = i => i === lockedIdx && !granted;
    p.innerHTML = `<div class="gal">${G.map((g, i) => isLocked(i)
      ? `<button data-i="${i}" class="locked" aria-label="Locked photo"><span class="lk"><b>🔒</b><small>Password se khulegi</small></span></button>`
      : `<button data-i="${i}" aria-label="${t(g.caption)}">${img(g.src, g.caption, 'gimg')}</button>`).join('')}</div>`;
    $$('button', p).forEach(b => b.onclick = () => open(+b.dataset.i));

    /* ---- lock screen: first + last letter shown, type the rest ---- */
    function askPassword(onOk, onCancel) {
      const pw = LOCK.password.toLowerCase(), mid = pw.length - 2;
      const box = document.createElement('div'); box.className = 'lockbox';
      box.innerHTML = `<div class="card lockcard">
        <div style="font-size:2.4rem">🔒</div>
        <h3 class="script" style="margin:.2em 0">Ye photo locked hai</h3>
        <p class="muted" style="margin:0 0 12px">Password ka pehla aur aakhri letter diya hai, beech ke letters aap type karo 💕</p>
        <div class="pwrow"><span class="pwfix">${esc(pw[0].toUpperCase())}</span>${Array.from({ length: mid }, () => '<input class="pwin" maxlength="1" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false">').join('')}<span class="pwfix">${esc(pw[pw.length - 1].toUpperCase())}</span></div>
        <p class="pwmsg" style="min-height:1.5em;margin:10px 0;font-weight:700"></p>
        <div class="btnrow"><button class="btn" data-a="ok">Unlock 🔓</button><button class="btn ghost" data-a="x">Cancel</button></div></div>`;
      document.body.append(box);
      const ins = $$('.pwin', box), msg = $('.pwmsg', box);
      function close() { box.remove(); }
      function submit() {
        const typed = ins.map(x => x.value).join('').toLowerCase();
        if (typed === pw.slice(1, -1)) { close(); onOk(); }
        else { msg.textContent = 'Oops, galat hai 🙈 ek baar aur try karo'; box.firstElementChild.classList.remove('shake'); void box.offsetWidth; box.firstElementChild.classList.add('shake'); }
      }
      ins.forEach((el, k) => {
        el.addEventListener('input', () => {
          const v = el.value.replace(/\s/g, '');
          if (v.length > 1) {                                   // paste / fast typing: spread across boxes
            v.split('').forEach((ch, j) => { if (ins[k + j]) ins[k + j].value = ch; });
            (ins[Math.min(k + v.length, ins.length - 1)]).focus();
          } else { el.value = v; if (v && ins[k + 1]) ins[k + 1].focus(); }
          if (ins.every(x => x.value)) submit();
        });
        el.addEventListener('keydown', e => {
          if (e.key === 'Backspace' && !el.value && ins[k - 1]) { ins[k - 1].focus(); ins[k - 1].value = ''; }
          if (e.key === 'Enter') submit();
          if (e.key === 'Escape') { close(); onCancel && onCancel(); }
        });
      });
      $('[data-a="ok"]', box).onclick = submit;
      $('[data-a="x"]', box).onclick = () => { close(); onCancel && onCancel(); };
      setTimeout(() => ins[0] && ins[0].focus(), 50);
    }

    function open(i) {
      if (isLocked(i)) { askPassword(() => { granted = true; open(i); }, null); return; }
      const lb = document.createElement('div'); lb.className = 'lb';
      function draw() {
        const g = G[i];
        lb.innerHTML = `${img(g.src, g.caption, '', { eager: true })}<p>${t(g.caption)}</p><div class="lbnav"><button data-a="p">‹</button><button data-a="x">✕</button><button data-a="n">›</button></div>`;
        $$('button', lb).forEach(b => b.onclick = e => { e.stopPropagation(); const a = b.dataset.a; if (a === 'x') close(); else go(a === 'n' ? 1 : -1); });
      }
      function drawLocked() {
        lb.innerHTML = `<div style="font-size:3rem">🔒</div><p>Ye photo locked hai</p><div class="lbnav"><button data-a="p">‹</button><button data-a="u" style="width:auto;padding:0 18px;font-size:1rem">Unlock 🔓</button><button data-a="x">✕</button><button data-a="n">›</button></div>`;
        $$('button', lb).forEach(b => b.onclick = e => {
          e.stopPropagation(); const a = b.dataset.a;
          if (a === 'x') close(); else if (a === 'u') askPassword(() => { granted = true; draw(); }, null); else go(a === 'n' ? 1 : -1);
        });
      }
      function show() { if (isLocked(i)) drawLocked(); else draw(); }
      function go(d) { i = (i + d + G.length) % G.length; if (i !== lockedIdx) granted = false; show(); }
      function close() { granted = false; lb.remove(); document.removeEventListener('keydown', key); }
      function key(e) { if (document.querySelector('.lockbox')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }
      let sx = 0;
      lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
      lb.addEventListener('click', e => { if (e.target === lb) close(); });
      document.addEventListener('keydown', key);
      show(); document.body.append(lb);
    }
  }

  /* ---- Reasons ---- */
  function reasons(p) {
    p.innerHTML = `<p class="center muted">Card ko tap karo 💌</p><div class="reasons">${C.reasons.map((r, i) => `
      <div class="flip"><div class="flip-in">
        <div class="face front"><span>💌</span>Reason #${i + 1}</div>
        <div class="face back">${t(r)}</div>
      </div></div>`).join('')}</div>`;
    $$('.flip', p).forEach(f => f.onclick = () => f.classList.toggle('on'));
  }

  tabs($('#m'), [
    { id: 'story', label: '🧵 Hamari Kahani', render: story },
    { id: 'gallery', label: '🖼️ Gallery', render: gallery },
    { id: 'reasons', label: '💝 Reasons', render: reasons }
  ]);
  finish();
})();
