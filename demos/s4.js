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

/* Asertividad por empatía: dos ejes independientes */
window.DEMOS.asertividad = HG.matriz({
  ejeX: 'menos asertividad  →  más asertividad', ejeY: 'menos empatía  →  más empatía',
  celdas: [
    { t: 'Paternalista', sub: 'acompaña, pero no dice', d: 'Cuida tanto a la persona que le esconde lo que necesita oír. Ella se entera tarde y por otro lado. Eso también daña.' },
    { t: 'Directivo efectivo', sub: 'dice lo difícil y cuida el vínculo', d: 'Nombra el hecho, dice qué espera y se queda a escuchar. La persona sale sabiendo dónde está parada y que cuenta contigo.' },
    { t: 'Ausente', sub: 'ni dice ni acompaña', d: 'Evita la conversación y a la persona. El problema crece solo y el equipo concluye que a nadie le importa.' },
    { t: 'Autoritario', sub: 'dice, y deja daño detrás', d: 'El mensaje es correcto y la forma lo arruina. La persona recuerda el tono y olvida el contenido.' }],
  casos: [
    { t: 'Una analista lleva tres entregas con errores. Su jefe las corrige de noche «para no desanimarla» y no le dice nada.', ok: 0, why: 'Hay cuidado y falta el mensaje. Al protegerla de la conversación, decidió por ella que no podía con la verdad.' },
    { t: 'En plena reunión: «Esto está mal hecho, como siempre. Lo quiero corregido mañana».', ok: 3, why: 'Dice lo que hay que decir, pero en público y con un «como siempre» que ataca a la persona, no al trabajo.' },
    { t: '«En las últimas tres entregas hubo errores de cálculo. Necesito que eso cambie. ¿Qué está pasando y qué necesitas?»', ok: 1, why: 'Hecho concreto, expectativa clara y una pregunta genuina. Dice lo difícil sin romper el vínculo.' },
    { t: 'El jefe sabe del roce entre dos coordinadores hace meses. Cancela los uno a uno y espera que «se arreglen solos».', ok: 2, why: 'Ni mensaje ni presencia. El silencio del jefe también es una decisión, y el equipo la lee.' }],
  intro: 'Toca un cuadrante para ver qué deja en la otra persona. Luego clasifica los cuatro casos.'
});

/* Ilustraciones de la clase 4 (bloque {ilus: 'nombre'}) */
window.ILUS = window.ILUS || {};
/* Arendt: el poder existe mientras el grupo permanece unido; disperso, solo queda la fuerza */
window.ILUS.circulo = '<svg viewBox="0 0 800 520">' +
  '<circle class="a gr traza" pathLength="1" cx="260" cy="240" r="130"/>' +
  '<circle class="t fi pu gira" cx="260" cy="240" r="92"/>' +
  '<circle class="a sa late" cx="260" cy="240" r="56"/><text class="ta tc tg" x="260" y="250">poder</text>' +
  '<circle class="fa" cx="390" cy="240" r="12"/><circle class="fa" cx="365" cy="316" r="12"/><circle class="fa" cx="300" cy="364" r="12"/><circle class="fa" cx="220" cy="364" r="12"/><circle class="fa" cx="155" cy="316" r="12"/>' +
  '<circle class="fa" cx="130" cy="240" r="12"/><circle class="fa" cx="155" cy="164" r="12"/><circle class="fa" cx="220" cy="116" r="12"/><circle class="fa" cx="300" cy="116" r="12"/><circle class="fa" cx="365" cy="164" r="12"/>' +
  '<path class="m pu" d="M420 240h46M456 230l12 10-12 10"/>' +
  '<circle class="r sr" cx="620" cy="240" r="30"/>' +
  '<path class="r traza" pathLength="1" style="--d:1.2s" d="M620 196v-24M658 218l20-12M658 262l20 12M620 284v24M582 262l-20 12M582 218l-20-12"/>' +
  '<circle class="fm flota" cx="520" cy="136" r="11"/><circle class="fm flota" style="--d:.6s" cx="650" cy="100" r="11"/><circle class="fm flota" style="--d:1.2s" cx="736" cy="170" r="11"/><circle class="fm flota" style="--d:1.8s" cx="752" cy="300" r="11"/>' +
  '<circle class="fm flota" style="--d:2.4s" cx="690" cy="384" r="11"/><circle class="fm flota" style="--d:3s" cx="560" cy="392" r="11"/><circle class="fm flota" style="--d:3.6s" cx="500" cy="316" r="11"/>' +
  '<text class="ta tc" x="260" y="462">unidos: hay poder</text><text class="tm tc" x="620" y="462">dispersos: queda la fuerza</text></svg>';
