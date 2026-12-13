(function () {
  const { C, $, $$, t, rep, img, pick, rnd, confetti, toast, store, tabs, finish } = HB;
  const app = $('#app');

  /* 🧪 OWNER MODE: reset button shows only on YOUR devices (no permission needed).
     - automatically on localhost / same-wifi test addresses
     - on your phone, open  surprises.html?owner=1  once (turn off with ?owner=0)  */
  if (/[?&]owner=1/.test(location.search)) store.set('owner', true);
  if (/[?&]owner=0/.test(location.search)) store.set('owner', false);
  const isOwner = store.get('owner', false) || /^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);

  /* 🧹 RESET after testing: open  surprises.html?reset=1  (clears coupons + tasks on THIS browser only) */
  if (/[?&]reset=/.test(location.search)) {
    store.set('coupons', []); store.set('tasks', []);
    history.replaceState(null, '', location.pathname + '#coupons');
    setTimeout(() => toast('Reset ho gaya ✅ coupons & tasks fresh hain'), 400);
  }
  app.innerHTML = `<h1 class="script center">Surprises 🎁</h1><p class="center muted">Yahan kuch cheezein sirf tumhare liye hain</p><div id="s"></div>`;

  /* ============ Will you...? (No button runs away) ============ */
  function will(panel) {
    const W = C.willYou; let n = 0;
    panel.innerHTML = `<div class="card center"><h2 class="script">${t(W.question)}</h2>
      <div class="dodge" id="dg"><button class="btn yes" id="yes">${t(W.yes)}</button><button class="btn ghost no" id="no">${t(W.no)}</button></div>
      <p class="muted" id="wm" style="min-height:1.5em"></p></div>`;
    const dg = $('#dg', panel), yes = $('#yes', panel), no = $('#no', panel);
    function dodge(e) {
      if (e && e.preventDefault) e.preventDefault();
      n++;
      no.textContent = rep(W.noTexts[n % W.noTexts.length]);
      no.style.left = rnd(0, Math.max(0, dg.clientWidth - no.offsetWidth)) + 'px';
      no.style.top = rnd(80, Math.max(81, dg.clientHeight - no.offsetHeight)) + 'px';
      yes.style.transform = 'scale(' + Math.min(1 + n * .1, 1.9) + ')';
      if (n >= 9) { no.hidden = true; $('#wm', panel).textContent = 'Ab to sirf ek hi option bacha hai 😜'; }
    }
    no.addEventListener('pointerenter', dodge);
    no.addEventListener('click', dodge);
    yes.onclick = () => {
      confetti(240);
      panel.innerHTML = `<div class="card final"><h2 class="script">${t(W.finalTitle)}</h2>${img(C.images.together, 'Hum dono', '', { eager: true })}<p style="font-weight:700">${t(W.finalText)}</p></div>`;
    };
  }

  /* ============ Scratch cards ============ */
  function scratchCard(cv, box) {
    const w = cv.width = box.clientWidth, h = cv.height = box.clientHeight, x = cv.getContext('2d');
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f6d365'); g.addColorStop(.5, '#fda085'); g.addColorStop(1, '#f6d365');
    x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(255,255,255,.9)'; x.font = '700 16px Quicksand, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('✨ Yahan scratch karo ✨', w / 2, h / 2);
    let down = false, done = false;
    const at = e => {
      if (!down || done) return;
      const r = cv.getBoundingClientRect();
      x.globalCompositeOperation = 'destination-out'; x.beginPath();
      x.arc((e.clientX - r.left) * (w / r.width), (e.clientY - r.top) * (h / r.height), 20, 0, 7); x.fill();
    };
    const up = () => {
      if (!down) return; down = false;
      const d = x.getImageData(0, 0, w, h).data; let c = 0, m = 0;
      for (let i = 3; i < d.length; i += 64) { m++; if (d[i] < 128) c++; }
      if (c / m > .45) { done = true; cv.classList.add('gone'); confetti(40); }
    };
    cv.addEventListener('pointerdown', e => { down = true; try { cv.setPointerCapture(e.pointerId); } catch (_) { } at(e); });
    cv.addEventListener('pointermove', at);
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  function scratch(panel) {
    panel.innerHTML = `<p class="center muted">Ungli se scratch karo 👆</p><div class="scgrid"></div>`;
    const grid = $('.scgrid', panel);
    C.scratch.forEach(m => {
      const d = document.createElement('div'); d.className = 'scratch';
      d.innerHTML = `<span>${t(m)}</span><canvas></canvas>`;
      grid.append(d); scratchCard($('canvas', d), d);
    });
  }

  /* ============ Tasks -> unlock final surprise ============ */
  function tasks(panel) {
    const T = C.tasks;
    let st = store.get('tasks', []); if (!Array.isArray(st) || st.length !== T.length) st = T.map(() => false);
    function draw() {
      const dn = st.filter(Boolean).length, all = dn === T.length;
      panel.innerHTML = `<div class="card center" style="margin-top:0"><b>${dn} / ${T.length} tasks complete</b><div class="meter"><i style="width:${dn / T.length * 100}%"></i></div></div>
        ${T.map((x, i) => `<div class="card task ${st[i] ? 'done' : ''}" data-i="${i}"><span class="box">${st[i] ? '✓' : ''}</span><span>${t(x)}</span></div>`).join('')}
        <div class="center" style="margin-top:14px"><button class="btn" id="fin" ${all ? '' : 'disabled style="opacity:.5"'}>${all ? '🎁 Final Surprise kholo' : '🔒 Sab tasks karo, phir milega'}</button></div>`;
      $$('.task', panel).forEach(el => el.onclick = () => { const i = +el.dataset.i; st[i] = !st[i]; store.set('tasks', st); draw(); if (st.every(Boolean)) confetti(80); });
      $('#fin', panel).onclick = () => {
        if (!all) return;
        confetti(260);
        panel.innerHTML = `<div class="card final"><h2 class="script">${t(C.finalSurprise.title)}</h2>${img(C.images.together, 'Hum dono', '', { eager: true })}<p style="font-weight:700">${t(C.finalSurprise.text)}</p><button class="btn ghost" id="bk">← Wapas</button></div>`;
        $('#bk', panel).onclick = draw;
      };
    }
    draw();
  }

  /* ============ Coupons ============ */
  function coupons(panel) {
    let used = store.get('coupons', []);
    panel.innerHTML = `<p class="center muted">Ye sab tumhare liye valid hain — jab chaho redeem karo 🎟️</p>` + C.coupons.map((c, i) => `
      <div class="card coupon ${used.includes(i) ? 'used' : ''}" data-i="${i}"><div class="ce">${c.emoji}</div>
        <div><h3>${t(c.title)}</h3><p>${t(c.text)}</p><button class="btn small" ${used.includes(i) ? 'disabled' : ''}>${used.includes(i) ? 'Redeemed ✔' : 'Redeem 🎟️'}</button></div></div>`).join('');
    if (isOwner) {
      panel.insertAdjacentHTML('beforeend', `<div class="center" style="margin-top:16px"><button class="btn ghost small" id="rst">🧹 Reset coupons & tasks (only you see this)</button></div>`);
      $('#rst', panel).onclick = () => { store.set('coupons', []); store.set('tasks', []); toast('Reset ho gaya ✅'); coupons(panel); };
    }
    $$('.coupon', panel).forEach(el => {
      const b = $('button', el);
      b.onclick = () => {
        const i = +el.dataset.i; used = [...new Set([...used, i])]; store.set('coupons', used);
        el.classList.add('used'); b.disabled = true; b.textContent = 'Redeemed ✔';
        toast('Redeem ho gaya! Mujhe screenshot bhejo 😘'); confetti(50);
      };
    });
  }

  /* ============ Bonus ============ */
  function bonus(panel) {
    panel.innerHTML = `<div class="card center"><p id="cp" style="font-weight:700;min-height:3em">Tap karo, ek compliment milega 💌</p><button class="btn" id="cb">Compliment do 💖</button></div>
      <h2 class="script center" style="margin-top:22px">Open when... 💌</h2>
      ${C.openWhen.map((o, i) => `<button class="acc" data-i="${i}">${t(o.label)}</button><div hidden>${t(o.text)}</div>`).join('')}`;
    $('#cb', panel).onclick = () => { $('#cp', panel).textContent = rep(pick(C.compliments)); confetti(25); };
    $$('.acc', panel).forEach(b => b.onclick = () => { const d = b.nextElementSibling; d.hidden = !d.hidden; });
  }

  tabs($('#s'), [
    { id: 'will', label: '❓ Ek Sawaal', render: will },
    { id: 'scratch', label: '🎟️ Scratch', render: scratch },
    { id: 'tasks', label: '✅ Tasks', render: tasks },
    { id: 'coupons', label: '🎁 Coupons', render: coupons },
    { id: 'bonus', label: '✨ Bonus', render: bonus }
  ]);
  finish();
})();
