// Página inicial: céu estrelado, carrossel 3D, escala do palco, menu, conversa de demonstração
// e animação de entrada (portados da versão HTML anterior). initHome() devolve a limpeza.

export function initHome() {
  const ac = new AbortController();
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn, { signal: ac.signal });
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  let raf = 0;
  const canvas = document.getElementById('canvas'), ring = document.getElementById('ring'), top = document.getElementById('top');
  if (!canvas || !ring || !top) return () => {};
  const CW = 1172, TAB_MAX = 1080, TAB_MIN = 701, DW_MIN = 920;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // céu: uma div 1x1 por camada, estrelas desenhadas como lista de box-shadow
  function field(n, blur, a0, a1) { const o = []; for (let i = 0; i < n; i++) o.push((Math.random() * 100).toFixed(2) + 'vw ' + (Math.random() * 100).toFixed(2) + 'vh ' + blur + 'px 0 rgba(255,255,255,' + (a0 + Math.random() * (a1 - a0)).toFixed(2) + ')'); return o.join(','); }
  document.getElementById('stA').style.boxShadow = field(150, 0, .05, .30);
  document.getElementById('stB').style.boxShadow = field(18, 1.2, .35, .70);

  // dez criativos com os modelos e serviços da BGTech
  const SHOTS = [
    { v: 'model', url: '/assets/hero-dentista.jpg', seg: 'Odontologia', name: 'OdontoViva' },
    { v: 'svc', k: '01 · Sites', a: 'Sites que', b: 'representam', c: 'você', bg: 'linear-gradient(165deg,#0b2a5c,#1D5BFF 60%,#12E3F0)' },
    { v: 'model', url: '/assets/hero-advocacia.jpg', seg: 'Advocacia', name: 'Lumen' },
    { v: 'chat' },
    { v: 'model', url: '/assets/hero-contabilidade.jpg', seg: 'Contabilidade', name: 'Nexo Contábil' },
    { v: 'svc', k: '02 · Sistemas', a: 'Agenda,', b: 'clientes e', c: 'processos', bg: 'linear-gradient(165deg,#120f2e,#3b2a8f 55%,#8B5CF6)' },
    { v: 'model', url: '/assets/hero-estetica.jpg', seg: 'Estética', name: 'Aura Clínica' },
    { v: 'client', url: '/clientes/dd-construcao.jpg' },
    { v: 'model', url: '/assets/hero-restaurante.jpg', seg: 'Restaurante', name: 'Casa Brasa' },
    { v: 'model', url: '/assets/hero-educacao.jpg', seg: 'Educação', name: 'Horizonte' },
  ];
  function creative(d) {
    const im = '<img alt="" src="' + d.url + '">';
    if (d.v === 'model') return '<div class="ph phf">' + im + '</div><div class="fill" style="background:linear-gradient(180deg,rgba(4,8,16,0) 38%,rgba(4,8,16,.88) 70%)"></div>' +
      '<div class="cv kick" style="top:14px;color:#9fefff">Modelo BGTech</div>' +
      '<div class="cv kick" style="top:212px;color:#9fefff">' + d.seg + '</div>' +
      '<div class="cv t-serif" style="top:222px;font-size:15px;color:#fff">' + d.name + '</div>' +
      '<div class="cv" style="top:250px"><span class="chip" style="background:#fff;color:#0a111d">Navegar ↗</span></div>';
    if (d.v === 'svc') return '<div class="fill" style="background:' + d.bg + '"></div>' +
      '<div class="cv kick" style="top:20px;color:rgba(255,255,255,.8)">' + d.k + '</div>' +
      '<div class="cv t-big" style="top:150px;font-size:19px;color:#fff">' + d.a + '</div>' +
      '<div class="cv t-big" style="top:170px;font-size:19px;color:#fff">' + d.b + '</div>' +
      '<div class="cv t-big" style="top:190px;font-size:19px;color:#0a111d">' + d.c + '</div>' +
      '<div class="cv" style="top:262px;font-size:4.6px;letter-spacing:.14em;color:rgba(255,255,255,.75)">BGTECH CONSULTING</div>';
    if (d.v === 'chat') return '<div class="fill" style="background:#0b141a"></div>' +
      '<div class="cv kick" style="top:20px;color:#5ee6a8">● 03 · Atendimento IA</div>' +
      '<div class="cv" style="top:52px"><div style="background:#202c33;color:#e9edef;font-size:6px;line-height:1.5;padding:6px 8px;border-radius:8px 8px 8px 2px;width:84%">Oi! Quero agendar uma avaliação amanhã.</div></div>' +
      '<div class="cv" style="top:92px;display:flex;justify-content:flex-end"><div style="background:#005c4b;color:#e9edef;font-size:6px;line-height:1.5;padding:6px 8px;border-radius:8px 8px 2px 8px;width:84%">Claro! Tenho 9h ou 14h30. Qual prefere?</div></div>' +
      '<div class="cv" style="top:132px"><div style="background:#202c33;color:#e9edef;font-size:6px;padding:6px 8px;border-radius:8px 8px 8px 2px;width:40%">14h30 ✓</div></div>' +
      '<div class="cv t-big" style="top:210px;font-size:17px;color:#fff">Atendimento</div>' +
      '<div class="cv t-big" style="top:228px;font-size:17px;color:#12E3F0">que não dorme</div>';
    return '<div class="ph" style="top:0;height:150px">' + im + '</div><div class="fill" style="top:150px;background:#fff"></div>' +
      '<div class="cv kick" style="top:162px;color:#1D5BFF">Cliente real · WordPress</div>' +
      '<div class="cv t-serif" style="top:174px;font-size:14px;color:#0a111d">D&amp;D Construção</div>' +
      '<div class="cv" style="top:196px;font-size:5px;line-height:1.6;color:#4a5566">Site institucional com empresa, serviços e canais de contato.</div>' +
      '<div class="cv" style="top:240px"><span class="chip" style="background:#0a111d;color:#fff">Ver projeto</span></div>';
  }
  // anel: R=891 com a câmera no centro (perspective=R), 37 cartões, passo 360/37, oculta além de 42°
  const N = 37, R = 891, STEP = 360 / N, CULL = 42, SPEED = 1.9, cards = [];
  let phase = -2;
  ring.innerHTML = '';
  for (let i = 0; i < N; i++) {
    const c = document.createElement('div'); c.className = 'card'; c.innerHTML = creative(SHOTS[i % 10]) + '<div class="edge"></div>';
    c.querySelectorAll('img').forEach((im) => im.addEventListener('error', () => c.classList.add('broken')));
    ring.appendChild(c); cards.push(c);
  }
  function placeCards() {
    for (let i = 0; i < N; i++) {
      const el = cards[i], a = ((i * STEP + phase) % 360 + 540) % 360 - 180;
      if (Math.abs(a) > CULL) { el.style.visibility = 'hidden'; continue; }
      el.style.visibility = 'visible';
      const r = a * Math.PI / 180, c = Math.cos(r);
      el.style.transform = 'translate3d(' + (R * Math.sin(r)).toFixed(2) + 'px,0,' + (R * (1 - c)).toFixed(2) + 'px) rotateY(' + (-a).toFixed(3) + 'deg)';
      el.style.filter = 'brightness(' + (0.84 + 0.5 * (1 / c - 1)).toFixed(3) + ')';
    }
  }
  let last = 0;
  function tick(t) { if (!last) last = t; const dt = Math.min((t - last) / 1000, .1); last = t; if (!reduce) phase -= SPEED * dt; placeCards(); raf = requestAnimationFrame(tick); }
  on(document, 'visibilitychange', () => { last = 0; });

  // menu
  const nav = document.getElementById('nav'), burger = document.getElementById('burger');
  function closeMenu() { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  on(burger, 'click', (e) => { e.stopPropagation(); const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  on(document, 'click', (e) => { if (!nav.contains(e.target)) closeMenu(); });
  on(document, 'keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); burger.focus(); } });
  on(document.getElementById('navmenu'), 'click', (e) => { if (e.target.closest('a')) closeMenu(); });

  // escala: k=min(vw/W, vh/560)
  function resize() {
    const vw = innerWidth, vh = innerHeight, st = canvas.style;
    if (vw <= 700) { ['--k', '--fill', '--stshift', '--sshift', '--rs'].forEach((p) => st.removeProperty(p)); top.style.height = ''; closeMenu(); return; }
    let W = CW, ramp = 0;
    if (vw <= TAB_MAX) { W = DW_MIN + (vw - TAB_MIN) * (CW - DW_MIN) / (TAB_MAX - TAB_MIN); if (vh > vw * 1.15) W = Math.min(W, 900); ramp = Math.min(1, (TAB_MAX - vw) / 120); }
    else closeMenu();
    const k = Math.min(vw / W, vh / 560);
    let fill = Math.max(0, vh / k - 657), ss = 0, rs = 1, sh = 0;
    if (fill > 0 && ramp > 0) { ss = Math.min(fill * .55, 420) * ramp; rs = 1 + Math.min(fill / 1100, .75) * ramp; const slack = 219.5 - 125 * rs + ss; sh = Math.max(0, slack / 2 - 28) * ramp; fill -= ss; }
    fill = Math.max(fill, 201);
    top.style.height = Math.max(vh, Math.ceil((558 + (ramp ? ss : 0) + 99 + fill) * k)) + 'px';
    st.setProperty('--k', k); st.setProperty('--fill', fill + 'px');
    document.querySelector('.stack').style.transform = ramp ? 'translateY(' + sh + 'px)' : '';
    document.getElementById('showcase').style.transform = ramp ? 'translateY(' + ss + 'px)' : '';
    ring.style.transform = ramp ? 'scale(' + rs + ')' : ''; ring.style.transformOrigin = '586px 595px';
  }
  on(window, 'resize', resize);
  if (window.visualViewport) on(visualViewport, 'resize', resize);
  resize(); raf = requestAnimationFrame(tick);

  // conversa de demonstração em loop; mantém só as últimas bolhas visíveis
  (function () {
    const box = document.getElementById('msgs'), prev = document.getElementById('cvPrev');
    const F = (k) => document.querySelector('[data-f="' + k + '"]');
    const SCRIPT = [
      ['in', 'Oi! Vocês fazem limpeza de pele? Queria marcar essa semana.'],
      ['out', 'Olá, Mariana! Fazemos sim 😊 Tenho quinta às 10h ou sexta às 16h30. Qual fica melhor?', { nome: 'Mariana Souza', serv: 'Limpeza de pele' }],
      ['in', 'Sexta às 16h30!'],
      ['out', 'Agendado: sexta, 16h30 ✓ Envio um lembrete na véspera. Posso ajudar em mais algo?', { hora: 'Sex · 16h30', st: 'ok' }],
      ['in', 'Só isso, obrigada!'],
    ];
    let i = 0;
    box.innerHTML = '';
    function trim() { while (box.children.length > 3) box.removeChild(box.firstChild); }
    function bubble(dir, txt) { const d = document.createElement('div'); d.className = 'm ' + dir; d.innerHTML = (dir === 'out' ? '<small>ASSISTENTE IA · BGTECH</small>' : '') + txt; box.appendChild(d); trim(); return d; }
    function setF(o) { if (!o) return; for (const k in o) { const el = F(k); if (k === 'st') el.innerHTML = '<span class="st ok">Agendado ✓</span>'; else el.textContent = o[k]; el.classList.add('new'); } }
    function reset() { box.innerHTML = ''; ['nome', 'serv', 'hora'].forEach((k) => { F(k).textContent = '—'; F(k).classList.remove('new'); }); F('st').innerHTML = '<span class="st">Em atendimento</span>'; }
    if (reduce) { SCRIPT.forEach((s) => { bubble(s[0], s[1]); setF(s[2]); }); prev.textContent = 'Agendado ✓'; return; }
    function step() {
      if (i >= SCRIPT.length) { later(() => { i = 0; reset(); step(); }, 3200); return; }
      const s = SCRIPT[i];
      const t = bubble(s[0], '<span></span><span></span><span></span>'); t.className = 'm typing' + (s[0] === 'out' ? ' out' : ' in');
      prev.textContent = s[0] === 'out' ? 'IA respondendo…' : 'digitando…';
      later(() => { t.remove(); bubble(s[0], s[1]); setF(s[2]); prev.textContent = s[1].slice(0, 26) + '…'; i++; later(step, 1100); }, s[0] === 'out' ? 1300 : 900);
    }
    later(step, 1800);
  })();

  // entrada: só no primeiro carregamento (a classe "intro" vem do script do <head> da página inicial)
  (function () {
    const H = document.documentElement;
    function settle() { document.getAnimations().forEach((a) => { if (String(a.id).indexOf('intro:') === 0) a.cancel(); }); H.classList.remove('intro'); }
    if (!H.classList.contains('intro') || reduce || !Element.prototype.animate) { settle(); return; }
    const D = innerWidth <= 700 ? .66 : 1, EXPO = 'cubic-bezier(.16,1,.3,1)', SOFT = 'cubic-bezier(.22,.61,.36,1)';
    let n = 0, lastA = null, lastEnd = 0;
    const Y = (px) => '0 ' + (px * D) + 'px';
    function play(el, from, dur, delay, ease) {
      if (!el) return; const to = { opacity: 1 }; if (from.translate) to.translate = '0 0'; if (from.scale) to.scale = '1'; if (from.clipPath) to.clipPath = 'inset(-30% 0 -30% 0)';
      const a = el.animate([from, to], { duration: dur, delay, easing: ease, fill: 'both' }); a.id = 'intro:' + (n++); if (dur + delay > lastEnd) { lastEnd = dur + delay; lastA = a; }
    }
    const $ = (s) => document.querySelector(s);
    play($('.nav'), { opacity: 0, translate: Y(-9) }, 620, 60, EXPO);
    play($('.logo'), { opacity: 0, translate: Y(6) }, 520, 150, SOFT);
    document.querySelectorAll('.links a').forEach((a, i) => play(a, { opacity: 0, translate: Y(6) }, 460, 215 + i * 45, SOFT));
    play($('.nav .btn'), { opacity: 0, translate: Y(6) }, 500, 400, SOFT);
    play($('.badge'), { opacity: 0, translate: Y(11), scale: .985 }, 560, 270, EXPO);
    play($('#h1a'), { opacity: 0, translate: Y(15), clipPath: 'inset(100% 0 -30% 0)' }, 900, 380, EXPO);
    play($('#h1b'), { opacity: 0, translate: Y(15), clipPath: 'inset(100% 0 -30% 0)' }, 900, 470, EXPO);
    play($('#sub1'), { opacity: 0, translate: Y(10) }, 620, 690, EXPO);
    play($('#sub2'), { opacity: 0, translate: Y(10) }, 620, 745, EXPO);
    play($('.cta2'), { opacity: 0, translate: Y(13), scale: .985 }, 620, 830, EXPO);
    play(ring, { opacity: 0, translate: Y(18), scale: .99 }, 950, 700, EXPO);
    play($('.browser'), { opacity: 0, translate: Y(26) }, 900, 900, EXPO);
    play($('.wa'), { opacity: 0, scale: .88 }, 500, 1260, EXPO);
    lastA.finished.then(settle).catch(settle);
  })();

  return () => {
    ac.abort(); cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers.clear();
    document.documentElement.classList.remove('intro');
  };
}
