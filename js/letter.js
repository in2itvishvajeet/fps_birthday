(function () {
  const { C, $, t, img, confetti, finish } = HB;
  const L = C.letter;
  const app = $('#app');

  app.innerHTML = `
    <div id="stage" class="center">
      <h1 class="script">${t(L.title)}</h1>
      <p class="muted">${t(L.hint)}</p>
      <div class="env" id="env" role="button" aria-label="Open letter"><div class="flap"></div><div class="seal">💖</div></div>
    </div>
    <div id="wrap" hidden></div>`;

  function show() {
    const w = $('#wrap');
    const paras = L.paragraphs.map((p, i) => `<p style="animation-delay:${0.5 + i * 0.7}s">${t(p)}</p>`).join('');
    const d = 0.5 + L.paragraphs.length * 0.7;
    w.innerHTML = `
      <article class="paper">
        <div class="avatar-wrap">${img(C.images.hero, C.herName, 'avatar', { eager: true })}</div>
        <p class="lhead" style="animation-delay:.1s">${t(L.heading)}</p>
        ${paras}
        <p class="psign" style="animation-delay:${d}s">${t(L.signoff)}<br>${t('{you}')} 💖</p>
        <div class="polaroid" style="animation-delay:${d + .6}s">${img(C.images.together, 'Hum dono', '', { eager: true })}</div>
      </article>
      <div class="center" style="margin-top:18px"><button class="btn ghost" id="again">Phir se padho ↺</button></div>`;
    w.hidden = false; confetti(60);
    $('#again').onclick = () => { w.hidden = true; $('#stage').hidden = false; $('#env').classList.remove('open'); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    if (!show.done) { show.done = true; finish(); }
  }

  $('#env').onclick = function () {
    this.classList.add('open');
    setTimeout(() => { $('#stage').hidden = true; show(); window.scrollTo({ top: 0 }); }, 900);
  };
})();
