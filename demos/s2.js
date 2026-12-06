/* Figuras de la semana 2. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */

/* El ánimo de quien dirige se propaga al equipo, persona por persona */
window.DEMOS.termostato = function (el) {
  const f = FIG.lienzo(el, 900, 400), C = FIG.C, timers = [];
  const jefe = f.caja(350, 30, 200, 84, 'Tú', { tam: 30 });
  const P = [...Array(6)].map((_, i) => [150 + i * 120, 290]);
  const ptos = P.map(p => { f.nodo('line', { x1: 450, y1: 122, x2: p[0], y2: p[1] - 34, stroke: C.edge, 'stroke-width': 2 }); return f.nodo('circle', { cx: p[0], cy: p[1], r: 30, fill: C.cobalt, stroke: C.grey, 'stroke-width': 3 }); });
  ptos.forEach(c => { c.style.transition = 'fill .5s ease, stroke .5s ease'; });
  f.texto(450, 360, 'tu equipo', { tam: 21, tono: 'soft' });
  const di = FIG.dice(el);
  const M = [
    { tono: 'bad', col: C.rose, r: 'Tenso', t: '<b>Termómetro.</b> Llegas alterado y sin saludar. En minutos cada persona ajusta su ánimo al tuyo: nadie propone, nadie pregunta, todos se cuidan.', k: 'bad' },
    { tono: 'ok', col: C.green, r: 'Sereno', t: '<b>Termostato.</b> El problema es el mismo, pero dices «esto es serio y lo vamos a resolver». El equipo toma tu calma prestada y se pone a pensar.', k: 'ok' }];
  function pinta(i) {
    timers.forEach(clearTimeout); timers.length = 0;
    ptos.forEach(c => { c.setAttribute('fill', C.cobalt); c.setAttribute('stroke', C.grey); });
    jefe.tono(M[i].tono).rotulo('Tú: ' + M[i].r.toLowerCase()); di(M[i].t, M[i].k);
    [2, 3, 1, 4, 0, 5].forEach((j, n) => timers.push(setTimeout(() => { ptos[j].setAttribute('fill', M[i].col); ptos[j].setAttribute('stroke', M[i].col); }, 350 + n * 320)));
  }
  FIG.controles(el).opciones(['Llegas tenso', 'Llegas sereno'], pinta);
  pinta(0);
  return () => timers.forEach(clearTimeout);
};

window.DEMOS.ie = HG.radar({
  ejes: ['Autoconciencia', 'Autogestión', 'Conciencia social', 'Gestión de relaciones'],
  consejo: [
    'Empieza por nombrar lo que sientes tres veces al día. El mini 360 te dirá además cómo te ven.',
    'Tu herramienta de la semana es la pausa: borrador antes de enviar y pregunta antes de responder.',
    'Practica escuchar parafraseando: repite lo que entendiste antes de opinar.',
    'Practica el SBI: una retroalimentación positiva y una de mejora esta semana.'],
  intro: 'De 1 (rara vez) a 5 (casi siempre). Piensa en tu última semana difícil y califica hechos, no intenciones.'
});

window.DEMOS.secuestro = HG.pasos({
  pasos: [
    { t: 'Disparador', sub: 'el correo', d: 'Algo que lees como amenaza: una crítica en público, un tono, una copia a tu jefe.' },
    { t: 'Alarma', sub: 'la amígdala', d: 'El cuerpo reacciona primero: calor, pulso rápido, mandíbula apretada. Todavía no has pensado nada.' },
    { t: 'Pausa', sub: 'tu única salida', d: 'Aquí es donde puedes intervenir: nombrar lo que sientes, respirar, preguntar o guardar el borrador.' },
    { t: 'Razón', sub: 'ahora sí piensas', d: 'Con unos minutos, la parte que evalúa alcanza a la que reacciona. Ya puedes separar hechos de interpretaciones.' },
    { t: 'Respuesta', sub: 'elegida', d: 'Respondes al problema y no a la amenaza. Sin pausa, saltas del paso 2 directo aquí.' }],
  intro: 'La secuencia de un secuestro emocional. Avanza con «Siguiente» y fíjate dónde cabe la pausa.'
});

window.DEMOS.sbi = HG.pasos({
  pasos: [
    { t: 'Situación', sub: 'dónde y cuándo', d: '«Ayer, en la reunión con el cliente de las diez...». Ubica el momento exacto para que no suene a «siempre».' },
    { t: 'Conducta', sub: 'lo que hizo', d: '«...respondiste su pregunta con las cifras del trimestre ya listas...». Solo lo que una cámara habría grabado.' },
    { t: 'Impacto', sub: 'qué produjo', d: '«...y el cliente aprobó la propuesta sin pedir otra reunión». El efecto en ti, en el equipo o en el resultado.' },
    { t: 'Pregunta', sub: 'y escuchas', d: '«¿Tú cómo lo viste?». La retroalimentación termina en conversación, no en sentencia.' }],
  intro: 'Tres pasos y una pregunta. Avanza con «Siguiente» para armar un SBI completo.'
});

window.DEMOS.franqueza = HG.matriz({
  ejeX: 'no lo digo  →  lo digo de frente', ejeY: 'no me importas  →  me importas',
  celdas: [
    { t: 'Empatía ruinosa', sub: 'me importas, me callo', d: 'Callas para no incomodar. Parece amabilidad y deja a la persona sin lo que necesita saber para mejorar.' },
    { t: 'Franqueza radical', sub: 'me importas y te lo digo', d: 'Dices lo difícil porque te importa la persona. Con hechos, a tiempo y en privado.' },
    { t: 'Insinceridad', sub: 'ni me importas ni lo digo', d: 'No lo dices de frente, pero lo comentas con otros. Es la que más destruye confianza.' },
    { t: 'Agresión', sub: 'lo digo, no me importas', d: 'Dices la verdad sin cuidar a la persona: en público, con sarcasmo o con adjetivos. Se oye el golpe, no el mensaje.' }],
  casos: [
    { t: 'Hace dos meses las actas de tu asistente llegan con errores. No le dices nada para no hacerla sentir mal y las corriges tú.', ok: 0, why: 'Te importa, pero no la desafías. Ella sigue creyendo que lo hace bien y tú sigues corrigiendo.' },
    { t: 'En pleno comité le dices a un coordinador: «Como siempre, tu informe es un desastre».', ok: 3, why: 'Hay desafío directo, pero en público y con un juicio. La persona se defiende y no oye el contenido.' },
    { t: 'En privado: «En la presentación de hoy faltaron las cifras de costo y el cliente dudó. Quiero que te vaya bien: ¿cómo lo preparamos la próxima?».', ok: 1, why: 'Hecho, impacto, interés genuino y una pregunta. Es un SBI dicho con cuidado.' },
    { t: 'Le dices a un analista que su trabajo «está bien», y luego le comentas a tu jefe que no sirve.', ok: 2, why: 'Ni cuidado ni franqueza. Cuando se entere, y se va a enterar, pierdes su confianza y la del resto.' }],
  intro: 'Dos ejes: cuánto te importa la persona y qué tan de frente le hablas. Toca un cuadrante y luego clasifica los casos.'
});
