/* Figuras de la semana 5. Las genéricas (matriz, pasos, radar, red...) viven en demos/comunes.js */
window.DEMOS.tuckman = HG.pasos({
  pasos: [
    { t: 'Formación', sub: 'nos conocemos', d: 'Todos son corteses y nadie sabe bien qué se espera. El líder dirige: aclara propósito, roles y primeras metas.' },
    { t: 'Conflicto', sub: 'chocamos', d: 'Aparecen los choques por roles, ritmos y formas de trabajar. Es normal. El líder no los tapa: los pone sobre la mesa y ayuda a conversarlos.' },
    { t: 'Normas', sub: 'acordamos', d: 'El equipo define cómo decide, cómo discrepa y cómo se avisa. El líder facilita y deja que los acuerdos sean del equipo.' },
    { t: 'Desempeño', sub: 'rendimos', d: 'El equipo se regula solo y resuelve sin escalar. El líder delega, quita obstáculos y cuida que no se duerma en lo que ya funciona.' }],
  intro: 'Cuatro etapas. Avanza con «Siguiente» y fíjate en qué le toca hacer al líder en cada una.'
});
window.DEMOS.lencioni = HG.pasos({
  forma: 'piramide',
  pasos: [
    { t: 'Ausencia de confianza', sub: 'nadie muestra sus dudas ni sus errores', d: 'La base. Si no puedo decir «no sé» o «me equivoqué» sin que me cueste, me protejo. Se construye cuando el líder lo hace primero.' },
    { t: 'Temor al conflicto', sub: 'armonía artificial', d: 'Sin confianza, nadie discute las ideas de frente. Las reuniones son tranquilas y las discusiones reales ocurren en el pasillo.' },
    { t: 'Falta de compromiso', sub: 'sí en la reunión, no en la práctica', d: 'Quien no pudo opinar no se compromete. Hay acuerdos aparentes y decisiones que se vuelven a discutir cada semana.' },
    { t: 'Evitar rendir cuentas', sub: 'nadie exige a nadie', d: 'Si nunca me comprometí de verdad, no me siento con derecho a reclamarle a un compañero. Todo reclamo termina subiendo al jefe.' },
    { t: 'Sin resultados', d: 'Cada quien cuida su meta, su área o su imagen por encima del resultado común. Es lo que se ve, y es consecuencia de todo lo de abajo.' }],
  intro: 'Empieza por la base con «Siguiente». Cada piso existe porque falla el de abajo.'
});
window.DEMOS.zonas = HG.matriz({
  ejeX: 'menos exigencia  →  más exigencia', ejeY: 'menos seguridad  →  más seguridad',
  celdas: [
    { t: 'Zona de confort', sub: 'segura, poco exigente', d: 'La gente se lleva bien y dice lo que piensa, pero nadie se estira. Es agradable y no aprende.' },
    { t: 'Zona de aprendizaje', sub: 'segura y exigente', d: 'Metas altas y permiso para decir la verdad. Los errores se cuentan pronto y se corrigen. Aquí rinden los equipos.' },
    { t: 'Zona de apatía', sub: 'ni segura ni exigente', d: 'Cada quien cumple el mínimo y cuida su puesto. Nadie arriesga porque no hay nada que ganar.' },
    { t: 'Zona de ansiedad', sub: 'exigente y sin seguridad', d: 'Metas altas y miedo a hablar. La gente esconde los problemas hasta que explotan. Parece rendimiento, hasta el primer error grave.' }],
  casos: [
    { t: 'En el área comercial la meta sube cada mes y quien reporta que no va a cumplir recibe un regaño público.', ok: 3, why: 'Exigencia alta sin seguridad: las malas noticias se esconden y el jefe se entera cuando ya no hay nada que hacer.' },
    { t: 'En el comité todos se aprecian, las reuniones son amenas y hace un año nadie cuestiona una meta.', ok: 0, why: 'Hay seguridad pero no exigencia. No falta amabilidad: falta un reto que obligue a discutir en serio.' },
    { t: 'En la planta, cualquier operario puede detener la línea si ve un defecto, y la meta de calidad es la más alta del grupo.', ok: 1, why: 'Estándar alto y permiso real para hablar. Las dos cosas juntas hacen que el problema se vea cuando todavía es barato.' }],
  intro: 'Cuatro zonas según cuánto se exige y cuánto se puede decir. Toca una, y luego clasifica los tres casos.'
});
window.DEMOS.canales = HG.red({ inicial: 5 });

