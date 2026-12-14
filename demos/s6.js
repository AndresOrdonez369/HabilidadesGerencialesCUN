/* Figuras de la semana 6. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */
window.DEMOS.tk = HG.matriz({
  ejeX: 'menos cooperación  →  más cooperación', ejeY: 'menos asertividad  →  más asertividad',
  celdas: [
    { t: 'Competir', sub: 'defiendo lo mío', d: 'Impongo mi posición. Sirve en una emergencia o ante algo no negociable (seguridad, ética, ley). Usado a diario, el equipo deja de contarte lo que piensa.' },
    { t: 'Colaborar', sub: 'lo mío y lo tuyo', d: 'Buscamos juntos una salida que atienda a los dos. Sirve cuando el tema importa a ambos y vamos a seguir trabajando juntos. Cuesta tiempo.' },
    { t: 'Evadir', sub: 'ni lo mío ni lo tuyo', d: 'Lo dejo pasar o lo aplazo. Sirve si el tema es menor o si hoy nadie está para oír. Solo funciona si dices cuándo se retoma.' },
    { t: 'Ceder', sub: 'cuido lo tuyo', d: 'Dejo que gane el otro. Sirve cuando a él le importa mucho más que a mí o cuando me equivoqué. Como costumbre, enseña que insistir funciona.' }],
  centro: { t: 'Transigir', d: 'Cada uno suelta algo y partimos la diferencia. Sirve cuando hay prisa y fuerzas parejas. Es rápido, pero nadie queda del todo satisfecho.' },
  casos: [
    { t: 'Se detecta una fuga de datos de clientes. Hay que bloquear accesos ya y el área comercial se opone porque pierde ventas hoy.', ok: 0, why: 'Urgente y no negociable: se decide con firmeza y se explica. La conversación sobre cómo compensar a comercial viene después.' },
    { t: 'Finanzas y operaciones deben rediseñar juntas el proceso de facturación con el que van a convivir años.', ok: 1, why: 'Importa a los dos y la relación continúa. Vale la pena invertir tiempo en una solución que ambos sientan propia.' },
    { t: 'Dos analistas discuten acalorados al final del día. El tema puede esperar a mañana.', ok: 2, why: 'Hoy nadie va a oír. Aplazas con hora fijada: «lo vemos mañana a las 9». Eso es evadir bien usado.' },
    { t: 'Tu coordinadora quiere hacer la reunión semanal los lunes y no los martes. A ti te da casi igual; a ella le resuelve un cruce.', ok: 3, why: 'A ella le importa mucho más. Ceder aquí no te cuesta nada y construye confianza para cuando seas tú quien pida.' },
    { t: 'Quedan dos días para el cierre y dos áreas piden al mismo analista, las dos con buenas razones.', ok: 4, why: 'Hay prisa y fuerzas parejas: medio tiempo para cada una. No es lo ideal, pero es rápido y justo.' }],
  intro: 'Dos ejes, cinco estilos. Toca cada uno para ver cuándo sirve. Luego clasifica los casos.'
});
window.DEMOS.escalera = HG.pasos({
  forma: 'piramide',
  pasos: [
    { t: 'Datos observables', d: 'Lo que una cámara habría grabado. <b>Laura no respondió el correo que le envié el lunes.</b> Es lo único que de verdad sé.' },
    { t: 'Datos que selecciono', d: 'De todo lo que pasó, me fijo en una parte. <b>Me quedo con que no respondió</b> y paso por alto que tampoco estuvo en el comité del martes.' },
    { t: 'Les doy un significado', d: 'Interpreto con mi historia. <b>«No responder es una falta de respeto.»</b> Para otra persona sería solo un buzón lleno.' },
    { t: 'Hago supuestos', d: 'Lleno los vacíos con lo que imagino. <b>«Lo leyó y decidió ignorarlo.»</b> No lo sé: lo supongo.' },
    { t: 'Saco conclusiones', d: '<b>«A Laura no le importa el proyecto.»</b> Ya no hablo de un correo: hablo de cómo es Laura.' },
    { t: 'Adopto creencias', d: '<b>«Con Laura no se puede contar.»</b> Desde aquí, todo lo que haga lo voy a leer para confirmar esto.' },
    { t: 'Actúo', d: '<b>La saco del proyecto.</b> Laura estaba incapacitada. Actué sobre mi conclusión como si fuera el dato de la base.' }],
  intro: 'La base es lo que pasó. Cada peldaño hacia arriba lo pones tú. Sube con «Siguiente».'
});
window.DEMOS.apertura = HG.pasos({
  pasos: [
    { t: 'Hecho', sub: 'lo que pasó', d: 'Lo que una cámara habría grabado, con fecha. <b>«En las tres últimas reuniones de seguimiento llegaste después de que empezáramos.»</b>' },
    { t: 'Impacto', sub: 'qué produjo', d: 'El efecto sobre el trabajo o sobre ti, sin juzgar la intención. <b>«Repetimos lo ya dicho y el equipo terminó veinte minutos tarde.»</b>' },
    { t: 'Pregunta', sub: 'genuina', d: 'Una pregunta cuya respuesta no conoces. <b>«¿Qué está pasando?»</b> Y después, silencio: escuchas hasta que termine.' },
    { t: 'Pedido', sub: 'concreto', d: 'Lo que necesitas de aquí en adelante, y lo construyen juntos. <b>«Necesito que acordemos cómo hacemos para empezar completos.»</b>' }],
  intro: 'Cuatro frases para abrir. Avanza con «Siguiente» y lee cada ejemplo en voz alta.'
});

