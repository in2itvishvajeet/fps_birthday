(function () {
  const { C, $, $$, t, img, tabs, finish } = HB;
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
    p.innerHTML = `<div class="gal">${G.map((g, i) => `<button data-i="${i}" aria-label="${t(g.caption)}">${img(g.src, g.caption, 'gimg')}</button>`).join('')}</div>`;
    $$('button', p).forEach(b => b.onclick = () => open(+b.dataset.i));
    function open(i) {
      const lb = document.createElement('div'); lb.className = 'lb';
      function draw() {
        const g = G[i];
        lb.innerHTML = `${img(g.src, g.caption, '', { eager: true })}<p>${t(g.caption)}</p><div class="lbnav"><button data-a="p">‹</button><button data-a="x">✕</button><button data-a="n">›</button></div>`;
        $$('button', lb).forEach(b => b.onclick = e => { e.stopPropagation(); const a = b.dataset.a; if (a === 'x') close(); else go(a === 'n' ? 1 : -1); });
      }
      function go(d) { i = (i + d + G.length) % G.length; draw(); }
      function close() { lb.remove(); document.removeEventListener('keydown', key); }
      function key(e) { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }
      let sx = 0;
      lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); });
      lb.addEventListener('click', e => { if (e.target === lb) close(); });
      document.addEventListener('keydown', key);
      draw(); document.body.append(lb);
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
