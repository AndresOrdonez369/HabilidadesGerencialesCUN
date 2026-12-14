/* Figuras de la semana 1. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */
window.DEMOS.katz = function (el) {
  const f = FIG.lienzo(el, 900, 430), C = FIG.C, N = ['Técnica', 'Humana', 'Conceptual'], COL = [C.teal, C.amber, C.violet];
  const MEZ = [[50, 35, 15], [28, 37, 35], [12, 36, 52]];
  const barras = N.map((n, i) => { f.texto(150 + i * 300, 400, n, { tam: 26, tono: 'text' }); return f.nodo('rect', { x: 60 + i * 300, width: 180, rx: 10, fill: COL[i] }); });
  const pct = N.map((n, i) => f.texto(150 + i * 300, 0, '', { tam: 30, tono: 'text', peso: 800 }));
  barras.forEach(b => { b.style.transition = 'all .5s cubic-bezier(.16,1,.3,1)'; });
  const di = FIG.dice(el), TXT = ['<b>Supervisión.</b> Manda lo técnico: estás cerca del trabajo y te preguntan cómo se hace.', '<b>Gerencia media.</b> Lo técnico cede. Coordinas áreas y empiezas a traducir estrategia en trabajo.', '<b>Alta dirección.</b> Manda lo conceptual: ver el todo y decidir a qué se le dice que no. La humana sigue igual.'];
  function pinta(k) { MEZ[k].forEach((v, i) => { const h = v * 5.6; barras[i].setAttribute('y', 370 - h); barras[i].setAttribute('height', h); pct[i].t.setAttribute('y', 370 - h - 24); pct[i].pon(v + ' %'); }); di(TXT[k]); }
  FIG.controles(el).opciones(['Supervisión', 'Gerencia media', 'Alta dirección'], pinta);
  pinta(0);
};
window.DEMOS.eisenhower = HG.matriz({
  ejeX: 'menos urgente  →  más urgente', ejeY: 'menos importante  →  más importante',
  celdas: [
    { t: 'Planear y formar', sub: 'importante, no urgente', d: 'Desarrollar gente, prevenir, pensar a futuro. Nadie lo exige hoy, y por eso es lo primero que se aplaza. Aquí vive el oficio de dirigir.' },
    { t: 'Crisis', sub: 'importante y urgente', d: 'Hay que atenderlo ya. Si toda tu semana está aquí, es porque el cuadrante de la izquierda lleva meses vacío.' },
    { t: 'Distracciones', sub: 'ni lo uno ni lo otro', d: 'Se elimina sin culpa. Suele ser más pequeño de lo que uno cree.' },
    { t: 'Interrupciones', sub: 'urgente, no importante', d: 'Urgente para otro. Se delega, se agrupa o se le pone horario.' }],
  casos: [
    { t: 'El cliente principal amenaza con irse si no hay respuesta hoy.', ok: 1, why: 'Es urgente e importante: se atiende ya. La pregunta para después es qué conversación se aplazó para llegar a esto.' },
    { t: 'Llevas tres meses sin hablar con tu mejor analista sobre su futuro.', ok: 0, why: 'Importante y no urgente. El día que sea urgente será porque ya tiene otra oferta.' },
    { t: 'Otra área te cita «urgente» a una reunión donde solo necesitan que estés.', ok: 3, why: 'Es urgente para ellos. Puedes enviar a alguien, pedir el acta o dar tu aporte por escrito.' },
    { t: 'Documentar cómo se hace el cierre mensual, que hoy solo sabe una persona.', ok: 0, why: 'Nadie lo pide, hasta que esa persona se enferma. Prevenir es importante y nunca urgente.' }],
  intro: 'Toca un cuadrante para ver qué vive ahí. Luego prueba los cuatro casos.'
});
window.DEMOS.johari = HG.matriz({
  ejeX: 'lo que yo sé de mí  →  lo que yo no sé', ejeY: 'los demás no lo saben  →  sí lo saben',
  celdas: [
    { t: 'Área abierta', sub: 'lo sé yo, lo saben ellos', d: 'Aquí se trabaja bien: no hay que adivinar. Crece cuando cuentas y cuando preguntas.' },
    { t: 'Área ciega', sub: 'ellos lo ven, yo no', d: 'Lo que todos comentan menos contigo. Solo se achica pidiendo retroalimentación y oyéndola sin defenderte.' },
    { t: 'Área oculta', sub: 'yo lo sé, ellos no', d: 'Lo que callas: dudas, criterios, lo que te molesta. Se achica contándolo a tiempo.' },
    { t: 'Área desconocida', sub: 'nadie lo ha visto', d: 'Lo que aparece en situaciones nuevas: un ascenso, una crisis. Se explora con retos, no con reflexión.' }],
  casos: [
    { t: 'Tu equipo dice que cuando estás bajo presión dejas de saludar. No lo sabías.', ok: 1, why: 'Ellos lo ven y tú no. Es exactamente lo que busca el mini 360 del ACA 1.' },
    { t: 'No le has dicho a tu equipo que el proyecto está en riesgo de cancelarse.', ok: 2, why: 'Tú lo sabes y ellos no. Lo que se oculta termina llegando como rumor.' },
    { t: 'En el comité todos saben que no te gusta improvisar, y tú lo dices abiertamente.', ok: 0, why: 'Lo sabes tú y lo saben ellos: por eso te mandan la agenda con anticipación.' }],
  intro: 'Cuatro áreas según quién sabe qué. Toca una, y luego clasifica los tres casos.'
});
window.DEMOS.inventario = HG.radar({
  ejes: ['Conocerme', 'Decidir', 'Liderar', 'Hacer equipo', 'Conversar conflictos'],
  consejo: ['Semanas 1 y 2: autoconciencia e inteligencia emocional. El mini 360 del ACA 1 es para ti.', 'Semana 3: métodos para abrir opciones antes de juzgarlas.', 'Semana 4: liderazgo situacional y delegación.', 'Semana 5: confianza, seguridad psicológica y acuerdos.', 'Semanas 6 y 7: conversaciones difíciles y negociación. Es el centro del ACA 2.'],
  intro: 'Mueve cada deslizador de 1 (rara vez lo hago bien) a 5 (casi siempre). Anota tu eje más bajo.'
});

