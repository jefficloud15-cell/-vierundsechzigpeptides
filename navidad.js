/* Vierundsechzig Peptides · decoración navideña temporal.
   - Inicio: guirnalda 3D con luces bajo el menú + nieve con profundidad + nieve acumulada sobre los productos.
   - Ofertas: caja de regalo 3D que se abre + nieve.
   Se apaga sola el 6 de enero de 2027 (hora de Costa Rica). Para apagarla antes, quitá la línea <script ... navidad.js>. */
(function () {
  var FIN = Date.parse('2027-01-06T00:00:00-06:00');
  /* La caja con "HASTA -20 %" solo sale mientras haya ofertas activas. Si extendés las ofertas, cambiá esta fecha. */
  var FIN_OFERTAS = Date.parse('2026-12-21T23:59:59-06:00');
  if (Date.now() >= FIN || window.__vpNavidad) return;
  window.__vpNavidad = 1;

  var me = document.currentScript;
  var BASE = (me && me.src ? me.src.replace(/navidad\.js(\?.*)?$/, '') : '/') + 'img/navidad/';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LUCES = [[1.38,35.41],[5.27,53.79],[9.39,68.78],[13.51,74.34],[18.02,63.93],[21.46,53.12],[24.64,28.25],[28.22,52.72],[32.62,73.6],[36.4,80.39],[40.53,70.45],[43.97,55.18],[47.63,40.27],[51.21,33.31],[55.19,54.05],[58.96,79.85],[62.23,81.43],[67.3,69.79],[70.6,53.99],[74.87,23.81],[78.39,41.5],[81.79,73.72],[85.33,80.05],[89.29,73.33],[92.77,55.0],[96.65,30.13]];
  var COLS = ['255,200,110', '255,90,105', '255,240,210', '120,230,195'];

  var css = document.createElement('style');
  css.textContent = [
    '.vpn-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45}',
    '.vpn-garland{position:absolute;left:0;right:0;z-index:4;pointer-events:none;overflow:hidden;height:clamp(64px,8.2vw,150px)}',
    '.vpn-garland .g{position:absolute;left:50%;top:0;transform:translateX(-50%);width:max(100%,820px);aspect-ratio:2776/208;background:url(' + BASE + 'guirnalda.webp) 0 0/100% 100% no-repeat;filter:drop-shadow(0 10px 10px rgba(0,0,0,.45))}',
    '.vpn-garland i{position:absolute;width:1.3%;aspect-ratio:1;border-radius:50%;transform:translate(-50%,-50%);mix-blend-mode:screen;animation:vpnTw 2.8s ease-in-out infinite}',
    '@keyframes vpnTw{0%,100%{opacity:1}50%{opacity:.3}}',
    '.vpn-on .pc{overflow:visible;contain:layout style}',
    '.vpn-cap{position:absolute;left:-6px;right:-6px;top:-15px;height:auto;aspect-ratio:1200/63;background:url(' + BASE + 'nieve-borde.webp) 0 0/100% 100% no-repeat;z-index:6;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(0,0,0,.25))}',
    '.vpn-gift{position:absolute;right:-150px;top:150px;width:300px;aspect-ratio:300/343;background:url(' + BASE + 'caja-regalo.webp) 0 0/600% 400% no-repeat;pointer-events:none;z-index:2;filter:drop-shadow(0 22px 26px rgba(0,0,0,.45))}',
    '.vpn-gift::after{content:"";position:absolute;left:10%;right:10%;top:20%;height:40%;background:radial-gradient(closest-side,rgba(255,214,140,.38),rgba(255,214,140,0));z-index:-1;opacity:var(--gl,0);transition:opacity .6s}',
    '@media (max-width:1279px){.vpn-gift{right:-40px;width:240px;top:200px}}',
    '@media (max-width:1099px){.vpn-gift{display:none}}',
    '@media (prefers-reduced-motion:reduce){.vpn-garland i{animation:none}}'
  ].join('');
  document.head.appendChild(css);

  function img(src) { var i = new Image(); i.src = BASE + src; return i; }

  /* nieve en 3 capas: puntos lejanos, copos de cristal girando y copos cercanos desenfocados */
  function nieve(densidad) {
    if (RM) return;
    var c = document.createElement('canvas'); c.className = 'vpn-snow'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var g = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var mob = innerWidth < 760, k = densidad * (mob ? .55 : 1);
    var copos = [img('copo1.webp'), img('copo2.webp'), img('copo3.webp')];
    function rs() { W = c.width = Math.round(innerWidth * dpr); H = c.height = Math.round(innerHeight * dpr); }
    rs(); addEventListener('resize', rs);
    var R = Math.random, P = [];
    for (var i = 0; i < 70 * k; i++) P.push({ t: 0, x: R(), y: R(), r: .5 + R() * 1.3, v: .25 + R() * .5, p: R() * 6.3 });
    for (i = 0; i < 9 * k; i++) P.push({ t: 1, x: R(), y: R(), r: 14 + R() * 16, v: .45 + R() * .45, p: R() * 6.3, a: R() * 6.3, s: (R() - .5) * .9, n: i % 3 });
    for (i = 0; i < 5 * k; i++) P.push({ t: 2, x: R(), y: R(), r: 9 + R() * 12, v: .9 + R() * .7, p: R() * 6.3 });
    var mx = 0, last = 0;
    addEventListener('mousemove', function (e) { mx = (e.clientX / innerWidth - .5); }, { passive: true });
    (function loop(ts) {
      requestAnimationFrame(loop);
      if (document.hidden) return;
      var dt = Math.min(50, ts - last || 16) / 16.7; last = ts;
      g.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) {
        var f = P[i]; f.y += f.v * dt / 900 * (f.t === 2 ? 2.2 : f.t === 1 ? 1.4 : 1); if (f.y > 1.05) { f.y = -.05; f.x = R(); }
        var x = (f.x + Math.sin(ts / 2600 + f.p) * .012 + mx * (f.t === 2 ? .03 : f.t === 1 ? .015 : .005)) * W, y = f.y * H;
        if (f.t === 0) { g.globalAlpha = .55 + f.r / 4; g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, f.r * dpr, 0, 6.29); g.fill(); }
        else if (f.t === 1) { var im = copos[f.n]; if (!im.complete) continue; f.a += f.s * .01 * dt; var s = f.r * dpr; g.globalAlpha = .85; g.save(); g.translate(x, y); g.rotate(f.a); g.drawImage(im, -s / 2, -s / 2, s, s); g.restore(); }
        else { var r = f.r * dpr, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.32)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = 1; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill(); }
      }
      g.globalAlpha = 1;
    })(0);
  }

  function guirnalda() {
    var hero = document.getElementById('hero'); if (!hero) return;
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    var tb = document.getElementById('tb'), top = tb ? tb.getBoundingClientRect().height : 0;
    var d = document.createElement('div'); d.className = 'vpn-garland'; d.setAttribute('aria-hidden', 'true'); d.style.top = Math.max(0, top - 8) + 'px';
    var gg = document.createElement('div'); gg.className = 'g'; d.appendChild(gg);
    LUCES.forEach(function (p, k) {
      var col = COLS[k % COLS.length], b = document.createElement('i');
      b.style.left = p[0] + '%'; b.style.top = p[1] + '%';
      b.style.background = 'radial-gradient(closest-side,rgba(' + col + ',.95),rgba(' + col + ',.35) 45%,rgba(' + col + ',0))';
      b.style.animationDelay = (-(k * .53) % 2.8).toFixed(2) + 's';
      gg.appendChild(b);
    });
    hero.appendChild(d);
  }

  function nieveTarjetas() {
    var cards = document.querySelectorAll('.pc'); if (!cards.length) return;
    document.documentElement.classList.add('vpn-on');
    cards.forEach(function (c) { if (c.querySelector('.vpn-cap')) return; var s = document.createElement('i'); s.className = 'vpn-cap'; s.setAttribute('aria-hidden', 'true'); c.appendChild(s); });
  }

  function cajaRegalo() {
    var hero = document.querySelector('.hero'); if (!hero || !hero.querySelector('h1')) return;
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    var b = document.createElement('div'); b.className = 'vpn-gift'; b.setAttribute('aria-hidden', 'true'); hero.appendChild(b);
    function frame(i) { b.style.backgroundPosition = ((i % 6) * 20) + '% ' + (Math.floor(i / 6) * (100 / 3)) + '%'; b.style.setProperty('--gl', Math.min(1, i / 23)); }
    if (RM) { frame(23); return; }
    frame(0);
    var sprite = img('caja-regalo.webp');
    function play() { var t0 = null; (function step(ts) { if (t0 === null) t0 = ts; var i = Math.min(23, Math.floor((ts - t0) / 1500 * 23)); frame(i); if (i < 23) requestAnimationFrame(step); })(performance.now()); }
    function go() { setTimeout(play, 700); }
    if (sprite.complete) go(); else sprite.onload = go;
  }

  function run() {
    if (document.getElementById('hero') && document.querySelector('.pc')) { guirnalda(); nieveTarjetas(); nieve(1); }
    else if (document.querySelector('.hero h1')) { if (Date.now() < FIN_OFERTAS) cajaRegalo(); nieve(.8); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
