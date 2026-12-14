/* Figuras de la semana 7. Las genéricas (matriz, pasos, radar, zopa...) viven en demos/comunes.js */
window.DEMOS.harvard = HG.pasos({
  pasos: [
    { t: 'Personas', sub: 'aparte del problema', d: '<b>Separa a las personas del problema.</b> El proveedor no es tu enemigo: el alza es el problema que los dos tienen sobre la mesa. Se cuida la relación y se discute el asunto.' },
    { t: 'Intereses', sub: 'no posiciones', d: '<b>Pregunta para qué.</b> «¿Qué hay detrás del 15 %?» Tal vez subieron los repuestos, o tú le pagas a 60 días y él necesita caja.' },
    { t: 'Opciones', sub: 'de beneficio mutuo', d: '<b>Inventa antes de decidir.</b> Pago a 15 días, contrato a dos años, más sedes, alza escalonada. Primero se generan muchas; después se eligen.' },
    { t: 'Criterios', sub: 'objetivos', d: '<b>Que decida un dato y no la terquedad.</b> El IPC, un índice de costos del sector, tres cotizaciones de mercado. Nadie cede ante el otro: los dos ceden ante el criterio.' }],
  intro: 'Cuatro principios aplicados al proveedor que sube el 15 %. Avanza con «Siguiente».'
});
window.DEMOS.zopa = HG.zopa({ unidad: 'millones', min: 60, max: 140, vendedor: 90, comprador: 110, a: 'Proveedor', b: 'Cliente' });
window.DEMOS.mediacion = HG.pasos({
  pasos: [
    { t: 'Por separado', sub: 'oír a cada uno', d: 'Hablas con cada persona a solas. Preguntas qué pasó, qué necesita y qué estaría dispuesta a hacer. No opinas ni llevas recados.' },
    { t: 'Reglas', sub: 'antes de empezar', d: 'Ya juntos, acuerdas el marco: se habla por turnos, de hechos y no de cómo es el otro, y lo dicho queda en la sala.' },
    { t: 'Versiones', sub: 'uno a la vez', d: 'Cada uno cuenta su versión sin interrupciones. Tú resumes en voz alta lo que oíste hasta que cada quien diga «sí, eso es».' },
    { t: 'Intereses', sub: 'qué necesita cada uno', d: 'Pasas de «quién tuvo la culpa» a «qué necesitas de aquí en adelante». Buscas lo que tienen en común, que casi siempre existe.' },
    { t: 'Acuerdo', sub: 'de ellos, escrito', d: 'Ellos proponen; tú preguntas si es concreto y verificable. Queda por escrito: quién hace qué, desde cuándo, y una fecha para revisar cómo va.' }],
  intro: 'Cinco pasos para mediar entre dos colaboradores. Avanza con «Siguiente» o toca un paso.'
});

