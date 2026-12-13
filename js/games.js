(function () {
  const { C, $, t, rep, esc, img, shuffle, pick, rnd, confetti, store, tabs, finish } = HB;
  const app = $('#app');
  app.innerHTML = `<h1 class="script center">Games Zone 🎮</h1><p class="center muted">Jeeto, haaro, par muskurao 😄</p><div id="g"></div>`;

  /* ============ 1. Catch the hearts ============ */
  function catchGame(panel) {
    let best = store.get('catchBest', 0), score = 0, time = 30, run = false, spawnT = null, clockT = null;
    panel.innerHTML = `
      <div class="card gamehead"><span>⏱ <b id="t">30</b>s</span><span>💖 <b id="s">0</b></span><span>🏆 <b id="b">${best}</b></span></div>
      <div class="arena" id="arena">
        <div class="overlay" id="ov"><h3>Hearts pakdo!</h3>
          <p>❤️ +1 &nbsp; 🎂 +3 &nbsp; 🤡 −2<br><small>(🤡 se bacho, wo tum nahi ho 😜)</small></p>
          <button class="btn" id="go">Start ▶</button></div>
      </div>`;
    const arena = $('#arena', panel), ov = $('#ov', panel);
    const set = (id, v) => { $('#' + id, panel).textContent = v; };
    const kinds = [['❤️', 1, 50], ['💖', 1, 25], ['🎂', 3, 10], ['🤡', -2, 15]];

    function spawn() {
      let r = Math.random() * 100, k = kinds[0];
      for (const x of kinds) { if ((r -= x[2]) < 0) { k = x; break; } }
      const e = document.createElement('span');
      e.className = 'item'; e.textContent = k[0];
      e.style.left = rnd(2, 84) + '%'; e.style.fontSize = rnd(32, 48) + 'px';
      e.style.setProperty('--h', (arena.clientHeight + 80) + 'px');
      e.style.animationDuration = (rnd(2.4, 4.0) * (time < 12 ? .8 : 1)) + 's';
      e.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        if (!run || e.dataset.d) return;
        e.dataset.d = 1; score = Math.max(0, score + k[1]); set('s', score);
        const p = document.createElement('span'); p.className = 'pop'; p.textContent = (k[1] > 0 ? '+' : '') + k[1];
        p.style.left = e.offsetLeft + 'px'; p.style.top = (e.getBoundingClientRect().top - arena.getBoundingClientRect().top) + 'px';
        p.style.color = k[1] > 0 ? '#ff2d7a' : '#555'; arena.append(p); setTimeout(() => p.remove(), 700);
        e.remove();
      });
      e.addEventListener('animationend', () => e.remove());
      arena.append(e);
    }
    function start() {
      score = 0; time = 30; run = true; set('s', 0); set('t', 30); ov.hidden = true;
      arena.querySelectorAll('.item').forEach(x => x.remove());
      spawnT = setInterval(spawn, 520);
      clockT = setInterval(() => { time--; set('t', time); if (time <= 0) end(); }, 1000);
    }
    function end() {
      run = false; clearInterval(spawnT); clearInterval(clockT);
      arena.querySelectorAll('.item').forEach(x => x.remove());
      if (score > best) { best = score; store.set('catchBest', best); set('b', best); }
      const msg = score >= 45 ? 'Legend! Tum to mere dil ki champion ho 👑'
        : score >= 25 ? 'Wah! Pyaar se pakda sab kuch 😍'
        : score >= 10 ? 'Not bad jaanu! Thoda aur pyaar pakdo 😘'
        : 'Arre! Hearts bhaag gaye… par tum to mere paas ho 🥰';
      ov.innerHTML = `<h3>Time up! ⏰</h3><p class="big">${score} points</p><p>${msg}</p><button class="btn" id="go2">Phir se khelo 🔁</button>`;
      ov.hidden = false; $('#go2', panel).onclick = start;
      if (score >= 25) confetti(90);
    }
    $('#go', panel).onclick = start;
    return () => { clearInterval(spawnT); clearInterval(clockT); };
  }

  /* ============ 2. Memory match (uses gallery photos 1-6) ============ */
  function matchGame(panel) {
    const emojis = ['🌹', '🍫', '🧸', '🌙', '🦋', '🍓'];
    const pics = C.images.gallery.slice(0, 6);
    const deck = shuffle(pics.map((p, i) => ({ i, src: p.src, emo: emojis[i] })).flatMap(x => [x, x]));
    let first = null, lock = false, moves = 0, found = 0;
    panel.innerHTML = `
      <div class="card gamehead"><span>👣 Moves <b id="mv">0</b></span><span>💞 <b id="fd">0</b>/${pics.length}</span><button class="btn small" id="rs">Shuffle 🔀</button></div>
      <div class="mgrid" id="mg"></div><p class="center muted" id="mm">Ek jaisi photos ke jode dhoondo 💑</p>`;
    const g = $('#mg', panel);
    deck.forEach(c => {
      const b = document.createElement('button');
      b.className = 'mcard'; b.dataset.i = c.i; b.setAttribute('aria-label', 'card');
      b.innerHTML = `<span class="mface mfront">💖</span><span class="mface mback">${img(c.src, '', 'mimg', { eager: true, emoji: c.emo })}</span>`;
      b.onclick = () => {
        if (lock || b.classList.contains('on')) return;
        b.classList.add('on');
        if (!first) { first = b; return; }
        moves++; $('#mv', panel).textContent = moves;
        if (first.dataset.i === b.dataset.i) {
          first.classList.add('done'); b.classList.add('done'); first = null; found++;
          $('#fd', panel).textContent = found;
          if (found === pics.length) {
            $('#mm', panel).innerHTML = `<b style="color:var(--accent);font-size:1.2rem">Wah! ${moves} moves me jeet gayi! 🏆💖</b>`; confetti(160);
          }
        } else {
          lock = true; const a = first; first = null;
          setTimeout(() => { a.classList.remove('on'); b.classList.remove('on'); lock = false; }, 800);
        }
      };
      g.append(b);
    });
    $('#rs', panel).onclick = () => matchGame(panel);
  }

  /* ============ 3. Love quiz ============ */
  function quizGame(panel) {
    const Q = C.quiz; let i = 0, sc = 0;
    function show() {
      if (i >= Q.length) return done();
      const q = Q[i];
      panel.innerHTML = `<div class="card"><p class="muted" style="margin:0">Sawaal ${i + 1}/${Q.length}</p>
        <h3>${t(q.q)}</h3><div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${t(o)}</button>`).join('')}</div>
        <p class="fb" id="fb"></p><div class="center"><button class="btn" id="nx" hidden>${i === Q.length - 1 ? 'Result dekho 🎉' : 'Next →'}</button></div></div>`;
      const opts = [...panel.querySelectorAll('.opt')];
      opts.forEach(o => o.onclick = () => {
        const k = +o.dataset.k, ok = k === q.answer;
        opts.forEach(x => x.disabled = true);
        opts[q.answer].classList.add('ok'); if (!ok) o.classList.add('bad');
        if (ok) sc++;
        $('#fb', panel).textContent = rep(ok ? q.right : q.wrong);
        $('#nx', panel).hidden = false;
      });
      $('#nx', panel).onclick = () => { i++; show(); };
    }
    function done() {
      const r = [...C.results].sort((a, b) => b.min - a.min).find(x => sc >= x.min) || C.results[0];
      panel.innerHTML = `<div class="card center"><h2 class="script">Quiz complete! 🎉</h2><p class="big">${sc} / ${Q.length}</p><p style="font-weight:700">${t(r.text)}</p><button class="btn" id="rt">Phir se khelo 🔁</button></div>`;
      if (sc >= Math.ceil(Q.length * .6)) confetti(120);
      $('#rt', panel).onclick = () => quizGame(panel);
    }
    show();
  }

  /* ============ 4. Love meter ============ */
  function meterGame(panel) {
    panel.innerHTML = `<div class="card center"><h3>Love Scanner 🔍</h3><p class="muted">Button dabao aur dekho humara pyaar kitna hai</p>
      <button class="scanbtn" id="sc">👆</button><div class="meter"><i id="mi"></i></div><p class="big" id="mp">0%</p><p id="mt" style="font-weight:700;min-height:3em">&nbsp;</p></div>`;
    let timer = null, busy = false;
    $('#sc', panel).onclick = () => {
      if (busy) return; busy = true;
      const b = $('#sc', panel); b.classList.add('busy'); $('#mt', panel).innerHTML = 'Scanning… 💗';
      let p = 0;
      timer = setInterval(() => {
        p += rnd(2, 6);
        if (p >= 100) {
          clearInterval(timer); p = 100;
          const r = pick(C.meter);
          $('#mp', panel).textContent = r.pct; $('#mt', panel).textContent = rep(r.text);
          b.classList.remove('busy'); busy = false; confetti(70);
        } else $('#mp', panel).textContent = Math.floor(p) + '%';
        $('#mi', panel).style.width = Math.min(p, 100) + '%';
      }, 80);
    };
    return () => clearInterval(timer);
  }

  tabs($('#g'), [
    { id: 'catch', label: '💖 Hearts Pakdo', render: catchGame },
    { id: 'match', label: '🃏 Memory Match', render: matchGame },
    { id: 'quiz', label: '🧠 Love Quiz', render: quizGame },
    { id: 'meter', label: '🔍 Love Meter', render: meterGame }
  ]);
  finish();
})();
