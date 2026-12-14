/* BLOQUES · bloques gráficos del mazo y mejoras que se aplican solas a cada slide.
   Bloques nuevos (se usan dentro de full / left / right, igual que los demás):
     {ciclo: [{t, d?}], centro?: 'texto', intro?, pasos?}            etapas que se repiten, en un aro
     {escala: {de, a, marcas: [{t, v: 0..100, d?}], yo?: 'pregunta'}, pasos?}   un espectro entre dos polos
     {linea: [{t, sub?, d?}], pasos?}                                  etapas en orden sobre un cable
     {versus: {a: {h, items}, b: {h, items}}, pasos?}                  lo que no sirve frente a lo que sí, fila por fila
     {iceberg: {sobre: {h, items}, bajo: {h, items}}, pasos?}          lo que se ve y lo que está debajo
   Mejoras automáticas: antipatrón con dos paneles (malo y bueno) se vuelve versus; portada con el grafo de la clase de fondo;
   cronómetro en slides cuyo lead dice «N minutos»; cierre con casillas que se marcan; frase grande que entra palabra por palabra. */
window.BLOQUES = (function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const quieto = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = b => (b.paso ? ' data-paso' : '');
  const Q = b => (b.pasos ? ' data-paso' : '');
  const txt = s => String(s == null ? '' : s);
  const attr = s => txt(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* ---------- render de bloques nuevos ---------- */
  function render(b) {
    if (b.ciclo) return ciclo(b);
    if (b.escala) return escala(b);
    if (b.linea) return linea(b);
    if (b.versus) return versus(b);
    if (b.iceberg) return iceberg(b);
    if (b.cita) return cita(b);
    if (b.dato) return `<div class="datos"${P(b)}>${dato(b.dato, {})}</div>`;
    if (b.datos) return `<div class="datos"${P(b)}>${b.datos.map(d => dato(d, b)).join('')}</div>`;
    if (b.barras) return barras(b);
    if (b.tarjetas) return tarjetas(b);
    if (b.ilus) return ilus(b);
    if (b.img) return `<figure class="foto"${P(b)}><img src="${attr(b.img.src)}" alt="${attr(b.img.alt || '')}">${b.img.cred ? `<figcaption>${b.img.cred}</figcaption>` : ''}</figure>`;
    return '';
  }

  /* frase para pensar: comillas, texto grande y autor */
  function cita(b) {
    const c = b.cita;
    return `<figure class="cita"${P(b)}><svg class="cm" viewBox="0 0 70 70" aria-hidden="true"><path d="M6 44c0-16 8-28 24-34l4 7c-9 4-13 10-14 17h12v24H6zm34 0c0-16 8-28 24-34l4 7c-9 4-13 10-14 17h12v24H40z"/></svg>` +
      `<blockquote>${c.t}</blockquote><figcaption${c.foto ? ' class="con-foto"' : ''}>${c.foto ? `<img src="${attr(c.foto.src)}" alt="${attr(c.foto.alt || '')}">` : ''}<b>${c.autor}</b>${c.obra ? `<span>${c.obra}</span>` : ''}</figcaption></figure>`;
  }
  /* cifra grande: {n: '70 %', t: 'qué significa', src?} */
  function dato(d, b) {
    return `<div class="dato"${Q(b)}><span class="dn" data-n="${attr(d.n)}">${d.n}</span><span class="dt">${d.t}</span>${d.src ? `<span class="ds">${d.src}</span>` : ''}</div>`;
  }
  /* barras horizontales: {barras: [{t, v, r?, tono?}], max?, src?, et?} */
  function barras(b) {
    const L = b.barras, max = b.max || Math.max(...L.map(x => x.v));
    return `<div class="barras"${P(b)}${b.et ? ` style="--et:${b.et}px"` : ''}>` + L.map((x, i) => { const v = Math.round(x.v / max * 1000) / 10;
      return `<div class="br ${x.tono || ''}${v > 78 ? ' dentro' : ''}" style="--v:${v};--c2:${i}"${Q(b)}><span class="bt">${x.t}</span><span class="bp"><i class="bf"></i><span class="bv">${x.r || x.v}</span></span></div>`; }).join('') +
      `${b.src ? `<p class="bsrc">${b.src}</p>` : ''}</div>`;
  }
  /* tarjetas que se voltean al tocarlas: {tarjetas: [{t, sub?, d}]} */
  function tarjetas(b) {
    const L = b.tarjetas;
    return `<div class="tarjetas" data-n="${L.length}" style="--n:${L.length}"${P(b)}>` + L.map(x =>
      `<button type="button" class="tj" aria-pressed="false"><span class="cara"><b>${x.t}</b>${x.sub ? `<i>${x.sub}</i>` : ''}<em>Toca para girar</em></span><span class="dorso"><b>${x.t}</b>${x.d}</span></button>`).join('') + '</div>';
  }
  /* ilustración: escena SVG registrada en window.ILUS (demos/sN.js) */
  function ilus(b) {
    const svg = (window.ILUS || {})[b.ilus];
    return `<figure class="ilus2"${P(b)}>${svg || `<p>Ilustración no disponible: ${attr(b.ilus)}</p>`}${b.cap ? `<figcaption>${b.cap}</figcaption>` : ''}</figure>`;
  }

  /* aro elíptico: nodos alrededor, arcos con flecha entre ellos y un pulso que da la vuelta */
  const CX = 500, CY = 370, RX = 380, RY = 280;
  const elip = a => [CX + RX * Math.cos(a), CY + RY * Math.sin(a)];
  function ciclo(b) {
    const N = b.ciclo.length, ang = i => -Math.PI / 2 + i * 2 * Math.PI / N, hueco = Math.min(.42, 2.2 / N);
    const arcos = b.ciclo.map((_, i) => {
      const a0 = ang(i) + hueco, a1 = ang(i + 1) - hueco, pts = [];
      for (let k = 0; k <= 24; k++) pts.push(elip(a0 + (a1 - a0) * k / 24).map(v => v.toFixed(1)).join(' '));
      return `<path class="arco" data-a="${i}" pathLength="1" d="M${pts.join(' L')}" marker-end="url(#cm)"/>`;
    }).join('');
    const nodos = b.ciclo.map((c, i) => { const p = elip(ang(i)); return `<button type="button" class="cn" data-i="${i}" style="left:${p[0] / 10}%;top:${p[1] / 7.4}%;--c:${i}"${Q(b)}><i>${i + 1}</i><b>${c.t}</b></button>`; }).join('');
    const hayD = b.ciclo.some(c => c.d);
    return `<div class="ciclo${b.pasos ? ' por-pasos' : ''}" data-ciclo='${attr(JSON.stringify(b.ciclo.map(c => c.d || '')))}' style="--n:${N}"${P(b)}>` +
      `<div class="cl-lienzo"><svg viewBox="0 0 1000 740" aria-hidden="true"><defs><marker id="cm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>` +
      `<ellipse class="riel" cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}"/>${arcos}` +
      `<circle class="pulso" r="9"><animateMotion dur="7s" repeatCount="indefinite" path="M${CX} ${CY - RY} A${RX} ${RY} 0 1 1 ${CX - .1} ${CY - RY}"/></circle></svg>` +
      `${b.centro ? `<div class="cc">${b.centro}</div>` : ''}${nodos}</div>` +
      `${hayD ? `<p class="cl-dice" aria-live="polite">${b.intro || 'Toca una etapa para ver qué pasa en ella.'}</p>` : ''}</div>`;
  }

  function escala(b) {
    const e = b.escala, M = e.marcas || [];
    return `<div class="escala" data-escala='${attr(JSON.stringify(M.map(m => m.d || '')))}'${P(b)}>` +
      `<div class="es-polos"><span>${e.de}</span><span>${e.a}</span></div>` +
      `<div class="es-pista"><i class="es-barra"></i>${M.map((m, i) => `<button type="button" class="es-m ${i % 2 ? 'abajo' : 'arriba'}" data-i="${i}" style="--v:${m.v}"${Q(b)}><span>${m.t}</span></button>`).join('')}` +
      `${e.yo ? `<i class="es-yo" style="--v:${e.yoV ?? 50}"><span>Tú</span></i>` : ''}</div>` +
      `${e.yo ? `<label class="es-pregunta">${e.yo}<input type="range" min="0" max="100" value="${e.yoV ?? 50}" aria-label="${attr(e.yo)}"></label>` : ''}` +
      `${M.some(m => m.d) ? `<p class="es-dice" aria-live="polite">${e.intro || 'Toca una marca para ver qué significa.'}</p>` : ''}</div>`;
  }

  function linea(b) {
    const L = b.linea;
    return `<div class="linea${b.pasos ? ' por-pasos' : ''}" style="--n:${L.length}"${P(b)}><div class="ln-cable"><i></i></div>` +
      L.map((x, i) => `<div class="ln-n"${Q(b)} style="--c:${i}"><i class="ln-pin">${i + 1}</i><b>${x.t}</b>${x.sub ? `<span class="ln-sub">${x.sub}</span>` : ''}${x.d ? `<p>${x.d}</p>` : ''}</div>`).join('') + '</div>';
  }

  /* lo que no sirve a la izquierda, lo que sí a la derecha; cada fila se conecta con un cable cuando aparece su reemplazo */
  function versus(b) {
    const a = b.versus.a, z = b.versus.b, n = Math.max(a.items.length, z.items.length);
    const fila = (x, i, lado) => x === undefined ? '' : `<div class="vs-${lado}" data-r="${i}" style="grid-row:${i + 2}"${Q(b)}><span>${x}</span></div>`;
    return `<div class="versus${b.versus.tachar === false ? ' par' : ''}" style="--filas:${n}"${P(b)}><h3 class="vs-ha">${a.h || 'Así no'}</h3><h3 class="vs-hb">${z.h || 'Así sí'}</h3>` +
      a.items.map((x, i) => fila(x, i, 'a')).join('') + z.items.map((x, i) => fila(x, i, 'b')).join('') + '</div>';
  }

  function iceberg(b) {
    const s = b.iceberg.sobre, d = b.iceberg.bajo;
    const lst = (L) => `<ul>${L.items.map(x => `<li${Q(b)}><span>${x}</span></li>`).join('')}</ul>`;
    return `<div class="iceberg"${P(b)}><svg class="ib-fondo" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">` +
      `<path class="ib-punta" d="M430 205 L470 120 L505 140 L540 95 L585 205 Z"/>` +
      `<path class="ib-masa" d="M405 205 L585 205 L700 290 L760 420 L690 560 L520 590 L330 560 L250 430 L300 300 Z"/>` +
      `<path class="ib-agua" d="M0 205 Q 62 192 125 205 T 250 205 T 375 205 T 500 205 T 625 205 T 750 205 T 875 205 T 1000 205"/></svg>` +
      `<div class="ib-sobre"><h3>${s.h || 'Lo que se ve'}</h3>${lst(s)}</div><div class="ib-bajo"><h3>${d.h || 'Lo que está debajo'}</h3>${lst(d)}</div></div>`;
  }

  /* ---------- transformaciones de slides ya escritas ---------- */
  function transformar(s) {
    /* antipatrón clásico: panel malo con lista a la izquierda, panel bueno con lista a la derecha */
    const L = s.left || [], R = s.right || [];
    const lista = p => p && p.panel && p.panel.length === 1 && (p.panel[0].ul || p.panel[0].ol) ? p.panel[0] : null;
    if (L.length === 1 && R.length === 1 && L[0].tono === 'malo' && R[0].tono === 'bueno' && lista(L[0]) && lista(R[0])) {
      const a = lista(L[0]), z = lista(R[0]);
      return Object.assign({}, s, { left: null, right: null, full: [{ versus: { a: { h: L[0].h, items: a.ul || a.ol }, b: { h: R[0].h, items: z.ul || z.ol } }, pasos: a.pasos || z.pasos }] });
    }
    return s;
  }

  /* ---------- después de pintar la slide ---------- */
  function tras(canvas, s, ctx) {
    const sl = canvas.querySelector('.slide:not(.sale)'), stops = [];
    if (!sl) return () => {};
    palabras(sl);
    filas(sl);
    if (s.kind === 'pregunta') sl.insertAdjacentHTML('afterbegin', '<svg class="preg-arte" viewBox="0 0 430 430" aria-hidden="true"><circle class="aro" cx="215" cy="215" r="205"/><circle class="aro2" cx="215" cy="215" r="168"/><circle class="onda" cx="215" cy="215" r="180"/><circle class="onda" cx="215" cy="215" r="180"/><path pathLength="1" d="M150 150c0-38 28-62 66-62s66 24 66 60c0 30-18 44-40 58-18 12-26 22-26 44v8"/><circle class="punto" cx="215" cy="322" r="15"/></svg>');
    sl.querySelectorAll('.dato:not([data-paso]) .dn').forEach(e => contar(e, 500));
    sl.querySelectorAll('.tj').forEach(t => t.addEventListener('click', e => { e.stopPropagation(); const v = t.classList.toggle('vuelta'); t.setAttribute('aria-pressed', v); }));
    sl.querySelectorAll('.ilus2 svg').forEach(v => { v.setAttribute('aria-hidden', 'true'); });
    if (s.kind === 'portada' && ctx.TEM) stops.push(portada(sl, ctx.TEM));
    if (s.kind === 'cierre') casillas(sl);
    const min = /(\d+)\s*minutos/i.exec((s.lead || '').replace(/<[^>]+>/g, ''));
    if (min && /actividad|codigo/.test(s.kind)) stops.push(reloj(sl, +min[1]));
    sl.querySelectorAll('.ciclo').forEach(c => cablearCiclo(c));
    sl.querySelectorAll('.escala').forEach(e => cablearEscala(e));
    sl.querySelectorAll('.linea:not(.por-pasos)').forEach(l => l.style.setProperty('--fill', 1));
    sl.querySelectorAll('.mapa .fl').forEach(f => { if (!f.querySelector('.chispa')) f.insertAdjacentHTML('beforeend', '<i class="chispa"></i>'); });
    return () => stops.forEach(f => f && f());
  }

  /* la frase grande entra palabra por palabra */
  function palabras(sl) {
    sl.querySelectorAll('.big, .cita blockquote').forEach(el => {
      let w = 0;
      const walk = n => [...n.childNodes].forEach(c => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const sp = document.createElement('span'); sp.className = 'w'; sp.style.setProperty('--w', w++); sp.textContent = t; frag.append(sp); } });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c);
      });
      walk(el);
    });
  }
  /* la cifra cuenta desde cero hasta su valor (conserva prefijos, sufijos y decimales) */
  function contar(el, espera) {
    const m = /^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/.exec(el.dataset.n || '');
    if (!m || quieto() || el.closest('.sin-anim')) return;
    const fin = parseFloat(m[2].replace(',', '.')), dec = (m[2].split(/[.,]/)[1] || '').length, coma = m[2].includes(','), t0 = performance.now() + (espera || 0), dur = 1100;
    const fmt = v => { const x = v.toFixed(dec); return m[1] + (coma ? x.replace('.', ',') : x) + m[3]; };
    el.textContent = fmt(0);
    const paso = t => { if (!el.isConnected) return; const k = Math.min(1, Math.max(0, (t - t0) / dur)); el.textContent = k >= 1 ? el.dataset.n : fmt(fin * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
    setTimeout(() => { if (el.isConnected) el.textContent = el.dataset.n; }, (espera || 0) + dur + 400);
  }
  function filas(sl) { sl.querySelectorAll('tbody').forEach(tb => [...tb.children].forEach((tr, i) => tr.style.setProperty('--r', i))); }

  /* el cierre: cada idea que te llevas se marca al aparecer */
  function casillas(sl) {
    sl.querySelectorAll('.nums > li').forEach(li => li.insertAdjacentHTML('afterbegin', '<svg class="tick" viewBox="0 0 46 46" aria-hidden="true"><path pathLength="1" d="M13 24l7 7 13-15"/></svg>'));
  }

  /* portada: el grafo de temas de la clase, tenue, a la derecha */
  function portada(sl, T) {
    const N = T.nodos.map(x => ({ id: x[0], t: x[1], tipo: x[3], capa: 0 })), by = {};
    N.forEach(x => { by[x.id] = x; });
    for (let it = 0; it < N.length; it++) T.cables.forEach(c => { const a = by[c[0]], z = by[c[1]]; if (a && z && z.capa < a.capa + 1) z.capa = a.capa + 1; });
    const capas = []; N.forEach(x => (capas[x.capa] = capas[x.capa] || []).push(x));
    const W = 820, H = 820, NW = 190, NH = 58, X0 = 20, paso = capas.length > 1 ? (W - NW - X0 * 2) / (capas.length - 1) : 0;
    capas.forEach((c, i) => { const alto = c.length * NH + (c.length - 1) * 46, y0 = (H - alto) / 2; c.forEach((x, j) => { x.x = X0 + i * paso; x.y = y0 + j * (NH + 46) + (i % 2 ? 40 : -20); }); });
    const COL = { idea: '#86a0dc', patron: '#a690e2', codigo: '#4db5a4', practica: '#e2a54a', riesgo: '#e0706a' };
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('class', 'portada-arte'); svg.setAttribute('aria-hidden', 'true');
    let h = '';
    T.cables.forEach((c, i) => { const a = by[c[0]], z = by[c[1]]; if (!a || !z) return; const x1 = a.x + NW, y1 = a.y + NH / 2, x2 = z.x, y2 = z.y + NH / 2, m = Math.max(50, (x2 - x1) / 2);
      const d = `M${x1} ${y1} C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`;
      h += `<path class="pa-cable" pathLength="1" style="--c:${i}" d="${d}"/>`;
      if (!quieto()) h += `<circle class="pa-pulso" r="4"><animateMotion dur="${2.6 + (i % 3) * .5}s" begin="${1.6 + i * .3}s" repeatCount="indefinite" path="${d}"/></circle>`; });
    N.forEach((x, i) => { const col = COL[x.tipo] || COL.idea;
      h += `<g class="pa-nodo" style="--c:${x.capa};--col:${col}"><rect x="${x.x}" y="${x.y}" width="${NW}" height="${NH}" rx="10"/><rect class="pa-cab" x="${x.x + 1}" y="${x.y + 1}" width="${NW - 2}" height="10" rx="6"/>` +
        `<text x="${x.x + 16}" y="${x.y + NH / 2 + 6}">${x.t.length > 17 ? x.t.slice(0, 16) + '…' : x.t}</text></g>`; });
    svg.innerHTML = h;
    sl.prepend(svg);
    return () => {};
  }

  /* cronómetro del taller: el anillo se vacía mientras corre el tiempo */
  function reloj(sl, min) {
    const head = sl.querySelector(':scope > header'); if (!head) return null;
    const el = document.createElement('div'); el.className = 'reloj'; el.setAttribute('role', 'timer');
    el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="r-base" cx="32" cy="32" r="27"/><circle class="r-arco" cx="32" cy="32" r="27" pathLength="1"/></svg>` +
      `<span class="r-t">${String(min).padStart(2, '0')}:00</span><button type="button" class="r-go" aria-label="Iniciar cronómetro">Iniciar</button><button type="button" class="r-re" aria-label="Reiniciar cronómetro">Reiniciar</button>`;
    head.appendChild(el);
    const total = min * 60, t = el.querySelector('.r-t'), go = el.querySelector('.r-go'), arco = el.querySelector('.r-arco');
    let quedan = total, id = null, fin = 0;
    const pinta = () => { const m = Math.floor(quedan / 60), s = Math.floor(quedan % 60); t.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; arco.style.strokeDashoffset = 1 - quedan / total; el.classList.toggle('poco', quedan > 0 && quedan <= 60); el.classList.toggle('cero', quedan <= 0); };
    const para = () => { clearInterval(id); id = null; el.classList.remove('corre'); go.textContent = quedan > 0 ? 'Seguir' : 'Listo'; go.setAttribute('aria-label', 'Iniciar cronómetro'); };
    go.addEventListener('click', e => { e.stopPropagation(); if (id) { para(); return; } if (quedan <= 0) return; fin = Date.now() + quedan * 1000; el.classList.add('corre'); go.textContent = 'Pausar'; go.setAttribute('aria-label', 'Pausar cronómetro');
      id = setInterval(() => { quedan = Math.max(0, (fin - Date.now()) / 1000); pinta(); if (quedan <= 0) para(); }, 250); });
    el.querySelector('.r-re').addEventListener('click', e => { e.stopPropagation(); para(); quedan = total; go.textContent = 'Iniciar'; pinta(); });
    pinta();
    return () => clearInterval(id);
  }

  function cablearCiclo(c) {
    const D = JSON.parse(c.dataset.ciclo || '[]'), dice = c.querySelector('.cl-dice'), ns = [...c.querySelectorAll('.cn')];
    ns.forEach((n, i) => n.addEventListener('click', () => { ns.forEach(x => x.classList.toggle('sel', x === n)); if (dice && D[i]) dice.innerHTML = `<b>${n.querySelector('b').textContent}.</b> ${D[i]}`; }));
    if (!c.classList.contains('por-pasos')) c.querySelectorAll('.arco').forEach((a, i) => a.style.setProperty('--c', i));
  }
  function cablearEscala(e) {
    const D = JSON.parse(e.dataset.escala || '[]'), dice = e.querySelector('.es-dice'), ms = [...e.querySelectorAll('.es-m')];
    ms.forEach((m, i) => m.addEventListener('click', () => { ms.forEach(x => x.classList.toggle('sel', x === m)); if (dice && D[i]) dice.innerHTML = `<b>${m.textContent}.</b> ${D[i]}`; }));
    const r = e.querySelector('input[type=range]'), yo = e.querySelector('.es-yo');
    if (r && yo) r.addEventListener('input', () => yo.style.setProperty('--v', r.value));
  }

  /* ---------- al revelar un paso ---------- */
  function alRevelar(el) {
    if (el.matches('.dato')) { const n = el.querySelector('.dn'); if (n) contar(n, 0); }
    if (el.matches('.datos')) el.querySelectorAll('.dato:not([data-paso]) .dn').forEach(n => contar(n, 0));
    if (el.matches('.vs-b') && !el.parentElement.classList.contains('par')) { const a = el.parentElement.querySelector(`.vs-a[data-r="${el.dataset.r}"]`); if (a) a.classList.add('vencido'); }
    if (el.matches('.ln-n')) { const l = el.parentElement, ns = [...l.querySelectorAll('.ln-n')], k = ns.filter(x => x.classList.contains('on')).length; l.style.setProperty('--fill', ns.length > 1 ? (k - 1) / (ns.length - 1) : 1); }
    if (el.matches('.cn')) { const c = el.closest('.ciclo'), i = +el.dataset.i, N = +getComputedStyle(c).getPropertyValue('--n'); if (i > 0) c.querySelector(`.arco[data-a="${i - 1}"]`).classList.add('on'); if (i === N - 1) c.querySelector(`.arco[data-a="${N - 1}"]`).classList.add('on'); }
  }

  return { render, transformar, tras, alRevelar, NUEVOS: ['ciclo', 'escala', 'linea', 'versus', 'iceberg', 'cita', 'dato', 'datos', 'barras', 'tarjetas', 'ilus', 'img'] };
})();
