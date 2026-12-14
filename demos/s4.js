/* Figuras de la semana 4. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */
window.DEMOS.situacional = HG.matriz({
  ejeX: 'menos dirección  →  más dirección', ejeY: 'menos apoyo  →  más apoyo',
  celdas: [
    { t: 'Apoyar', sub: 'mucho apoyo, poca dirección', d: 'La persona sabe hacerlo pero duda o está desmotivada. Escuchas, preguntas y decides con ella. No le expliques lo que ya sabe.' },
    { t: 'Entrenar', sub: 'mucho apoyo, mucha dirección', d: 'Ya sabe algo y se desanimó al ver que era difícil. Sigues diciendo qué y cómo, pero explicas el porqué, pides su opinión y reconoces avances.' },
    { t: 'Delegar', sub: 'poco apoyo, poca dirección', d: 'Sabe y quiere. Acuerdas resultado y fecha, y te quitas del camino. Revisarla de cerca la ofende.' },
    { t: 'Dirigir', sub: 'poco apoyo, mucha dirección', d: 'Es nueva en la tarea y tiene ganas. Necesita instrucciones claras, ejemplos y seguimiento cercano. Preguntarle «¿tú qué opinas?» la angustia.' }],
  casos: [
    { t: 'Analista recién llegado, entusiasmado, que nunca ha hecho una conciliación bancaria.', ok: 3, why: 'Mucho compromiso y poca competencia: necesita el qué, el cómo y revisión frecuente. Por ahora no necesita que lo animen.' },
    { t: 'Coordinadora con ocho años que hace el cierre mensual sola, bien y a tiempo.', ok: 2, why: 'Competencia y compromiso altos. Acuerdas el resultado y la dejas. Tu seguimiento diario sería ruido.' },
    { t: 'Vendedor con tres meses: ya cierra algunas ventas, falla otras y dice que «esto no es para él».', ok: 1, why: 'Algo de competencia y el ánimo abajo. Todavía necesita dirección, y además apoyo: explicarle, escucharlo y mostrarle su avance.' },
    { t: 'Tu mejor ingeniera domina el proyecto, pero duda de presentarlo ella misma ante la junta.', ok: 0, why: 'Sabe de sobra; le falta confianza. No le digas cómo hacerlo: pregúntale, ensaya con ella y respáldala.' }],
  intro: 'Toca un cuadrante para ver a quién le sirve ese estilo. Luego clasifica los cuatro casos.'
});
window.DEMOS.delegacion = HG.pasos({
  pasos: [
    { t: 'Ejecuta', sub: 'yo digo cómo', d: '«Hazlo así.» Sirve para tareas nuevas o de alto riesgo. La persona no decide nada todavía.' },
    { t: 'Investiga', sub: 'yo decido', d: '«Averigua las opciones y me las traes.» Ella reúne la información; la decisión sigue siendo tuya.' },
    { t: 'Propón', sub: 'decidimos', d: '«Tráeme tu recomendación y la conversamos.» Ya pone su criterio sobre la mesa. Aquí se forma el juicio.' },
    { t: 'Avisa', sub: 'tú decides', d: '«Decide y me cuentas qué decidiste.» La decisión es suya; tú te enteras para no quedar por fuera.' },
    { t: 'Es tuyo', sub: 'sin reportar', d: '«Es tu tema.» Solo sabrás de él por los resultados. Reserva este escalón para quien ya lo demostró en el anterior.' }],
  intro: 'Cinco escalones de autoridad. Avanza con «Siguiente» y piensa en qué escalón está tu última delegación.'
});
window.DEMOS.grow = HG.pasos({
  pasos: [
    { t: 'Meta', sub: '¿qué quieres?', d: '«¿Qué quieres lograr con esto? ¿Cómo sabrás que lo lograste?» Sin meta clara, la conversación se vuelve una queja.' },
    { t: 'Realidad', sub: '¿qué pasa hoy?', d: '«¿Qué está pasando? ¿Qué has intentado y qué resultado dio?» Hechos, no juicios. Aquí aparece lo que ya se probó.' },
    { t: 'Opciones', sub: '¿qué podrías hacer?', d: '«¿Qué más podrías hacer? ¿Y si no tuvieras esa restricción?» Pide al menos tres antes de evaluar ninguna.' },
    { t: 'Voluntad', sub: '¿qué harás?', d: '«¿Qué vas a hacer, cuándo, y qué podría impedirlo?» Sin fecha y primer paso, fue solo una charla agradable.' }],
  intro: 'Cuatro pasos, cuatro tipos de pregunta. Avanza con «Siguiente» o toca un paso.'
});

