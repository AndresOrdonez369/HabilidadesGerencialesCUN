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
