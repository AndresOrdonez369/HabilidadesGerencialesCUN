/* Semana 4 · Liderazgo para el siglo XXI. Valida con: node tools/validar.js 4 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[4] = {
  titulo: 'Hoy armamos este mapa', lead: 'Siete temas. Un cable va de lo que necesitas primero a lo que se construye encima.',
  nodos: [
    ['jefe', 'De jefe a líder', 'el jardinero y el ajedrecista', 'idea', 'El jefe mueve cada pieza. El líder crea las condiciones para que la gente decida bien sin él.'],
    ['situ', 'Liderazgo situacional', 'Hersey y Blanchard', 'patron', 'No hay un estilo correcto. Se elige según la competencia y el compromiso de la persona en esa tarea concreta.'],
    ['transf', 'Transformacional', 'Burns y Bass', 'patron', 'El transaccional intercambia: cumples y te pago. El transformacional da sentido y hace crecer. Se necesitan los dos.'],
    ['deleg', 'Delegar sin abandonar', 'la escalera de delegación', 'codigo', 'Delegar es acordar resultado, fecha, autoridad y revisión. Hay cinco escalones entre «hazlo como digo» y «es tuyo».'],
    ['grow', 'Conversación GROW', 'meta, realidad, opciones, voluntad', 'codigo', 'Cuatro preguntas para que la otra persona encuentre su respuesta en lugar de recibir la tuya.'],
    ['remoto', 'Remoto, híbrido e IA', 'lo que cambia y lo que no', 'riesgo', 'A distancia no ves el trabajo: lideras por acuerdos y resultados. La IA asume tareas de información; lo humano pesa más.'],
    ['mapa', 'Mapa situacional', 'mi equipo, persona por persona', 'practica', 'Para tres personas clave: tarea, competencia, compromiso, el estilo que usas y el que necesitan. Es una pieza del ACA 1.']
  ],
  cables: [['jefe', 'situ', 'llamada'], ['jefe', 'transf', 'llamada'], ['situ', 'deleg', 'datos'], ['situ', 'grow', 'datos'], ['transf', 'remoto', 'evento'], ['deleg', 'mapa', 'llamada'], ['grow', 'mapa', 'llamada'], ['remoto', 'mapa', 'evento']]
};

window.CLASE = {
  n: 4, titulo: 'Liderazgo para el siglo XXI',
  objetivos: [
    'Diagnosticar la competencia y el compromiso de una persona en una tarea concreta y elegir el estilo que necesita.',
    'Distinguir liderazgo transaccional y transformacional, y reconocer cuándo sirve cada uno.',
    'Delegar una tarea acordando resultado, fecha, nivel de autoridad y forma de revisión.',
    'Conducir una conversación de coaching de diez minutos con el modelo GROW.',
    'Construir el mapa situacional de tres personas clave de tu equipo para el ACA 1.'
  ],
  analogia: 'El ajedrecista ve todo el tablero y mueve cada pieza: funciona mientras el juego sea lento y las piezas no piensen. El jardinero no puede hacer crecer una planta jalándola: prepara la tierra, riega, poda y quita lo que estorba. Stanley McChrystal usó esta imagen para contar cómo tuvo que dejar de mover piezas y empezar a cuidar condiciones.',
  conceptos: [
    { t: 'Liderazgo situacional', d: 'Modelo de Hersey y Blanchard: el estilo se ajusta a la persona en esa tarea. Combina dos conductas del líder, dirección (decir qué y cómo) y apoyo (escuchar, animar, involucrar).', ej: 'Tu contadora más experta no necesita instrucciones para el cierre mensual, pero sí para su primera presentación ante la junta.' },
    { t: 'Nivel de desarrollo', d: 'Mezcla de competencia (sabe hacerlo) y compromiso (quiere y se siente capaz) frente a una tarea específica. No es una etiqueta de la persona.', ej: 'El analista nuevo tiene mucho entusiasmo y poca competencia en conciliaciones. A los tres meses puede tener algo de competencia y el ánimo por el piso.' },
    { t: 'Liderazgo transaccional y transformacional', d: 'El transaccional funciona por intercambio: metas claras, seguimiento y recompensa. El transformacional mueve por propósito, ejemplo, reto intelectual y atención a cada persona (Burns; Bass).', ej: 'Pagar la comisión a tiempo es transaccional. Explicar por qué ese cliente importa y preguntar cómo lo atenderían mejor es transformacional.' },
    { t: 'Delegación', d: 'Entregar una tarea junto con la autoridad para decidir sobre ella, conservando la responsabilidad por el resultado. Se acuerda qué, para cuándo, con qué autoridad y cómo se revisa.', ej: '«Negocia tú la renovación con el proveedor. Puedes ceder hasta 5 % en precio sin consultarme. El jueves me cuentas cómo va.»' },
    { t: 'Modelo GROW', d: 'Estructura de conversación de coaching de John Whitmore: meta (Goal), realidad (Reality), opciones (Options) y voluntad (Will). El líder pregunta; la otra persona piensa.', ej: 'En vez de «haz esto», preguntas: ¿qué quieres lograr?, ¿qué has intentado?, ¿qué más podrías hacer?, ¿qué vas a hacer y cuándo?' },
    { t: 'Liderar por resultados', d: 'En equipos remotos o híbridos no se puede supervisar la presencia. Se lidera con acuerdos explícitos, entregables visibles y contacto deliberado.', ej: 'Dejas de preguntar «¿estás conectado?» y acuerdas: qué se entrega el viernes, dónde queda escrito y cuándo hablamos uno a uno.' }
  ],
  industria: [
    { j: 'Fuerza de tarea de McChrystal', t: 'Una organización muy jerárquica perdía ante una red más ágil. El comandante dejó de aprobar cada operación, compartió toda la información y dejó decidir a quien estaba más cerca del problema.', src: 'McChrystal, S., Collins, T., Silverman, D. y Fussell, C. (2015). Team of Teams. Portfolio.' },
    { j: 'Submarino USS Santa Fe', t: 'El capitán David Marquet dejó de dar órdenes y pidió a sus oficiales decir «tengo la intención de...». La autoridad bajó a donde estaba la información y la nave pasó de las peores a las mejores evaluaciones de su flota.', src: 'Marquet, L. D. (2012). Turn the Ship Around! Portfolio.' },
    { j: 'Microsoft · trabajo remoto', t: 'Al pasar toda la empresa a trabajo remoto, las redes de colaboración se volvieron más cerradas: la gente habló más con su equipo cercano y menos con otras áreas. Los puentes hay que construirlos a propósito.', src: 'Yang, L. et al. (2022). The effects of remote work on collaboration among information workers. Nature Human Behaviour, 6, 43-54.' }
  ],
  errores: [
    { mito: 'Un buen líder tiene un estilo propio y lo aplica con todos por igual.', real: 'Tratar igual a quienes necesitan cosas distintas es injusto para ambos: al experto lo asfixias y al nuevo lo abandonas.' },
    { mito: 'Delegar es entregar la tarea y no meterse.', real: 'Eso es abandonar. Delegar incluye acordar el resultado, la autoridad y los puntos de revisión. La responsabilidad sigue siendo tuya.' },
    { mito: 'Hacer coaching es dar buenos consejos.', real: 'Es hacer preguntas para que la persona encuentre su respuesta. Si el consejo es tuyo, el compromiso también.' },
    { mito: 'El liderazgo transformacional reemplaza al transaccional.', real: 'Se construye encima. Sin metas claras, seguimiento y reglas justas, el discurso inspirador suena vacío.' }
  ],
  taller: {
    titulo: 'el mapa situacional de mi equipo',
    desc: 'Individual primero y luego en parejas. Trabajas sobre el equipo de tu caso. El mapa que sale de aquí es una pieza obligatoria del ACA 1.',
    pasos: [
      'Elige tres personas clave de tu equipo y, para cada una, una tarea concreta que hoy te preocupa. Cambia los nombres.',
      'Para cada persona en esa tarea califica competencia (baja, media, alta) y compromiso (bajo, variable, alto), con un hecho que lo respalde.',
      'Anota el estilo que usas hoy con ella y el que necesita según el modelo. Marca dónde no coinciden.',
      'En parejas: uno es coach y el otro trae un reto real de su caso. Diez minutos de conversación GROW, solo preguntas. Luego cambian.'
    ],
    entregable: 'El mapa situacional de tres personas (tarea, competencia, compromiso, estilo actual, estilo necesario) y una acción que te comprometiste a hacer en la conversación GROW. El mapa va en el ACA 1.'
  },
  herramienta: {
    t: 'el acuerdo de delegación en cinco líneas',
    desc: 'Cinco minutos antes de entregar una tarea. Se escribe y se comparte por el canal que use el equipo.',
    pasos: [
      'Resultado: cómo se ve «bien hecho» y para qué sirve.',
      'Fecha: cuándo se entrega y cuándo es el primer punto de revisión.',
      'Autoridad: en qué escalón estamos (propones y decidimos, decides y me avisas, es tuyo) y hasta dónde puede decidir sin consultarte.',
      'Recursos: con qué cuenta y a quién puede acudir.',
      'Pide que te lo repita con sus palabras. Si no coincide, el problema es tu explicación, no su atención.'
    ]
  },
  agenda: [
    ['0 a 10', 'Dilema de entrada: tratas igual a la experta y al nuevo, y los dos se quejan.'],
    ['10 a 35', 'Marco: de jefe a líder, liderazgo situacional, transaccional y transformacional.'],
    ['35 a 45', 'Ejemplo propio del docente: el día que dejé de ser el que más sabía del equipo.'],
    ['45 a 60', 'Herramientas: escalera de delegación y conversación GROW. Remoto e inteligencia artificial.'],
    ['60 a 85', 'Taller: mapa situacional de tres personas y conversación GROW en parejas.'],
    ['85 a 97', 'Asesoría del ACA 1: qué debe estar listo y dudas del grupo.'],
    ['97 a 105', 'Cierre y tarea.']
  ],
  tarea: [
    'Termina tu mapa situacional y cambia el estilo con una de las tres personas esta semana. Anota qué pasó.',
    'Delega una tarea real con el acuerdo de cinco líneas.',
    'Cierra tu mini 360: las tres respuestas deben estar recogidas antes de la semana 5.',
    'Avanza el RAE de tu artículo indexado. El ACA 1 se entrega al cierre de la semana 5.'
  ],
  lecturas: [
    'Hersey, P., Blanchard, K. y Johnson, D. (1998). Administración del comportamiento organizacional: liderazgo situacional (7.ª ed.). Prentice Hall.',
    'Bass, B. y Riggio, R. (2006). Transformational Leadership (2.ª ed.). Psychology Press.',
    'Giraud, L., Zaher, A., Hernandez, S. y Akram, A. (2023). The impacts of artificial intelligence on managerial skills. Journal of Decision Systems, 32(3), 566-599.',
    'Megheirkouni, M., Amaugo, A. y Jallo, S. (2018). Transformational and transactional leadership and skills approach. International Journal of Public Leadership, 14(4), 245-259.',
    'Whitmore, J. (2011). Coaching: el método para mejorar el rendimiento de las personas. Paidós.'
  ],
  slides: [
    { kind: 'portada', title: 'Liderazgo para el siglo XXI',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 4 de 8' }],
      nota: 'Mientras entran, pide en el chat una palabra: ¿cómo era el mejor jefe que han tenido? Guarda las respuestas; casi ninguna será «sabía mucho». Las usas en la slide de jefe a líder.' },
    { kind: 'reto', title: 'Tratas a todos igual y todos se quejan',
      lead: 'Tu coordinadora con ocho años en el área dice que la microgerencias. Tu analista nuevo dice que lo dejas solo.',
      left: [{ p: 'A los dos les das lo mismo: una instrucción general el lunes y una revisión el viernes.' }, { clave: '¿Qué está fallando?', paso: true }],
      right: [{ check: { q: '', opts: ['La coordinadora es sensible a la crítica y el analista es poco autónomo.', 'Les das lo mismo a dos personas que necesitan cosas distintas.', 'Falta un procedimiento escrito que aplique para todos.', 'Deberías revisar a ambos todos los días para ser justo.'], ok: 1, why: 'Para ella, la revisión del viernes sobra; para él, la instrucción del lunes no alcanza. Tratar igual no es tratar justo. El estilo se elige por persona y por tarea.' } }],
      nota: 'Que voten antes de revelar. Pregunta después: ¿a quién de su equipo están dirigiendo de más y a quién de menos? Que lo anoten: es el insumo del taller.' },
    { kind: 'analogia', title: 'El jardinero y el ajedrecista',
      left: [{ fig: 'jardinero' }],
      right: [{ ul: ['El ajedrecista mueve cada pieza.', 'El jardinero no jala la planta: prepara la tierra.', 'Su trabajo es regar, podar y quitar lo que estorba.'], pasos: true }, { clave: 'No puedes mover todas las piezas. Sí puedes cuidar las condiciones.', paso: true }, { pie: 'McChrystal (2015), Team of Teams', paso: true }],
      izq: 58,
      nota: 'Un minuto. Cuenta que McChrystal era un general: si alguien tenía permiso para mandar era él, y aun así tuvo que cambiar. Pregunta qué pieza siguen moviendo ellos a mano.' },
    { kind: 'idea', title: 'De jefe a líder',
      lead: 'El cargo te da autoridad sobre las tareas. El compromiso de la gente no viene con el cargo.',
      full: [{ mapa: [['Controlar el trabajo', 'Crear las condiciones'], ['Tener la respuesta', 'Hacer crecer el criterio'], ['Que obedezcan', 'Que se comprometan'], ['Un estilo para todos', 'Un estilo por persona y tarea']], de: 'Jefe', a: 'Líder', pasos: true }],
      nota: 'Conecta con las palabras del chat del inicio. La última fila es la puerta al modelo situacional: detente ahí.' },
    { kind: 'idea', title: 'Primero se diagnostica, después se lidera',
      lead: 'Hersey y Blanchard: mira dos cosas de la persona en esa tarea, no en general.',
      full: [{ tabla: { head: ['Lo que ves', 'Competencia', 'Compromiso', 'Estilo que necesita'], rows: [['Nuevo y con ganas', 'Baja', 'Alto', 'Dirigir'], ['Aprendiendo y desanimado', 'Algo', 'Bajo', 'Entrenar'], ['Capaz pero inseguro', 'Alta', 'Variable', 'Apoyar'], ['Experto y autónomo', 'Alta', 'Alto', 'Delegar']] }, pasos: true }, { clave: 'La misma persona puede estar en la fila 4 para una tarea y en la fila 1 para otra.', paso: true }],
      nota: 'Insiste en «en esa tarea». El error más común es etiquetar a la persona: «Marta es de delegar». Marta es de delegar en el cierre contable y de dirigir en su primera negociación.' },
    { kind: 'demo', title: 'Cuatro estilos: ¿cuál necesita cada caso?',
      lead: 'Dos conductas del líder: cuánto diriges y cuánto apoyas.',
      left: [{ fig: 'situacional' }],
      right: [{ ul: ['<b>Dirección:</b> decir qué, cómo y cuándo.', '<b>Apoyo:</b> escuchar, animar, involucrar.'], pasos: true }, { clave: 'Ningún cuadrante es mejor. El error es quedarse a vivir en uno solo.', paso: true }],
      izq: 60,
      nota: 'Haz los cuatro casos con voto por chat. El caso 3 (aprendiz desanimado) es el que más se falla: la gente quiere apoyar sin dirigir, y esa persona todavía necesita las dos cosas.' },
    { kind: 'idea', title: 'Transaccional y transformacional',
      lead: 'Burns (1978) y Bass (1985). No compiten: el segundo se construye sobre el primero.',
      full: [{ escala: { de: 'Transaccional: el intercambio', a: 'Transformacional: el sentido', intro: 'Toca cada marca. Las de la izquierda sostienen a las de la derecha.', marcas: [{ t: 'Metas claras', v: 5, d: 'Todos saben qué se espera.' }, { t: 'Seguimiento', v: 19, d: 'Revisas avances y corriges a tiempo.' }, { t: 'Recompensa', v: 33, d: 'Cumplir tiene consecuencias visibles.' }, { t: 'Ejemplo', v: 51, d: 'Haces lo que pides.' }, { t: 'Inspiración', v: 65, d: 'Un para qué que importa.' }, { t: 'Reto intelectual', v: 80, d: 'Invitas a cuestionar cómo se hace.' }, { t: 'Atención individual', v: 95, d: 'Conoces a cada persona.' }] }, pasos: true }, { clave: 'Lo transaccional logra lo esperado. Lo transformacional, más de lo esperado.', paso: true }],
      nota: 'Pide un ejemplo de cada componente en sus empresas. Advierte del líder que inspira pero no paga a tiempo ni da seguimiento: sin la base transaccional lo demás no se cree.' },
    { kind: 'industria', title: 'Líderes que dejaron de mover las piezas',
      full: [{ juegos: [
        { j: 'Fuerza de tarea de McChrystal', t: 'El comandante dejó de aprobar cada operación: compartió la información y dejó decidir a quien estaba cerca del problema.', src: 'McChrystal et al. (2015), Team of Teams' },
        { j: 'Submarino USS Santa Fe', t: 'El capitán cambió las órdenes por «tengo la intención de...». La autoridad bajó a donde estaba la información.', src: 'Marquet (2012), Turn the Ship Around!' },
        { j: 'Microsoft en remoto', t: 'Con todos en casa, cada quien habló más con su equipo y menos con otras áreas. Los puentes ya no ocurren solos.', src: 'Yang et al. (2022), Nature Human Behaviour' }], pasos: true }],
      nota: 'Cuenta bien el de Marquet: un capitán que no conocía ese modelo de submarino y por eso no podía dar órdenes técnicas. Pregunta: ¿qué frase equivalente a «tengo la intención de» podrían pedir en su equipo?' },
    { kind: 'antipatron', title: 'Delegar no es soltar',
      left: [{ panel: [{ ul: ['«Encárgate de esto», sin decir para qué.', 'No aclaras qué puede decidir sola.', 'Solo revisas el día de la entrega.', 'Al primer error, retomas la tarea.'], pasos: true }], tono: 'malo', h: 'Botar la tarea' }],
      right: [{ panel: [{ ul: ['Cómo se ve el resultado bien hecho.', 'Fecha final y primer punto de revisión.', 'Hasta dónde decide sin consultarte.', 'El error se conversa; la tarea sigue siendo suya.'], pasos: true }], tono: 'bueno', h: 'Delegar' }],
      nota: 'Aquí va tu ejemplo propio: cuando pasaste a liderar un equipo de quince personas que sabían más que tú de su parte, y la vez que delegaste sin acordar autoridad y tuviste que retomar la tarea. Cuenta el error y qué cambiaste. Cierra con: ¿en qué se parece a su área?' },
    { kind: 'codigo', title: 'La escalera de delegación',
      lead: 'Entre «hazlo como digo» y «es tuyo» hay tres escalones que casi nadie nombra.',
      left: [{ fig: 'delegacion' }],
      right: [{ p: 'Al entregar una tarea, di en voz alta <b>en qué escalón están</b>.' }, { ul: ['Sube un escalón cuando la persona lo demuestre.', 'Baja uno sin drama si la tarea es nueva.'], pasos: true }, { clave: 'El conflicto típico: tú crees que están en el 3 y ella cree que están en el 5.', paso: true }],
      izq: 60,
      nota: 'Recorre los cinco escalones con un ejemplo único, por ejemplo renovar un contrato con un proveedor. Pide que ubiquen una delegación reciente suya y digan si la otra persona sabía el escalón.' },
    { kind: 'codigo', title: 'GROW: preguntar en vez de responder',
      lead: 'John Whitmore. Una conversación de diez minutos en cuatro pasos.',
      left: [{ fig: 'grow' }],
      right: [{ ul: ['Tú pones las preguntas, no las respuestas.', 'Sirve cuando la persona sabe más de lo que cree.', 'No sirve si de verdad no sabe: ahí toca dirigir.'], pasos: true }, { clave: 'Si el consejo es tuyo, el compromiso también es tuyo.', paso: true }],
      izq: 60,
      nota: 'Modela una conversación de dos minutos con un voluntario sobre un reto real. Muérdete la lengua: el grupo debe verte no aconsejar. Relaciona con el modelo situacional: GROW vive en apoyar y delegar.' },
    { kind: 'reto', title: '¿Cuál de estas es una pregunta de coaching?',
      left: [{ p: 'Tu jefe de bodega te dice: «No sé cómo bajar los errores de despacho. Ya probé de todo».' }, { check: { q: '¿Qué respondes para abrir opciones?', opts: ['«Ponle doble verificación a cada pedido.»', '«¿Por qué no lo habías dicho antes?»', '«¿No crees que deberías capacitar a los nuevos?»', '«De lo que probaste, ¿qué funcionó aunque fuera un poco? ¿Qué más podrías intentar?»'], ok: 3, why: 'La primera es tu solución. La segunda busca culpa. La tercera es un consejo disfrazado de pregunta. La cuarta parte de su realidad y lo deja a él generando opciones.' } }],
      right: [{ panel: [{ p: 'Una pregunta que empieza con «¿no crees que...?» ya trae la respuesta adentro.' }], h: 'El consejo disfrazado', paso: true }],
      nota: 'Pide que conviertan en pregunta abierta un consejo que dieron esta semana. Dos o tres ejemplos en voz alta.' },
    { kind: 'idea', title: 'Remoto, híbrido y con inteligencia artificial',
      left: [{ panel: [{ ul: ['No ves el trabajo: acuerda entregables.', 'Lo que no queda escrito no existe.', 'El uno a uno semanal no se cancela.', 'Los puentes entre áreas se agendan.'], pasos: true }], h: 'A distancia' }],
      right: [{ panel: [{ escala: { de: 'Lo asume la IA', a: 'Sigue siendo tuyo', marcas: [{ t: 'Reunir datos', v: 8 }, { t: 'Resumir', v: 32 }, { t: 'Juicio', v: 68 }, { t: 'Confianza', v: 92 }] }, pasos: true }, { p: 'El tiempo que libera debería ir a las personas.', paso: true }], h: 'Con IA' }, { pie: 'Giraud et al. (2023), Journal of Decision Systems' }],
      nota: 'Giraud y colegas concluyen que la IA pesa más sobre habilidades de manejo de información y menos sobre las interpersonales. No des cifras. Pregunta: si la IA les devuelve tres horas a la semana, ¿las van a gastar en más informes o en su gente?' },
    { kind: 'idea', title: 'Asesoría: el ACA 1 se entrega en la semana 5',
      lead: 'Esto debe estar listo o en curso hoy.',
      full: [{ tabla: { head: ['Pieza', 'Estado esperado hoy'], rows: [['Ficha de caso', 'Lista desde la semana 1'], ['Mini 360 con tres personas', 'Preguntas enviadas, respuestas llegando'], ['Tres tensiones con hechos y causa raíz', 'Borrador desde la semana 3'], ['Mapa situacional', 'Sale del taller de hoy'], ['RAE y resumen ejecutivo', 'Artículo elegido, redacción en curso']] }, pasos: true }],
      nota: 'Reserva al menos doce minutos para dudas después del taller. Pregunta quién no ha recibido respuestas del mini 360 y ayuda a destrabar: suele faltar pedirlo de nuevo con fecha.' },
    { kind: 'actividad', title: 'Taller: el mapa situacional de mi equipo',
      lead: 'Diez minutos individual · quince en parejas',
      left: [{ ol: ['Tres personas clave y una tarea concreta para cada una.', 'Competencia y compromiso, con un hecho que lo respalde.', 'Estilo que usas hoy y estilo que necesita.', 'En parejas: conversación GROW de diez minutos, solo preguntas.'], pasos: true }],
      right: [{ panel: [{ p: 'Busca la fila donde el estilo que usas y el que necesita <b>no coinciden</b>.' }, { p: 'Esa fila es una tensión candidata para tu ACA 1.' }], h: 'Lo que estás buscando', paso: true }],
      nota: 'Pasa por las salas. Corrige dos errores: evaluar a la persona en general y no en una tarea, y calificar compromiso sin un hecho. En GROW, interrumpe con cariño a quien empiece a aconsejar.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['No hay un estilo correcto: hay uno para esta persona en esta tarea.', 'Delegar es acordar resultado, fecha, autoridad y revisión.', 'Preguntar bien desarrolla más que responder rápido.'], pasos: true }],
      right: [{ panel: [{ ul: ['Cambia el estilo con una persona.', 'Delega una tarea con las cinco líneas.', 'Cierra tu mini 360 y avanza el RAE.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 5: trabajo en equipo y entrega del ACA 1.', paso: true }],
      nota: 'Pide en el chat el nombre ficticio de la persona con la que van a cambiar de estilo y hacia cuál. Recuerda que el ACA 1 cierra al final de la semana 5 y que en clase habrá Seminario Alemán con los diagnósticos.' }
  ],
  quiz: [
    { tema: 'Liderazgo situacional', q: 'Un analista recién contratado, muy motivado, nunca ha hecho una conciliación bancaria. ¿Qué estilo necesita en esa tarea?', opts: ['Dirigir: instrucciones claras y seguimiento cercano', 'Apoyar: escucharlo y dejar que decida', 'Delegar: confiar y revisar al final', 'Ninguno: que aprenda solo'], ok: 0, why: 'Tiene compromiso alto y competencia baja. Necesita que le digan qué, cómo y cuándo. Delegarle ahora sería abandonarlo.' },
    { tema: 'Liderazgo situacional', q: '¿De qué depende el estilo que eliges según Hersey y Blanchard?', opts: ['De tu personalidad como líder', 'De la antigüedad de la persona en la empresa', 'De la competencia y el compromiso de la persona en esa tarea concreta', 'Del estilo que prefiere la persona'], ok: 2, why: 'El diagnóstico es por tarea, no por persona ni por cargo. Alguien experto en una cosa puede ser principiante en otra.' },
    { tema: 'Transformacional', q: '¿Cuál de estas conductas corresponde al liderazgo transformacional?', opts: ['Pagar el bono cuando se cumple la meta', 'Corregir cuando alguien se sale del procedimiento', 'Revisar los indicadores cada semana', 'Invitar al equipo a cuestionar cómo se ha hecho siempre el proceso'], ok: 3, why: 'Es estimulación intelectual, uno de los cuatro componentes de Bass. Las otras tres son transaccionales: necesarias, pero de otro tipo.' },
    { tema: 'Delegación', q: 'Delegaste la negociación con un proveedor y salió mal. ¿De quién es la responsabilidad ante tu jefe?', opts: ['De la persona a quien delegaste', 'Tuya: se delega la autoridad, no la responsabilidad', 'Del proveedor', 'De nadie: fue un riesgo asumido'], ok: 1, why: 'Al delegar entregas la tarea y la autoridad para decidir. La responsabilidad por el resultado sigue siendo tuya, y por eso se acuerdan puntos de revisión.' },
    { tema: 'GROW', q: 'En una conversación GROW, ¿a qué paso pertenece la pregunta «¿qué has intentado hasta ahora y qué pasó?»', opts: ['Meta', 'Opciones', 'Realidad', 'Voluntad'], ok: 2, why: 'Explora la situación actual con hechos antes de buscar salidas. Saltarse este paso lleva a opciones que ya se probaron.' },
    { tema: 'Delegación', q: 'Le dices a tu coordinadora: «Elige tú al proveedor y me cuentas a quién escogiste». ¿En qué escalón de delegación están?', opts: ['Ejecuta como te digo', 'Decide y me avisas', 'Investiga y yo decido', 'Propón y decidimos juntos'], ok: 1, why: 'Ella decide y tú te enteras después. Nombrar el escalón evita el malentendido clásico: que ella espere tu aprobación o que tú esperes una consulta.' }
  ]
};