/* Ajedrecista o jardinero: mover cada pieza contra cuidar las condiciones */
window.DEMOS.jardinero = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C;
  let modo = 0, tic = null, k = 0, entregas = 0;
  const cond = [true, false, false];
  const tu = f.caja(30, 150, 170, 90, 'Tú', { tam: 30 });
  const P = [...Array(8)].map((_, i) => [290 + (i % 4) * 150, 70 + Math.floor(i / 4) * 160]);
  const cables = P.map(p => f.flecha(tu, [p[0], p[1] + 45], { puntos: true }));
  const gente = P.map(p => { const c = f.caja(p[0], p[1], 130, 92, '', { tam: 20 }); const bg = f.nodo('rect', { x: p[0] + 14, y: p[1] + 64, width: 102, height: 10, rx: 5, fill: '#2b2b30' }); const bar = f.nodo('rect', { x: p[0] + 14, y: p[1] + 64, width: 102, height: 10, rx: 5, fill: C.teal }); bar.style.transformBox = 'fill-box'; bar.style.transformOrigin = 'left'; bar.style.transition = 'transform .5s ease'; bar.style.transform = 'scaleX(0)'; return { c, bar, v: 0 }; });
  const tx = f.texto(115, 300, '0', { tam: 54, tono: 'amber', peso: 800 }), t2 = f.texto(115, 342, 'entregas', { tam: 19, tono: 'soft' });
  const di = FIG.dice(el), ctl = FIG.controles(el);
  function avanza(g, d) { g.v += d; if (g.v >= 1) { g.v = 0; entregas++; tx.pon(entregas); } g.bar.style.transform = `scaleX(${g.v})`; }
  function paso() {
    if (modo === 0) {
      gente.forEach((g, i) => g.c.tono(i === k ? 'on' : 'off').rotulo(i === k ? 'tu jugada' : 'espera'));
      cables.forEach((c, i) => c.tono(i === k ? 'on' : 'off'));
      avanza(gente[k], .34); k = (k + 1) % gente.length;
    } else {
      const n = cond.filter(Boolean).length, d = [.03, .07, .11, .16][n];
      gente.forEach(g => { g.c.tono(n ? 'ok' : 'base').rotulo('trabaja'); avanza(g, d * (.7 + Math.random() * .6)); });
      cables.forEach(c => c.tono('off'));
      di(n === 3 ? '<b>Jardinero.</b> Todos avanzan a la vez y las entregas se multiplican. Tú no mueves piezas: cuidas la tierra.' : n ? `<b>Jardinero.</b> Con ${n === 1 ? 'una condición' : 'dos condiciones'} cuidadas el equipo avanza solo. Activa las que faltan y mira la diferencia.` : '<b>Sin condiciones.</b> Nadie espera tu jugada, pero sin un para qué ni recursos cada uno crece hacia un lado.', n ? 'ok' : 'bad');
    }
  }
  function pinta(i) { modo = i; entregas = 0; tx.pon(0); gente.forEach(g => { g.v = 0; g.bar.style.transform = 'scaleX(0)'; }); clearInterval(tic); tic = setInterval(paso, 650); if (i === 0) di('<b>Ajedrecista.</b> Cada pieza espera tu jugada. Avanzan de a una, y si te ausentas una tarde, se detiene todo.', 'bad'); paso(); }
  ctl.opciones(['Ajedrecista', 'Jardinero'], pinta);
  ['Un para qué claro', 'Recursos a tiempo', 'Quitar lo que estorba'].forEach((t, i) => ctl.casilla(t, v => { cond[i] = v; }, cond[i]));
  pinta(0);
  return () => clearInterval(tic);
};
