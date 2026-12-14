/* Figuras de la semana 3. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */

window.DEMOS.diamante = HG.pasos({
  pasos: [
    { t: 'Descubrir', sub: 'se abre', d: 'Diverges sobre el problema: hablas con la gente, miras datos, juntas hechos. Todavía no hay soluciones.' },
    { t: 'Definir', sub: 'se cierra', d: 'Converges: de todo lo que viste eliges el problema que vale la pena resolver y lo escribes como «¿Cómo podríamos...?».' },
    { t: 'Idear', sub: 'se abre', d: 'Diverges sobre soluciones: muchas, distintas, sin evaluar. Aquí sirven SCAMPER y el sombrero verde.' },
    { t: 'Decidir', sub: 'se cierra', d: 'Converges: comparas las opciones con criterios escritos, eliges una y le haces un premortem.' }],
  intro: 'Cuatro momentos: abrir, cerrar, abrir, cerrar. Avanza con «Siguiente».'
});

window.DEMOS.porques = HG.pasos({
  forma: 'piramide',
  pasos: [
    { t: 'Nadie fijó una fecha de corte', sub: 'causa sobre la que puedes actuar', d: '¿Por qué los envían el último día? Porque nunca se acordó una fecha de corte para los soportes. Esto sí se arregla: es una regla, no una persona.' },
    { t: 'Ventas los envía el último día', d: '¿Por qué llegan tarde los soportes? Porque los vendedores los mandan todos juntos el último día del mes.' },
    { t: 'Los soportes llegan tarde', d: '¿Por qué contabilidad las recibe incompletas? Porque los soportes de venta llegan después del cierre.' },
    { t: 'Contabilidad las recibe incompletas', d: '¿Por qué salen tarde? Porque contabilidad no puede emitirlas hasta tener todos los soportes.' },
    { t: 'Las facturas salen tarde', sub: 'el síntoma', d: 'Lo que se ve: cada mes las facturas salen con una semana de atraso y el recaudo se corre.' }],
  intro: 'Lee de arriba hacia abajo: del síntoma a la causa. Toca cada nivel para ver el porqué.'
});

window.DEMOS.scamper = HG.pasos({
  pasos: [
    { t: 'S', sub: 'Sustituir', d: 'Sustituir: ¿y si el reporte oral de cada área se reemplaza por un tablero que todos ven antes?' },
    { t: 'C', sub: 'Combinar', d: 'Combinar: ¿se puede unir con el comité de los jueves y hacer una sola reunión?' },
    { t: 'A', sub: 'Adaptar', d: 'Adaptar: ¿qué hace otro sector? Por ejemplo, la reunión diaria de pie de quince minutos.' },
    { t: 'M', sub: 'Modificar', d: 'Modificar: ¿y si dura la mitad, o si solo se habla de lo que está en rojo?' },
    { t: 'P', sub: 'Otro uso', d: 'Poner en otro uso: ¿puede servir ese espacio para decidir, en lugar de solo informar?' },
    { t: 'E', sub: 'Eliminar', d: 'Eliminar: ¿qué pasaría si dejara de existir? ¿Quién lo notaría y en cuánto tiempo?' },
    { t: 'R', sub: 'Reorganizar', d: 'Reorganizar: ¿y si se empieza por las decisiones pendientes y los informes van al final?' }],
  intro: 'Siete preguntas aplicadas a la reunión semanal de seguimiento. Avanza con «Siguiente» o toca una letra.'
});

