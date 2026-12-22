/* =====================================================================
   LI/CHERIN — behaviour for every page. Vanilla JS, no dependencies.
   ===================================================================== */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const D = window.LC || {};
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const page = (document.body.dataset.page || '');

  const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 8h12M9 3l5 5-5 5"/></svg>';
  const UP = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 14V2M3 7l5-5 5 5"/></svg>';
  const DIAL = '<svg class="dial" viewBox="0 0 200 200" aria-hidden="true"><circle class="t1" cx="100" cy="100" r="93" pathLength="360" stroke-dasharray=".22 2.78"/><circle class="t2" cx="100" cy="100" r="93" pathLength="360" stroke-dasharray=".4 29.6"/></svg>';
  window.LC_DIAL = DIAL;

  /* ---------- scroll bus: one listener, one rAF ---------- */
  const subs = [];
  let ticking = false;
  const run = () => { ticking = false; const y = scrollY; for (const f of subs) f(y); };
  const onScroll = f => { subs.push(f); f(scrollY); };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', () => requestAnimationFrame(run));

  /* =================================================================
     Shared chrome: menu + footer are rendered here so every page
     stays in sync. Header lives in each HTML file for fast first paint.
     ================================================================= */
  const C = D.contact || {};
  const contactRow = (k, name) => {
    const c = C[k] || {};
    const v = c.url ? `<a class="v u" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)}</a>` : `<span class="v off">${esc(c.label || 'Coming soon')}</span>`;
    const isMail = c.url && c.url.startsWith('mailto:');
    const act = !c.url ? '<span class="mini" aria-disabled="true">Soon</span>'
      : isMail ? `<button class="mini" data-copy="${esc(c.url.slice(7))}">Copy</button>`
      : `<a class="mini" href="${esc(c.url)}" target="_blank" rel="noopener">Open<span class="vh"> ${name} in a new tab</span></a>`;
    return `<li class="foot__row"><span>${name}</span>${v}${act}</li>`;
  };
  const link = (href, txt) => `<li><a class="u" href="${href}">${txt}</a></li>`;
  const social = (k, name) => C[k] && C[k].url ? `<li><a class="u" href="${esc(C[k].url)}" target="_blank" rel="noopener">${name}</a></li>` : `<li class="off">${name} (soon)</li>`;

  const foot = $('.foot');
  if (foot) {
    foot.innerHTML = `
      <h2 class="foot__big" aria-label="Let's connect!"><span data-scramble>Let’s</span><span data-scramble>connect!</span></h2>
      <ul class="foot__rows">
        ${contactRow('facebook', 'Facebook')}${contactRow('linkedin', 'LinkedIn')}${contactRow('github', 'GitHub')}${contactRow('tiktok', 'TikTok')}${contactRow('email', 'Email')}
      </ul>
      <nav class="foot__cols" aria-label="Footer">
        <div class="foot__col"><h2>Knowing about me</h2><ul>${link('index.html', 'Home')}${link('about.html', 'About')}${link('learning.html', 'Learning')}${link('services.html', 'Services')}</ul></div>
        <div class="foot__col"><h2>Knowing the projects</h2><ul>${link('illustrator.html', 'Illustrator')}${link('business-analyst.html', 'Business analyst')}${link('commission.html', 'Art commission')}</ul></div>
        <div class="foot__col"><h2>Utility</h2><ul>${link('404.html', '404')}<li class="off">Style guide (soon)</li><li class="off">Tiếng Việt (soon)</li></ul></div>
        <div class="foot__col"><h2>Connect the mind</h2><ul>${social('facebook', 'Facebook')}${social('linkedin', 'LinkedIn')}${social('github', 'GitHub')}${social('tiktok', 'TikTok')}</ul></div>
        <div class="foot__col"><a class="foot__top" href="#top">Back to top <i>${UP}</i></a></div>
      </nav>
      <p class="foot__mark" aria-hidden="true">LI/CHERIN</p>
      <div class="foot__base"><span>Drawn and designed by Li-Cherin</span><span>© ${new Date().getFullYear()} All rights reserved</span><span>Illustrator / Business Analyst</span></div>`;
  }

  const here = location.pathname.split('/').pop() || 'index.html';
  const cur = h => (h === here ? ' aria-current="page"' : '');
  document.body.insertAdjacentHTML('beforeend', `
    <button class="menu-btn" aria-expanded="false" aria-controls="menu"><span class="label">Menu</span><span class="menu-btn__bars" aria-hidden="true"></span></button>
    <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Site menu">
      <nav class="menu__main" aria-label="Main">
        <a href="index.html"${cur('index.html')}>Home/</a><a href="about.html"${cur('about.html')}>About/</a><a href="learning.html"${cur('learning.html')}>Learning/</a><a href="services.html"${cur('services.html')}>Services/</a><a href="illustrator.html"${cur('illustrator.html')}>Illustrator/</a><a href="business-analyst.html"${cur('business-analyst.html')}>Analyst/</a><a href="commission.html"${cur('commission.html')}>Commission/</a>
      </nav>
      <div class="menu__side">
        <div><h2>Connect the mind</h2>${[['facebook', 'Facebook'], ['linkedin', 'LinkedIn'], ['github', 'GitHub'], ['tiktok', 'TikTok']].map(([k, n]) => C[k] && C[k].url ? `<a class="u" href="${esc(C[k].url)}" target="_blank" rel="noopener">${n}</a>` : `<span>${n} (soon)</span>`).join('')}</div>
        <div><h2>Local time, Vietnam</h2><span data-clock style="opacity:1">--:--</span></div>
      </div>
    </div>`);

  // menu behaviour
  const mBtn = $('.menu-btn'), menu = $('#menu'), root = document.documentElement;
  const setMenu = open => {
    root.classList.toggle('menu-open', open);
    mBtn.setAttribute('aria-expanded', open);
    $('.label', mBtn).textContent = open ? 'Close' : 'Menu';
    menu.inert = !open;
    if (open) setTimeout(() => $('a', menu).focus({ preventScroll: true }), 300); else mBtn.focus({ preventScroll: true });
  };
  menu.inert = true;
  mBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) setMenu(false); });
  menu.addEventListener('click', e => { if (e.target.closest('a')) root.classList.remove('menu-open'); });
  onScroll(y => root.classList.toggle('is-scrolled', y > innerHeight * .55));

  // arriving on a link to one item (about.html#cert-rmit): go straight there, no long smooth scroll
  const jump = () => { const el = location.hash && document.getElementById(location.hash.slice(1)); if (el && scrollY < 5) el.scrollIntoView({ behavior: 'instant' }); };
  if (document.readyState === 'complete') jump(); else addEventListener('load', jump, { once: true });

  // copy buttons
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    navigator.clipboard?.writeText(b.dataset.copy).then(() => { const t = b.textContent; b.textContent = 'Copied'; setTimeout(() => (b.textContent = t), 1600); });
  });

  // local clock (Vietnam)
  const clocks = $$('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Ho_Chi_Minh', hour: 'numeric', minute: '2-digit', second: '2-digit' });
    const tick = () => { const s = fmt.format(new Date()); clocks.forEach(c => (c.textContent = s)); };
    tick(); setInterval(tick, 1000);
  }

  // dials: inject + rotate with scroll
  $$('[data-dial]').forEach(el => el.insertAdjacentHTML('afterbegin', DIAL));
  const dials = $$('.dial');
  if (!RM && dials.length) onScroll(y => dials.forEach((d, i) => (d.style.rotate = `${(i % 2 ? -1 : 1) * y * 0.045}deg`)));

  /* =================================================================
     Moss water: one WebGL canvas behind the page. It only renders
     while a [data-fluid] section is on screen. Pointer stirs it.
     ================================================================= */
  const theme = $('[data-project]') ? (D.projects.find(p => p.slug === decodeURIComponent(location.hash.slice(1))) || {}).theme : null;
  if (theme) {
    const set = (k, v) => root.style.setProperty(k, v);
    root.classList.add('themed');
    set('--moss', theme.bg); set('--paper', theme.card); set('--paper-0', theme.card + '00'); set('--paper-2', theme.tile);
    set('--ink', theme.ink); set('--ink-2', theme.soft); set('--line', theme.ink + '26'); set('--line-l', theme.ink + '2E');
    set('--blue', theme.accent); set('--blue-ink', theme.accent);
    theme.wash.forEach((c, i) => set(`--c${i + 1}`, c));
    $('meta[name="theme-color"]')?.setAttribute('content', theme.bg);
  }
  (function water() {
    const zones = $$('[data-fluid]');
    if (!zones.length) return;
    const cv = document.createElement('canvas');
    cv.id = 'fluid'; cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    if (!gl) { cv.remove(); root.classList.add('no-gl'); return; }
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const FS = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float e;uniform float z;uniform vec3 b;uniform vec3 w[4];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;float k=r.x/r.y;
 vec2 p=vec2(uv.x*k,uv.y)*1.35;vec2 mp=vec2(m.x*k,m.y)*1.35;
 vec2 dv=p-mp;float a=e*exp(-dot(dv,dv)*3.5)*1.7;float ca=cos(a),sa=sin(a);p=mp+mat2(ca,-sa,sa,ca)*dv;
 float T=t*.03;
 vec2 q=vec2(fbm(p+vec2(0.,T)),fbm(p+vec2(5.2,1.3)-T));
 vec2 s=vec2(fbm(p+4.*q+vec2(1.7,9.2)+.7*T),fbm(p+4.*q+vec2(8.3,2.8)-.6*T));
 float f=fbm(p+4.*s);
 vec3 deep=vec3(.155,.17,.13),moss=vec3(.224,.239,.196),mist=vec3(.50,.52,.41);
 vec3 c=mix(deep,moss,smoothstep(.25,.6,f));
 c=mix(c,mist,smoothstep(.58,.92,f)*.6*clamp(length(q)*1.1,0.,1.));
 vec3 blue=vec3(.09,.38,.90);float nw=clamp(1.-k,0.,.6);
 c=mix(c,blue,smoothstep(.40-.2*nw,.74-.2*nw,f)*smoothstep(.30-.25*nw,.62-.25*nw,q.y)*.88);
 c=mix(c,blue,clamp(a*.55,0.,.55)*smoothstep(.25,.70,f));
 c*=1.-.22*length(uv-vec2(.5,.5));
 if(z>.5){
  vec2 g=p/1.35+(q-.5)*.35;float o=max(1.,.8/k);
  c=mix(b,w[0],.46*exp(-6.*o*dot(g-vec2(k*.95+.06*sin(T*5.),.80),g-vec2(k*.95+.06*sin(T*5.),.80))));
  c=mix(c,w[1],.34*exp(-6.*o*dot(g-vec2(k*.10,.12+.06*cos(T*4.)),g-vec2(k*.10,.12+.06*cos(T*4.)))));
  c=mix(c,w[2],.30*exp(-7.*o*dot(g-vec2(k*.28+.05*cos(T*4.),1.0),g-vec2(k*.28+.05*cos(T*4.),1.0))));
  c=mix(c,w[3],.26*exp(-7.*o*dot(g-vec2(k*.80,.02+.06*sin(T*6.)),g-vec2(k*.80,.02+.06*sin(T*6.)))));
 }
 gl_FragColor=vec4(c,1.);}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.remove(); root.classList.add('no-gl'); return; }
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n);
    const uR = U('r'), uT = U('t'), uM = U('m'), uE = U('e');
    if (theme) {
      const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
      gl.uniform1f(U('z'), 1); gl.uniform3fv(U('b'), rgb(theme.bg)); gl.uniform3fv(U('w'), theme.wash.flatMap(rgb));
    }
    const S = innerWidth > 1400 ? .42 : .5;
    let W = 0, H = 0;
    const size = () => { W = Math.max(2, Math.round(innerWidth * S)); H = Math.max(2, Math.round(innerHeight * S)); cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); };
    size();
    let mx = .5, my = .55, tx = .5, ty = .55, en = 0, lx = 0, ly = 0, t = 8 + Math.random() * 30, last = 0, on = 0, raf = 0;
    const draw = () => { gl.uniform2f(uR, W, H); gl.uniform1f(uT, t); gl.uniform2f(uM, mx, my); gl.uniform1f(uE, en); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const loop = now => {
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      t += dt; mx += (tx - mx) * .06; my += (ty - my) * .06; en *= .965;
      draw();
      raf = on > 0 && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const start = () => { if (RM) { draw(); return; } if (!raf) { last = 0; raf = requestAnimationFrame(loop); } };
    addEventListener('pointermove', e => {
      const nx = e.clientX / innerWidth, ny = 1 - e.clientY / innerHeight;
      en = Math.min(1.1, en + Math.hypot(nx - lx, ny - ly) * 2.2); lx = nx; ly = ny; tx = nx; ty = ny;
    }, { passive: true });
    addEventListener('resize', () => { size(); draw(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && on > 0) start(); });
    const io = new IntersectionObserver(es => { es.forEach(x => { on += x.isIntersecting ? 1 : (x.target._seen ? -1 : 0); x.target._seen = x.isIntersecting; }); on = Math.max(0, on); if (on > 0) start(); });
    zones.forEach(z => io.observe(z));
    draw();
  })();

  /* =================================================================
     Scramble: glyphs resolve into the real text, left to right.
     ================================================================= */
  const GLYPHS = '[]{}/\\_#+<=1*%&';
  function scramble(el, dur = 1150) {
    const text = el.dataset.text || el.textContent.trim();
    el.dataset.text = text;
    if (!el.hasAttribute('aria-label') && !el.closest('[aria-label]')) el.setAttribute('aria-label', text);
    // words stay unbreakable; each letter gets its own span so it can be swapped
    el.innerHTML = text.split(' ').map(w => `<span class="scw" aria-hidden="true">${[...w].map(c => `<span class="sc">${esc(c)}</span>`).join('')}</span>`).join(' ');
    el.classList.add('is-ready');
    if (RM) return;
    const spans = $$('.sc', el);
    spans.forEach(s => (s.style.width = s.getBoundingClientRect().width + 'px'));
    const chars = spans.map(s => s.textContent), n = chars.length, t0 = performance.now();
    let lastSwap = 0;
    const step = now => {
      const p = (now - t0) / dur, swap = now - lastSwap > 55;
      if (swap) lastSwap = now;
      let done = true;
      spans.forEach((s, i) => {
        if (p < .25 + (i / n) * .7) { done = false; if (swap) { s.textContent = GLYPHS[(Math.random() * GLYPHS.length) | 0]; s.classList.add('is-sc'); } }
        else if (s.classList.contains('is-sc') || s.textContent !== chars[i]) { s.textContent = chars[i]; s.classList.remove('is-sc'); }
      });
      if (!done) requestAnimationFrame(step);
      else spans.forEach(s => (s.style.width = ''));
    };
    requestAnimationFrame(step);
  }
  window.LC_scramble = scramble;

  const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1800))]);
  fontsReady.then(() => {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); scramble(x.target); } }), { threshold: .2 });
    $$('[data-scramble]').forEach(el => io.observe(el));
    // hero portrait develops after the name starts resolving
    const hp = $('.hero__portrait .ink');
    if (hp) setTimeout(() => { hp.classList.add('is-in'); }, RM ? 0 : 450);
  });
  $$('.ink').forEach(el => el.addEventListener('animationend', e => { if (e.animationName === 'inkIn') el.classList.add('is-done'); }));

  /* =================================================================
     Words light up as you scroll through a statement.
     ================================================================= */
  $$('[data-fill]').forEach(el => {
    el.classList.add('fill');
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.innerHTML = words.map(w => `<span class="w" aria-hidden="true">${esc(w)}</span>`).join(' ');
    const ws = [...el.children];
    let lit = -1;
    if (RM) { ws.forEach(w => w.classList.add('on')); return; }
    onScroll(() => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = clamp((vh * .82 - r.top) / (r.height + vh * .32));
      const k = Math.round(p * ws.length);
      if (k !== lit) { ws.forEach((w, i) => w.classList.toggle('on', i < k)); lit = k; }
    });
  });

  /* =================================================================
     Cursor: an ink drop with three trailing droplets.
     ================================================================= */
  if (FINE && !RM) {
    const cur = document.createElement('div');
    cur.className = 'cursor is-hidden'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<i></i><i></i><i></i><i></i><b></b>';
    document.body.append(cur);
    root.classList.add('has-cursor');
    const dots = $$('i', cur), lab = $('b', cur);
    const P = dots.map(() => ({ x: -50, y: -50 }));
    let x = -50, y = -50, moving = 0, rq = 0;
    const frame = () => {
      P[0].x = x; P[0].y = y;
      let settle = true;
      for (let i = 1; i < P.length; i++) {
        P[i].x += (P[i - 1].x - P[i].x) * .32; P[i].y += (P[i - 1].y - P[i].y) * .32;
        if (Math.abs(P[i].x - P[i - 1].x) > .3 || Math.abs(P[i].y - P[i - 1].y) > .3) settle = false;
      }
      dots.forEach((d, i) => (d.style.transform = `translate3d(${P[i].x}px,${P[i].y}px,0)`));
      lab.style.transform = `translate3d(${x}px,${y}px,0)`;
      rq = settle ? 0 : requestAnimationFrame(frame);
    };
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY; cur.classList.remove('is-hidden');
      if (!rq) rq = requestAnimationFrame(frame);
      const t = e.target.closest && e.target.closest('[data-cursor], a, button, summary, label, .chip');
      const l = t && t.dataset.cursor;
      cur.classList.toggle('is-label', !!l); cur.classList.toggle('is-link', !!t && !l);
      if (l) lab.textContent = l;
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    $$('input, textarea, select').forEach(f => { f.addEventListener('pointerenter', () => cur.classList.add('is-hidden')); });
  }

  /* =================================================================
     HOME
     ================================================================= */
  // hero portrait tilt
  const hero = $('.hero');
  if (hero && FINE && !RM) {
    const tilt = $('.tilt', hero);
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `rotateY(${px * 9}deg) rotateX(${-py * 7}deg) translate3d(${px * 10}px,${py * 8}px,0)`;
    });
    hero.addEventListener('pointerleave', () => (tilt.style.transform = ''));
  }

  // two paths: hovering a button develops that character
  const paths = $('.paths');
  if (paths) {
    $$('[data-path]', paths).forEach(b => {
      const on = () => (paths.dataset.focus = b.dataset.path), off = () => delete paths.dataset.focus;
      b.addEventListener('pointerenter', on); b.addEventListener('focus', on);
      b.addEventListener('pointerleave', off); b.addEventListener('blur', off);
    });
  }

  const P = D.projects || [];
  // project links use a plain #slug so they work on any static host (and inside sandboxed previews)
  const projUrl = p => `project.html#${encodeURIComponent(p.slug)}`;
  const pathName = k => (D.paths && D.paths[k] ? D.paths[k].name : k);

  // selected work, pinned while you scroll
  $$('.work').forEach(work => {
    const items = P.filter(p => p.featured && p.path === work.dataset.work);
    const n = items.length;
    if (!n) { work.remove(); return; }
    work.classList.toggle('work--one', n === 1); // a single project needs no scrolling steps
    work.style.setProperty('--n', n);
    const pad = i => String(i + 1).padStart(2, '0');
    $('.work__texts', work).innerHTML = items.map((p, i) => `
      <article class="work__text" data-i="${i}" aria-hidden="true">
        <h3 class="work__title${p.title.split(' ').some(w => w.length > 8) ? ' work__title--long' : ''}">${esc(p.title)}</h3>
        <p class="work__meta label">${esc(p.category)}, ${esc(p.year)}</p>
        <p>${esc(p.summary)}</p>
        <a class="work__link pill" href="${projUrl(p)}" tabindex="-1"><span class="pill__txt">View case study</span><i class="pill__dot">${ARROW}</i></a>
      </article>`).join('');
    $('.work__media', work).insertAdjacentHTML('afterbegin', items.map((p, i) => `
      <a class="work__fig" href="${projUrl(p)}" data-cursor="View" tabindex="-1" aria-hidden="true"><img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async"></a>`).join(''));
    $('.work__tabs', work).innerHTML = items.map((p, i) => `<button class="work__tab" data-i="${i}"><i></i><span>${pad(i)}</span><b>${esc(p.title)}</b></button>`).join('');
    const texts = $$('.work__text', work), figs = $$('.work__fig', work), tabs = $$('.work__tab', work), count = $('.work__count', work);
    let curI = -1;
    const set = i => {
      if (i === curI) return;
      figs.forEach((f, j) => { f.classList.remove('is-in', 'is-out'); if (j === i) f.classList.add('is-in'); else if (j === curI) f.classList.add('is-out'); });
      texts.forEach((t, j) => { const a = j === i; t.classList.toggle('is-active', a); t.setAttribute('aria-hidden', !a); $$('a', t).forEach(l => (l.tabIndex = a ? 0 : -1)); });
      figs.forEach((f, j) => f.tabIndex = -1);
      tabs.forEach((t, j) => { t.classList.toggle('is-active', j === i); t.setAttribute('aria-current', j === i ? 'true' : 'false'); });
      count.textContent = `${pad(i)} / ${pad(n - 1)}`;
      if (curI !== -1) scramble($('.work__title', texts[i]), 700);
      curI = i;
    };
    const geo = () => { const r = work.getBoundingClientRect(); return { top: r.top + scrollY, span: r.height - innerHeight }; };
    onScroll(() => {
      const r = work.getBoundingClientRect();
      if (r.top > innerHeight * .55) return;
      const p = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, .9999), f = p * n;
      set(Math.floor(f));
      tabs.forEach((t, j) => t.style.setProperty('--p', clamp(f - j)));
    });
    tabs.forEach((t, j) => t.addEventListener('click', () => { const g = geo(); scrollTo({ top: g.top + g.span * (j + .02) / n, behavior: RM ? 'auto' : 'smooth' }); }));
  });

  // what I bring: hover a service to swap the picture in the dial
  const bring = $('.bring');
  if (bring) {
    const S = D.services || [];
    const btn = (s, i) => `<button type="button" data-i="${i}" aria-pressed="false">${esc(s.name)}</button>`;
    $('.bring__col--art', bring).insertAdjacentHTML('beforeend', S.map((s, i) => s.path === 'art' ? btn(s, i) : '').join(''));
    $('.bring__col--ba', bring).insertAdjacentHTML('beforeend', S.map((s, i) => s.path === 'ba' ? btn(s, i) : '').join(''));
    $('.bring__figs', bring).innerHTML = S.map(s => `<figure class="bring__fig"><img src="${esc(s.img)}" alt="" loading="lazy" decoding="async"></figure>`).join('');
    const bs = $$('.bring__col button', bring), fs = $$('.bring__fig', bring), cnt = $('.bring__count', bring), desc = $('.bring__desc', bring);
    let c = -1;
    const pad = i => String(i + 1).padStart(2, '0');
    const act = i => {
      if (i === c) return;
      fs.forEach((f, j) => { f.classList.remove('is-in', 'is-out'); if (j === i) f.classList.add('is-in'); else if (j === c) f.classList.add('is-out'); });
      bs.forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
      cnt.innerHTML = `${pad(i)}<span>/${pad(S.length - 1)}</span>`;
      desc.textContent = S[i].desc;
      c = i;
    };
    bs.forEach(b => { const i = +b.dataset.i; b.addEventListener('pointerenter', () => act(i)); b.addEventListener('focus', () => act(i)); b.addEventListener('click', () => act(i)); });
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { act(0); io.disconnect(); } }, { threshold: .35 });
    io.observe(bring);
  }

  // process: the big word slides as you scroll past
  const proc = $('.process');
  if (proc) {
    const steps = $('.process__steps', proc);
    steps.innerHTML = (D.process || []).map((s, i) => `
      <li class="step"><div class="step__n"><b>${esc(s.name)}</b><span>${String(i + 1).padStart(2, '0')}/${String(D.process.length).padStart(2, '0')}</span></div>
      <dl><div><dt>As an illustrator</dt><dd>${esc(s.art)}</dd></div><div><dt>As a business analyst</dt><dd>${esc(s.ba)}</dd></div></dl></li>`).join('');
    const big = $('.process__big', proc);
    if (!RM) onScroll(() => { const r = proc.getBoundingClientRect(); const p = clamp((innerHeight - r.top) / (r.height + innerHeight)); big.style.transform = `translate3d(${8 - p * 46}%,0,0)`; });
  }

  /* =================================================================
     GALLERY: rows keep each picture's own shape; click to enlarge.
     ================================================================= */
  const gals = $$('[data-gallery]');
  if (gals.length && D.gallery) {
    const src = (g, small) => `assets/img/art/${g.img}${small ? '-s' : ''}.webp`;
    document.body.insertAdjacentHTML('beforeend', `
      <dialog class="lb" aria-label="Enlarged picture">
        <img class="lb__img" alt="">
        <div class="lb__bar"><button type="button" class="mini" data-go="-1">Previous</button><span class="lb__n" aria-live="polite"></span><button type="button" class="mini" data-go="1">Next</button><button type="button" class="mini" data-shut>Close</button></div>
      </dialog>`);
    const lb = $('.lb'), im = $('.lb__img', lb);
    let pics = [], at = 0, home = null;
    // morph between a thumbnail and the enlarged picture where the browser supports it
    const morph = async (from, to, change) => {
      if (RM || !document.startViewTransition || !from) { change(); return; }
      from.style.viewTransitionName = 'art';
      const vt = document.startViewTransition(async () => {
        from.style.viewTransitionName = '';
        change();
        const el = to(); if (el) el.style.viewTransitionName = 'art';
        if (el === im) await Promise.race([im.decode().catch(() => {}), new Promise(r => setTimeout(r, 600))]);
      });
      try { await vt.finished; } catch (e) { /* skipped */ }
      im.style.viewTransitionName = ''; $$('.gal__item').forEach(b => (b.style.viewTransitionName = ''));
    };
    const thumbNow = () => {
      const b = home && $(`[data-i="${at}"]`, home); if (!b) return null;
      const r = b.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight ? b : null;
    };
    const shut = () => { if (lb.open) morph(im, thumbNow, () => lb.close()); };
    const step = d => {
      show(at + d);
      if (!RM) im.animate([{ transform: `translateX(${d * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.75,.1,1)' });
    };
    lb.addEventListener('cancel', e => { e.preventDefault(); shut(); });
    const show = i => {
      at = (i + pics.length) % pics.length;
      im.src = src(pics[at]); im.alt = pics[at].alt;
      $('.lb__n', lb).textContent = `${at + 1} / ${pics.length}`;
    };
    gals.forEach(el => {
      const rows = (D.gallery[el.dataset.gallery] || []).slice(0, +el.dataset.rows || undefined);
      const list = rows.flat();
      el.innerHTML = rows.map(r => `<div class="gal__row">${r.map(g => `<button type="button" class="gal__item" data-i="${list.indexOf(g)}" style="--r:${(g.w / g.h).toFixed(4)}" aria-label="Enlarge: ${esc(g.alt)}"><img src="${src(g, true)}" width="${g.w}" height="${g.h}" alt="" loading="lazy" decoding="async"></button>`).join('')}</div>`).join('');
      el.addEventListener('click', e => {
        const b = e.target.closest('.gal__item'); if (!b) return;
        pics = list; home = el;
        morph(b, () => im, () => { show(+b.dataset.i); lb.showModal(); });
      });
      el.addEventListener('pointerover', e => { // fetch the large file early
        const b = e.target.closest('.gal__item'); if (b && !b._pre) { b._pre = new Image(); b._pre.src = src(list[+b.dataset.i]); }
      });
    });
    lb.addEventListener('click', e => {
      const go = e.target.closest('[data-go]');
      if (go) step(+go.dataset.go);
      else if (e.target !== im) shut();
    });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  }

  /* =================================================================
     ILLUSTRATOR PAGE MOTION
     1. the pointer paints artwork into the hero  2. the sketch draws
     itself, then wobbles  3. pictures bleed in like ink and tilt.
     ================================================================= */
  if (page === 'illustrator' && !RM) {
    /* 3. gallery */
    const io = new IntersectionObserver(es => {
      es.filter(x => x.isIntersecting).forEach((x, k) => {
        const b = x.target, pic = $('img', b); io.unobserve(b);
        const go = () => setTimeout(() => b.classList.add('is-in'), k * 130);
        if (pic.complete) go(); else { pic.addEventListener('load', go, { once: true }); pic.addEventListener('error', go, { once: true }); }
      });
    }, { threshold: .12 });
    $$('.gal__item').forEach(b => {
      b.classList.add('ink');
      b.addEventListener('animationend', () => b.classList.add('is-done'));
      io.observe(b);
      if (!FINE) return;
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        b.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) scale(1.025)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });

    /* 2. sketch: lines wobble like hand-drawn animation */
    const fig = $('.pathhero__fig');
    if (fig) {
      document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="boil"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="1"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></svg>');
      const tb = $('#boil feTurbulence'); let seed = 1, timer = 0;
      fig.style.filter = 'url(#boil)';
      new IntersectionObserver(es => { clearInterval(timer); if (es[0].isIntersecting) timer = setInterval(() => { if (!document.hidden) tb.setAttribute('seed', (seed = seed % 4 + 1)); }, 170); }).observe(fig);
    }

    /* 1. hero painting */
    const hero = $('.phero'), cv = document.createElement('canvas'), cx = cv.getContext('2d');
    cv.className = 'paint'; cv.setAttribute('aria-hidden', 'true'); hero.prepend(cv);
    const blot = new Image(); blot.src = 'assets/img/ink-mask.png';
    const arts = ['moon-hydrangea', 'window-light', 'star-light'].map(n => ({ n, im: null }));
    const load = a => { if (!a.im) { a.im = new Image(); a.im.src = `assets/img/art/${a.n}.webp`; } return a.im; };
    load(arts[0]);
    const LIFE = 2600;
    let W = 0, H = 0, S = 1, dabs = [], art = 0, lx = null, ly = null, lastHand = -1e9, auto = null, nextAuto = 0, seen = false, raf = 0;
    const size = () => { const r = hero.getBoundingClientRect(); S = Math.min(1, 1100 / r.width); W = cv.width = Math.round(r.width * S); H = cv.height = Math.round(r.height * S); };
    size(); addEventListener('resize', size);
    const dab = (x, y, now) => {
      const d = lx === null ? 1e9 : Math.hypot(x - lx, y - ly), gap = W * .028;
      if (d < gap) return;
      const n = d > W * .5 ? 1 : Math.min(8, Math.floor(d / gap));
      for (let i = 1; i <= n; i++) dabs.push({ x: n === 1 ? x : lx + (x - lx) * i / n, y: n === 1 ? y : ly + (y - ly) * i / n, t: now, a: Math.random() * 6.3, s: .8 + Math.random() * .5 });
      if (dabs.length > 110) dabs.splice(0, dabs.length - 110);
      lx = x; ly = y;
    };
    const frame = now => {
      raf = seen && !document.hidden ? requestAnimationFrame(frame) : 0;
      // nobody painting: the brush makes its own stroke now and then
      if (!auto && now > nextAuto && now - lastHand > 3500 && !dabs.length) { auto = { t: now, y: .28 + Math.random() * .14, f: Math.random() < .5 ? 1 : -1 }; lx = null; }
      if (auto) {
        const k = (now - auto.t) / 1900;
        if (k >= 1 || lastHand > auto.t) { auto = null; nextAuto = now + 3400; lx = null; }
        else { const e = k * k * (3 - 2 * k); dab(W * (auto.f > 0 ? .06 + e * .88 : .94 - e * .88), H * (auto.y + .17 * Math.sin(k * 9)), now); }
      }
      const had = dabs.length;
      dabs = dabs.filter(d => now - d.t < LIFE);
      if (!had) return;
      cx.globalCompositeOperation = 'source-over'; cx.globalAlpha = 1; cx.clearRect(0, 0, W, H);
      if (!dabs.length) { art = (art + 1) % arts.length; load(arts[art]); return; } // dry: next picture
      const pic = load(arts[art]); load(arts[(art + 1) % arts.length]);
      if (!pic.naturalWidth || !blot.naturalWidth) return;
      const R = Math.max(150 * S, W * .2);
      dabs.forEach(d => {
        const k = (now - d.t) / LIFE, r = R * d.s * (.35 + .65 * (1 - Math.pow(1 - Math.min(1, k * 2.2), 3)));
        cx.globalAlpha = k < .5 ? 1 : Math.max(0, 1 - (k - .5) * 2);
        cx.setTransform(Math.cos(d.a), Math.sin(d.a), -Math.sin(d.a), Math.cos(d.a), d.x, d.y);
        cx.drawImage(blot, -r / 2, -r / 2, r, r);
      });
      cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-in';
      const z = Math.max(W / pic.naturalWidth, H / pic.naturalHeight), w = pic.naturalWidth * z, h = pic.naturalHeight * z;
      cx.drawImage(pic, (W - w) / 2, (H - h) * .22, w, h);
      // shade behind the menu and the title so the text stays readable
      const g = cx.createLinearGradient(0, 0, 0, H);
      [[0, .62], [.14, .3], [.24, 0], [.34, 0], [.46, .5], [1, .72]].forEach(([p, o]) => g.addColorStop(p, `rgba(42,45,36,${o})`));
      cx.globalCompositeOperation = 'source-atop'; cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    };
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), now = performance.now(); if (now - lastHand > 600) lx = null; lastHand = now; dab((e.clientX - r.left) * S, (e.clientY - r.top) * S, now); }, { passive: true });
    const wake = () => { if (seen && !raf && !document.hidden) raf = requestAnimationFrame(frame); };
    nextAuto = performance.now() + 900;
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(hero);
    document.addEventListener('visibilitychange', wake);
  }

  /* =================================================================
     PROJECT THUMBNAILS
     ================================================================= */
  const thumb = p => p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async">` : `<div class="ph">${DIAL}<span>Coming soon</span></div>`;

  /* =================================================================
     PROJECT DETAIL (project.html?p=slug)
     ================================================================= */
  const pd = $('[data-project]');
  if (pd) {
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get('p');
    addEventListener('hashchange', () => location.reload());
    const i = P.findIndex(p => p.slug === slug);
    const p = P[i];
    const title = $('.case__title');
    if (!p) {
      title.dataset.text = 'Not found/';
      $('.case__lede').textContent = 'This project does not exist, or its link has changed. Pick one from the list instead.';
      pd.innerHTML = `<div class="case__card"><a class="pill" href="index.html#paths"><span class="pill__txt">Pick a path</span><i class="pill__dot">${ARROW}</i></a></div>`;
    } else {
      const path = D.paths[p.path];
      document.title = `${p.title} — Li-Cherin`;
      title.dataset.text = p.title;
      $('.crumb').innerHTML = `<a class="u" href="${path.href}">Back to ${esc(path.name)}</a>`;
      $(`.top__nav a[href="${path.href}"]`)?.setAttribute('aria-current', 'page');
      const same = P.filter(x => x.path === p.path); // art and analyst stay separate
      const next = same.length > 1 ? same[(same.indexOf(p) + 1) % same.length] : null;

      // left side: stays in place
      $('.case__lede').textContent = p.summary;
      $('.case__meta').innerHTML = [['Role', p.role], ['Type', `${p.category}, ${p.year}`], ['Format', p.format], ['Tools', p.tools]].filter(x => x[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')
        + (p.link ? `<div><dt>Link</dt><dd><a class="u" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)}<span class="vh"> (opens in a new tab)</span></a></dd></div>` : '');

      // right side: scrolls, with a picture between the text cards
      const list = a => `<ul class="bullets">${a.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`;
      const card = (h, body) => `<section class="case__card"><h2>${h}</h2>${body}</section>`;
      const texts = [
        card('What it is', `<p class="prose prose--lg">${esc(p.what)}</p>`),
        p.problem && card('Business problem', `<p class="prose">${esc(p.problem)}</p>`),
        p.needs && card('User needs', `<dl class="facts facts--needs">${p.needs.map(([n, r]) => `<div><dt>${esc(n)}</dt><dd>${esc(r)}</dd></div>`).join('')}</dl>`),
        p.mine && card('My part', list(p.mine)),
        card(p.team ? 'What we did' : 'What I did', list(p.did)),
        p.outcome && card('Result', list(p.outcome)),
        card('How it came together', `<ol class="seq">${p.steps.map((x, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><b>${esc(x)}</b></li>`).join('')}</ol>`)
      ].filter(Boolean);
      const shots = (p.gallery || []).map(g => `<figure class="case__shot"><img src="${esc(g.src)}" alt="" decoding="async"><figcaption>${esc(g.alt)}</figcaption></figure>`);
      pd.innerHTML = `${p.draft ? '<p class="soon">Update coming soon</p>' : ''}<figure class="case__shot"><img src="${esc(p.cover)}" alt="${esc(p.title)} cover" decoding="async"></figure>`
        + texts.map((t, k) => t + (shots[k] || '')).join('') + shots.slice(texts.length).join('');
      const nx = $('.next');
      if (nx) {
        nx.href = next ? projUrl(next) : D.paths[p.path].href;
        $('.next__t', nx).textContent = next ? next.title : D.paths[p.path].name;
        if (!next) $('.label', nx).textContent = 'Back to';
      }
    }
  }

  /* service lists (path pages + services page) */
  $$('[data-services]').forEach(el => {
    const f = el.dataset.services;
    el.innerHTML = (D.services || []).filter(s => s.path === f).map(s => `<li><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p></li>`).join('');
  });

  /* path pages: project cards */
  $$('[data-cards]').forEach(el => {
    const f = el.dataset.cards;
    el.innerHTML = P.filter(p => p.path === f).map(p => `
      <li><a class="card" href="${projUrl(p)}"><div class="card__img">${thumb(p)}</div><h3 class="card__t">${esc(p.title)}</h3><p class="card__m">${esc(p.category)}, ${esc(p.year)}${p.draft ? ' (update coming soon)' : ''}</p></a></li>`).join('');
  });

  /* =================================================================
     COMMISSION: the form builds a message you paste into a DM.
     ================================================================= */
  const form = $('#request');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form);
      const lines = [
        'Hi Li-Cherin! I would like to request a commission.',
        `Name: ${d.get('name') || '-'}`, `Contact: ${d.get('contact') || '-'}`, `Type: ${d.get('type')}`,
        `Characters: ${d.get('chars')}`, `Background: ${d.get('bg')}`, `References: ${d.get('refs') || '-'}`, `Idea: ${d.get('idea') || '-'}`
      ];
      const msg = $('.form__msg', form);
      const done = () => {
        const fb = C.facebook && C.facebook.url;
        msg.innerHTML = 'Request copied. Paste it into a message to me' + (fb ? ` on <a class="u" href="${esc(fb)}" target="_blank" rel="noopener">Facebook</a>.` : '.');
      };
      (navigator.clipboard ? navigator.clipboard.writeText(lines.join('\n')) : Promise.reject()).then(done, () => { msg.textContent = 'Copy did not work in this browser. Select the text below and copy it yourself.'; msg.insertAdjacentHTML('afterend', `<pre style="white-space:pre-wrap;grid-column:1/-1;font:inherit;font-size:14px">${esc(lines.join('\n'))}</pre>`); });
    });
  }
})();
