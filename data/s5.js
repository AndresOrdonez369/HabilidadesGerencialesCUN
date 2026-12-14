/* Semana 5 · Trabajo en equipo. Valida con: node tools/validar.js 5 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[5] = {
  titulo: 'Hoy armamos este mapa', lead: 'Siete temas. Un cable va de lo que necesitas primero a lo que se construye encima.',
  nodos: [
    ['equipo', 'Grupo o equipo', 'Katzenbach y Smith', 'idea', 'Un grupo suma entregas individuales. Un equipo tiene una meta que nadie logra solo y se rinde cuentas entre sí.'],
    ['tuckman', 'Etapas del equipo', 'Tuckman', 'patron', 'Formación, conflicto, normas y desempeño. El conflicto no es una falla: es una etapa que hay que atravesar.'],
    ['lencioni', 'Cinco disfunciones', 'la pirámide de Lencioni', 'patron', 'Sin confianza no hay debate; sin debate no hay compromiso; sin compromiso nadie exige; y los resultados se pierden.'],
    ['segur', 'Seguridad psicológica', 'Edmondson', 'idea', 'La creencia compartida de que aquí se puede preguntar, discrepar y admitir un error sin ser castigado.'],
    ['tamano', 'Tamaño y canales', 'n(n-1)/2', 'riesgo', 'Cada persona que entra multiplica las conversaciones posibles. Los equipos grandes se ahogan en coordinación.'],
    ['acuerdos', 'Reuniones y acuerdos', 'decidir y dejar escrito', 'codigo', 'Una reunión sirve si termina con decisiones, responsables y fechas. Los acuerdos de equipo dicen cómo trabajamos.'],
    ['seminario', 'Seminario Alemán', 'los diagnósticos del ACA 1', 'practica', 'Relator, correlator y protocolante discuten cada diagnóstico. Es el último ajuste antes de entregar el ACA 1.']
  ],
  cables: [['equipo', 'tuckman', 'llamada'], ['equipo', 'lencioni', 'llamada'], ['lencioni', 'segur', 'datos'], ['tuckman', 'acuerdos', 'datos'], ['equipo', 'tamano', 'evento'], ['tamano', 'acuerdos', 'evento'], ['segur', 'seminario', 'llamada'], ['acuerdos', 'seminario', 'llamada']]
};

window.CLASE = {
  n: 5, titulo: 'Trabajo en equipo',
  objetivos: [
    'Distinguir un grupo de trabajo de un equipo y decidir cuál necesita tu área.',
    'Ubicar a tu equipo en las etapas de Tuckman y saber qué le toca hacer al líder en cada una.',
    'Usar las cinco disfunciones de Lencioni para leer por qué un equipo de gente capaz no rinde.',
    'Explicar qué es seguridad psicológica, qué no es, y nombrar tres conductas tuyas que la suben o la bajan.',
    'Sustentar y contrastar tu diagnóstico del ACA 1 en un Seminario Alemán.'
  ],
  analogia: 'En una parada en pits de Fórmula 1 trabajan unas veinte personas alrededor de un carro durante unos dos segundos. Nadie mira lo que hace el de al lado: cada uno confía en que el otro hará su parte, porque lo ensayaron cientos de veces y porque después de cada parada revisan juntos qué falló, sin buscar culpables. No son los veinte mejores mecánicos del mundo: son veinte personas que se atreven a decirse las cosas.',
  conceptos: [
    { t: 'Equipo', d: 'Un número pequeño de personas con habilidades complementarias, comprometidas con un propósito común, metas de desempeño y una forma de trabajo, de las que se hacen mutuamente responsables (Katzenbach y Smith).', ej: 'Cinco asesores que reportan cada uno su meta al jefe son un grupo. Cinco personas que responden juntas por el tiempo de respuesta al cliente son un equipo.' },
    { t: 'Etapas de Tuckman', d: 'Todo equipo pasa por formación (cortesía), conflicto (choques por roles y formas de trabajar), normas (acuerdos) y desempeño. Un cambio de integrantes lo devuelve al inicio.', ej: 'Tu comité llevaba un año funcionando bien; entró un gerente nuevo y volvieron las discusiones sobre quién decide qué.' },
    { t: 'Cinco disfunciones', d: 'Pirámide de Lencioni: ausencia de confianza, temor al conflicto, falta de compromiso, evitar la rendición de cuentas y desatención a los resultados. Cada una sostiene a la siguiente.', ej: 'En la reunión todos dicen que sí. En el pasillo, cada uno explica por qué no va a funcionar. El problema no es de compromiso: es de confianza.' },
    { t: 'Seguridad psicológica', d: 'Creencia compartida de que el equipo es un lugar seguro para asumir riesgos interpersonales: preguntar, pedir ayuda, discrepar o admitir un error (Edmondson, 1999).', ej: 'Una auxiliar se atreve a decir «creo que esa dosis está mal» delante del médico, y el médico le agradece.' },
    { t: 'Canales de comunicación', d: 'Entre n personas hay n(n-1)/2 conversaciones posibles. Con 5 son 10; con 10 son 45. El costo de coordinar crece más rápido que el equipo.', ej: 'Sumaste tres personas al proyecto atrasado y ahora se atrasa más: todos pasan el día poniéndose al tanto.' },
    { t: 'Acuerdos de equipo', d: 'Reglas explícitas y pocas sobre cómo se decide, cómo se discrepa, cómo se avisa un atraso y qué queda por escrito. Se construyen con el equipo, no se decretan.', ej: '«Si voy a incumplir una fecha, aviso apenas lo sé, no el día de la entrega.»' }
  ],
  industria: [
    { j: 'Google · Proyecto Aristóteles', t: 'Estudió 180 equipos buscando la fórmula del equipo perfecto. No importó tanto quién estaba en el equipo como la manera en que se trataban: el primer factor fue la seguridad psicológica.', src: 'Duhigg, C. (2016). What Google Learned From Its Quest to Build the Perfect Team. The New York Times Magazine.' },
    { j: 'Hospital Great Ormond Street y Ferrari', t: 'Médicos de un hospital infantil de Londres estudiaron las paradas en pits de Fórmula 1 para rediseñar el traslado de pacientes de cirugía a cuidados intensivos. Con roles y secuencia claros bajaron los errores.', src: 'Catchpole, K. et al. (2007). Patient handover from surgery to intensive care: using Formula 1 pit-stop and aviation models. Pediatric Anesthesia, 17(5), 470-478.' },
    { j: 'Pixar · el Braintrust', t: 'Cada película se muestra sin terminar ante un grupo de colegas que dice con franqueza qué no funciona. El grupo no tiene autoridad: el director decide qué hacer con lo que oye.', src: 'Catmull, E. (2008). How Pixar Fosters Collective Creativity. Harvard Business Review.' }
  ],
  errores: [
    { mito: 'Si contrato a los mejores, tendré el mejor equipo.', real: 'El talento individual explica poco. Pesa más cómo se hablan: si se escuchan por turnos y si se atreven a discrepar.' },
    { mito: 'Un buen equipo es uno donde no hay conflictos.', real: 'La ausencia de conflicto suele ser miedo. Los equipos que rinden discuten las ideas con fuerza y no lo toman como algo personal.' },
    { mito: 'Seguridad psicológica es ser amables y bajar la exigencia.', real: 'Es poder decir la verdad sin miedo. Combinada con exigencia alta produce aprendizaje; sin exigencia, solo comodidad.' },
    { mito: 'El proyecto va atrasado: metamos más gente.', real: 'Cada persona nueva agrega canales de comunicación y tiempo de inducción. A menudo el equipo más grande avanza más lento.' }
  ],
  taller: {
    titulo: 'Seminario Alemán con los diagnósticos del ACA 1',
    desc: 'En salas de tres personas, unos 35 minutos. Cada quien trae su diagnóstico casi terminado. Es la última oportunidad de ponerlo a prueba antes de entregarlo, y es también un ejercicio de equipo: discrepar con respeto y dejar registro.',
    pasos: [
      'Asignen roles para la primera ronda: relator, correlator y protocolante. En cada ronda rotan.',
      'El relator presenta su diagnóstico en cinco minutos: el equipo, las tres tensiones con hechos, la causa raíz y la tensión priorizada.',
      'El correlator lo contrasta en tres minutos: qué hecho falta, qué otra causa explicaría lo mismo, qué juicio se coló como hecho.',
      'Discusión abierta de dos minutos. El protocolante registra acuerdos, disensos y preguntas sin resolver.',
      'Roten hasta que los tres hayan sido relatores. Cada uno se lleva el protocolo de su ronda.'
    ],
    entregable: 'El protocolo de tu ronda (acuerdos, disensos y dos ajustes que harás). Va como anexo del ACA 1, que se entrega en C Digital al cierre de la semana 5.'
  },
  herramienta: {
    t: 'la reunión que decide',
    desc: 'Tres reglas para tu próxima reunión de equipo. No cuestan nada y se notan desde la primera vez.',
    pasos: [
      'En la citación escribe la decisión que se va a tomar, no el tema. «Decidir el proveedor de transporte», no «Transporte».',
      'Abre con una ronda: cada persona dice su posición en un minuto antes de que hables tú. Si hablas primero, los demás se alinean.',
      'Pide de forma explícita el desacuerdo: «¿Qué estamos dejando de ver?». Agradece al primero que discrepe.',
      'Cierra leyendo en voz alta qué se decidió, quién hace qué y para cuándo. Envíalo por escrito antes de una hora.'
    ]
  },
  agenda: [
    ['0 a 10', 'Dilema de entrada: los cinco mejores analistas rinden menos que un equipo promedio.'],
    ['10 a 30', 'Marco: grupo y equipo, Tuckman, las cinco disfunciones.'],
    ['30 a 40', 'Ejemplo propio del docente: un equipo repartido en varios husos horarios.'],
    ['40 a 55', 'Seguridad psicológica, tamaño del equipo, reuniones y acuerdos.'],
    ['55 a 90', 'Taller: Seminario Alemán con los diagnósticos del ACA 1.'],
    ['90 a 98', 'Plenaria: un disenso por sala y qué ajuste dejó.'],
    ['98 a 105', 'Lista de chequeo de la entrega del ACA 1, cierre y tarea.']
  ],
  tarea: [
    'Ajusta tu diagnóstico con el protocolo del seminario y entrega el ACA 1 en C Digital antes del cierre de la semana 5.',
    'Aplica las tres reglas de la reunión que decide en tu próxima reunión de equipo y anota qué cambió.',
    'Propón a tu equipo un primer acuerdo de trabajo: cómo se avisa un atraso.',
    'En la semana 6 abre el ACA 2. Piensa qué conversación llevas tiempo aplazando en tu caso.'
  ],
  lecturas: [
    'Katzenbach, J. y Smith, D. (1993). The Discipline of Teams. Harvard Business Review.',
    'Edmondson, A. (1999). Psychological Safety and Learning Behavior in Work Teams. Administrative Science Quarterly, 44(2), 350-383.',
    'Lencioni, P. (2003). Las cinco disfunciones de un equipo. Empresa Activa.',
    'Montaño, S. A. M. (2016). Comunicación efectiva y trabajo en equipo. Biblioteca CUN (ebookcentral).'
  ],
  slides: [
    { kind: 'portada', title: 'Trabajo en equipo',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 5 de 8' }],
      nota: 'Mientras entran, pregunta en el chat: ¿cuál es el mejor equipo del que han hecho parte, en el trabajo o fuera de él? Una frase de por qué. Vas a usar esas respuestas en la slide de grupo y equipo.' },
    { kind: 'reto', title: 'Los cinco mejores, el peor resultado',
      lead: 'Armaste un equipo con los cinco analistas más brillantes de la empresa.',
      left: [{ p: 'Seis meses después rinde menos que otro equipo de gente promedio. En las reuniones casi nadie contradice a nadie.' }, { clave: '¿Qué miras primero?', paso: true }],
      right: [{ check: { q: '', opts: ['Si de verdad son tan brillantes como decían sus evaluaciones.', 'Si las metas individuales están bien definidas.', 'Cómo se hablan: si preguntan, discrepan y admiten errores.', 'Si necesitan a alguien más con experiencia.'], ok: 2, why: 'El silencio en las reuniones es la pista. Cuando nadie contradice a nadie, las ideas no se ponen a prueba y los errores se descubren tarde. El talento estaba; faltaba poder usarlo en voz alta.' } }],
      nota: 'Que voten antes. Pregunta quién ha estado en un equipo de gente brillante que no funcionó y qué pasaba en las reuniones. No expliques todavía por qué.' },
    { kind: 'analogia', title: 'Veinte personas, dos segundos',
      left: [{ fig: 'pits' }],
      right: [{ ul: ['En una parada en pits nadie mira lo que hace el otro.', 'Cada uno tiene un rol y lo ensayó cientos de veces.', 'Después revisan qué falló, sin buscar culpables.'], pasos: true }, { clave: 'Un equipo no es gente buena junta: es gente que se atreve a decirse las cosas.', paso: true }],
      izq: 58,
      nota: 'Un minuto. Subraya la tercera viñeta: la revisión sin culpables es lo que hace posible la confianza de la segunda. Más adelante verán un hospital que copió esto.' },
    { kind: 'idea', title: '¿Tienes un grupo o un equipo?',
      lead: 'Katzenbach y Smith. No todo grupo necesita ser equipo, pero conviene saber cuál tienes.',
      full: [{ mapa: [['Metas individuales', 'Una meta que nadie logra solo'], ['Cada uno responde al jefe', 'Se responden entre ellos'], ['Reunirse para informar', 'Reunirse para decidir'], ['Suma de entregas', 'Un resultado conjunto']], de: 'Grupo de trabajo', a: 'Equipo', pasos: true }],
      nota: 'Retoma las respuestas del chat. Pregunta honesta: ¿su área necesita ser equipo? Un grupo de vendedores con zonas separadas puede funcionar bien como grupo. Forzar «equipo» donde no hay tarea común desgasta.' },
    { kind: 'idea', title: 'Todo equipo pasa por las mismas etapas',
      lead: 'Bruce Tuckman, 1965. La segunda etapa no es una falla: es el peaje.',
      left: [{ fig: 'tuckman' }],
      right: [{ ul: ['El líder cambia de papel en cada etapa.', 'Si entra alguien nuevo, el equipo retrocede.', 'Saltarse el conflicto lo deja guardado, no resuelto.'], pasos: true }, { clave: '¿En qué etapa está hoy el equipo de tu caso?', paso: true }],
      izq: 60,
      nota: 'Recorre las cuatro etapas en la figura. Pide que escriban en el chat la etapa de su equipo. Muchos dirán «normas» cuando en realidad nunca pasaron por el conflicto: son corteses, no alineados.' },
    { kind: 'codigo', title: 'Las cinco disfunciones de un equipo',
      lead: 'Patrick Lencioni. Se lee de abajo hacia arriba: cada piso sostiene al siguiente.',
      left: [{ fig: 'lencioni' }],
      right: [{ p: 'Lo que se ve arriba (malos resultados) casi nunca se arregla arriba.' }, { clave: 'Si en tu reunión todos dicen que sí y luego nadie cumple, no baja la exigencia: falta la base.', paso: true }],
      izq: 60,
      nota: 'Sube la pirámide piso por piso con un solo ejemplo, como un comité de gerencia. Sirve como termómetro para el ACA 1: ¿en qué piso está la tensión que priorizaron?' },
    { kind: 'idea', title: 'Seguridad psicológica: qué es y qué no',
      lead: 'Amy Edmondson, 1999. Es una creencia del equipo, no un rasgo de cada persona.',
      full: [{ versus: { a: { h: 'No es', items: ['Ser amables todo el tiempo.', 'Bajar la exigencia.', 'Estar de acuerdo en todo.', 'Que nadie se sienta incómodo.'] }, b: { h: 'Es', items: ['Poder preguntar sin parecer ignorante.', 'Poder discrepar con el jefe.', 'Poder decir «me equivoqué» a tiempo.', 'Poder pedir ayuda sin perder puntos.'] } }, pasos: true }],
      nota: 'Pregunta: ¿cuál de las cuatro de la derecha es la más difícil en su equipo? La respuesta del jefe a la primera mala noticia fija el nivel por meses.' },
    { kind: 'reto', title: '¿Qué equipos reportaban más errores?',
      left: [{ p: 'Una investigadora midió errores de medicación en equipos de enfermería de dos hospitales y la calidad del liderazgo de cada equipo.' }, { check: { q: 'Los equipos mejor liderados reportaban...', opts: ['Más errores que los demás', 'Menos errores que los demás', 'Los mismos errores', 'Ningún error'], ok: 0, why: 'Edmondson esperaba lo contrario. Los mejores equipos no se equivocaban más: se atrevían a contarlo. Donde el jefe castigaba, los errores existían igual, pero nadie los decía.' } }],
      right: [{ panel: [{ p: 'Un tablero sin errores reportados puede ser la peor señal.' }, { p: '<b>El silencio no es calidad.</b>' }], h: 'Lo que no se cuenta', paso: true }],
      nota: 'Fuente: Edmondson, A. (1996). Learning from mistakes is easier said than done. Journal of Applied Behavioral Science. Que voten antes. Pregunta: ¿qué les pasa en su empresa a quienes reportan un error propio?' },
    { kind: 'demo', title: 'Seguridad sin exigencia no alcanza',
      lead: 'Edmondson cruza las dos cosas. Clasifica los casos.',
      left: [{ fig: 'zonas' }],
      right: [{ ul: ['La seguridad sola produce comodidad.', 'La exigencia sola produce miedo y silencio.'], pasos: true }, { clave: 'El trabajo del líder es subir las dos al tiempo.', paso: true }],
      izq: 60,
      nota: 'Haz los tres casos con voto por chat. Luego pregunta en qué zona está el equipo de su caso y qué hecho lo demuestra. Sirve para el diagnóstico del ACA 1.' },
    { kind: 'industria', title: 'Equipos que lo hicieron a propósito',
      full: [{ juegos: [
        { j: 'Google · Aristóteles', t: 'Estudió 180 equipos. Importó menos quién estaba y más cómo se trataban. Primer factor: seguridad psicológica.', src: 'Duhigg (2016), The New York Times Magazine' },
        { j: 'Great Ormond Street y Ferrari', t: 'Un hospital infantil copió la parada en pits para el traslado de pacientes a cuidados intensivos y redujo errores.', src: 'Catchpole et al. (2007), Pediatric Anesthesia' },
        { j: 'Pixar · Braintrust', t: 'Colegas critican con franqueza cada película sin terminar. No tienen autoridad: el director decide.', src: 'Catmull (2008), Harvard Business Review' }], pasos: true }],
      nota: 'Cuenta el del hospital con detalle: cirujanos viendo una carrera y llamando a Ferrari. Lo que copiaron fue roles, secuencia y revisión posterior, no velocidad. Pregunta qué traspaso de su empresa se parece.' },
    { kind: 'idea', title: 'Más gente no es más equipo',
      lead: 'Cada persona nueva se conecta con todas las anteriores. Mueve el deslizador.',
      left: [{ fig: 'canales' }],
      right: [{ p: 'Canales entre <b>n</b> personas: n × (n − 1) ÷ 2' }, { ul: ['5 personas: 10 conversaciones posibles.', '10 personas: 45.', '15 personas: 105.'], pasos: true }, { clave: 'Antes de sumar gente, pregunta si puedes partir el equipo.', paso: true }],
      izq: 58,
      nota: 'Aquí va tu ejemplo propio: liderar un equipo repartido entre varias ciudades y husos horarios, donde cada persona nueva multiplicaba los malentendidos hasta que partieron el trabajo y dejaron los acuerdos por escrito. Cuenta qué se rompió primero. Pregunta: ¿su equipo ya pasó de nueve?' },
    { kind: 'antipatron', title: 'La reunión que no decide nada',
      left: [{ panel: [{ ul: ['Se cita por tema: «Revisión de ventas».', 'El jefe opina primero y todos asienten.', 'Se acaba el tiempo «y seguimos la otra semana».', 'Nadie escribe qué se acordó.'], pasos: true }], tono: 'malo', h: 'Reunión para informar' }],
      right: [{ panel: [{ ul: ['Se cita por decisión: «Definir meta de mayo».', 'Ronda de posiciones; el jefe habla al final.', 'Se pide el desacuerdo de forma explícita.', 'Cierra con qué, quién y cuándo, por escrito.'], pasos: true }], tono: 'bueno', h: 'Reunión para decidir' }],
      nota: 'Pide que revisen su calendario de esta semana: ¿cuántas reuniones tienen una decisión en el título? Es la herramienta para el lunes.' },
    { kind: 'codigo', title: 'Acuerdos de equipo: pocos y explícitos',
      lead: 'Se construyen con el equipo. Si los decretas, son un reglamento más.',
      full: [{ tabla: { head: ['Pregunta', 'Ejemplo de acuerdo'], rows: [['¿Cómo decidimos?', 'Quien lidera el tema decide después de oír a todos.'], ['¿Cómo discrepamos?', 'En la reunión, no en el pasillo.'], ['¿Cómo avisamos un atraso?', 'Apenas lo sabemos, no el día de la entrega.'], ['¿Qué queda escrito?', 'Toda decisión, con responsable y fecha.']] }, pasos: true }, { clave: 'Un acuerdo sirve cuando cualquiera puede recordárselo al jefe.', paso: true }],
      nota: 'Relaciona con Tuckman: esto es la etapa de normas hecha a propósito. Sugiere empezar por un solo acuerdo, el del atraso, que es el que más confianza construye.' },
    { kind: 'actividad', title: 'Taller: Seminario Alemán del ACA 1',
      lead: 'Salas de tres · 35 minutos · tres rondas de diez minutos',
      left: [{ tabla: { head: ['Rol', 'Qué hace', 'Tiempo'], rows: [['Relator', 'Presenta su diagnóstico', '5 min'], ['Correlator', 'Lo contrasta: qué falta, qué otra causa cabe', '3 min'], ['Protocolante', 'Registra acuerdos y disensos', 'Toda la ronda'], ['Los tres', 'Discusión abierta y rotan', '2 min']] }, pasos: true }],
      right: [{ panel: [{ p: 'El correlator no elogia ni ataca.' }, { p: 'Pregunta: <b>¿qué hecho sostiene eso?</b>' }], h: 'La regla del seminario', paso: true }],
      izq: 60,
      nota: 'Controla el tiempo desde la sala principal y avisa cada cambio de ronda. Es un ejercicio de seguridad psicológica en vivo: recuérdales que el disenso registrado vale más que el acuerdo rápido.' },
    { kind: 'idea', title: 'Antes de entregar el ACA 1',
      lead: 'Se entrega en C Digital al cierre de la semana 5. Vale el 30 %.',
      full: [{ linea: [{ t: 'El espejo', sub: 'secciones 1 y 2', d: 'Contexto del caso y mini 360 con tres personas.' }, { t: 'Las tensiones', sub: 'secciones 3 y 4', d: 'Tres tensiones con hechos y causa raíz.' }, { t: 'Mapa y RAE', sub: 'secciones 5 y 6', d: 'Tres personas y un artículo indexado.' }, { t: 'La decisión', sub: 'sección 7 y anexo', d: 'Tensión priorizada y resumen ejecutivo.' }], pasos: true }, { clave: 'Antes de subir: nombres cambiados, hechos que una cámara habría grabado y el protocolo del seminario como anexo.', paso: true }],
      nota: 'Abre la consigna en el sitio y muestra la lista de chequeo y la rúbrica. Responde dudas de formato aquí, no por correo el domingo.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['El talento junto no hace equipo: lo hace cómo se hablan.', 'Sin confianza no hay debate, y sin debate no hay compromiso.', 'Seguridad y exigencia se suben al tiempo.'], pasos: true }],
      right: [{ panel: [{ ul: ['Entrega el ACA 1.', 'Haz una reunión que decida.', 'Propón un acuerdo de equipo.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 6: la conversación difícil. Abre el ACA 2.', paso: true }],
      nota: 'Cierra con una palabra en el chat. Deja sembrada la pregunta de la semana 6: ¿qué conversación llevan tiempo aplazando en su caso? Esa será el centro del ACA 2.' }
  ],
  quiz: [
    { tema: 'Grupo y equipo', q: '¿Qué distingue a un equipo de un grupo de trabajo, según Katzenbach y Smith?', opts: ['Que tiene más de diez integrantes', 'Que todos reportan al mismo jefe', 'Que se reúne todas las semanas', 'Que comparte una meta que nadie logra solo y sus miembros se rinden cuentas entre sí'], ok: 3, why: 'Lo que define al equipo es el propósito común y la responsabilidad mutua. Tener el mismo jefe o reunirse seguido no alcanza.' },
    { tema: 'Tuckman', q: 'Tu equipo llevaba un año trabajando bien. Entran dos personas nuevas y vuelven las discusiones sobre quién decide qué. ¿Qué está pasando?', opts: ['El equipo regresó a etapas anteriores y debe volver a acordar sus normas', 'Las personas nuevas no encajan y hay que cambiarlas', 'El equipo perdió el compromiso', 'Es una crisis que se resuelve sola con el tiempo'], ok: 0, why: 'Cuando cambia la composición, el equipo vuelve a formarse. No es un retroceso anormal: toca repasar roles y acuerdos de manera explícita.' },
    { tema: 'Lencioni', q: 'En la reunión todos aprueban el plan. Afuera, cada uno explica por qué no va a funcionar. ¿Qué disfunción está en la base?', opts: ['Desatención a los resultados', 'Ausencia de confianza', 'Exceso de reuniones', 'Falta de un procedimiento'], ok: 1, why: 'Si no hay confianza, nadie discrepa en voz alta. El acuerdo es aparente y el compromiso no existe. Se arregla desde la base de la pirámide.' },
    { tema: 'Seguridad psicológica', q: '¿Cuál de estas situaciones muestra seguridad psicológica?', opts: ['Nadie contradice al gerente en el comité', 'El equipo evita los temas incómodos para no pelear', 'Una analista le dice al jefe «creo que ese dato está mal» y el jefe lo revisa y agradece', 'El jefe nunca exige resultados para no presionar'], ok: 2, why: 'Seguridad psicológica es poder decir algo incómodo sin ser castigado. El silencio y la baja exigencia son lo contrario o son otra cosa.' },
    { tema: 'Tamaño del equipo', q: '¿Cuántos canales de comunicación posibles hay en un equipo de 8 personas?', opts: ['8', '16', '28', '64'], ok: 2, why: 'n(n-1)/2 = 8 × 7 ÷ 2 = 28. Por eso sumar gente a un proyecto atrasado suele atrasarlo más.' },
    { tema: 'Seminario Alemán', q: 'En el Seminario Alemán, ¿cuál es la tarea del correlator?', opts: ['Presentar su propio diagnóstico', 'Contrastar el diagnóstico del relator: qué hecho falta y qué otra causa explicaría lo mismo', 'Tomar nota de los acuerdos y disensos', 'Calificar al relator con la rúbrica'], ok: 1, why: 'El correlator pone a prueba la relatoría con preguntas y evidencia. El protocolante registra; el relator presenta.' }
  ]
};
