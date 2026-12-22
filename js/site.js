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
        <div class="foot__col"><h2>Knowing about me</h2><ul>${link('index.html', 'Home')}${link('about.html', 'About')}${link('learning.html', 'Learning')}${link('services.html', 'Services')}${link('projects.html', 'Projects')}</ul></div>
        <div class="foot__col"><h2>Knowing the projects</h2><ul>${link('commission.html', 'Art commission')}${link('projects.html#ba', 'IT use cases')}${link('illustrator.html', 'Illustrator path')}${link('business-analyst.html', 'Business analyst path')}</ul></div>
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
        <a href="index.html"${cur('index.html')}>Home/</a><a href="about.html"${cur('about.html')}>About/</a><a href="learning.html"${cur('learning.html')}>Learning/</a><a href="services.html"${cur('services.html')}>Services/</a><a href="projects.html"${cur('projects.html')}>Projects/</a><a href="commission.html"${cur('commission.html')}>Commission/</a>
      </nav>
      <div class="menu__side">
        <div><h2>Two paths</h2><a class="u" href="illustrator.html">Illustrator</a><a class="u" href="business-analyst.html">Business Analyst</a></div>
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
uniform vec2 r;uniform float t;uniform vec2 m;uniform float e;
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
 c+=vec3(.12,.42,1.)*smoothstep(.74,.98,f)*s.y*.32;
 c*=1.-.22*length(uv-vec2(.5,.5));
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
  const work = $('.work');
  if (work) {
    const items = P.filter(p => p.featured);
    const n = items.length;
    work.style.setProperty('--n', n);
    const pad = i => String(i + 1).padStart(2, '0');
    $('.work__texts', work).innerHTML = items.map((p, i) => `
      <article class="work__text" data-i="${i}" aria-hidden="true">
        <h3 class="work__title${p.title.split(' ').some(w => w.length > 9) ? ' work__title--long' : ''}">${esc(p.title)}</h3>
        <p class="work__meta label">${esc(pathName(p.path))} / ${esc(p.category)}</p>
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
      const p = clamp(-r.top / (r.height - innerHeight), 0, .9999), f = p * n;
      set(Math.floor(f));
      tabs.forEach((t, j) => t.style.setProperty('--p', clamp(f - j)));
    });
    tabs.forEach((t, j) => t.addEventListener('click', () => { const g = geo(); scrollTo({ top: g.top + g.span * (j + .02) / n, behavior: RM ? 'auto' : 'smooth' }); }));
  }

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
     PROJECTS INDEX
     ================================================================= */
  const thumb = p => p.cover ? `<img src="${esc(p.cover)}" alt="" loading="lazy" decoding="async">` : `<div class="ph">${DIAL}<span>Coming soon</span></div>`;
  const plist = $('.plist');
  if (plist) {
    const chips = $$('.chip');
    const counts = { all: P.length, art: P.filter(p => p.path === 'art').length, ba: P.filter(p => p.path === 'ba').length };
    chips.forEach(c => c.insertAdjacentHTML('beforeend', `<sup>${counts[c.dataset.filter]}</sup>`));
    const render = f => {
      const list = P.filter(p => f === 'all' || p.path === f);
      plist.innerHTML = list.map(p => `
        <li><a class="prow" href="${projUrl(p)}" data-cover="${esc(p.cover || '')}">
          <span class="prow__thumb">${thumb(p)}</span>
          <span class="prow__t">${esc(p.title)}</span>
          <span class="prow__c">${esc(p.category)}</span>
          <span class="prow__s">${esc(p.status)}</span>
          <span class="prow__y">${esc(p.year)}</span>
        </a></li>`).join('');
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.filter === f));
    };
    const fromHash = () => (['art', 'ba'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'all');
    render(fromHash());
    chips.forEach(c => c.addEventListener('click', () => { history.replaceState(null, '', c.dataset.filter === 'all' ? location.pathname : '#' + c.dataset.filter); render(c.dataset.filter); }));
    addEventListener('hashchange', () => render(fromHash()));
    // floating preview
    if (FINE) {
      const pv = document.createElement('div'); pv.className = 'preview'; pv.setAttribute('aria-hidden', 'true'); document.body.append(pv);
      let px = 0, py = 0, vx = 0, vy = 0, rq = 0;
      const mv = () => { vx += (px - vx) * .18; vy += (py - vy) * .18; pv.style.transform = `translate3d(${vx + 24}px,${vy - 120}px,0)`; rq = Math.abs(px - vx) + Math.abs(py - vy) > .5 ? requestAnimationFrame(mv) : 0; };
      plist.addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; if (!rq) rq = requestAnimationFrame(mv); });
      plist.addEventListener('pointerover', e => {
        const a = e.target.closest('.prow'); if (!a) return;
        const p = P.find(x => projUrl(x) === a.getAttribute('href'));
        pv.innerHTML = p ? thumb(p) : ''; pv.classList.add('on');
      });
      plist.addEventListener('pointerleave', () => pv.classList.remove('on'));
    }
  }

  /* =================================================================
     PROJECT DETAIL (project.html?p=slug)
     ================================================================= */
  const pd = $('[data-project]');
  if (pd) {
    const slug = decodeURIComponent(location.hash.slice(1)) || new URLSearchParams(location.search).get('p');
    addEventListener('hashchange', () => location.reload());
    const i = P.findIndex(p => p.slug === slug);
    const p = P[i];
    const title = $('.phero__title');
    if (!p) {
      title.dataset.text = 'Not found/';
      $('.phero__lede').textContent = 'This project does not exist, or its link has changed. Pick one from the list instead.';
      pd.innerHTML = `<div class="placeholder"><a class="pill" href="projects.html"><span class="pill__txt">See all projects</span><i class="pill__dot">${ARROW}</i></a></div>`;
    } else {
      document.title = `${p.title} — Li-Cherin`;
      title.dataset.text = p.title;
      $('.crumb').innerHTML = `<a class="u" href="projects.html">Projects</a> / <a class="u" href="projects.html#${p.path}">${esc(D.paths[p.path].label)}</a>`;
      $('.phero__lede').textContent = p.summary;
      $('.phero__meta').innerHTML = [['Path', pathName(p.path)], ['Type', p.category], ['Year', p.year], ['Status', p.status]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
      const next = P[(i + 1) % P.length];
      const draft = p.draft ? `<p class="soon">Update coming soon</p>` : '';
      if (p.placeholder) {
        pd.innerHTML = `<div class="split"><p class="split__label">Status</p><div class="placeholder">${draft}<p class="prose--lg">I’m collecting finished commissions and asking each client before I post their piece here.</p><a class="pill" href="commission.html"><span class="pill__txt">See commission info</span><i class="pill__dot">${ARROW}</i></a></div></div>`;
      } else {
        pd.innerHTML = `
          ${draft ? `<div style="margin-bottom:28px">${draft}</div>` : ''}
          <figure class="cover"><img src="${esc(p.cover)}" alt="${esc(p.title)} cover" decoding="async"></figure>
          <div class="split" style="margin-top:clamp(56px,9vh,110px)"><h2 class="split__label">What it is</h2><p class="prose prose--lg">${esc(p.what)}</p></div>
          ${p.problem ? `<div class="split"><h2 class="split__label">Business problem</h2><p class="prose">${esc(p.problem)}</p></div>` : ''}
          ${p.needs ? `<div class="split"><h2 class="split__label">User needs</h2><dl class="facts facts--needs">${p.needs.map(([n, r]) => `<div><dt>${esc(n)}</dt><dd>${esc(r)}</dd></div>`).join('')}</dl></div>` : ''}
          ${p.mine ? `<div class="split"><h2 class="split__label">My part</h2><ul class="bullets">${p.mine.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}
          <div class="split"><h2 class="split__label">${p.team ? 'What we did' : 'What I did'}</h2><ul class="bullets">${p.did.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
          ${p.outcome ? `<div class="split"><h2 class="split__label">Result</h2><ul class="bullets">${p.outcome.map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>` : ''}
          <div class="split"><h2 class="split__label">How it came together</h2><ol class="seq">${p.steps.map((s, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><b>${esc(s)}</b></li>`).join('')}</ol></div>
          <div class="split"><h2 class="split__label">Details</h2><dl class="facts">${[['Role', p.role], ['Tools', p.tools], ['Format', p.format], ['Result', p.result]].filter(x => x[1]).map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}${p.link ? `<div><dt>Link</dt><dd><a class="ev" href="${esc(p.link.url)}" target="_blank" rel="noopener">${esc(p.link.label)}<span class="vh"> (opens in a new tab)</span></a></dd></div>` : ''}</dl></div>
          <div class="split"><h2 class="split__label">Gallery</h2><div class="gallery">${(p.gallery || []).map(g => `<figure class="tone-${g.tone || 'paper'}"><img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" decoding="async"><figcaption>${esc(g.alt)}</figcaption></figure>`).join('')}</div></div>`;
      }
      const nx = $('.next');
      if (nx) { nx.href = projUrl(next); $('.next__t', nx).textContent = next.title; }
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