/* La orquesta: cuando el director baja a tocar, el conjunto pierde el tiempo */
window.DEMOS.orquesta = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, timers = [];
  let modo = 0, beat = null;
  const M = [...Array(9)].map((_, i) => { const a = Math.PI * (.12 + .76 * i / 8); return [450 - Math.cos(a) * 340, 318 - Math.sin(a) * 236]; });
  const lin = M.map(p => f.linea(450, 300, p[0], p[1], { color: 'rgba(226,165,74,.32)', grosor: 2 }));
  lin.forEach(l => { l.style.transition = 'opacity .5s'; });
  f.nodo('rect', { x: 392, y: 300, width: 116, height: 64, rx: 12, fill: '#1d1d20', stroke: '#4d4d53', 'stroke-width': 2 });
  f.texto(450, 384, 'podio', { tam: 18, tono: 'grey' });
  const mus = M.map(p => { const c = f.nodo('circle', { cx: p[0], cy: p[1], r: 22, fill: '#252528', stroke: C.slate, 'stroke-width': 3 }); c.style.transition = 'r .16s ease-out, fill .25s'; return c; });
  const dir = f.nodo('circle', { cx: 450, cy: 300, r: 27, fill: C.amber, stroke: '#f3c983', 'stroke-width': 3 });
  dir.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1)';
  f.texto(40, 34, 'Cómo suena el conjunto', { tam: 19, ancla: 'start', tono: 'soft' });
  f.nodo('rect', { x: 40, y: 52, width: 230, height: 14, rx: 7, fill: '#2b2b30' });
  const med = f.nodo('rect', { x: 40, y: 52, width: 230, height: 14, rx: 7, fill: C.green });
  med.style.transformBox = 'fill-box'; med.style.transformOrigin = 'left'; med.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1), fill .4s';
  const di = FIG.dice(el);
  const golpe = c => { c.setAttribute('r', 29); c.setAttribute('fill', modo ? '#3a3340' : '#2f3a52'); timers.push(setTimeout(() => { c.setAttribute('r', 22); c.setAttribute('fill', '#252528'); }, 170)); };
  function pinta(i) {
    modo = i; clearInterval(beat); timers.forEach(clearTimeout); timers.length = 0;
    dir.style.transform = i ? 'translate(-6px, -214px)' : 'none';
    lin.forEach(l => { l.style.opacity = i ? 0 : 1; });
    med.style.transform = `scaleX(${i ? .3 : .95})`; med.setAttribute('fill', i ? C.rose : C.green);
    di(i ? '<b>Baja a tocar.</b> Su violín suena bien, pero ya nadie marca el tiempo: cada sección entra a su ritmo y el conjunto se desordena.' : '<b>Dirige.</b> No toca una sola nota y la orquesta suena junta: marca el tiempo, decide la interpretación y escucha a todos.', i ? 'bad' : 'ok');
    beat = setInterval(() => mus.forEach(c => { if (modo) timers.push(setTimeout(() => golpe(c), Math.random() * 560)); else golpe(c); }), 720);
  }
  FIG.controles(el).opciones(['El director dirige', 'El director baja a tocar'], pinta);
  pinta(0);
  return () => { clearInterval(beat); timers.forEach(clearTimeout); };
};
