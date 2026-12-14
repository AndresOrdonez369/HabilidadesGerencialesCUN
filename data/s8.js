/* Semana 8 · Socialización y cierre */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[8] = {
  titulo: 'El mapa de la última sesión', lead: 'Hoy no hay tema nuevo. El pitch ya se entregó en video: hoy se discute, se revisa y se decide qué sigue.',
  nodos: [
    ['pitch', 'El pitch, ya en video', 'un minuto de novedades', 'practica', 'El video se entregó con el ACA 2 y tu junta ya lo vio. Hoy solo cuentas qué pasó desde que lo grabaste y qué dice el indicador.'],
    ['junta', 'La junta pregunta', 'retroalimentar con criterio', 'codigo', 'Tres minutos de preguntas sobre el video. Una retroalimentación SBI para reconocer y una para mejorar. Es también la base de la coevaluación.'],
    ['rpa', 'Revisión posterior', 'qué esperaba, qué pasó', 'patron', 'Cuatro preguntas sin culpables: qué esperábamos, qué pasó, por qué hubo diferencia y qué haremos distinto.'],
    ['mente', 'Mentefacto', 'el curso en una página', 'idea', 'Ubica «habilidades gerenciales»: a qué clase pertenece, de qué se diferencia, qué la caracteriza y qué tipos tiene.'],
    ['medir', 'Medir el avance', 'inventario y quiz otra vez', 'codigo', 'Repetimos el inventario y el quiz de la semana 1. La diferencia entre las dos fotos es lo que te llevas.'],
    ['plan', 'Plan de 90 días', 'una conducta, un testigo', 'practica', 'Una conducta que vas a sostener, una persona que te va a pedir cuentas y una fecha para revisarlo.']
  ],
  cables: [['pitch', 'junta', 'llamada'], ['junta', 'rpa', 'datos'], ['pitch', 'rpa', 'evento'], ['rpa', 'mente', 'llamada'], ['mente', 'medir', 'datos'], ['medir', 'plan', 'llamada'], ['rpa', 'plan', 'datos']]
};

