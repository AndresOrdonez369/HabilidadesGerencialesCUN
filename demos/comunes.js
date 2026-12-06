/* Figuras reutilizables del curso. Cada demos/sN.js las configura con sus datos:
   window.DEMOS.nombre = HG.matriz({...})  |  HG.pasos({...})  |  HG.radar({...})  |  HG.zopa({...})  |  HG.red({...})
   Todas devuelven function (el) { ... } que es el contrato que espera el mazo. */
window.DEMOS = window.DEMOS || {};
window.HG = (function () {
  const C = FIG.C;

  /* Matriz 2×2 con casos para clasificar.
     cfg: { ejeX, ejeY, celdas: [arribaIzq, arribaDer, abajoIzq, abajoDer] cada una { t, sub?, d }, centro?: { t, d },
            casos?: [{ t: 'situación', ok: índice de celda (4 = centro), why }], intro } */
  function matriz(cfg) {
    return function (el) {
      const f = FIG.lienzo(el, 900, 440), di = FIG.dice(el);
      const pos = [[96, 24], [492, 24], [96, 206], [492, 206]];
      let caso = -1;
      const cajas = cfg.celdas.map((c, i) => f.caja(pos[i][0], pos[i][1], 380, 166, c.t, { tam: 27, sub: c.sub, clic: () => tocar(i) }));
      if (cfg.centro) cajas.push(f.caja(350, 160, 200, 76, cfg.centro.t, { tam: 23, tono: 'paper', clic: () => tocar(4) }));
      f.texto(484, 418, cfg.ejeX, { tam: 21, tono: 'soft' });
      const ty = f.nodo('text', { x: 40, y: 198, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 600, fill: C.soft, transform: 'rotate(-90 40 198)' }); ty.textContent = cfg.ejeY;
      const todas = () => cfg.celdas.concat(cfg.centro ? [cfg.centro] : []);
      const limpiar = () => cajas.forEach((c, i) => c.tono(i === 4 ? 'paper' : 'base'));
      function tocar(i) {
        limpiar();
        if (caso < 0) { cajas[i].tono('on'); di(`<b>${todas()[i].t}.</b> ${todas()[i].d}`); return; }
        const k = cfg.casos[caso];
        if (i === k.ok) { cajas[i].tono('ok'); di(`<b>Sí: ${todas()[i].t.toLowerCase()}.</b> ${k.why}`, 'ok'); }
        else { cajas[i].tono('bad'); cajas[k.ok].tono('ok'); di(`<b>Mejor: ${todas()[k.ok].t.toLowerCase()}.</b> ${k.why}`, 'bad'); }
      }
      const ctl = FIG.controles(el);
      if (cfg.casos) ctl.opciones(['Explorar'].concat(cfg.casos.map((_, i) => 'Caso ' + (i + 1))), i => {
        caso = i - 1; limpiar();
        di(caso < 0 ? (cfg.intro || 'Toca un cuadrante para ver qué significa.') : `<b>Caso ${i}.</b> ${cfg.casos[caso].t} <b>¿En qué cuadrante cae?</b>`);
      });
      di(cfg.intro || 'Toca un cuadrante para ver qué significa.');
    };
  }

  /* Secuencia de pasos. cfg: { pasos: [{ t, sub?, d }], forma?: 'linea' | 'piramide', intro } (en pirámide el primero es la base) */
  function pasos(cfg) {
    return function (el) {
      const n = cfg.pasos.length, pir = cfg.forma === 'piramide';
      const dos = !pir && n > 5, f1 = dos ? Math.ceil(n / 2) : n;   /* más de cinco pasos: dos filas, para que la letra se lea proyectada */
      const f = FIG.lienzo(el, 900, pir ? 440 : dos ? 350 : 300), di = FIG.dice(el);
      let k = -1;
      /* la letra se ajusta al ancho de la caja: un rótulo largo no se sale */
      const cabe = (txt, w, max) => Math.max(15, Math.min(max, Math.floor((w - 36) / (String(txt).length * .56))));
      const cajas = cfg.pasos.map((p, i) => {
        if (pir) { const h = Math.min(78, 410 / n - 8), w = 840 - i * (340 / Math.max(1, n - 1)); return f.caja(450 - w / 2, 420 - (i + 1) * (h + 8), w, h, p.t, { tam: Math.min(cabe(p.t, w, 25), p.sub ? cabe(p.sub, w, 25) / .72 : 99, p.sub ? h * .36 : h * .5), sub: p.sub, clic: () => ir(i) }); }
        const gap = 26, fila = dos && i >= f1 ? 1 : 0, col = fila ? i - f1 : i, w = (860 - gap * (f1 - 1)) / f1, h = dos ? 130 : 120;
        return f.caja(20 + col * (w + gap), dos ? 24 + fila * 166 : 90, w, h, p.t, { tam: Math.min(cabe(p.t, w, dos ? 30 : 24), p.sub ? cabe(p.sub, w, 30) / .72 : 99), sub: p.sub, clic: () => ir(i) });
      });
      if (!pir) cajas.slice(1).forEach((c, i) => { if (!dos || i + 1 !== f1) f.flecha(cajas[i], c); });
      function ir(i) {
        k = i; cajas.forEach((c, j) => c.tono(j < k ? 'ok' : j === k ? 'on' : 'base'));
        di(`<b>${k + 1}. ${cfg.pasos[k].t}.</b> ${cfg.pasos[k].d}`);
      }
      const ctl = FIG.controles(el);
      ctl.boton('Siguiente', () => ir((k + 1) % n));
      ctl.boton('Reiniciar', () => { k = -1; cajas.forEach(c => c.tono('base')); di(cfg.intro || 'Avanza con «Siguiente» o toca un paso.'); }, true);
      di(cfg.intro || 'Avanza con «Siguiente» o toca un paso.');
    };
  }

  /* Radar de autoevaluación con deslizadores de 1 a 5. cfg: { ejes: ['..'], consejo: ['si este es tu punto bajo...'], intro } */
  function radar(cfg) {
    return function (el) {
      const n = cfg.ejes.length, f = FIG.lienzo(el, 900, 430), cx = 450, cy = 215, R = 150, v = cfg.ejes.map(() => 3);
      const pt = (i, r) => [cx + Math.sin(i / n * Math.PI * 2) * r, cy - Math.cos(i / n * Math.PI * 2) * r];
      for (let r = 1; r <= 5; r++) f.nodo('polygon', { points: cfg.ejes.map((_, i) => pt(i, R * r / 5).join(',')).join(' '), fill: 'none', stroke: C.edge, 'stroke-width': 1.5 });
      cfg.ejes.forEach((e, i) => { const p = pt(i, R), q = pt(i, R + 34); f.nodo('line', { x1: cx, y1: cy, x2: p[0], y2: p[1], stroke: C.edge, 'stroke-width': 1.5 }); f.texto(q[0], q[1], e, { tam: 21, tono: 'text', ancla: Math.abs(q[0] - cx) < 20 ? 'middle' : q[0] > cx ? 'start' : 'end' }); });
      const pol = f.nodo('polygon', { fill: 'rgba(226,165,74,.28)', stroke: C.amber, 'stroke-width': 3, 'stroke-linejoin': 'round' });
      const di = FIG.dice(el), ctl = FIG.controles(el);
      function pinta() {
        pol.setAttribute('points', v.map((x, i) => pt(i, R * x / 5).join(',')).join(' '));
        const min = Math.min(...v), max = Math.max(...v), i = v.indexOf(min);
        di(max === min ? (cfg.intro || 'Mueve cada deslizador de 1 (rara vez) a 5 (casi siempre). Sé honesto: nadie más lo ve.') : `<b>Tu punto más bajo: ${cfg.ejes[i].toLowerCase()}.</b> ${cfg.consejo[i]}`);
      }
      cfg.ejes.forEach((e, i) => ctl.deslizador(e, 1, 5, 3, 1, x => { v[i] = x; pinta(); }));
      pinta();
    };
  }

  /* Zona de posible acuerdo. cfg: { unidad: 'millones', min, max, vendedor, comprador, a: 'Proveedor', b: 'Cliente' } */
  function zopa(cfg) {
    return function (el) {
      const f = FIG.lienzo(el, 900, 300), X = x => 60 + (x - cfg.min) / (cfg.max - cfg.min) * 780;
      let ve = cfg.vendedor, co = cfg.comprador;
      f.nodo('rect', { x: 60, y: 136, width: 780, height: 14, rx: 7, fill: C.cobalt });
      const zona = f.nodo('rect', { y: 118, height: 50, rx: 8 });
      const mv = f.nodo('line', { y1: 70, y2: 196, stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }), mc = f.nodo('line', { y1: 70, y2: 196, stroke: C.slate, 'stroke-width': 5, 'stroke-linecap': 'round' });
      const tv = f.texto(0, 46, '', { tam: 20, color: C.teal }), tc = f.texto(0, 222, '', { tam: 20, color: C.slate }), tz = f.texto(450, 268, '', { tam: 24, tono: 'text' });
      f.texto(60, 180, cfg.min, { tam: 17, tono: 'grey' }); f.texto(840, 180, cfg.max, { tam: 17, tono: 'grey' });
      const di = FIG.dice(el), ctl = FIG.controles(el);
      function pinta() {
        [mv, tv.t].forEach((e, i) => i ? e.setAttribute('x', X(ve)) : (e.setAttribute('x1', X(ve)), e.setAttribute('x2', X(ve))));
        [mc, tc.t].forEach((e, i) => i ? e.setAttribute('x', X(co)) : (e.setAttribute('x1', X(co)), e.setAttribute('x2', X(co))));
        tv.pon(`${cfg.a}: no baja de ${ve}`); tc.pon(`${cfg.b}: no sube de ${co}`);
        const hay = co >= ve;
        zona.setAttribute('x', X(Math.min(ve, co))); zona.setAttribute('width', Math.abs(X(co) - X(ve))); zona.setAttribute('fill', hay ? 'rgba(102,187,135,.45)' : 'rgba(224,112,106,.35)');
        tz.pon(hay ? `Zona de acuerdo: de ${ve} a ${co} ${cfg.unidad}` : `Sin zona de acuerdo: faltan ${ve - co} ${cfg.unidad}`);
        di(hay ? `Cualquier cifra entre <b>${ve} y ${co}</b> deja a ambos mejor que sin acuerdo. Dónde cae dentro de la zona depende de quién conoce mejor el límite del otro y quién tiene mejor alternativa.` : 'Ningún precio sirve a los dos. O alguien mejora su alternativa, o se agregan otras variables a la mesa (plazo, volumen, servicio), o lo sensato es <b>no cerrar</b>.', hay ? 'ok' : 'bad');
      }
      ctl.deslizador(`Mínimo de ${cfg.a.toLowerCase()}`, cfg.min, cfg.max, ve, 1, x => { ve = x; pinta(); });
      ctl.deslizador(`Máximo de ${cfg.b.toLowerCase()}`, cfg.min, cfg.max, co, 1, x => { co = x; pinta(); });
      pinta();
    };
  }

  /* Canales de comunicación según el tamaño del equipo: n(n-1)/2 */
  function red(cfg) {
    cfg = cfg || {};
    return function (el) {
      const f = FIG.lienzo(el, 900, 400), g = f.nodo('g', {}), tx = f.texto(690, 190, '', { tam: 76, tono: 'amber', peso: 800 }), t2 = f.texto(690, 252, 'canales de comunicación', { tam: 22 });
      const di = FIG.dice(el), ctl = FIG.controles(el);
      function pinta(n) {
        while (g.firstChild) g.removeChild(g.firstChild);
        const P = [...Array(n)].map((_, i) => [250 + Math.sin(i / n * Math.PI * 2) * 160, 200 - Math.cos(i / n * Math.PI * 2) * 160]);
        P.forEach((a, i) => P.slice(i + 1).forEach(b => f.nodo('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: n > 9 ? C.rose : C.slate, 'stroke-width': 1.6, opacity: .7 }, g)));
        P.forEach(a => f.nodo('circle', { cx: a[0], cy: a[1], r: 13, fill: C.amber }, g));
        const c = n * (n - 1) / 2; tx.pon(c); t2.pon(`canales entre ${n} personas`);
        di(n <= 5 ? `Con ${n} personas todos pueden hablar con todos sin que nadie lo organice.` : n <= 9 ? `Ya son <b>${c} conversaciones posibles</b>. Empiezan a hacer falta acuerdos: quién decide qué y dónde queda escrito.` : `<b>${c} canales.</b> Nadie puede estar al tanto de todo. O se parte en equipos pequeños con interfaces claras, o la coordinación se come el trabajo.`, n > 9 ? 'bad' : '');
      }
      ctl.deslizador('Personas en el equipo', 2, 15, cfg.inicial || 4, 1, pinta);
      pinta(cfg.inicial || 4);
    };
  }

  return { matriz, pasos, radar, zopa, red };
})();
