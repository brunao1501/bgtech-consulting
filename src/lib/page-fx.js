// Interações das páginas internas (portadas da versão HTML anterior).
// Cada bloco só roda se os elementos dele existirem na página atual.
// initPage() devolve uma função de limpeza, chamada ao sair da página.

export function initPage() {
  const ac = new AbortController();
  const on = (el, ev, fn) => el && el.addEventListener(ev, fn, { signal: ac.signal });
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  let alive = true;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s) => document.querySelector(s);

  // ---- entrada da página + contadores ----
  const view = $('main.view');
  if (view) {
    void view.offsetWidth;
    view.classList.add('in');
    const nf = new Intl.NumberFormat('pt-BR');
    view.querySelectorAll('[data-count]').forEach((el) => {
      const n = +el.dataset.count, sfx = el.dataset.suffix || '';
      if (reduce) { el.textContent = nf.format(n) + sfx; return; }
      let t0 = null; const dur = 1700, delay = 600;
      el.textContent = '0' + sfx;
      const f = (t) => {
        if (!alive) return;
        if (!t0) t0 = t + delay;
        const p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 4);
        el.textContent = nf.format(Math.round(n * e)) + sfx;
        if (p < 1) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  }

  // ---- modelos: filtro por segmento + inclinação com luz seguindo o cursor ----
  const chips = document.querySelectorAll('.chips button');
  chips.forEach((b) => on(b, 'click', () => {
    chips.forEach((x) => x.setAttribute('aria-pressed', x === b));
    const f = b.dataset.f; let k = 0;
    document.querySelectorAll('#mgrid .mcard').forEach((c) => {
      const show = f === 'all' || c.dataset.cat === f; c.hidden = !show;
      if (show && !reduce && c.animate) c.animate([{ opacity: 0, transform: 'translateY(18px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: (k++) * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    });
  }));
  if (!reduce && matchMedia('(hover:hover)').matches) {
    document.querySelectorAll('.mcard').forEach((c) => {
      on(c, 'pointermove', (e) => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.transform = 'rotateY(' + ((x - .5) * 10).toFixed(2) + 'deg) rotateX(' + ((.5 - y) * 8).toFixed(2) + 'deg)';
        c.style.setProperty('--mx', (x * 100) + '%'); c.style.setProperty('--my', (y * 100) + '%');
      });
      on(c, 'pointerleave', () => { c.style.transform = ''; });
    });
  }

  // ---- contato: monta a mensagem do WhatsApp; nada é enviado pela página ----
  const form = document.getElementById('form');
  if (form) {
    const done = document.getElementById('done'), err = document.getElementById('err');
    on(form, 'submit', (e) => {
      e.preventDefault();
      const nome = form.nome.value.trim(), neg = form.negocio.value.trim(), msg = form.msg.value.trim();
      const o = [...form.querySelectorAll('input[name="o"]:checked')].map((i) => i.value);
      if (!nome) { err.textContent = 'Escreva seu nome para eu saber com quem estou falando.'; form.nome.focus(); return; }
      if (!o.length && !msg) { err.textContent = 'Marque o que você precisa ou conte um pouco sobre o projeto.'; return; }
      err.textContent = '';
      const txt = 'Olá, Bruno! Sou ' + nome + (neg ? ', da ' + neg : '') + '.' + (o.length ? ' Tenho interesse em: ' + o.join(', ') + '.' : '') + (msg ? ' ' + msg : '');
      document.getElementById('waLink').href = 'https://wa.me/5511920193443?text=' + encodeURIComponent(txt);
      document.getElementById('doneTxt').textContent = '“' + txt + '” — toque no botão para enviar pelo WhatsApp. Se não abrir, mande para (11) 92019-3443.';
      form.hidden = true; done.hidden = false;
    });
    on(document.getElementById('again'), 'click', () => { done.hidden = true; form.hidden = false; form.nome.focus(); });
  }

  // ---- Experimente: abas, demo de agendamento e demo do assistente ----
  const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
  if (tabs.length) initDemos();

  function initDemos() {
    function select(t, focus) {
      tabs.forEach((x) => {
        const sel = x === t; x.setAttribute('aria-selected', sel); x.tabIndex = sel ? 0 : -1;
        const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !sel;
        if (sel) { p.classList.remove('enter'); void p.offsetWidth; p.classList.add('enter'); }
      });
      if (focus) t.focus();
      if (t.id === 't-ia') aiStart();
    }
    tabs.forEach((t, i) => {
      on(t, 'click', () => select(t));
      on(t, 'keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); } });
    });

    // agendamento (dados fictícios, nada sai da página)
    const TIMES = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    const NAMES = ['Mariana', 'Rafael', 'Juliana', 'Carlos', 'Patrícia', 'Diego', 'Lívia', 'Renata', 'Bruna', 'Felipe'];
    const SERVS = ['Limpeza de pele', 'Massagem relaxante', 'Design de sobrancelha'];
    const WD = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    const days = []; const d = new Date(); d.setHours(12, 0, 0, 0);
    while (days.length < 5) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d)); }
    const book = {};
    days.forEach((_, di) => TIMES.forEach((t, ti) => { if ((di * 3 + ti * 5) % 7 < 3) book[di + '|' + t] = { name: NAMES[(di * 2 + ti) % NAMES.length], serv: SERVS[(di + ti) % 3] }; }));
    let selDay = 0, selTime = null, fresh = null;
    const elDays = document.getElementById('bkDays'), elTimes = document.getElementById('bkTimes'), agenda = document.getElementById('agenda');
    const fmt = (x) => x.getDate().toString().padStart(2, '0') + '/' + (x.getMonth() + 1).toString().padStart(2, '0');
    function renderDays() { elDays.innerHTML = ''; days.forEach((x, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', i === selDay); b.innerHTML = WD[x.getDay()] + '<small>' + fmt(x) + '</small>'; b.onclick = () => { selDay = i; selTime = null; fresh = null; renderAll(); }; elDays.appendChild(b); }); }
    function renderTimes() { elTimes.innerHTML = ''; TIMES.forEach((t) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; const taken = !!book[selDay + '|' + t]; b.disabled = taken; if (taken) b.setAttribute('aria-label', t + ', ocupado'); b.setAttribute('aria-pressed', t === selTime); b.onclick = () => { selTime = t; renderTimes(); }; elTimes.appendChild(b); }); }
    function renderAgenda() {
      const x = days[selDay]; document.getElementById('dDay').textContent = 'Agenda de ' + WD[x.getDay()] + ', ' + fmt(x);
      agenda.innerHTML = ''; let tot = 0;
      TIMES.forEach((t) => {
        const k = selDay + '|' + t, bk = book[k], li = document.createElement('li');
        if (bk) { tot++; li.innerHTML = '<time>' + t + '</time><div><b></b><span></span></div><em>' + (bk.mine ? 'Novo' : 'Confirmado') + '</em>'; li.querySelector('b').textContent = bk.name; li.querySelector('span').textContent = bk.serv; if (k === fresh) li.className = 'new'; }
        else { li.className = 'free'; li.innerHTML = '<time>' + t + '</time><div><b>Livre</b><span>disponível para agendamento</span></div><em>Livre</em>'; }
        agenda.appendChild(li);
      });
      document.getElementById('kTot').textContent = tot; document.getElementById('kFree').textContent = TIMES.length - tot;
    }
    function renderAll() { renderDays(); renderTimes(); renderAgenda(); }
    if (elDays && elTimes && agenda) {
      renderAll();
      on(document.getElementById('bkGo'), 'click', () => {
        const err = document.getElementById('bkErr'), nm = document.getElementById('bkName').value.trim();
        err.style.color = '';
        if (!selTime) { err.textContent = 'Escolha um horário livre.'; return; }
        if (!nm) { err.textContent = 'Escreva seu nome para confirmar.'; document.getElementById('bkName').focus(); return; }
        const serv = document.querySelector('input[name=serv]:checked').value;
        fresh = selDay + '|' + selTime; book[fresh] = { name: nm, serv, mine: true };
        err.style.color = '#7ef0bd'; err.textContent = 'Agendado para ' + WD[days[selDay].getDay()] + ', ' + fmt(days[selDay]) + ' às ' + selTime + '. Veja no painel ao lado.';
        selTime = null; renderTimes(); renderAgenda();
        ['kTot', 'kFree'].forEach((id) => { const b = document.getElementById(id); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
        if (innerWidth <= 860) $('.dash').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      });
    }

    // assistente: respostas predefinidas por palavra-chave
    const msgs = document.getElementById('aiMsgs'), quick = document.getElementById('aiQuick');
    let started = false, busy = false;
    const QUICK = ['O que a BGTech faz?', 'Como funciona o agente de IA?', 'Quanto custa?', 'Em quanto tempo fica pronto?', 'Quero falar com o Bruno'];
    const RULES = [
      [/(oi|ol[aá]|bom dia|boa tarde|boa noite|e a[ií])/i, 'Olá! Sou o assistente da BGTech. Posso explicar nossos serviços, como funciona um agente de IA ou te ajudar a falar com o Bruno.'],
      [/(agente|\bia\b|intelig|rob[oô]|bot|whats|atendimento)/i, 'O agente de IA atende seus clientes no WhatsApp a qualquer hora: responde dúvidas, agenda horários, envia lembretes e organiza cada pedido.\nQuando a conversa pede uma pessoa, ele passa para você na hora certa. Ele é configurado com os seus serviços, preços e regras.'],
      [/(pre[cç]o|valor|custa|quanto|or[cç]amento)/i, 'Cada projeto é orçado de acordo com o que o seu negócio precisa. Na primeira conversa o Bruno entende sua rotina e envia uma proposta com etapas e valores.'],
      [/(prazo|tempo|demora|pronto|quando)/i, 'Depende do tamanho do projeto. O prazo é combinado antes de começar, com etapas e entregas alinhadas, e você acompanha cada fase.'],
      [/(sistema|agenda|agendamento|painel|cadastro)/i, 'Fazemos sistemas sob medida: agenda online, cadastro e histórico de clientes e painéis simples de usar. Na aba Sistemas você pode testar um agendamento.'],
      [/(site|p[aá]gina|landing|google)/i, 'Criamos sites que representam o seu negócio, prontos para celular e Google, com botão direto para o WhatsApp. Na aba Sites tem seis modelos para navegar.'],
      [/(faz|servi[cç]o|oferece|trabalha)/i, 'A BGTech trabalha em três frentes:\n• Sites que representam você\n• Sistemas sob medida\n• Agentes de IA que atendem no WhatsApp\nElas funcionam sozinhas ou em conjunto.'],
      [/(bruno|falar|contato|conversar|marcar|reuni[aã]o|humano|pessoa)/i, 'Claro! Na página Contato você monta sua mensagem e envia direto para o Bruno pelo WhatsApp. Ele responde pessoalmente.', 'contato'],
    ];
    function add(cls, text, link) {
      const m = document.createElement('div'); m.className = 'am ' + cls; m.textContent = text;
      if (link) { const a = document.createElement('a'); a.href = '/' + link + '/'; a.className = 'link'; a.style.display = 'block'; a.style.marginTop = '8px'; a.textContent = 'Ir para Contato →'; m.appendChild(a); }
      msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight; return m;
    }
    function reply(q) {
      const r = RULES.find((x) => x[0].test(q)) || null;
      const text = r ? r[1] : 'Boa pergunta! Essa eu prefiro deixar para o Bruno responder pessoalmente. Quer falar com ele?', link = r ? r[2] : 'contato';
      busy = true; document.getElementById('aiStatus').textContent = 'digitando…';
      const t = add('bot typing', ''); t.innerHTML = '<i></i><i></i><i></i>';
      later(() => { t.remove(); add('bot', text, link); busy = false; document.getElementById('aiStatus').textContent = 'online'; }, reduce ? 0 : Math.min(1800, 600 + text.length * 6));
    }
    function ask(q) { q = q.trim(); if (!q || busy) return; add('me', q); reply(q); }
    function aiStart() { if (started || !msgs) return; started = true; add('bot', 'Olá! Sou o assistente da BGTech 👋 Posso explicar nossos serviços, como funciona um agente de IA ou te ajudar a falar com o Bruno. O que você quer saber?'); }
    if (msgs && quick) {
      quick.innerHTML = '';
      QUICK.forEach((q) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => ask(q); quick.appendChild(b); });
      on(document.getElementById('aiForm'), 'submit', (e) => { e.preventDefault(); const i = document.getElementById('aiIn'); ask(i.value); i.value = ''; });
    }
  }

  return () => { alive = false; ac.abort(); timers.forEach(clearTimeout); timers.clear(); };
}
