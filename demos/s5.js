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
