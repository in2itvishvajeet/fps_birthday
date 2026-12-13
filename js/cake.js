(function () {
  const { C, $, $$, t, img, confetti, toast, finish } = HB;
  const K = C.cake, n = K.candles || 5;
  const app = $('#app');

  app.innerHTML = `
    <h1 class="script center">${t(K.title)}</h1>
    <p class="center muted">${t(K.hint)}</p>
    <div class="cake">
      <div class="candles">${'<div class="candle"><i class="flame"></i></div>'.repeat(n)}</div>
      <div class="layer l-top"></div><div class="layer l-mid"></div><div class="layer l-bot"></div><div class="plate"></div>
    </div>
    <div class="btnrow">
      <button class="btn" id="blow">💨 blow out </button>
      <button class="btn ghost" id="mic">🎤 blow out via mic </button>
      
    </div>
    <div class="card center after" id="after" hidden>
      <div class="avatar-wrap"><div class="ring"></div>${img(C.images.hero, C.herName, 'avatar')}</div>
      <h2 class="script">Happy Birthday! 🎉</h2>
      <p style="font-weight:600">${t(K.finalMessage)}</p>
      <a class="btn" href="memories.html">Relive Our Love Story  📸</a>
    </div>`;

  const candles = $$('.candle'), after = $('#after');
  let stopMic = null;

  function check() {
    if (candles.every(c => c.classList.contains('out')) && after.hidden) {
      after.hidden = false; confetti(220);
      setTimeout(() => after.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
    }
  }
  candles.forEach(c => c.addEventListener('click', () => { c.classList.add('out'); check(); }));

  function blowAll() {
    candles.forEach((c, i) => setTimeout(() => { c.classList.add('out'); if (i === candles.length - 1) check(); }, i * 130));
  }
  $('#blow').onclick = blowAll;
  $('#relight').onclick = () => { candles.forEach(c => c.classList.remove('out')); after.hidden = true; };

  $('#mic').onclick = async () => {
    if (stopMic) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const an = ac.createAnalyser(); an.fftSize = 512;
      ac.createMediaStreamSource(stream).connect(an);
      const d = new Uint8Array(an.fftSize);
      toast('Ab phoonk maaro 🌬️');
      const id = setInterval(() => {
        an.getByteTimeDomainData(d);
        let m = 0; for (const v of d) m = Math.max(m, Math.abs(v - 128));
        if (m > 70) { stop(); blowAll(); }
      }, 90);
      function stop() { clearInterval(id); stream.getTracks().forEach(x => x.stop()); ac.close(); stopMic = null; }
      stopMic = stop;
    } catch (e) { toast('Mic allow nahi hua — candles tap karo 😄'); }
  };
  finish();
})();