/* Parada en pits: el mismo trabajo, uno por uno, todos sin ensayo o con roles ensayados */
window.DEMOS.pits = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C;
  const filas = ['Gato delantero', 'Gato trasero', 'Rueda del. izq.', 'Rueda del. der.', 'Rueda tras. izq.', 'Rueda tras. der.'];
  const E = [
    { t: 20.0, k: 'bad', d: '<b>Uno por uno.</b> Cada quien espera a que el anterior termine. Nadie se estorba, pero el carro pierde veinte segundos.', s: [[[0, 2]], [[2, 4]], [[4, 8]], [[8, 12]], [[12, 16]], [[16, 20]]] },
    { t: 9.1, k: 'bad', d: '<b>Todos a la vez, sin ensayo.</b> Son buenos y están juntos, pero se esperan y se cruzan: lo rojo es tiempo perdido mirando qué hace el otro.', s: [[[0, 1.4]], [[0, .6, 'w'], [.6, 2.2]], [[1.4, 2.2, 'w'], [2.2, 5.1]], [[2.2, 3.9, 'w'], [3.9, 6.8]], [[2.2, 4.5, 'w'], [4.5, 7.3]], [[2.2, 5.6, 'w'], [5.6, 9.1]]] },
    { t: 2.0, k: 'ok', d: '<b>Roles ensayados.</b> Cada uno sabe su parte y su orden, y confía en que el otro hará la suya. Nadie mira al lado: dos segundos.', s: [[[0, .45]], [[0, .5]], [[.5, 1.85]], [[.5, 1.8]], [[.5, 1.9]], [[.5, 1.95]]] }];
  const X0 = 210, XW = 640, MAX = 20, X = t => X0 + t / MAX * XW, Y = i => 44 + i * 46;
  filas.forEach((t, i) => { f.texto(194, Y(i) + 15, t, { tam: 18, ancla: 'end', tono: 'soft' }); f.nodo('rect', { x: X0, y: Y(i), width: XW, height: 30, rx: 6, fill: 'rgba(255,255,255,.03)' }); });
  [0, 5, 10, 15, 20].forEach(t => { f.linea(X(t), 36, X(t), 324, { color: 'rgba(255,255,255,.08)' }); f.texto(X(t), 342, t + ' s', { tam: 16, tono: 'grey' }); });
  const capa = f.nodo('g', {}), cab = f.nodo('line', { y1: 30, y2: 326, stroke: C.amber, 'stroke-width': 3 }), reloj = f.texto(850, 378, '', { tam: 30, tono: 'amber', peso: 800, ancla: 'end' });
  const di = FIG.dice(el);
  let raf = 0;
  function correr(i) {
    cancelAnimationFrame(raf); while (capa.firstChild) capa.removeChild(capa.firstChild);
    const e = E[i], barras = [];
    e.s.forEach((segs, r) => segs.forEach(s => barras.push({ a: s[0], b: s[1], w: s[2] === 'w', el: f.nodo('rect', { x: X(s[0]), y: Y(r) + 3, width: 0, height: 24, rx: 5, fill: s[2] === 'w' ? 'rgba(224,112,106,.55)' : (i === 2 ? C.green : C.slate) }, capa) })));
    di('Corre el cronómetro...');
    const dur = 900 + e.t / MAX * 2200, t0 = performance.now();
    const cuadro = now => {
      const t = Math.min(1, (now - t0) / dur) * e.t;
      barras.forEach(b => b.el.setAttribute('width', Math.max(0, X(Math.min(t, b.b)) - X(b.a)) * (t > b.a ? 1 : 0)));
      cab.setAttribute('x1', X(t)); cab.setAttribute('x2', X(t)); reloj.pon(t.toFixed(1).replace('.', ',') + ' s');
      if (t < e.t) raf = requestAnimationFrame(cuadro); else di(e.d, e.k);
    };
    raf = requestAnimationFrame(cuadro);
  }
  FIG.controles(el).opciones(['Uno por uno', 'Todos, sin ensayo', 'Roles ensayados'], correr);
  correr(0);
  return () => cancelAnimationFrame(raf);
};