/* Seis sombreros para pensar: seis círculos de color, uno a la vez */
window.DEMOS.sombreros = function (el) {
  const f = FIG.lienzo(el, 900, 300), C = FIG.C;
  const S = [
    ['Blanco', '#e4e4e6', 'Datos y hechos. ¿Qué sabemos y qué nos falta saber? Sin opiniones.'],
    ['Rojo', C.rose, 'Emociones e intuición. ¿Qué siento frente a esto? No hay que justificarlo.'],
    ['Negro', '#55555c', 'Cautela. ¿Qué puede salir mal? ¿Dónde están los riesgos? Es el freno.'],
    ['Amarillo', C.amber, 'Beneficios. ¿Qué tiene de bueno y por qué podría funcionar?'],
    ['Verde', C.green, 'Ideas nuevas. ¿Qué más se podría hacer? Es el acelerador: nadie critica.'],
    ['Azul', C.slate, 'Conduce la reunión. ¿Qué sombrero toca ahora y qué decidimos al final?']];
  const di = FIG.dice(el);
  const cs = S.map((s, i) => {
    const x = 85 + i * 146, g = f.nodo('g', { tabindex: 0, role: 'button', style: 'cursor:pointer' });
    const c = f.nodo('circle', { cx: x, cy: 130, r: 56, fill: s[1], stroke: C.edge, 'stroke-width': 4 }, g);
    const t = f.nodo('text', { x, y: 228, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 700, fill: C.text }, g); t.textContent = s[0];
    c.style.transition = 'r .3s ease, stroke .3s ease';
    const ir = () => tocar(i);
    g.addEventListener('click', ir); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); ir(); } });
    return c;
  });
  let k = -1;
  function tocar(i) { k = i; cs.forEach((c, j) => { c.setAttribute('r', j === i ? 68 : 50); c.setAttribute('stroke', j === i ? '#fff' : C.edge); c.setAttribute('opacity', j === i ? 1 : .55); }); di(`<b>Sombrero ${S[i][0].toLowerCase()}.</b> ${S[i][2]}`); }
  FIG.controles(el).boton('Siguiente sombrero', () => tocar((k + 1) % S.length));
  di('Seis maneras de mirar un mismo tema. Todo el grupo usa el mismo sombrero a la vez. Toca uno.');
};

window.DEMOS.sesgos = HG.matriz({
  ejeX: 'cuatro atajos que reducen tus opciones sin avisar', ejeY: '',
  celdas: [
    { t: 'Anclaje', sub: 'la primera cifra manda', d: 'El primer número que oyes se vuelve el punto de referencia, aunque sea arbitrario. Todo lo demás se ajusta alrededor.' },
    { t: 'Confirmación', sub: 'busco lo que me da la razón', d: 'Buscas y recuerdas la información que apoya lo que ya pensabas, y descartas la que lo contradice.' },
    { t: 'Costo hundido', sub: 'ya le metimos mucho', d: 'Sigues invirtiendo en algo por lo que ya gastaste, no por lo que va a rendir. Lo gastado no vuelve con ninguna decisión.' },
    { t: 'Pensamiento de grupo', sub: 'nadie rompe el consenso', d: 'El deseo de estar de acuerdo pesa más que el de evaluar bien. Nadie quiere ser el que dañe el ambiente.' }],
  casos: [
    { t: 'El proveedor abre con «esto vale 80 millones». Terminas feliz por pagar 65, sin haber cotizado con nadie más.', ok: 0, why: 'Los 80 se volvieron tu referencia. El descuento se siente como logro aunque el precio justo fuera 50.' },
    { t: 'Crees que el nuevo coordinador no sirve. Anotas cada error suyo y no registras lo que le sale bien.', ok: 1, why: 'Solo recoges la evidencia que confirma tu opinión. El mini 360 y los hechos escritos ayudan a romperlo.' },
    { t: 'La sucursal lleva tres años en pérdida. La mantienen abierta «por todo lo que costó montarla».', ok: 2, why: 'Lo que costó montarla ya se gastó. La decisión depende solo de lo que viene.' },
    { t: 'El gerente presenta su plan. Todos tienen dudas, nadie las dice y se aprueba por unanimidad.', ok: 3, why: 'La unanimidad rápida es señal de alarma. Un premortem le da permiso a la duda.' }],
  intro: 'Toca cada sesgo para ver cómo opera. Luego clasifica los cuatro casos.'
});

