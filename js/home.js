(function () {
  const { C, $, t, esc, rep, img, pick, confetti, sess, music, finish } = HB;
  const H = C.home;
  const app = $('#app');

  const tiles = [
    ['cake.html', '🎂', 'Birthday Cake', 'Candles phoonko'],
    ['memories.html', '📸', 'Hamari Yaadein', 'Photos, story, reasons'],
    ['letter.html', '💌', 'Love Letter', 'Sirf tumhare liye'],
    ['games.html', '🎮', 'Games', 'Fun aur funny'],
    ['surprises.html', '🎁', 'Surprises', 'Scratch, tasks, coupons'],
    ['surprises.html#bonus', '✨', 'Bonus', 'Compliments & more']
  ].map(x => `<a class="card tile" href="${x[0]}"><span class="e">${x[1]}</span><b>${x[2]}</b><small>${x[3]}</small></a>`).join('');

  app.innerHTML = `
    <section class="hero">
      <div class="avatar-wrap"><div class="ring"></div>${img(C.images.hero, C.herName, 'avatar', { eager: true })}</div>
      <p class="small">${t(H.small)}</p>
      <h1 class="bigname script">${esc(C.herName)} <span class="beat">💖</span></h1>
      <p class="type" id="type"></p>
      <a class="btn" href="cake.html">${t(H.startButton)}</a>
    </section>
    <h2 class="script sect">Yahan kya kya hai? ✨</h2>
    <div class="grid-menu">${tiles}</div>
    <div class="card center">
      <p id="compl" style="font-weight:700;min-height:3em;margin-top:4px">Ek chhota sa compliment chahiye? 😍</p>
      <button class="btn ghost" id="cbtn">Compliment do 💌</button>
    </div>`;

  /* typewriter */
  const el = $('#type');
  let alive = true, li = 0;
  (async function loop() {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    while (alive) {
      const line = rep(H.lines[li % H.lines.length]);
      for (let i = 1; i <= line.length && alive; i++) { el.textContent = line.slice(0, i); await sleep(55); }
      await sleep(1700);
      for (let i = line.length; i >= 0 && alive; i--) { el.textContent = line.slice(0, i); await sleep(22); }
      li++;
    }
  })();

  $('#cbtn').onclick = () => { $('#compl').textContent = rep(pick(C.compliments)); confetti(30); };

  /* welcome gate (once per session) — also lets music start with a real tap */
  if (!sess.get('welcomed', false)) {
    const w = document.createElement('div');
    w.className = 'welcome';
    w.innerHTML = `<div class="gift">🎁</div><h1 class="script">${t(C.welcome.title)}</h1><p class="muted">${t(C.welcome.text)}</p><button class="btn" id="wopen">${t(C.welcome.button)}</button>`;
    document.body.append(w);
    $('#wopen').onclick = () => {
      sess.set('welcomed', true); music.start(); confetti(110);
      w.classList.add('gone'); setTimeout(() => w.remove(), 700);
    };
  }
  finish();
})();