/* La naranja: partir por la mitad contra preguntar para qué */
window.DEMOS.naranja = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, id = 'nj' + Math.random().toString(36).slice(2, 7);
  const A = f.caja(30, 24, 220, 96, 'Hermana 1', { tam: 26, sub: 'quiere la naranja' }), B = f.caja(650, 24, 220, 96, 'Hermana 2', { tam: 26, sub: 'quiere la naranja' });
  const defs = f.nodo('defs', {});
  defs.innerHTML = `<clipPath id="${id}i"><rect x="350" y="70" width="100" height="250"/></clipPath><clipPath id="${id}d"><rect x="450" y="70" width="100" height="250"/></clipPath>`;
  const fruta = (g) => { f.nodo('circle', { cx: 450, cy: 195, r: 78, fill: '#c9741f' }, g); f.nodo('circle', { cx: 450, cy: 195, r: 64, fill: C.amber }, g); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.nodo('line', { x1: 450, y1: 195, x2: 450 + Math.cos(a) * 60, y2: 195 + Math.sin(a) * 60, stroke: '#f3c983', 'stroke-width': 2, opacity: .7 }, g); } };
  const mk = clip => { const g = f.nodo('g', clip ? { 'clip-path': `url(#${clip})` } : {}); fruta(g); g.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1), opacity .4s'; return g; };
  const entera = mk(), mitI = mk(id + 'i'), mitD = mk(id + 'd');
  const pulpa = f.nodo('g', {}), cascara = f.nodo('circle', { cx: 450, cy: 195, r: 71, fill: 'none', stroke: '#c9741f', 'stroke-width': 14 });
  f.nodo('circle', { cx: 450, cy: 195, r: 64, fill: C.amber }, pulpa); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; f.nodo('line', { x1: 450, y1: 195, x2: 450 + Math.cos(a) * 60, y2: 195 + Math.sin(a) * 60, stroke: '#f3c983', 'stroke-width': 2, opacity: .7 }, pulpa); }
  [pulpa, cascara].forEach(g => { g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center'; g.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1), opacity .4s'; });
  const barra = (x) => { f.nodo('rect', { x, y: 140, width: 220, height: 16, rx: 8, fill: '#2b2b30' }); const r = f.nodo('rect', { x, y: 140, width: 220, height: 16, rx: 8, fill: C.amber }); r.style.transformBox = 'fill-box'; r.style.transformOrigin = 'left'; r.style.transition = 'transform .9s .3s cubic-bezier(.16,1,.3,1), fill .3s'; r.style.transform = 'scaleX(0)'; return r; };
  const bA = barra(30), bB = barra(650);
  const lA = f.texto(140, 182, '', { tam: 19, tono: 'soft' }), lB = f.texto(760, 182, '', { tam: 19, tono: 'soft' });
  const di = FIG.dice(el);
  const ver = (g, v) => { g.style.opacity = v ? 1 : 0; };
  function pinta(i) {
    [entera, mitI, mitD, pulpa, cascara].forEach(g => { g.style.transform = 'none'; ver(g, 0); });
    if (i === 0) {
      ver(entera, 1); A.sub('quiere la naranja').tono('base'); B.sub('quiere la naranja').tono('base');
      bA.style.transform = bB.style.transform = 'scaleX(0)'; lA.pon(''); lB.pon('');
      di('Las dos dicen lo mismo: <b>«quiero la naranja».</b> Esa es su posición. ¿Cómo la repartirías?');
    } else if (i === 1) {
      ver(mitI, 1); ver(mitD, 1); mitI.style.transform = 'translate(-290px, 110px)'; mitD.style.transform = 'translate(290px, 110px)';
      A.sub('usa el jugo de su mitad').tono('base'); B.sub('usa la cáscara de su mitad').tono('base');
      [bA, bB].forEach(b => { b.style.transform = 'scaleX(.5)'; b.setAttribute('fill', C.rose); }); lA.pon('obtiene 50 % del jugo'); lB.pon('obtiene 50 % de la cáscara');
      di('<b>Por la mitad.</b> Parece justo y nadie se queja. Pero una botó la cáscara y la otra botó el jugo: las dos se quedaron con la mitad de lo que podían tener.', 'bad');
    } else {
      ver(pulpa, 1); ver(cascara, 1); pulpa.style.transform = 'translate(-310px, 110px) scale(.8)'; cascara.style.transform = 'translate(310px, 110px) scale(.8)';
      A.sub('para qué: hacer jugo').tono('ok'); B.sub('para qué: la cáscara del pastel').tono('ok');
      [bA, bB].forEach(b => { b.style.transform = 'scaleX(1)'; b.setAttribute('fill', C.green); }); lA.pon('obtiene 100 % del jugo'); lB.pon('obtiene 100 % de la cáscara');
      di('<b>Preguntaron «¿para qué la quieres?».</b> Detrás de la misma posición había intereses distintos. La misma naranja alcanza entera para las dos.', 'ok');
    }
  }
  FIG.controles(el).opciones(['La naranja', 'Partir por la mitad', 'Preguntar «¿para qué?»'], pinta);
  pinta(0);
  return () => {};
};