/* Ilustraciones de la clase 5 (bloque {ilus: 'nombre'}) */
window.ILUS = window.ILUS || {};
/* Aristóteles: tres amistades. Dos lazos se sueltan, uno aguanta */
window.ILUS.philia = '<svg viewBox="0 0 800 520">' +
  '<g class="sube" style="--d:.2s"><circle class="m" cx="230" cy="110" r="30"/><circle class="m" cx="570" cy="110" r="30"/>' +
  '<path class="m pu" d="M260 110h96M444 110h96"/><path class="m fi" d="M356 110l14-12M444 110l-14 12"/><text class="tm tc" x="400" y="74">por utilidad</text></g>' +
  '<g class="sube" style="--d:.9s"><circle class="s" cx="230" cy="250" r="30"/><circle class="s" cx="570" cy="250" r="30"/>' +
  '<path class="s pu" d="M260 250h112M428 250h112"/><path class="s fi" d="M372 250l12-12M428 250l-12 12"/><text class="tm tc" x="400" y="214">por placer</text></g>' +
  '<circle class="a sa late" cx="230" cy="390" r="34"/><circle class="a sa late" cx="570" cy="390" r="34"/>' +
  '<path class="a gr traza" pathLength="1" style="--d:1.6s" d="M264 390h272"/>' +
  '<path class="a traza" pathLength="1" style="--d:2.1s" d="M264 378q136-34 272 0M264 402q136 34 272 0"/>' +
  '<circle class="a fa late" cx="400" cy="390" r="9"/><text class="ta tc tg" x="400" y="342">por virtud</text>' +
  '<text class="ta tc" x="400" y="478">solo esta dura</text></svg>';
/* Wittgenstein: la misma palabra con dos usos, y luego un solo uso a la vista */
window.ILUS.burbujas = '<svg viewBox="0 0 800 520">' +
  '<g class="flota"><path class="r traza" pathLength="1" d="M110 50h200a20 20 0 0 1 20 20v70a20 20 0 0 1-20 20H190l-30 30v-30h-50a20 20 0 0 1-20-20V70a20 20 0 0 1 20-20z"/>' +
  '<text class="tm tc" x="210" y="113">«terminado»</text></g>' +
  '<g class="flota" style="--d:.6s"><path class="t traza" pathLength="1" style="--d:.5s" d="M490 50h200a20 20 0 0 1 20 20v70a20 20 0 0 1-20 20h-50v30l-30-30H490a20 20 0 0 1-20-20V70a20 20 0 0 1 20-20z"/>' +
  '<text class="tm tc" x="590" y="113">«terminado»</text></g>' +
  '<path class="m pu" d="M346 105h34M420 105h34"/><path class="r" d="M388 93l24 24M412 93l-24 24"/>' +
  '<text class="tm tc" x="200" y="236">ya lo envié</text><text class="tm tc" x="596" y="236">aprobado y entregado</text>' +
  '<path class="m fi sube" style="--d:1.1s" d="M400 258v36M388 284l12 14 12-14"/>' +
  '<path class="a gr sa traza" pathLength="1" style="--d:1.5s" d="M220 320h360a20 20 0 0 1 20 20v76a20 20 0 0 1-20 20H220a20 20 0 0 1-20-20v-76a20 20 0 0 1 20-20z"/>' +
  '<text class="ta tc tg" x="400" y="370">«terminado»</text><text class="tm tc" x="400" y="412">aprobado, entregado, escrito</text>' +
  '<circle class="r sr late" cx="118" cy="378" r="26"/><circle class="t st late" cx="682" cy="378" r="26"/>' +
  '<path class="a traza" pathLength="1" style="--d:2.1s" d="M144 378h56M600 378h56"/>' +
  '<text class="ta tc" x="400" y="490">un solo uso, a la vista de todos</text></svg>';
/* Kind of Blue: seis músicos, un marco mínimo y un pulso común */
window.ILUS.sexteto = '<svg viewBox="0 0 800 520">' +
  '<circle class="a fi pu gira" cx="400" cy="244" r="96"/>' +
  '<path class="t fi pu traza" pathLength="1" style="--d:1.6s" d="M400 94L530 169L530 319L400 394L270 319L270 169z"/>' +
  '<path class="a fi traza" pathLength="1" style="--d:.3s" d="M400 188V120M448 216l59-34M448 272l59 34M400 300v68M352 272l-59 34M352 216l-59-34"/>' +
  '<circle class="a sa late" cx="400" cy="244" r="56"/><text class="ta tc" x="400" y="252">el marco</text>' +
  '<circle class="t st late" cx="400" cy="94" r="26"/><circle class="t st late" cx="530" cy="169" r="26"/><circle class="t st late" cx="530" cy="319" r="26"/>' +
  '<circle class="t st late" cx="400" cy="394" r="26"/><circle class="t st late" cx="270" cy="319" r="26"/><circle class="t st late" cx="270" cy="169" r="26"/>' +
  '<text class="tm tc" x="400" y="50">trompeta</text><text class="tm tc" x="634" y="176">saxo alto</text><text class="tm tc" x="640" y="326">saxo tenor</text>' +
  '<text class="tm tc" x="400" y="448">contrabajo</text><text class="tm tc" x="176" y="326">batería</text><text class="tm tc" x="184" y="176">piano</text>' +
  '<path class="a corre" d="M-20 492q50-16 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0 100 0"/></svg>';