/* La olla: con válvula la presión sale de a poco; sellada, sale toda junta */
window.DEMOS.olla = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, timers = [];
  let p = 10, valvula = true, tic = null, estallo = false;
  const cuerpo = f.nodo('rect', { x: 250, y: 180, width: 320, height: 170, rx: 22, fill: '#252528', stroke: '#4d4d53', 'stroke-width': 3 });
  f.nodo('rect', { x: 210, y: 210, width: 44, height: 18, rx: 9, fill: '#2b2b30', stroke: '#4d4d53', 'stroke-width': 2 });
  f.nodo('rect', { x: 566, y: 210, width: 44, height: 18, rx: 9, fill: '#2b2b30', stroke: '#4d4d53', 'stroke-width': 2 });
  const tapa = f.nodo('g', {});
  f.nodo('rect', { x: 236, y: 160, width: 348, height: 24, rx: 12, fill: '#2f2f33', stroke: '#5a5a60', 'stroke-width': 3 }, tapa);
  f.nodo('rect', { x: 380, y: 142, width: 60, height: 20, rx: 8, fill: '#2f2f33', stroke: '#5a5a60', 'stroke-width': 3 }, tapa);
  const valv = f.nodo('rect', { x: 520, y: 132, width: 22, height: 30, rx: 5, fill: C.teal }, tapa);
  tapa.style.transition = 'transform .5s cubic-bezier(.2,1.4,.4,1)'; tapa.style.transformBox = 'fill-box'; tapa.style.transformOrigin = 'center';
  const tens = ['Plazo corrido', 'Crítica en el comité', 'Correo con copia', 'Turno cambiado', 'Promesa incumplida'];
  const vapor = f.nodo('g', {});
  /* manómetro */
  f.texto(700, 44, 'Presión', { tam: 20, tono: 'soft' });
  f.nodo('rect', { x: 680, y: 62, width: 40, height: 290, rx: 20, fill: '#1d1d20', stroke: '#3c3c41', 'stroke-width': 2 });
  const nivel = f.nodo('rect', { x: 684, y: 66, width: 32, height: 282, rx: 16, fill: C.teal });
  nivel.style.transformBox = 'fill-box'; nivel.style.transformOrigin = 'bottom'; nivel.style.transition = 'transform .25s ease, fill .3s';
  const marca = f.linea(670, 62 + 290 * .55, 730, 62 + 290 * .55, { color: 'rgba(255,255,255,.35)', grosor: 2, puntos: true });
  const estallido = f.texto(410, 386, '', { tam: 24, tono: 'rose', peso: 800 });
  const di = FIG.dice(el);
  function soplo(txt) {
    const g = f.nodo('g', {}, vapor);
    [0, 1, 2].forEach(k => f.nodo('circle', { cx: 531 + (k - 1) * 12, cy: 120 - k * 10, r: 10 + k * 3, fill: 'rgba(236,236,236,.35)' }, g));
    const t = f.nodo('text', { x: 560, y: 96, 'font-size': 19, 'font-weight': 700, fill: C.teal }, g); t.textContent = txt;
    g.style.transition = 'transform 1.4s ease-out, opacity 1.4s ease-out';
    timers.push(setTimeout(() => { g.style.transform = 'translateY(-70px)'; g.style.opacity = 0; }, 30));
    timers.push(setTimeout(() => g.remove(), 1500));
  }
  function evento() {
    const g = f.nodo('g', {}, vapor), x = 280 + Math.random() * 220;
    const t = f.nodo('text', { x, y: 300, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 600, fill: '#c4c4c8' }, g); t.textContent = tens[Math.floor(Math.random() * tens.length)];
    g.style.transition = 'transform 1.6s ease-out, opacity 1.6s ease-in';
    timers.push(setTimeout(() => { g.style.transform = 'translateY(-70px)'; g.style.opacity = 0; }, 30));
    timers.push(setTimeout(() => g.remove(), 1700));
  }
  function pinta() { nivel.style.transform = `scaleY(${Math.min(1, p / 100)})`; nivel.setAttribute('fill', p > 80 ? C.rose : p > 55 ? C.amber : C.teal); }
  function paso() {
    if (estallo) return;
    p += 2.2 + Math.random() * 1.6; if (Math.random() < .3) evento();
    if (valvula && p > 55) { p -= 30; soplo('conversación a tiempo'); }
    if (!valvula && p >= 100) {
      estallo = true; p = 100; tapa.style.transform = 'translate(-150px, -110px) rotate(-18deg)';
      cuerpo.setAttribute('stroke', C.rose); estallido.pon('Renuncia · grito · queja formal');
      di('<b>Tapa sellada.</b> Nadie dijo nada y todo parecía en calma. La presión no desapareció: salió toda junta, y en el peor momento.', 'bad');
    }
    pinta();
  }
  function inicia(i) {
    valvula = i === 0; estallo = false; p = 10; clearInterval(tic); timers.forEach(clearTimeout); timers.length = 0;
    while (vapor.firstChild) vapor.removeChild(vapor.firstChild);
    tapa.style.transform = 'none'; cuerpo.setAttribute('stroke', '#4d4d53'); estallido.pon(''); valv.setAttribute('fill', valvula ? C.teal : '#5a5a60');
    di(valvula ? '<b>Con válvula.</b> Las tensiones llegan igual, pero cada vez que la presión sube alguien la nombra a tiempo y baja. Es incómodo, y la olla sigue entera.' : 'Tapa sellada: «aquí todos nos llevamos bien». Mira la presión...', valvula ? 'ok' : '');
    pinta(); tic = setInterval(paso, 380);
  }
  const ctl = FIG.controles(el);
  ctl.opciones(['Con válvula', 'Tapa sellada'], inicia);
  inicia(0);
  return () => { clearInterval(tic); timers.forEach(clearTimeout); };
};

