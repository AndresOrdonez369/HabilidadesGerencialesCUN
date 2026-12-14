/* Semana 3 · Creativity Workshop: decidir distinto
   Esquema de una clase: TEMARIOS[n] (grafo de temas) + CLASE (página de la clase, slides y quiz). Valida con: node tools/validar.js 3 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[3] = {
  titulo: 'Hoy armamos este mapa', lead: 'Ocho temas. Primero se abre, después se cierra, y al final se le busca la falla a lo decidido.',
  nodos: [
    ['metodo', 'Creatividad es método', 'no es talento', 'idea', 'Tener más y mejores opciones no depende de la inspiración: depende de seguir pasos en orden.'],
    ['diverge', 'Divergir y converger', 'acelerador y freno', 'patron', 'Primero se generan opciones sin juzgar; después se evalúan y se elige. Hacer las dos cosas a la vez mata las ideas.'],
    ['reformula', '¿Cómo podríamos...?', 'reformular el problema', 'codigo', 'Antes de buscar soluciones, revisa si estás resolviendo el problema correcto. Una queja se convierte en pregunta abierta.'],
    ['porques', 'Cinco porqués', 'del síntoma a la causa', 'codigo', 'Preguntar por qué varias veces seguidas hasta llegar a una causa sobre la que sí puedes actuar.'],
    ['scamper', 'SCAMPER y sombreros', 'abrir opciones a propósito', 'codigo', 'Siete preguntas para transformar un proceso y seis sombreros para que una reunión piense en una sola dirección a la vez.'],
    ['sesgos', 'Sesgos', 'lo que estrecha la decisión', 'riesgo', 'Anclaje, confirmación, costo hundido y pensamiento de grupo reducen las opciones sin que lo notes.'],
    ['premortem', 'Premortem', 'imaginar el fracaso antes', 'codigo', 'Antes de ejecutar, el equipo imagina que el plan fracasó y escribe por qué. Saca a la luz los riesgos que nadie se atrevía a decir.'],
    ['tensiones', 'Mis tres tensiones', 'abre el ACA 1', 'practica', 'Mapa de tres tensiones de tu equipo con hechos, cinco porqués sobre una y tres ideas antes de juzgar. Tercera pieza del ACA 1.']
  ],
  cables: [['metodo', 'diverge', 'llamada'], ['diverge', 'reformula', 'datos'], ['reformula', 'porques', 'datos'], ['diverge', 'scamper', 'llamada'], ['diverge', 'sesgos', 'evento'], ['sesgos', 'premortem', 'evento'], ['porques', 'tensiones', 'datos'], ['scamper', 'tensiones', 'llamada'], ['premortem', 'tensiones', 'llamada']]
};

window.CLASE = {
  n: 3, titulo: 'Creativity Workshop: decidir distinto',
  objetivos: [
    'Separar en una reunión el momento de generar opciones del momento de evaluarlas.',
    'Reformular un problema de gestión como pregunta «¿Cómo podríamos...?» antes de buscar soluciones.',
    'Aplicar los cinco porqués, SCAMPER y los seis sombreros a una situación real de tu equipo.',
    'Reconocer cuatro sesgos que estrechan tus decisiones y usar un premortem para contrarrestarlos.',
    'Construir el mapa de tres tensiones de tu equipo, que es la tercera pieza del ACA 1.'
  ],
  analogia: 'Un carro tiene acelerador y freno, y los dos hacen falta. Pero nadie los pisa al mismo tiempo: el carro no avanza y se quema el motor. Con las ideas pasa igual. Generar opciones es acelerar; evaluarlas es frenar. En la mayoría de las reuniones alguien propone y otro dice «eso no se puede» en la misma frase. El método creativo es simplemente turnarse: primero todos aceleran, después todos frenan.',
  conceptos: [
    { t: 'Divergir y converger', d: 'Dos momentos distintos del pensamiento. Al divergir buscas cantidad y variedad de opciones sin evaluarlas. Al converger las comparas con criterios y eliges. El orden y la separación son el método.', ej: 'Diez minutos en que el comité solo propone formas de reducir el ausentismo, y diez minutos aparte para calificarlas por costo e impacto.' },
    { t: 'Reformular el problema', d: 'Revisar si la forma en que está planteado el problema es la única posible. Un planteamiento distinto abre soluciones distintas, a veces mucho más baratas.', ej: 'De «necesitamos más personal en caja» a «¿cómo podríamos reducir lo que el cliente siente que espera?».' },
    { t: 'Cinco porqués', d: 'Técnica nacida en Toyota: ante un problema se pregunta por qué de forma encadenada hasta pasar del síntoma a una causa sobre la que se puede actuar. Cinco es una guía, no una regla.', ej: 'Las facturas salen tarde porque llegan tarde los soportes, porque los vendedores los envían el último día, porque nadie les fijó una fecha.' },
    { t: 'SCAMPER', d: 'Lista de siete preguntas para transformar algo que ya existe: sustituir, combinar, adaptar, modificar, poner en otro uso, eliminar y reorganizar.', ej: 'Eliminar: ¿qué pasaría si el informe semanal de doce páginas dejara de existir y lo reemplazara un tablero?' },
    { t: 'Sesgo cognitivo', d: 'Atajo sistemático del pensamiento que desvía el juicio siempre en la misma dirección. No es falta de inteligencia y no desaparece por saber que existe: se contrarresta con método.', ej: 'Mantienes un proyecto que no funciona porque «ya le metimos mucha plata». Eso es costo hundido.' },
    { t: 'Premortem', d: 'Ejercicio propuesto por Gary Klein: antes de ejecutar un plan, el equipo asume que ya fracasó y cada quien escribe las razones. Vuelve legítimo decir lo que preocupa.', ej: 'Antes de lanzar la nueva sede: «Estamos un año después y fue un fracaso. ¿Qué pasó?». Aparece el riesgo de parqueadero que nadie había mencionado.' }
  ],
  industria: [
    { j: 'Toyota · los cinco porqués', t: 'Taiichi Ohno enseñaba a preguntar por qué cinco veces ante cada falla. Su ejemplo clásico: una máquina se detiene por un fusible, y la causa real era que a la bomba de lubricación le faltaba un filtro.', src: 'Ohno, T. (1988). Toyota Production System: Beyond Large-Scale Production. Productivity Press.' },
    { j: 'Gary Klein · el premortem', t: 'Propuso imaginar el fracaso del proyecto antes de empezarlo. Al dar el fracaso por hecho, las personas se sienten libres de nombrar riesgos que en una reunión normal callarían.', src: 'Klein, G. (2007). Performing a Project Premortem. Harvard Business Review.' },
    { j: 'Bahía de Cochinos · pensamiento de grupo', t: 'Irving Janis estudió cómo un equipo de asesores brillantes aprobó un plan que fracasó en días: nadie quiso romper el consenso. De ese análisis salió el término pensamiento de grupo.', src: 'Janis, I. (1972). Victims of Groupthink. Houghton Mifflin.' }
  ],
  errores: [
    { mito: 'La creatividad es un talento: hay gente creativa y gente que no.', real: 'Es un método con pasos. Un equipo corriente que separa generar de evaluar produce más opciones que uno brillante que mezcla todo.' },
    { mito: 'No hay tiempo para pensar opciones: hay que resolver.', real: 'Resolver rápido el problema equivocado es lo más lento. Diez minutos de reformular ahorran semanas.' },
    { mito: 'Una buena lluvia de ideas es todos hablando a la vez.', real: 'Así ganan el jefe y el que más habla. Primero se escribe en silencio y por separado; después se comparte.' },
    { mito: 'Yo decido con datos, a mí los sesgos no me afectan.', real: 'Los sesgos también eligen qué datos miras. Por eso se combaten con procedimientos, no con buena voluntad.' }
  ],
  taller: {
    titulo: 'mis tres tensiones',
    desc: 'En salas de tres personas, sobre el equipo de tu ficha de caso. Sales con el mapa de tensiones del ACA 1: tres tensiones descritas con hechos, la causa raíz de una y tres ideas todavía sin juzgar.',
    pasos: [
      'Escribe tres tensiones de tu equipo. Cada una con un hecho que una cámara habría grabado.',
      'Elige una y aplica los cinco porqués con ayuda de tus compañeros, que solo preguntan «¿y eso por qué?».',
      'Convierte la causa en una pregunta «¿Cómo podríamos...?».',
      'Tres minutos de ideas en silencio, sin evaluar. Quédate con las tres más distintas entre sí.'
    ],
    entregable: 'El mapa de tres tensiones con hechos, una cadena de cinco porqués y tres ideas divergentes. Es la tercera pieza del ACA 1.'
  },
  herramienta: {
    t: 'el premortem de diez minutos',
    desc: 'Para la próxima decisión importante de tu equipo, antes de aprobarla. No necesita más que papel.',
    pasos: [
      'Presenta el plan y di: «Imaginen que ha pasado un año y esto fue un fracaso total».',
      'Dos minutos en silencio: cada persona escribe todas las razones del fracaso que se le ocurran.',
      'Ronda: cada quien lee una razón que no se haya dicho, empezando por la persona de menor cargo. Tú hablas de último.',
      'Elijan las dos razones más probables y ajusten el plan para cubrirlas.'
    ]
  },
  agenda: [
    ['0 a 10', 'El problema del ascensor lento. Votan la primera jugada.'],
    ['10 a 20', 'Lo que vieron en el quiz-parcial y qué trajo el mini 360 hasta ahora.'],
    ['20 a 45', 'Marco: divergir y converger, reformular, cinco porqués, SCAMPER y sombreros.'],
    ['45 a 55', 'Ejemplo propio del docente: la idea «genial» que los usuarios rechazaron.'],
    ['55 a 65', 'Sesgos, premortem y presentación del ACA 1.'],
    ['65 a 95', 'Taller en salas: mis tres tensiones.'],
    ['95 a 105', 'Dos mapas en plenaria, cierre y tarea.']
  ],
  tarea: [
    'Lee la consigna del ACA 1 en el sitio del curso. Se entrega al cierre de la semana 5.',
    'Completa tu mapa de tres tensiones y súbelo al foro de la semana 3.',
    'Haz un premortem de diez minutos con tu equipo sobre una decisión real y anota qué apareció.',
    'Elige el artículo indexado de tu RAE: debe tener relación con una de tus tres tensiones.'
  ],
  lecturas: [
    'Klein, G. (2007). Performing a Project Premortem. Harvard Business Review.',
    'Kahneman, D., Lovallo, D. y Sibony, O. (2011). Before You Make That Big Decision. Harvard Business Review.',
    'De Bono, E. (1988). Seis sombreros para pensar. Granica.',
    'García del Junco, J. y Brás-Dos-Santos, J. (2020). Habilidades directivas (3.ª ed.). Pirámide. Biblioteca CUN.'
  ],
  slides: [
    { kind: 'portada', title: 'Creativity Workshop: decidir distinto',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 3 de 8' }],
      nota: 'Mientras entran, pide en el chat: ¿cuál fue la última decisión de tu equipo en la que solo hubo una opción sobre la mesa? Úsala más adelante.' },
    { kind: 'reto', title: 'El ascensor es muy lento',
      lead: 'Administras un edificio de oficinas. Los inquilinos se quejan y amenazan con irse.',
      left: [{ p: 'Cambiar el ascensor cuesta una fortuna y toma meses.' }, { clave: '¿Cuál es tu primera jugada?', paso: true }],
      right: [{ check: { q: '', opts: ['Cotizar un motor más potente.', 'Preguntarme si el problema es la velocidad o lo molesta que resulta la espera.', 'Explicar a los inquilinos que el ascensor cumple la norma.', 'Escalonar los horarios de entrada de las empresas.'], ok: 1, why: 'La solución clásica fue poner espejos junto al ascensor: la gente se entretiene y la queja baja. No se resolvió «el ascensor es lento», sino «la espera es molesta». Cambiar la pregunta cambió el costo.' } }],
      nota: 'Fuente: Wedell-Wedellsborg (2017), Are You Solving the Right Problems?, HBR. La opción D también es una buena reformulación: reconócelo. La idea es que A no es la única.' },
    { kind: 'analogia', title: 'Acelerador y freno',
      left: [{ fig: 'pedales' }],
      right: [{ ul: ['Generar ideas es acelerar.', 'Evaluarlas es frenar.', 'En la mayoría de reuniones se hacen las dos a la vez.'], pasos: true }, { clave: 'Creatividad es turnarse: primero todos aceleran, después todos frenan.', paso: true }],
      izq: 58,
      nota: 'Pregunta quién ha oído esta semana «eso ya lo intentamos» o «eso no se puede» antes de que alguien terminara de proponer. Eso es pisar el freno con el acelerador a fondo.' },
    { kind: 'antipatron', title: 'La reunión donde mueren las ideas',
      left: [{ panel: [{ ul: ['El jefe opina primero.', 'Cada idea se critica apenas nace.', 'Hablan siempre los mismos tres.', 'Se aprueba la primera opción razonable.'], pasos: true }], tono: 'malo', h: 'Lluvia de ideas típica' }],
      right: [{ panel: [{ ul: ['Todos escriben en silencio, por separado.', 'Se comparte sin evaluar todavía.', 'El jefe habla de último.', 'Se elige después, con criterios escritos.'], pasos: true }], tono: 'bueno', h: 'Con método' }],
      nota: 'Aquí va tu ejemplo propio: cuando diseñaste con una comunidad y la idea «genial» del equipo técnico fue la que los usuarios rechazaron. Cuenta qué opción no habrías visto si hubieras decidido solo. Tres minutos.' },
    { kind: 'idea', title: 'Primero se abre, después se cierra',
      lead: 'El doble diamante: dos veces se diverge y dos veces se converge.',
      left: [{ fig: 'diamante' }],
      right: [{ ul: ['El primer diamante busca el <b>problema correcto</b>.', 'El segundo busca la <b>solución correcta</b>.', 'La mayoría de equipos salta directo al segundo.'], pasos: true }, { pie: 'Design Council (2005)', paso: true }],
      izq: 60,
      nota: 'Avanza la figura. Detente en «Definir»: es donde se gana o se pierde. Conecta con el ascensor: ahí alguien definió distinto.' },
    { kind: 'codigo', title: 'De la queja a la pregunta',
      lead: 'Reformula con «¿Cómo podríamos...?» antes de buscar soluciones.',
      full: [{ mapa: [['«Falta personal en caja»', '¿Cómo podríamos reducir lo que el cliente siente que espera?'], ['«La gente no lee los correos»', '¿Cómo podríamos hacer que lo importante llegue en un minuto?'], ['«Ventas no entrega los soportes»', '¿Cómo podríamos hacer que entregarlos sea lo más fácil?']], de: 'La queja', a: 'La pregunta', pasos: true }, { clave: 'Una buena pregunta no trae la solución adentro.', paso: true }],
      nota: 'Revela fila por fila y pide que reformulen la siguiente antes de verla. «¿Cómo podríamos contratar más cajeros?» no sirve: ya trae la respuesta.' },
    { kind: 'codigo', title: 'Cinco porqués: del síntoma a la causa',
      lead: 'Un ejemplo de oficina. Avanza y predice el siguiente porqué.',
      left: [{ fig: 'porques' }],
      right: [{ ul: ['Si te detienes en el segundo, regañas a alguien.', 'Si llegas al quinto, arreglas un proceso.'], pasos: true }, { clave: 'Se busca una causa, no un culpable.', paso: true }],
      izq: 62,
      nota: 'Advierte el riesgo: los cinco porqués siguen una sola rama. Si hay varias causas, se repite el ejercicio por cada una. Es la técnica del taller de hoy.' },
    { kind: 'codigo', title: 'SCAMPER: siete preguntas a un proceso',
      lead: 'Ejemplo: la reunión semanal de seguimiento que nadie quiere.',
      left: [{ fig: 'scamper' }],
      right: [{ p: 'No esperas la idea: la provocas con una lista.' }, { clave: 'La pregunta más rentable en gestión suele ser la E: eliminar.', paso: true }],
      izq: 62,
      nota: 'Recorre las siete letras rápido. Luego pide que cada uno aplique solo la E a algo de su semana: un informe, una firma, una reunión. Que lo escriban en el chat.' },
    { kind: 'codigo', title: 'Seis sombreros: todos miran hacia el mismo lado',
      lead: 'Edward de Bono (1985). Toca cada sombrero.',
      left: [{ fig: 'sombreros' }],
      right: [{ ul: ['Todo el grupo usa el mismo sombrero a la vez.', 'Nadie queda encasillado como «el negativo».', 'Verde es acelerar; negro es frenar.'], pasos: true }],
      izq: 60,
      nota: 'El valor está en que el crítico de siempre también tiene que proponer, y el entusiasta también tiene que buscar riesgos. Sugiere probarlo en un comité con solo tres: blanco, verde y negro.' },
    { kind: 'antipatron', title: 'Cuatro sesgos que estrechan la decisión',
      lead: 'Clasifica cada caso antes de ver la respuesta.',
      left: [{ fig: 'sesgos' }],
      right: [{ p: 'No son falta de inteligencia: son atajos que todos usamos.' }, { clave: 'Saber que existen no basta. Se frenan con método.', paso: true }],
      izq: 60,
      nota: 'Haz los cuatro casos con votación en el chat. Fuente general: Kahneman (2011), Pensar rápido, pensar despacio. El pensamiento de grupo es de Janis (1972).' },
    { kind: 'reto', title: '«Ya le metimos mucha plata»',
      left: [{ p: 'Llevan 18 meses implantando un software. Va en el doble del presupuesto y aún no funciona. Hay una alternativa en el mercado que hace lo mismo por menos de lo que falta.' }],
      right: [{ check: { q: '¿Qué pregunta ayuda a decidir bien?', opts: ['¿Cuánto hemos invertido hasta hoy?', '¿Quién aprobó este proyecto?', 'Si hoy empezáramos de cero, ¿elegiríamos este camino?', '¿Qué dirá la junta si lo cancelamos?'], ok: 2, why: 'Lo invertido ya no se recupera con ninguna de las dos opciones. Lo único que importa es qué cuesta y qué rinde cada camino de aquí en adelante. Eso es salir del costo hundido.' } }],
      nota: 'Pregunta quién tiene hoy un proyecto así en su empresa. La dificultad casi nunca es de cálculo: es de orgullo. Conecta con inteligencia emocional de la semana 2.' },
    { kind: 'codigo', title: 'Premortem: el fracaso, antes de empezar',
      lead: 'Diez minutos antes de aprobar una decisión importante.',
      full: [{ linea: [{ t: 'Imagina el fracaso', sub: '1 minuto', d: '«Pasó un año y esto fracasó. ¿Por qué?»' }, { t: 'Escribe en silencio', sub: '2 minutos', d: 'Cada quien anota sus razones.' }, { t: 'Lee en ronda', sub: '5 minutos', d: 'Quien dirige habla de último.' }, { t: 'Ajusta el plan', sub: '2 minutos', d: 'Para las dos causas más probables.' }], pasos: true }, { clave: 'En una reunión normal, dudar parece deslealtad. En un premortem, dudar es la tarea.', paso: true }, { pie: 'Klein (2007), Harvard Business Review', paso: true }],
      nota: 'Es la herramienta para el lunes. Toma diez minutos y es el mejor antídoto contra el pensamiento de grupo. Pide que elijan ya sobre qué decisión lo van a hacer.' },
    { kind: 'industria', title: 'Tres métodos que salieron de casos reales',
      full: [{ juegos: [
        { j: 'Toyota', t: 'Ohno pedía preguntar por qué cinco veces. Una máquina parada por un fusible terminó en un filtro que faltaba.', src: 'Ohno (1988), Toyota Production System' },
        { j: 'Gary Klein', t: 'Dar el fracaso por hecho libera a la gente para nombrar los riesgos que callaba.', src: 'Klein (2007), HBR' },
        { j: 'Bahía de Cochinos', t: 'Asesores brillantes aprobaron un mal plan porque nadie quiso romper el consenso.', src: 'Janis (1972), Victims of Groupthink' }], pasos: true }],
      nota: 'Cuenta Bahía de Cochinos con detalle: no faltó inteligencia, faltó alguien con permiso de dudar. Pregunta quién tiene ese permiso en su comité.' },
    { kind: 'idea', title: 'Se abre el ACA 1: la radiografía',
      lead: 'Diagnóstico gerencial de ti y de tu equipo. Individual. Cierra con la semana 5.',
      full: [{ tabla: { head: ['Pieza', 'Dónde la trabajamos'], rows: [['Ficha de caso y mini 360', 'Semanas 1 y 2'], ['Mapa de tres tensiones y causa raíz', 'Hoy'], ['Mapa situacional del equipo', 'Semana 4'], ['RAE de un artículo indexado', 'Trabajo autónomo'], ['Tensión priorizada y resumen ejecutivo', 'Semana 5']] }, pasos: true }, { clave: 'La consigna y la rúbrica están en el sitio del curso.', paso: true }],
      nota: 'Abre la consigna en el sitio y muestra la rúbrica. Aclara que ya tienen dos piezas adelantadas y hoy hacen la tercera. Recuerda la confidencialidad: se cambian los nombres.' },
    { kind: 'actividad', title: 'Taller: mis tres tensiones',
      lead: 'Salas de tres personas · 30 minutos',
      left: [{ ol: ['Tres tensiones de tu equipo, cada una con un hecho.', 'Cinco porqués sobre una. Tus compañeros solo preguntan.', 'Convierte la causa en «¿Cómo podríamos...?».', 'Tres minutos de ideas en silencio. Guarda las tres más distintas.'], pasos: true }],
      right: [{ panel: [{ p: 'Una tensión no es una persona.' }, { p: '«Pedro es conflictivo» no sirve.' }, { p: '«Ventas y operaciones prometen fechas distintas al cliente» sí.' }], h: 'Cómo se escribe', paso: true }],
      nota: 'Pasa por las salas. Dos errores típicos: tensiones escritas como culpables y cadenas de porqués que terminan en «la cultura». Empuja a una causa sobre la que la persona pueda actuar.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['Generar y evaluar van por turnos, nunca juntos.', 'Antes de resolver, revisa si es el problema correcto.', 'Los sesgos se frenan con método: premortem y criterios escritos.'], pasos: true }],
      right: [{ panel: [{ ul: ['Lee la consigna del ACA 1.', 'Sube tu mapa de tres tensiones.', 'Haz un premortem con tu equipo.', 'Elige el artículo de tu RAE.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 4: liderazgo para el siglo XXI y asesoría del ACA 1.', paso: true }],
      nota: 'Cierra con una pregunta en el chat: ¿qué reunión de tu semana vas a partir en acelerar primero y frenar después?' }
  ],
  quiz: [
    { tema: 'Divergir y converger', q: 'En el comité, cada idea nueva recibe un «eso no se puede» antes de terminar de explicarse. ¿Qué principio se está rompiendo?', opts: ['Que las ideas deben venir con presupuesto', 'Que generar opciones y evaluarlas son momentos separados', 'Que el jefe debe aprobar cada idea', 'Que solo deben opinar los expertos'], ok: 1, why: 'Es pisar acelerador y freno a la vez. Primero se generan opciones sin juzgar; después se evalúan todas con los mismos criterios.' },
    { tema: 'Reformular', q: '¿Cuál de estas es una buena pregunta «¿Cómo podríamos...?» para la queja «los clientes esperan mucho en caja»?', opts: ['¿Cómo podríamos contratar dos cajeros más?', '¿Cómo podríamos comprar un sistema de turnos?', '¿Cómo podríamos hacer que los clientes se quejen menos por escrito?', '¿Cómo podríamos reducir lo que el cliente siente que espera?'], ok: 3, why: 'Abre varias soluciones posibles sin traer ninguna adentro. Las dos primeras ya son soluciones disfrazadas de pregunta.' },
    { tema: 'Cinco porqués', q: 'Aplicas los cinco porqués y en el segundo llegas a «porque Marta se demoró». ¿Qué haces?', opts: ['Parar ahí: ya está el responsable', 'Seguir preguntando por qué hasta llegar a algo del proceso que se pueda cambiar', 'Cambiar de técnica porque no funcionó', 'Pedirle a Marta un compromiso por escrito'], ok: 1, why: 'La técnica busca causas, no culpables. Si te detienes en una persona, el problema vuelve con la siguiente persona que ocupe ese puesto.' },
    { tema: 'Sesgos', q: 'Un proyecto lleva el doble del presupuesto y no funciona. Deciden seguir «porque ya se invirtió mucho». ¿Qué sesgo es?', opts: ['Costo hundido', 'Anclaje', 'Confirmación', 'Pensamiento de grupo'], ok: 0, why: 'Lo ya gastado no se recupera con ninguna decisión. La pregunta útil es: si empezáramos hoy de cero, ¿elegiríamos este camino?' },
    { tema: 'Premortem', q: '¿En qué momento se hace un premortem y qué se le pide al equipo?', opts: ['Al final del proyecto, para buscar responsables del fracaso', 'A mitad del proyecto, para medir el avance', 'Antes de ejecutar: imaginar que el plan fracasó y escribir por qué', 'Después de aprobar el presupuesto, para justificarlo'], ok: 2, why: 'Al dar el fracaso por hecho, dudar deja de parecer deslealtad y aparecen los riesgos que nadie se atrevía a mencionar.' },
    { tema: 'Seis sombreros', q: 'En la técnica de los seis sombreros, ¿qué hace el grupo cuando se pone el sombrero verde?', opts: ['Revisa cifras y datos', 'Busca riesgos y problemas', 'Expresa cómo se siente frente a la propuesta', 'Genera alternativas e ideas nuevas'], ok: 3, why: 'El verde es el momento de acelerar: todos proponen, incluso el crítico habitual. Los datos son el blanco, los riesgos el negro y las emociones el rojo.' }
  ]
};
