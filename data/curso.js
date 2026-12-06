/* Habilidades Gerenciales · Especialización en Alta Gerencia · CUN
   ============================================================
   PARA REUTILIZAR EL CURSO EN OTRO PERIODO, EDITA SOLO ESTE BLOQUE.
   Todas las fechas del sitio (hub, slides, plan, ACA 1, ACA 2) se calculan desde aquí.
   ============================================================ */
window.CALENDARIO = {
  inicio: '2026-11-23',          // lunes de la semana 1 (AAAA-MM-DD)
  diaClase: 4,                   // 1 = lunes ... 7 = domingo
  hora: '6:00 p. m. a 7:45 p. m.',
  periodo: '26ES6 · Bloque 1',
  grupo: '55ES5',
  sesionesMovidas: [5, 6],       // semanas cuya clase cae en festivo y se mueve de día (deja [] si ninguna)
  docente: 'Andrés Ordóñez-Bolaños'
};

(function () {
  const K = window.CALENDARIO;
  const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const [y, m, d] = K.inicio.split('-').map(Number);
  const mas = dias => new Date(y, m - 1, d + dias);
  const p2 = n => String(n).padStart(2, '0');
  const iso = f => `${f.getFullYear()}-${p2(f.getMonth() + 1)}-${p2(f.getDate())}`;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  /* formatos: iso · num (23/11/2026) · corto (26 nov) · dia (Jueves 26 nov) · largo (jueves 26 de noviembre de 2026) */
  const fmt = (f, como) => como === 'iso' ? iso(f) : como === 'num' ? `${p2(f.getDate())}/${p2(f.getMonth() + 1)}/${f.getFullYear()}`
    : como === 'corto' ? `${f.getDate()} ${MES[f.getMonth()].slice(0, 3)}` : como === 'dia' ? `${cap(DIA[f.getDay()])} ${f.getDate()} ${MES[f.getMonth()].slice(0, 3)}`
    : `${DIA[f.getDay()]} ${f.getDate()} de ${MES[f.getMonth()]} de ${f.getFullYear()}`;
  /* qué: ini (lunes) · fin (domingo) · clase (día de la sesión) · reporte (miércoles siguiente al cierre) */
  const fecha = (semana, que, como) => fmt(mas((semana - 1) * 7 + ({ ini: 0, fin: 6, clase: K.diaClase - 1, reporte: 9 }[que] || 0)), como || 'largo');

  const base = [
    { n: 1, fase: 'Dirigirme', corto: 'El oficio de dirigir', titulo: 'El oficio de dirigir',
      idea: 'Dirigir es otro oficio: se mide por lo que logra tu gente, no por lo que haces tú.', herramientas: 'Katz, roles de Mintzberg, inventario de habilidades, ventana de Johari', peso: '',
      pregunta: '¿Qué cambia cuando tu trabajo deja de ser hacer y pasa a ser lograr que otros hagan?',
      temas: 'Qué hace de verdad un gerente. Habilidades técnicas, humanas y conceptuales. Los roles de Mintzberg. Autoconciencia: la brecha entre cómo me veo y cómo me ven. Acuerdo pedagógico y elección del caso propio.',
      analogia: 'el director de orquesta: es el único que no toca ningún instrumento, y aun así de él depende cómo suena.',
      entrega: 'Quiz de conceptos previos', entregaTipo: 'q',
      antes: { t: 'Quiz de conceptos previos', p: 'Diez situaciones de dirección para saber de dónde partimos. No es nota.', h: 'quiz.html?s=diag', a: 'Responder el quiz' } },
    { n: 2, fase: 'Dirigirme', corto: 'Inteligencia emocional', titulo: 'Inteligencia emocional',
      idea: 'Quien dirige no solo siente el clima de la sala: lo fija.', herramientas: 'Cuatro dominios de Goleman, pausa, retroalimentación SBI, escucha activa', peso: '30 %',
      pregunta: '¿Cómo dirijo mis emociones para que no terminen dirigiendo a mi equipo?',
      temas: 'El modelo de Goleman. Secuestro emocional y autorregulación bajo presión. Empatía que no es blandura. Dar retroalimentación que se pueda oír.',
      analogia: 'el termómetro y el termostato: el termómetro solo marca la temperatura de la sala; el termostato la cambia.',
      entrega: 'Quiz-parcial · Corte I · 30 %', entregaTipo: 'c' },
    { n: 3, fase: 'Decidir', corto: 'Creativity Workshop', titulo: 'Creativity Workshop: decidir distinto',
      idea: 'Primero se abren opciones y después se juzgan. Nunca al mismo tiempo.', herramientas: 'Divergir y converger, SCAMPER, seis sombreros, premortem, sesgos', peso: '',
      pregunta: '¿Cómo consigo más y mejores opciones antes de decidir, cuando no hay tiempo ni presupuesto?',
      temas: 'Creatividad como método y no como talento. Divergir y converger. SCAMPER y seis sombreros aplicados a problemas de gestión. Sesgos que estrechan la decisión. Premortem.',
      analogia: 'el acelerador y el freno: los dos sirven, pero pisarlos al mismo tiempo quema el motor.',
      entrega: 'Abre ACA 1', entregaTipo: '' },
    { n: 4, fase: 'Dirigir personas', corto: 'Liderazgo siglo XXI', titulo: 'Liderazgo para el siglo XXI',
      idea: 'No hay un estilo correcto: hay un estilo para esta persona en esta tarea.', herramientas: 'Liderazgo situacional, transformacional, delegación, modelo GROW', peso: '',
      pregunta: '¿Cómo lidero a personas distintas, que saben más que yo de su tema, sin controlar todo ni soltar todo?',
      temas: 'De jefe a líder. Liderazgo situacional. Transaccional y transformacional. Delegar sin abandonar. Conversaciones de coaching con GROW. Liderar equipos remotos y con inteligencia artificial.',
      analogia: 'el jardinero y el ajedrecista: el ajedrecista mueve cada pieza; el jardinero crea las condiciones para que crezcan solas.',
      entrega: 'Asesoría ACA 1', entregaTipo: 'q' },
    { n: 5, fase: 'Dirigir personas', corto: 'Trabajo en equipo', titulo: 'Trabajo en equipo',
      idea: 'Un equipo no es gente buena junta: es gente que se atreve a decirse las cosas.', herramientas: 'Tuckman, cinco disfunciones, seguridad psicológica, acuerdos de equipo', peso: '30 %',
      pregunta: '¿Por qué un grupo de gente capaz no siempre es un buen equipo, y qué puedo hacer yo al respecto?',
      temas: 'Grupo contra equipo. Las etapas de Tuckman. Las cinco disfunciones de Lencioni. Seguridad psicológica. Reuniones que deciden. Seminario Alemán con los diagnósticos del ACA 1.',
      analogia: 'la parada en pits: veinte personas, dos segundos, y nadie mira lo que hace el otro porque confía en que lo hará.',
      entrega: 'Entrega ACA 1 · 30 %', entregaTipo: 'c' },
    { n: 6, fase: 'Conflicto', corto: 'Conflictos I', titulo: 'Conflictos I: la conversación difícil',
      idea: 'El conflicto que no se conversa no desaparece: se cobra después, con intereses.', herramientas: 'Thomas-Kilmann, escalera de inferencias, hechos contra juicios, guion de apertura', peso: '',
      pregunta: '¿Cómo digo lo que hay que decir sin romper la relación ni tragarme el problema?',
      temas: 'Conflicto de tarea y conflicto de relación. Los cinco estilos de Thomas-Kilmann. La escalera de inferencias. Comunicación asertiva. Preparar y abrir una conversación difícil.',
      analogia: 'la olla a presión: la válvula no es un defecto de la olla, es lo que evita que explote.',
      entrega: 'Abre ACA 2', entregaTipo: '' },
    { n: 7, fase: 'Conflicto', corto: 'Conflictos II', titulo: 'Conflictos II: negociar y mediar',
      idea: 'Se negocian intereses, no posiciones. Y se llega con alternativa.', herramientas: 'Método Harvard, MAAN, zona de acuerdo, criterios objetivos, mediación', peso: '32 %',
      pregunta: '¿Cómo llego a un acuerdo que la otra parte también quiera cumplir?',
      temas: 'Posiciones e intereses. El método Harvard. MAAN y zona de posible acuerdo. Criterios objetivos. El gerente como mediador. Comunicar en crisis.',
      analogia: 'las dos hermanas y la naranja: se la pelean, la parten por la mitad, y resulta que una quería el jugo y la otra la cáscara.',
      entrega: 'Entrega ACA 2 · 32 %', entregaTipo: 'c' },
    { n: 8, fase: 'Cierre', corto: 'Cierre', titulo: 'Socialización y cierre',
      idea: 'Una intervención se defiende con un hecho, una cifra y lo que harías distinto.', herramientas: 'Preguntas de la junta, mentefacto, plan de 90 días, revisión posterior a la acción', peso: '8 %',
      pregunta: '¿Qué intervención defenderías delante de tu junta directiva, y qué harías distinto la próxima vez?',
      temas: 'Socialización de las intervenciones a partir de los pitch en video. Mentefacto del curso. Plan personal de 90 días. El quiz inicial otra vez para medir el avance.',
      analogia: 'la revisión posterior a la acción: qué esperábamos, qué pasó, por qué, y qué haremos distinto.',
      entrega: 'Auto y coevaluación · 8 %', entregaTipo: 'c' }
  ];
  const semanas = base.map(s => {
    const movida = K.sesionesMovidas.includes(s.n);
    return Object.assign(s, { ini: fecha(s.n, 'ini', 'iso'), fin: fecha(s.n, 'fin', 'iso'), movida,
      fechaTxt: movida ? `Semana ${fecha(s.n, 'ini', 'corto')} a ${fecha(s.n, 'fin', 'corto')}` : fecha(s.n, 'clase', 'dia') });
  });

  /* cortes: [corte, qué se evalúa, semana de apertura, semana de cierre, peso, enlace] */
  const cortes = [
    ['I', 'Quiz-parcial: veinte situaciones de criterio gerencial (se presenta en C Digital)', 1, 2, '30 %', ''],
    ['II', 'ACA 1 · La radiografía: diagnóstico gerencial de mí y de mi equipo', 3, 5, '30 %', 'docs/aca1.html'],
    ['III', 'ACA 2 · La intervención: plan, conversación real y pitch en video', 6, 7, '32 %', 'docs/aca2.html'],
    ['III', 'Autoevaluación', 6, 7, '4 %', 'docs/auto-coevaluacion.html'],
    ['III', 'Coevaluación de la junta de pares', 6, 7, '4 %', 'docs/auto-coevaluacion.html']
  ];

  window.CURSO = {
    nombre: 'Habilidades Gerenciales', marca: 'HG·AG', clave: 'hgag',
    programa: 'Especialización en Alta Gerencia', escuela: 'Escuela de Transformación Empresarial',
    lema: 'Ocho encuentros para pasar de ser quien mejor hace el trabajo a ser quien logra que el equipo lo haga, se lo diga y lo sostenga.',
    datos: `Docente: ${K.docente} · ${cap(DIA[K.diaClase % 7])}, ${K.hora} · ${fecha(1, 'ini', 'corto')} ${mas(0).getFullYear()} a ${fecha(8, 'fin', 'corto')} ${mas(55).getFullYear()} · ${K.periodo}`,
    pie: `Habilidades Gerenciales · Especialización en Alta Gerencia · Escuela de Transformación Empresarial · CUN · ${K.periodo} · Grupo ${K.grupo} · Docente: ${K.docente}. Los casos de taller son ficticios y se crearon para este curso.`,
    fases: [['Dirigirme', 'Empieza por ti'], ['Decidir', 'Abrir opciones'], ['Dirigir personas', 'Líder y equipo'], ['Conflicto', 'Conversar y negociar'], ['Cierre', 'Defender y aprender']],
    semanas, cortes, fecha, cal: K
  };

  /* Rellena fechas en cualquier página: <span data-f="fin:5"></span>  ·  <span data-f="clase:2:dia"></span>  (qué : semana : formato) */
  window.CURSO.pintarFechas = raiz => (raiz || document).querySelectorAll('[data-f]').forEach(e => { const [que, sem, como] = e.dataset.f.split(':'); e.textContent = que === 'docente' ? K.docente : que === 'periodo' ? K.periodo : que === 'grupo' ? K.grupo : que === 'hora' ? K.hora : fecha(+sem, que, como); });
})();
