/* Figuras de la semana 8 */
window.DEMOS.pitch = HG.pasos({
  pasos: [
    { t: 'La tensión', sub: '1 minuto', d: 'Qué encontraste, con un hecho y tu línea base. Sin historia: la junta ya sabe qué es un equipo.' },
    { t: 'La intervención', sub: '1 minuto y medio', d: 'Qué decidiste hacer y por qué eso y no la otra alternativa. Incluye la conducta tuya que cambió.' },
    { t: 'La evidencia', sub: '1 minuto y medio', d: 'La conversación que tuviste, la primera acción y qué dice el indicador hoy. Si no se movió, se dice.' },
    { t: 'Lo distinto', sub: '1 minuto', d: 'Qué harías diferente si empezaras de nuevo, y qué le pides a esta junta.' }],
  intro: 'Cuatro movimientos. Avanza con «Siguiente» para ver qué va en cada uno.'
});
window.DEMOS.rpa = HG.pasos({
  pasos: [
    { t: '¿Qué esperábamos?', d: 'Una frase por persona. No se discute: solo se pone sobre la mesa lo que cada quien creía que iba a pasar.' },
    { t: '¿Qué pasó?', d: 'Hechos, en orden. Lo que una cámara habría grabado. Todavía sin explicaciones.' },
    { t: '¿Por qué?', d: 'Qué del proceso hizo posible la diferencia. Si la respuesta es el nombre de una persona, falta un porqué.' },
    { t: '¿Qué cambiamos?', d: 'Máximo dos cambios para la próxima vez, cada uno con dueño y fecha. Más de dos no se cumplen.' }],
  intro: 'Cuatro preguntas, en este orden. Quince minutos, sin rangos.'
});
window.DEMOS.inventario8 = HG.radar({
  ejes: ['Conocerme', 'Decidir', 'Liderar', 'Hacer equipo', 'Conversar conflictos'],
  consejo: ['Vuelve a hacer el mini 360 en seis meses, con las mismas tres personas.', 'Antes de tu próxima decisión grande, haz un premortem de quince minutos.', 'Rehaz el mapa situacional cada trimestre: la gente cambia de nivel.', 'Empieza tu próxima reunión preguntando en qué no están de acuerdo.', 'Elige la siguiente conversación que estás aplazando y prepárala con la ficha.'],
  intro: 'Califícate otra vez, de 1 a 5, y compara con lo que anotaste en la semana 1.'
});

/* Las dos votaciones: la misma pregunta en la semana 1 y hoy. El docente pone los dos conteos. */
window.DEMOS.votacion = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, X = 250, W = 500;
  f.texto(450, 52, 'De cada 100 votos, cuántos dijeron «lo humano»', { tam: 24 });
  const fila = (y, nombre, color) => {
    f.texto(X - 24, y + 30, nombre, { tam: 28, tono: 'text', peso: 700, ancla: 'end' });
    f.nodo('rect', { x: X, y, width: W, height: 60, rx: 10, fill: 'rgba(255,255,255,.05)', stroke: C.edge, 'stroke-width': 1.5 });
    const b = f.nodo('rect', { x: X, y, width: 0, height: 60, rx: 10, fill: color });
    b.style.transition = 'width .45s cubic-bezier(.16,1,.3,1)';
    const t = f.texto(X + W + 18, y + 30, '', { tam: 28, tono: 'text', peso: 700, ancla: 'start' });
    return v => { b.setAttribute('width', W * v / 100); t.pon(v + ' %'); };
  };
  const antes = fila(110, 'Semana 1', C.slate), hoy = fila(220, 'Hoy', C.amber);
  f.texto(450, 340, 'El resto votó «lo técnico».', { tam: 22, tono: 'grey' });
  const di = FIG.dice(el), v = [50, 50];
  function pinta() {
    antes(v[0]); hoy(v[1]);
    const d = v[1] - v[0];
    if (v[0] === 50 && d === 0) di('Pon el conteo guardado de la semana 1 y el de hoy. Si votaron 20 y 15 dijeron «lo humano», marca 75.');
    else if (d > 4) di('<b>Hoy más gente dice «lo humano».</b> Pregunta qué ven ahora en aquel proyecto que antes no tenía nombre.', 'ok');
    else if (d < -4) di('<b>Hoy menos gente dice «lo humano».</b> No es retroceso: pregunta si ahora separan mejor el proceso de las personas.', '');
    else di('<b>El conteo casi no cambió.</b> Lo que cambió es la respuesta: antes era «la gente», ahora pueden decir qué conducta faltó.', 'ok');
  }
  const ctl = FIG.controles(el), pc = x => x + ' %';
  ctl.deslizador('Semana 1', 0, 100, 50, 5, x => { v[0] = x; pinta(); }, pc);
  ctl.deslizador('Hoy', 0, 100, 50, 5, x => { v[1] = x; pinta(); }, pc);
  pinta();
  return () => {};
};