window.CLASE = {
  n: 8, titulo: 'Socialización y cierre',
  objetivos: [
    'Responder con evidencia las preguntas de tu junta de pares sobre la intervención que presentaste en video.',
    'Retroalimentar el trabajo de otros con hechos, conducta e impacto.',
    'Revisar tu propia intervención sin buscar culpables y sacar lo que harías distinto.',
    'Sintetizar el curso en un mentefacto y comprometer una conducta para los próximos 90 días.'
  ],
  analogia: 'Los equipos que más aprenden no son los que nunca se equivocan, sino los que al terminar se sientan veinte minutos a responder cuatro preguntas: qué esperábamos que pasara, qué pasó en realidad, por qué hubo diferencia y qué haremos distinto la próxima vez. Sin culpables y sin rangos.',
  conceptos: [
    { t: 'Pitch ejecutivo', d: 'Presentación breve para quien decide. Abre con el hallazgo y la petición, sigue con la evidencia y deja la teoría para las preguntas.', ej: 'A tu comité no le cuentas la historia del proyecto: le dices qué encontraste, qué propones y qué necesitas de ellos.' },
    { t: 'Revisión posterior a la acción', d: 'Conversación corta y estructurada al terminar una tarea, centrada en aprender y no en evaluar a las personas.', ej: 'Después del cierre de mes, quince minutos: qué esperábamos, qué pasó, por qué, qué cambiamos el próximo mes.' },
    { t: 'Revisión sin culpables', d: 'Parte de que la gente actuó con la información que tenía. Pregunta cómo fue posible el error, no quién lo cometió.', ej: 'En vez de «¿quién mandó el archivo equivocado?», «¿qué hizo fácil mandar el archivo equivocado?».' },
    { t: 'Mentefacto conceptual', d: 'Diagrama que ubica un concepto frente a su clase mayor (supraordinada), lo que no es (exclusiones), sus rasgos esenciales (isoordinadas) y sus tipos (infraordinadas).', ej: 'Habilidades gerenciales no es lo mismo que conocimiento técnico ni que personalidad: esas son dos exclusiones.' },
    { t: 'Compromiso con testigo', d: 'Una conducta concreta, con fecha, que otra persona sabe que prometiste y te va a preguntar por ella.', ej: '«Los viernes le doy a cada persona una retroalimentación SBI. Laura me pregunta el último viernes de cada mes.»' }
  ],
  industria: [
    { j: 'Ejército de Estados Unidos', t: 'Convirtió la revisión posterior a la acción en rutina: cuatro preguntas tras cada operación, donde el rango no protege a nadie de las preguntas.', src: 'Darling, M., Parry, C. y Moore, J. (2005). Learning in the Thick of It. Harvard Business Review.' },
    { j: 'Pixar', t: 'Hace una revisión al terminar cada película. Para que no sea un ritual vacío, pide cinco cosas que repetirían y cinco que no.', src: 'Catmull, E. (2008). How Pixar Fosters Collective Creativity. Harvard Business Review.' },
    { j: 'Etsy', t: 'Popularizó las revisiones sin culpables en tecnología: quien cometió el error lo cuenta con detalle y sin sanción, porque es quien más sabe de cómo ocurrió.', src: 'Allspaw, J. (2012). Blameless PostMortems and a Just Culture. Etsy Code as Craft.' }
  ],
  errores: [
    { mito: 'Un buen pitch muestra todo lo que trabajé.', real: 'Un buen pitch muestra lo que la junta necesita para decidir. Lo demás va en el anexo.' },
    { mito: 'Si mi indicador no se movió, mi intervención fracasó.', real: 'En una semana casi nada se mueve. Lo que se evalúa es que mediste, que lo dices con honestidad y que sabes qué ajustar.' },
    { mito: 'Revisar lo que salió mal es buscar al responsable.', real: 'Si la revisión busca culpables, la próxima vez nadie cuenta lo que pasó. Se revisa el sistema, no a la persona.' },
    { mito: 'El curso terminó: ya tengo las habilidades.', real: 'Tienes el mapa y una primera práctica. La habilidad se instala repitiendo la conducta con alguien que te pida cuentas.' }
  ],
  taller: {
    titulo: 'la junta responde',
    desc: 'En las juntas de pares, en salas simultáneas. Los videos del pitch ya se entregaron con el ACA 2: hoy no se repiten, se discuten. Los otros dos integrantes hacen de junta directiva. Después, dos o tres casos en plenaria.',
    pasos: [
      'Un minuto de novedades: qué pasó desde que grabaste el video y qué dice el indicador hoy.',
      'Tres minutos de preguntas de la junta sobre el video. Se pregunta por evidencia, no por intenciones.',
      'Cada miembro de la junta da una retroalimentación SBI para reconocer y una para mejorar.',
      'Quien presentó anota una cosa que ajusta en su plan 30-60-90.'
    ],
    entregable: 'Un ajuste anotado en tu plan 30-60-90 y la retroalimentación escrita de tu junta. Nada de esto se califica: el ACA 2 ya está entregado.'
  },
  herramienta: {
    t: 'la revisión posterior a la acción',
    desc: 'Quince minutos con tu equipo al cerrar cualquier entrega, proyecto o mes. Úsala este mismo lunes.',
    pasos: [
      '¿Qué esperábamos que pasara? Una frase, sin discutir.',
      '¿Qué pasó en realidad? Solo hechos.',
      '¿Por qué hubo diferencia? Se pregunta por el proceso, no por la persona.',
      '¿Qué haremos distinto la próxima vez? Máximo dos cambios, con dueño.'
    ]
  },
  agenda: [
    ['0 a 10', 'Bienvenida y reglas de la junta.'],
    ['10 a 45', 'Juntas de pares en salas simultáneas: novedades, preguntas y retroalimentación.'],
    ['45 a 65', 'Dos o tres casos en plenaria y revisión posterior a la acción del curso.'],
    ['65 a 80', 'Mentefacto del grupo, comparado con el que cada quien entregó.'],
    ['80 a 95', 'Inventario y quiz de la semana 1 otra vez. Plan personal de 90 días.'],
    ['95 a 105', 'Autoevaluación, coevaluación y cierre.']
  ],
  tarea: [
    'Responde la autoevaluación y la coevaluación en C Digital.',
    'Si alguien de tu junta no ha visto tu video, compártele el enlace de nuevo: lo necesita para la coevaluación.',
    'Agenda hoy la primera revisión de tu plan de 90 días con la persona que te va a pedir cuentas.',
    'Haz una revisión posterior a la acción con tu equipo antes de que termine el mes.'
  ],
  lecturas: [
    'Darling, M., Parry, C. y Moore, J. (2005). Learning in the Thick of It. Harvard Business Review.',
    'Catmull, E. (2008). How Pixar Fosters Collective Creativity. Harvard Business Review.',
    'Whetten, D. y Cameron, K. (2016). Desarrollo de habilidades directivas (9.ª ed.). Pearson.',
    'Giraud, L., Zaher, A., Hernandez, S. y Akram, A. (2023). The impacts of artificial intelligence on managerial skills. Journal of Decision Systems, 32(3), 566-599.'
  ],
  slides: [
    { kind: 'portada', title: 'Socialización y cierre',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 8 de 8' }],
      nota: 'Mientras entran, pide que tengan a mano el enlace de su video y su plan 30-60-90. Hoy hablas poco: tu trabajo es cuidar los tiempos.' },
    { kind: 'idea', title: 'Hoy ustedes son la junta directiva',
      lead: 'No hay tema nuevo. El pitch ya está en video: hoy se discute y se decide qué sigue.',
      full: [{ linea: [{ t: 'La junta pregunta', sub: 'min 10 a 45', d: 'Sobre el pitch que ya vio.' }, { t: 'Revisión del curso', sub: 'min 45 a 65', d: 'Sin culpables.' }, { t: 'Mentefacto', sub: 'min 65 a 80', d: 'El curso en una página.' }, { t: 'Plan de 90 días', sub: 'min 80 a 105', d: 'Con testigo.' }], pasos: true }, { clave: 'Una junta no aplaude ni destruye: pregunta por la evidencia.', paso: true }],
      nota: 'Deja clara la agenda y los tiempos. Recuerda que la coevaluación se basa en el video, en lo que vean hoy y en las dos reuniones de la junta.' },
    { kind: 'codigo', title: 'Tu pitch en video, en cuatro movimientos',
      lead: 'Antes de recibir preguntas, míralo como lo vio tu junta.',
      left: [{ fig: 'pitch' }],
      right: [{ ul: ['Abre con el hallazgo, no con la teoría.', 'Un número antes y un número después.', 'Di lo que no funcionó: da credibilidad.'], pasos: true }, { clave: '¿En cuál de los cuatro gastaste más tiempo?', paso: true }],
      izq: 60,
      nota: 'Recorre los cuatro pasos de la figura en un minuto. El error típico es gastar tres minutos en contexto: pide que cada quien ubique dónde se le fue el tiempo en su video.' },
    { kind: 'actividad', title: 'Taller: la junta responde',
      lead: 'Juntas de pares en salas simultáneas · 35 minutos',
      left: [{ ol: ['Un minuto: qué pasó desde que grabaste.', 'Tres minutos de preguntas sobre el video.', 'Cada par: un SBI para reconocer y uno para mejorar.', 'Quien presentó anota un ajuste a su plan.'], pasos: true }],
      right: [{ panel: [{ p: '«Me gustó mucho» no ayuda.' }, { p: '«Cuando mostraste la línea base, entendí el problema en diez segundos» sí.' }], h: 'Retroalimenta con SBI', paso: true }],
      nota: 'Diez minutos por persona. Nadie repite el pitch: si alguien de la junta no vio un video, lo ven ahí mismo y se acorta la ronda. Pasa por las salas solo a medir el tiempo. Al volver, pide voluntarios o elige dos o tres casos distintos entre sí para la plenaria.' },
    { kind: 'analogia', title: 'Mirar la repetición, sin culpables',
      lead: 'La revisión posterior a la acción: cuatro preguntas, quince minutos.',
      left: [{ fig: 'rpa' }],
      right: [{ p: 'Los equipos que más aprenden no son los que menos fallan.' }, { clave: 'Son los que se sientan a revisar cuando todavía se acuerdan.', paso: true }],
      izq: 60,
      nota: 'Haz la revisión del propio curso con el grupo, en vivo: qué esperaban en la semana 1, qué pasó, por qué, qué harían distinto. Anota lo que digan: es tu insumo para la próxima cohorte.' },
    { kind: 'industria', title: 'Quiénes lo hacen por rutina',
      full: [{ juegos: [
        { j: 'Ejército de EE. UU.', t: 'Cuatro preguntas tras cada operación. El rango no protege a nadie de las preguntas.', src: 'Darling, Parry y Moore (2005), HBR' },
        { j: 'Pixar', t: 'Al terminar cada película: cinco cosas que repetirían y cinco que no.', src: 'Catmull (2008), HBR' },
        { j: 'Etsy', t: 'Quien cometió el error lo cuenta con detalle y sin sanción: es quien más sabe.', src: 'Allspaw (2012), Code as Craft' }], pasos: true }],
      nota: 'Pregunta: ¿en su organización, qué pasa con quien cuenta un error? La respuesta dice si allí se puede aprender. Conecta con seguridad psicológica de la semana 5.' },
    { kind: 'reto', title: 'El indicador no se movió. ¿Y ahora?',
      left: [{ p: 'Tu línea base eran 6 entregas tardías al mes. Tras la primera semana de intervención, el ritmo sigue igual.' }, { check: { q: '¿Qué le dices a la junta?', opts: ['Que la intervención funcionó, porque el ambiente mejoró.', 'Nada: omites el indicador y hablas del plan.', 'Que no se ha movido, qué esperabas a esta altura, y qué señal temprana vas a mirar la próxima semana.', 'Que el problema era otro y cambias de tensión.'], ok: 2, why: 'Una semana es poco. La junta confía en quien mide, dice lo que ve y sabe qué mirar después. Maquillar u omitir el dato destruye la credibilidad del resto del pitch.' } }],
      right: [{ panel: [{ p: 'La honestidad con el dato puntúa más que un resultado bonito.' }], h: 'Está en la rúbrica', paso: true }],
      nota: 'Úsala justo antes de las plenarias si viste videos triunfalistas. Refuerza que la rúbrica del ACA 2 premia la lectura honesta del indicador.' },
    { kind: 'idea', title: 'Mentefacto: el curso en una página',
      lead: 'Ya entregaste el tuyo. Armamos el del grupo y lo comparas.',
      full: [{ tabla: { head: ['Parte', 'Pregunta', 'En nuestro caso'], rows: [['Supraordinada', '¿A qué clase mayor pertenece?', 'Competencias directivas'], ['Exclusiones', '¿Qué no es?', 'Conocimiento técnico · rasgos de personalidad'], ['Isoordinadas', '¿Qué la caracteriza?', 'Conductas observables, entrenables, que logran resultados a través de otros'], ['Infraordinadas', '¿Qué clases tiene?', 'Personales · interpersonales · grupales']] }, pasos: true }],
      nota: 'Construye la tabla preguntando, fila por fila, antes de revelar. Pide un ejemplo del curso para cada clase de la última fila. Cada quien compara con el que entregó en el ACA 2: no se vuelve a subir.' },
    { kind: 'demo', title: 'El inventario, ocho semanas después',
      lead: 'Los mismos cinco ejes de la semana 1. Compara con lo que anotaste ese día.',
      left: [{ fig: 'inventario8' }],
      right: [{ p: '¿Subió tu eje más bajo?' }, { p: '¿Bajó alguno? A veces pasa: ahora sabes lo que no sabías.', paso: true }, { clave: 'La diferencia entre las dos fotos es lo que te llevas.', paso: true }],
      izq: 62,
      nota: 'Tres minutos en silencio. Luego abre el quiz de conceptos previos desde el sitio y que lo respondan de nuevo: el sitio les muestra su intento anterior.' },
    { kind: 'actividad', title: 'Tu plan de 90 días cabe en una frase',
      full: [{ linea: [{ t: 'Una conducta', d: 'No una intención.' }, { t: 'Un testigo', d: 'Alguien que te pedirá cuentas.' }, { t: 'Una fecha', d: 'En el calendario de los dos.' }], pasos: true }, { panel: [{ p: '«Cada viernes doy una retroalimentación SBI a cada persona de mi equipo. Laura me pregunta el último viernes del mes.»' }], h: 'Así se ve', tono: 'bueno', paso: true }, { pie: 'Escríbela en el chat antes de salir.', paso: true }],
      nota: 'Pide que todos escriban su frase en el chat al mismo tiempo. Lee tres en voz alta. Es el compromiso con testigo: funciona porque lo vieron otros.' },
    { kind: 'idea', title: 'Para cerrar la nota: auto y coevaluación',
      lead: 'Se responden en C Digital. Valen 4 % cada una.',
      full: [{ mapa: [['Autoevaluación', 'Ocho afirmaciones sobre hechos de estas semanas y dos preguntas abiertas'], ['Coevaluación', 'Cinco afirmaciones y un SBI por cada integrante de tu junta']], de: 'Instrumento', a: 'Qué respondes', pasos: true }, { clave: 'Si tu nota y la de tus pares difieren más de un punto, no baja: se conversa. Es tu ventana de Johari.', paso: true }],
      nota: 'Muestra los dos instrumentos en el sitio. Insiste en que la coevaluación es confidencial y que solo entregas el promedio.' },
    { kind: 'cierre', title: 'Lo que te llevas del curso',
      left: [{ ol: ['Dirigir se mide por lo que logra tu gente.', 'Lo que no ves de ti se descubre preguntando.', 'La conversación que aplazas se cobra con intereses.', 'Un plan sin conducta propia es una lista de quejas.'], pasos: true }],
      right: [{ panel: [{ ul: ['Auto y coevaluación en C Digital.', 'Primera revisión de tu plan, agendada.', 'Una revisión posterior a la acción con tu equipo.'] }], h: 'Lo que sigue', paso: true }],
      nota: 'Cierra con una ronda de una palabra en el chat. Agradece la honestidad de las bitácoras: es lo más difícil de lo que hicieron.' }
  ],
  quiz: [
    { tema: 'Pitch', q: '¿Con qué conviene abrir un pitch de cinco minutos ante una junta?', opts: ['Con el hallazgo principal y lo que pides.', 'Con el marco teórico.', 'Con la historia completa del equipo.', 'Con los agradecimientos.'], ok: 0, why: 'Quien decide necesita primero qué encontraste y qué propones. La teoría y el contexto van después, si preguntan.' },
    { tema: 'Revisión posterior a la acción', q: '¿Cuál de estas preguntas NO pertenece a una revisión posterior a la acción?', opts: ['¿Qué esperábamos que pasara?', '¿Qué pasó en realidad?', '¿Quién tuvo la culpa?', '¿Qué haremos distinto la próxima vez?'], ok: 2, why: 'La revisión busca aprender del proceso. Si busca culpables, la próxima vez nadie cuenta lo que pasó.' },
    { tema: 'Evidencia', q: 'Tu indicador no cambió tras la primera semana de intervención. ¿Qué haces en el informe?', opts: ['Lo omites para no debilitar el trabajo.', 'Lo reportas tal cual, explicas qué esperabas a esta altura y qué señal mirarás después.', 'Cambias de indicador por uno que sí mejoró.', 'Afirmas que mejoró el clima.'], ok: 1, why: 'La lectura honesta del dato es lo que hace creíble todo lo demás, y es lo que evalúa la rúbrica.' },
    { tema: 'Mentefacto', q: 'En el mentefacto de «habilidades gerenciales», ¿dónde va «conocimiento técnico del área»?', opts: ['Supraordinada', 'Isoordinada', 'Infraordinada', 'Exclusión'], ok: 3, why: 'Es un concepto cercano que no es lo mismo: por eso se excluye. Saber del oficio no equivale a saber dirigir.' },
    { tema: 'Compromiso', q: '¿Cuál de estos es un compromiso útil para los próximos 90 días?', opts: ['«Voy a ser mejor líder.»', '«Voy a comunicarme más con mi equipo.»', '«Los lunes reviso prioridades con cada persona quince minutos; mi jefe me pregunta cada mes.»', '«Voy a aplicar lo aprendido.»'], ok: 2, why: 'Tiene una conducta observable, una frecuencia y un testigo. Las otras son intenciones: no se pueden cumplir ni incumplir.' },
    { tema: 'Coevaluación', q: 'Tu autoevaluación es 4,8 y tus pares te pusieron 3,6. ¿Cuál es la mejor lectura?', opts: ['Tus pares fueron injustos.', 'Hay un área ciega: vale la pena preguntar qué vieron ellos que tú no.', 'Debes bajarte la nota la próxima vez.', 'Las coevaluaciones no sirven.'], ok: 1, why: 'Es la ventana de Johari de la semana 1 en acción. La diferencia no es un castigo: es información que solo ellos tenían.' }
  ]
};