/* Ilustraciones de la clase 6 (bloque {ilus: 'nombre'}) */
window.ILUS = window.ILUS || {};
/* Heráclito: el arco. La madera tira hacia afuera, la cuerda hacia adentro, y de esa oposición sale el disparo */
window.ILUS.arco = '<svg viewBox="0 0 800 520">' +
  '<path class="m fi" d="M92 180Q146 260 92 340"/><path class="m fi pu" d="M92 180V340"/><text class="tm tc" x="104" y="384">sin tensión</text>' +
  '<circle class="t st late" cx="708" cy="260" r="12"/><circle class="t fi" cx="708" cy="260" r="30"/><circle class="t fi pu gira" cx="708" cy="260" r="50"/>' +
  '<g class="flota"><path class="a gr traza" pathLength="1" d="M330 70Q520 260 330 450"/>' +
  '<path class="a gr traza" pathLength="1" style="--d:.5s" d="M421 232Q428 260 421 288"/>' +
  '<path class="t traza" pathLength="1" style="--d:.9s" d="M330 70L250 260L330 450"/>' +
  '<path class="traza" pathLength="1" style="--d:1.5s" d="M250 260H612"/>' +
  '<path class="traza" pathLength="1" style="--d:2s" d="M586 246l26 14-26 14"/>' +
  '<path class="fi traza" pathLength="1" style="--d:2.2s" d="M250 260l-18-12M268 260l-18-12M250 260l-18 12M268 260l-18 12"/>' +
  '<path class="a fi pu" d="M352 92l30-24M352 428l30 24"/><path class="t fi pu" d="M276 168l-34-8M276 352l-34 8"/>' +
  '<circle class="t ft late" cx="250" cy="260" r="6"/></g>' +
  '<text class="ta" x="450" y="112">la madera</text><text class="tt" x="130" y="132">la cuerda</text>' +
  '<text class="ta tc tg" x="400" y="500">armonía de tensiones opuestas</text></svg>';
/* Kintsugi: el cuenco roto se recompone con oro y la grieta queda a la vista */
window.ILUS.kintsugi = '<svg viewBox="0 0 800 520">' +
  '<path class="m fi" d="M120 446h560"/>' +
  '<g class="flota"><path class="t gr" d="M200 200C200 340 300 420 400 420S600 340 600 200"/>' +
  '<ellipse class="t st" cx="400" cy="200" rx="200" ry="36"/>' +
  '<path class="t" d="M340 420l10 26h100l10-26"/>' +
  '<path class="a gr traza" pathLength="1" style="--d:.4s" d="M300 231l30 50-20 44 36 60"/>' +
  '<path class="a gr traza" pathLength="1" style="--d:1.1s" d="M470 234l-24 46 40 40-30 52 12 28"/>' +
  '<path class="a traza" pathLength="1" style="--d:1.8s" d="M310 325l-44-10-22 8"/>' +
  '<path class="a traza" pathLength="1" style="--d:2.2s" d="M486 320l44 12 26-16"/>' +
  '<path class="a fi traza" pathLength="1" style="--d:2.6s" d="M330 281l52 18 30-14"/>' +
  '<circle class="a fa late" cx="310" cy="325" r="6"/><circle class="a fa late" cx="486" cy="320" r="6"/><circle class="a fa late" cx="330" cy="281" r="5"/></g>' +
  '<path class="a fi brilla" d="M650 120v32M634 136h32"/><path class="a fi brilla" style="--d:.8s" d="M150 150v24M138 162h24"/><path class="a fi brilla" style="--d:1.5s" d="M690 300v20M680 310h20"/>' +
  '<path class="m fi" d="M84 440l34-30 30 20-16 16z"/><path class="m fi" d="M690 444l22-20 26 12-10 10z"/>' +
  '<text class="ta tc tg" x="400" y="496">la grieta, a la vista y en oro</text></svg>';