/* Ilustraciones de la clase 8 (bloque {ilus: 'nombre'}) */
window.ILUS = window.ILUS || {};
/* Aristóteles: el mentefacto se arma desde el centro. Arriba el género, a un lado lo que es, al otro lo que no es, abajo sus clases */
window.ILUS.mentefacto = '<svg viewBox="0 0 800 520">' +
  '<path class="a sa gr traza" pathLength="1" d="M300 206h200v84H300z"/><text class="ta tc tg" x="400" y="258">el concepto</text>' +
  '<path class="t traza" pathLength="1" style="--d:.8s" d="M400 206v-84"/>' +
  '<g class="sube" style="--d:1.1s"><path class="t st" d="M310 52h180v70H310z"/><text class="tc" x="400" y="95">su género</text></g>' +
  '<circle class="ft late" cx="400" cy="164" r="6"/>' +
  '<path class="s traza" pathLength="1" style="--d:1.7s" d="M300 248h-90"/>' +
  '<g class="sube" style="--d:2s"><path class="s ss" d="M40 213h170v70H40z"/><text class="tc" x="125" y="256">lo que es</text></g>' +
  '<path class="r corre" d="M500 248h90"/><path class="r gr traza" pathLength="1" style="--d:2.9s" d="M534 228l22 40"/>' +
  '<g class="sube" style="--d:2.6s"><path class="r pu" d="M590 213h170v70H590z"/><text class="tm tc" x="675" y="256">lo que no es</text></g>' +
  '<path class="a traza" pathLength="1" style="--d:3.3s" d="M400 290v50M190 380v-40h420v40M400 340v40"/>' +
  '<g class="sube" style="--d:3.7s"><path class="a" d="M120 380h140v56H120z"/><path class="fi" d="M146 400h88M146 416h56"/></g>' +
  '<g class="sube" style="--d:3.9s"><path class="a" d="M330 380h140v56H330z"/><path class="fi" d="M356 400h88M356 416h56"/></g>' +
  '<g class="sube" style="--d:4.1s"><path class="a" d="M540 380h140v56H540z"/><path class="fi" d="M566 400h88M566 416h56"/></g>' +
  '<text class="tm tc" x="400" y="482">sus clases</text></svg>';
/* Rilke: el signo de pregunta se vuelve camino */
window.ILUS.camino = '<svg viewBox="0 0 800 520">' +
  '<path class="m fi" d="M30 500h740"/>' +
  '<g class="flota"><path class="m fi" d="M92 150c0-24 18-38 38-38s38 16 38 36c0 18-14 26-26 36-8 6-12 14-12 26"/><circle class="m fi" cx="130" cy="238" r="4"/></g>' +
  '<g class="flota" style="--d:1.4s"><path class="m fi" d="M118 350c0-16 12-26 26-26s26 11 26 25c0 12-10 18-18 24-6 5-8 10-8 18"/><circle class="m fi" cx="144" cy="408" r="3"/></g>' +
  '<circle class="a sa late" cx="640" cy="118" r="32"/><circle class="a fi pu gira" cx="640" cy="118" r="58"/>' +
  '<path class="a gr traza" pathLength="1" d="M230 200C230 120 290 70 360 70S490 120 490 195C490 250 450 275 410 300C380 320 365 340 365 380"/>' +
  '<circle class="a sa late" cx="365" cy="440" r="13"/>' +
  '<path class="m fi" d="M365 440C460 470 560 470 600 410S560 330 640 300S740 280 760 232"/>' +
  '<path class="t gr corre" d="M365 440C460 470 560 470 600 410S560 330 640 300S740 280 760 232"/>' +
  '<g class="sube" style="--d:1.6s"><circle class="t st" cx="503" cy="459" r="9"/><text class="tm tc" x="503" y="432">30</text></g>' +
  '<g class="sube" style="--d:2s"><circle class="t st" cx="605" cy="344" r="9"/><text class="tm tc" x="566" y="352">60</text></g>' +
  '<g class="sube" style="--d:2.4s"><circle class="t st" cx="760" cy="232" r="9"/><text class="tm tc" x="760" y="206">90</text></g>' +
  '<text class="ta tc" x="365" y="486">hoy</text></svg>';