/* Acelerar y frenar: generar y evaluar a la vez contra hacerlo por turnos */
window.DEMOS.pedales = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, timers = [];
  const acel = f.caja(30, 60, 250, 86, 'Acelerar', { tam: 28, sub: 'generar ideas' }), fren = f.caja(30, 176, 250, 86, 'Frenar', { tam: 28, sub: 'evaluarlas' });
  f.texto(30, 312, 'Temperatura de la reunión', { tam: 19, ancla: 'start', tono: 'soft' });
  f.nodo('rect', { x: 30, y: 332, width: 250, height: 16, rx: 8, fill: '#2b2b30' });
  const temp = f.nodo('rect', { x: 30, y: 332, width: 250, height: 16, rx: 8, fill: C.amber });
  temp.style.transformBox = 'fill-box'; temp.style.transformOrigin = 'left'; temp.style.transition = 'transform .5s ease, fill .4s';
  f.nodo('rect', { x: 330, y: 30, width: 540, height: 330, rx: 14, fill: 'rgba(255,255,255,.02)', stroke: '#3c3c41', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' });
  const cuenta = f.texto(600, 384, '', { tam: 20, tono: 'soft' });
  const pos = [...Array(14)].map((_, i) => [372 + (i % 7) * 72, 76 + Math.floor(i / 7) * 118 + (i % 2) * 40]);
  const ideas = pos.map((p, i) => { const g = f.nodo('g', {}); const r = f.nodo('rect', { x: p[0], y: p[1], width: 58, height: 58, rx: 12, fill: '#252528', stroke: C.slate, 'stroke-width': 2.5 }, g); const t = f.nodo('text', { x: p[0] + 29, y: p[1] + 30, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 20, 'font-weight': 700, fill: C.text }, g); t.textContent = i + 1; g.style.transition = 'opacity .35s ease, transform .35s cubic-bezier(.16,1,.3,1)'; g.style.opacity = 0; return { g, r }; });
  const di = FIG.dice(el);
  const T = (ms, fn) => timers.push(setTimeout(fn, ms));
  const calor = (v, col) => { temp.style.transform = `scaleX(${v})`; temp.setAttribute('fill', col); };
  function limpia() { timers.forEach(clearTimeout); timers.length = 0; ideas.forEach(x => { x.g.style.opacity = 0; x.g.style.transform = 'translateY(10px)'; x.r.setAttribute('stroke', C.slate); x.r.setAttribute('fill', '#252528'); }); acel.tono('base'); fren.tono('base'); calor(.08, C.amber); cuenta.pon(''); }
  function correr(i) {
    limpia();
    if (i === 0) {
      acel.tono('on'); fren.tono('bad'); di('Cada idea se critica apenas nace...');
      let vivas = 0;
      [0, 1, 2, 3, 4, 5, 6, 7].forEach((k, n) => {
        T(300 + n * 420, () => { const x = ideas[k]; x.g.style.opacity = 1; x.g.style.transform = 'none'; vivas++; calor(Math.min(1, .15 + n * .12), n > 4 ? C.rose : C.amber); cuenta.pon(`Ideas en la mesa: ${Math.min(vivas, 2)}`); });
        if (k > 1) T(560 + n * 420, () => { const x = ideas[k]; x.r.setAttribute('stroke', C.rose); x.r.setAttribute('fill', '#3a2424'); x.g.style.opacity = .18; });
      });
      T(300 + 8 * 420, () => { cuenta.pon('Ideas en la mesa: 2'); di('<b>Las dos a la vez.</b> Cada idea se critica apenas nace. La reunión se calienta, la gente deja de proponer y quedan dos opciones obvias.', 'bad'); });
    } else {
      acel.tono('on'); fren.tono('off'); di('Primero, todos aceleran...');
      ideas.forEach((x, n) => T(250 + n * 170, () => { x.g.style.opacity = 1; x.g.style.transform = 'none'; calor(.18 + n * .015, C.amber); cuenta.pon(`Ideas en la mesa: ${n + 1}`); }));
      const bue = [2, 8, 12];
      T(250 + 14 * 170 + 500, () => { acel.tono('off'); fren.tono('on'); di('Ahora, y solo ahora, todos frenan: se evalúa con criterios escritos.'); });
      ideas.forEach((x, n) => T(250 + 14 * 170 + 900 + n * 70, () => { if (bue.includes(n)) { x.r.setAttribute('stroke', C.green); x.r.setAttribute('fill', '#20372a'); } else x.g.style.opacity = .22; }));
      T(250 + 14 * 170 + 900 + 14 * 70 + 200, () => { cuenta.pon('De 14 ideas quedan 3 buenas'); di('<b>Por turnos.</b> Primero catorce ideas sin juzgar; después se evalúan con criterios. Quedan tres opciones buenas, y una no se le había ocurrido al jefe.', 'ok'); calor(.22, C.green); });
    }
  }
  FIG.controles(el).opciones(['Las dos a la vez', 'Por turnos'], correr);
  correr(0);
  return () => timers.forEach(clearTimeout);
};