/* Talgam: cuatro podios, la misma partitura */
window.ILUS.podios = '<svg viewBox="0 0 800 520">' +
  '<path class="m fi" d="M110 70h580M110 84h580M110 98h580"/><text class="tm tc" x="400" y="52">la misma partitura</text>' +
  '<path class="gr" d="M75 400h110v36H75zM255 400h110v36H255zM435 400h110v36H435z"/><path class="m gr pu" d="M615 400h110v36H615z"/>' +
  '<circle class="a" cx="130" cy="230" r="22"/><path class="a traza" pathLength="1" d="M130 252v88l-18 60M130 340l18 60"/>' +
  '<path class="a traza" pathLength="1" style="--d:.5s" d="M130 276q-40-10-56-52M130 276q40-10 56-52l20-42"/>' +
  '<g class="flota"><circle class="fa" cx="84" cy="176" r="8"/><path class="a fi" d="M92 176v-34"/><circle class="fa" cx="168" cy="158" r="8"/><path class="a fi" d="M176 158v-34"/></g>' +
  '<circle class="s" cx="310" cy="230" r="22"/><path class="s traza" pathLength="1" style="--d:.9s" d="M310 252v88l-18 60M310 340l18 60"/>' +
  '<path class="s traza" pathLength="1" style="--d:1.3s" d="M310 276l-40 22 20 26M310 276l56-20 42-16"/>' +
  '<path class="s fi" d="M270 150h80M270 166h80M270 182h80"/>' +
  '<circle class="t" cx="490" cy="230" r="22"/><path class="t fi" d="M478 228q5 5 10 0M492 228q5 5 10 0"/><path class="t traza" pathLength="1" style="--d:1.7s" d="M490 252v88l-18 60M490 340l18 60"/>' +
  '<path class="t traza" pathLength="1" style="--d:2.1s" d="M490 276q-30 22-50 10M490 276q30 22 50 10l24-20"/>' +
  '<path class="t corre" d="M440 170q25-22 50 0t50 0"/>' +
  '<g class="gira"><circle class="ft" cx="670" cy="190" r="10"/><circle class="ft" cx="722" cy="220" r="10"/><circle class="ft" cx="722" cy="280" r="10"/><circle class="ft" cx="670" cy="310" r="10"/><circle class="ft" cx="618" cy="280" r="10"/><circle class="ft" cx="618" cy="220" r="10"/></g>' +
  '<circle class="t fi pu" cx="670" cy="250" r="60"/>' +
  '<text class="tc" x="130" y="474">Kleiber</text><text class="tc" x="310" y="474">Muti</text><text class="tc" x="490" y="474">Karajan</text><text class="tc" x="670" y="474">Orpheus</text>' +
  '<text class="ta tc" x="130" y="504">invita</text><text class="tm tc" x="310" y="504">ordena</text><text class="tt tc" x="490" y="504">hace escuchar</text><text class="tt tc" x="670" y="504">sin director</text></svg>';
/* Lao Tse: el jardín que crece cuando el jardinero no está */
window.ILUS.jardin = '<svg viewBox="0 0 800 520">' +
  '<circle class="a sa late" cx="656" cy="112" r="40"/><circle class="a fi pu gira" cx="656" cy="112" r="68"/>' +
  '<path class="m" d="M40 420h720"/>' +
  '<g class="sube" style="--d:.2s"><path class="a" d="M86 362h64v58H86zM150 384l42-34M86 374q-28 17 0 34"/><path class="a fi" d="M186 344l14 4"/></g>' +
  '<path class="t gr traza" pathLength="1" style="--d:.5s" d="M270 420c0-40-10-70 2-112"/>' +
  '<path class="t st mece" d="M270 372q-36-4-44-36q36 0 44 36z"/><path class="t st mece" style="--d:.7s" d="M272 330q36-4 44-36q-36 0-44 36z"/>' +
  '<path class="a traza" pathLength="1" style="--d:.9s" d="M426 420V176"/><path class="a fi" d="M402 330h24M404 250h22"/>' +
  '<path class="t gr traza" pathLength="1" style="--d:1.2s" d="M400 420c-4-80 8-150 0-232"/>' +
  '<path class="t st mece" style="--d:.3s" d="M400 376q-36-4-44-36q36 0 44 36z"/><path class="t st mece" style="--d:1.1s" d="M402 300q-36-4-44-36q36 0 44 36z"/><path class="t st mece" style="--d:1.9s" d="M401 228q-36-4-44-36q36 0 44 36z"/>' +
  '<circle class="a sa late" style="--d:.8s" cx="400" cy="166" r="20"/><path class="a fi" d="M400 152v28M386 166h28"/>' +
  '<path class="t gr traza" pathLength="1" style="--d:1.6s" d="M550 420c4-50-8-90 0-146"/>' +
  '<path class="t st mece" style="--d:.5s" d="M550 366q36-4 44-36q-36 0-44 36z"/><path class="t st mece" style="--d:1.4s" d="M549 316q-36-4-44-36q36 0 44 36z"/><path class="t st mece" style="--d:2.2s" d="M550 274q30-8 34-38q-30 6-34 38z"/>' +
  '<text class="tm" x="440" y="200">el tutor</text><text class="tm tc" x="118" y="450">nadie riega ahora</text>' +
  '<text class="ta tc tg" x="430" y="486">lo hicimos nosotros</text></svg>';
