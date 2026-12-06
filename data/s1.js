/* Semana 1 · El oficio de dirigir
   Esquema de una clase: TEMARIOS[n] (grafo de temas) + CLASE (página de la clase, slides y quiz). Valida con: node tools/validar.js 1 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[1] = {
  titulo: 'Hoy armamos este mapa', lead: 'Siete temas. Un cable va de lo que necesitas primero a lo que se construye encima.',
  nodos: [
    ['oficio', 'Otro oficio', 'de hacer a lograr', 'idea', 'Al asumir un equipo cambia la unidad de medida: ya no cuenta lo que produces tú, cuenta lo que produce tu gente.'],
    ['katz', 'Tres habilidades', 'técnica, humana, conceptual', 'patron', 'Katz: toda dirección mezcla las tres, pero la mezcla cambia con el nivel. La humana pesa igual en todos.'],
    ['roles', 'Diez roles', 'Mintzberg', 'patron', 'El trabajo real de un gerente es breve, variado y fragmentado: relaciones, información y decisiones.'],
    ['tiempo', 'Urgente e importante', 'en qué se va la semana', 'codigo', 'La matriz de Eisenhower separa lo que grita de lo que importa. Dirigir vive en lo importante y no urgente.'],
    ['johari', 'Autoconciencia', 'ventana de Johari', 'codigo', 'Lo que otros ven de mí y yo no veo es mi área ciega. Solo se achica pidiendo retroalimentación.'],
    ['trampa', 'La trampa del experto', 'el mejor técnico, el peor jefe', 'riesgo', 'Lo que te hizo ascender (resolverlo tú) es justo lo que ahora frena al equipo.'],
    ['caso', 'Mi caso', 'un equipo real', 'practica', 'Cada quien elige el equipo real sobre el que trabajará todo el curso. Es el insumo del ACA 1 y del ACA 2.']
  ],
  cables: [['oficio', 'katz', 'llamada'], ['oficio', 'roles', 'llamada'], ['roles', 'tiempo', 'datos'], ['katz', 'johari', 'datos'], ['oficio', 'trampa', 'evento'], ['johari', 'caso', 'llamada'], ['tiempo', 'caso', 'datos'], ['trampa', 'caso', 'evento']]
};

window.CLASE = {
  n: 1, titulo: 'El oficio de dirigir',
  objetivos: [
    'Explicar por qué dirigir es un oficio distinto del que te hizo ascender, y qué se deja de hacer al asumirlo.',
    'Distinguir habilidades técnicas, humanas y conceptuales (Katz) y reconocer tu mezcla actual.',
    'Usar los roles de Mintzberg y la matriz urgente-importante para leer en qué se te va la semana.',
    'Identificar tu área ciega con la ventana de Johari y decidir a quién le vas a pedir retroalimentación.',
    'Elegir el equipo real que será tu caso durante todo el curso.'
  ],
  analogia: 'El director de orquesta es el único en el escenario que no toca ningún instrumento. Seguramente fue un gran violinista, pero si baja a tocar el violín, la orquesta se queda sin director. Su trabajo es que ochenta personas que saben más que él de su instrumento suenen como una sola.',
  conceptos: [
    { t: 'Habilidad gerencial', d: 'Conducta observable y entrenable con la que un directivo logra resultados a través de otras personas. No es un rasgo de personalidad: se practica y mejora (Whetten y Cameron).', ej: 'No es «soy buen líder», es «cada viernes le digo a cada persona qué hizo bien y qué espero la próxima semana».' },
    { t: 'Habilidades técnicas, humanas y conceptuales', d: 'Las tres familias de Katz. La técnica es dominar el oficio; la humana, trabajar con y a través de personas; la conceptual, ver la organización como un todo.', ej: 'Una jefe de cartera que sabe de crédito (técnica), sostiene una conversación incómoda con un analista (humana) y entiende cómo su política afecta a ventas (conceptual).' },
    { t: 'Roles gerenciales', d: 'Mintzberg observó a directivos reales y encontró diez roles en tres grupos: interpersonales, informativos y decisorios. Ninguno es «planear en silencio».', ej: 'En una mañana fuiste vocero ante un cliente, repartiste recursos entre dos proyectos y apagaste un incendio con un proveedor.' },
    { t: 'Importante contra urgente', d: 'Lo urgente exige atención ya; lo importante acerca a tus objetivos. Lo que es importante y no urgente (formar, planear, prevenir) nunca grita y por eso se aplaza.', ej: 'Llevas tres meses aplazando la conversación de desarrollo con tu mejor analista porque «esta semana no hay tiempo».' },
    { t: 'Autoconciencia', d: 'Saber cómo eres (interna) y saber cómo te ven los demás (externa). Son dos cosas distintas y la segunda solo se obtiene preguntando.', ej: 'Tú crees que eres directo; tu equipo dice que interrumpes. Las dos cosas son ciertas y solo una la sabías.' },
    { t: 'La trampa del experto', d: 'Seguir resolviendo personalmente lo que el equipo debería resolver. Da resultados rápidos y convierte al jefe en cuello de botella.', ej: 'Corriges tú el informe a las 11 de la noche. Sale bien. El mes siguiente vuelve a llegarte mal.' }
  ],
  industria: [
    { j: 'Google · Proyecto Oxygen', t: 'Intentó demostrar con datos que los jefes no importaban. Encontró lo contrario y ocho conductas que distinguen a los mejores. La pericia técnica quedó de última.', src: 'Garvin, D. (2013). How Google Sold Its Engineers on Management. Harvard Business Review.' },
    { j: 'Gallup · el efecto del jefe directo', t: 'Tras estudiar millones de empleados, estimó que el jefe directo explica al menos el 70 % de la variación en el compromiso de un equipo.', src: 'Gallup (2015). State of the American Manager.' },
    { j: 'Microsoft · de saberlo todo a aprenderlo todo', t: 'Satya Nadella asumió en 2014 y puso como primera tarea cambiar la cultura directiva: de demostrar que se sabe a preguntar y aprender.', src: 'Nadella, S. (2017). Hit Refresh. Harper Business.' }
  ],
  errores: [
    { mito: 'Me ascendieron por ser el mejor, así que debo seguir siendo el mejor en lo técnico.', real: 'Te ascendieron para que el equipo sea mejor. Si sigues siendo quien resuelve, el equipo aprende a esperarte.' },
    { mito: 'Las habilidades blandas son personalidad: se tienen o no se tienen.', real: 'Son conductas. Se observan, se practican y se miden igual que cualquier otra habilidad.' },
    { mito: 'Un buen gerente planea con calma y luego ejecuta el plan.', real: 'El trabajo directivo real es fragmentado y verbal. La habilidad está en decidir bien entre interrupciones, y en proteger tiempo para lo importante.' },
    { mito: 'Yo me conozco bien; no necesito que me digan cómo soy.', real: 'La mayoría cree conocerse y pocos coinciden con cómo los ven. La autoimagen sin contraste externo es una hipótesis.' }
  ],
  taller: {
    titulo: 'la ficha de mi caso',
    desc: 'En salas de tres personas. Cada quien elige el equipo real sobre el que va a trabajar las ocho semanas: el que dirige hoy, uno del que hace parte o uno que conoce de cerca. Con ese equipo se hacen el ACA 1 y el ACA 2.',
    pasos: [
      'Describe el equipo en tres líneas: qué hace, cuántas personas, a quién le responde. Cambia los nombres propios.',
      'Escribe un hecho reciente que te incomodó. Un hecho es algo que una cámara habría grabado, no una opinión.',
      'Tus dos compañeros te hacen solo preguntas durante tres minutos. No dan consejos.',
      'Anota a qué tres personas (un jefe, un par, un colaborador) podrías pedirles retroalimentación en el ACA 1.'
    ],
    entregable: 'La ficha de caso de una página. La subes al foro de la semana 1 y es el punto de partida del ACA 1.'
  },
  herramienta: {
    t: 'la auditoría de calendario',
    desc: 'Quince minutos, una vez. Muestra en qué se fue de verdad tu semana, no en qué crees que se fue.',
    pasos: [
      'Abre tu calendario de la semana pasada y marca cada bloque: H (lo hice yo), C (coordiné), P (desarrollé personas), E (pensé a futuro).',
      'Suma las horas de cada letra.',
      'Encierra tres bloques H que otra persona de tu equipo podría haber hecho al 80 %.',
      'Delega uno de esos tres esta semana, con criterio de éxito y fecha. Los otros dos, la siguiente.'
    ]
  },
  agenda: [
    ['0 a 10', 'Bienvenida y dilema del ascenso. Nadie explica nada todavía.'],
    ['10 a 25', 'Acuerdo pedagógico, cómo se evalúa y el hilo del curso: tu equipo, tu problema, tu intervención.'],
    ['25 a 50', 'Marco: de hacer a lograr, Katz, Mintzberg, urgente e importante.'],
    ['50 a 60', 'Ejemplo propio del docente: el día que dejé de ser el que más sabía.'],
    ['60 a 70', 'Autoconciencia: Johari y el inventario rápido.'],
    ['70 a 95', 'Taller en salas: la ficha de mi caso.'],
    ['95 a 105', 'Dos fichas en plenaria, cierre y tarea.']
  ],
  tarea: [
    'Sube tu ficha de caso al foro de la semana 1.',
    'Haz la auditoría de calendario y trae tus cuatro totales.',
    'Elige a las tres personas a quienes pedirás retroalimentación y pregúntales si aceptan.',
    'El quiz-parcial del Corte I se presenta en C Digital al cierre de la semana 2. Son situaciones, no memoria.'
  ],
  lecturas: [
    'Katz, R. (1974). Skills of an Effective Administrator. Harvard Business Review.',
    'Mintzberg, H. (1990). The Manager’s Job: Folklore and Fact. Harvard Business Review.',
    'Whetten, D. y Cameron, K. (2016). Desarrollo de habilidades directivas (9.ª ed.). Pearson. Introducción.',
    'García del Junco, J. y Brás-Dos-Santos, J. (2020). Habilidades directivas (3.ª ed.). Pirámide. Biblioteca CUN.'
  ],
  slides: [
    { kind: 'portada', title: 'El oficio de dirigir',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 1 de 8' }],
      nota: 'Mientras entran, pide que escriban en el chat cargo, sector y cuántas personas dirigen o han dirigido. Con eso ajustas los ejemplos de toda la clase.' },
    { kind: 'reto', title: 'Lunes, 8:00 a. m. Te ascendieron hace un mes',
      lead: 'Eras la mejor analista del área. Ahora diriges a seis personas.',
      left: [{ p: 'El informe para la junta es mañana. La versión de tu equipo llegó floja y tú sabes exactamente cómo arreglarla.' }, { clave: '¿Qué haces esta noche?', paso: true }],
      right: [{ check: { q: '', opts: ['Lo rehago yo: es lo más rápido y mañana no hay margen.', 'Lo devuelvo con un «esto no sirve, corríjanlo».', 'Me siento una hora con quien lo hizo, corregimos lo crítico juntos y agendamos qué faltó aprender.', 'Lo presento como está: que asuman las consecuencias.'], ok: 2, why: 'Rehacerlo salva el informe y garantiza que el próximo llegue igual. La tercera opción salva el informe y además deja capacidad instalada. Ese doble resultado es el oficio.' } }],
      nota: 'Pide que voten en el chat antes de revelar. Casi todos eligen A y lo defienden bien. No los corrijas todavía: pregunta qué pasa el mes siguiente.' },
    { kind: 'analogia', title: 'El único que no toca ningún instrumento',
      left: [{ big: 'El director de orquesta fue un gran violinista.' }, { ul: ['Si baja a tocar, la orquesta se queda sin director.', 'Cada músico sabe más que él de su instrumento.', 'Su resultado no es su sonido: es el de todos.'], pasos: true }],
      right: [{ panel: [{ p: 'Dirigir no es hacer más de lo mismo con más gente.' }, { p: '<b>Es otro oficio.</b> Y como todo oficio, se aprende.' }], h: 'La idea de hoy', paso: true }],
      nota: 'Un minuto. Pregunta quién ha sentido la tentación de «bajar a tocar el violín» esta semana. Que lo cuenten en una frase.' },
    { kind: 'idea', title: 'De hacer a lograr que otros hagan',
      lead: 'Lo que cambia cuando asumes un equipo no es el cargo. Es la unidad de medida.',
      full: [{ mapa: [['Mi resultado', 'El resultado del equipo'], ['Saber la respuesta', 'Hacer la pregunta correcta'], ['Cuidar mi tiempo', 'Cuidar el foco de todos'], ['Que me reconozcan', 'Que ellos crezcan']], de: 'Contribuidor individual', a: 'Quien dirige', pasos: true }],
      nota: 'Revela fila por fila. En la última detente: es la más difícil emocionalmente, porque el reconocimiento que te trajo hasta aquí deja de llegar.' },
    { kind: 'idea', title: 'Tres habilidades, una mezcla que cambia',
      lead: 'Robert Katz, 1955. Sigue siendo el mapa más usado.',
      left: [{ fig: 'katz' }],
      right: [{ ul: ['<b>Técnica:</b> dominar el oficio del área.', '<b>Humana:</b> trabajar con y a través de personas.', '<b>Conceptual:</b> ver la organización como un todo.'], pasos: true }, { clave: 'La humana pesa lo mismo en todos los niveles. Es la única que nunca se delega.', paso: true }],
      izq: 54,
      nota: 'Mueve el nivel en la figura y pide que predigan qué barra crece. Después pregunta: ¿en cuál de las tres recibieron formación formal? Casi siempre es solo en la técnica.' },
    { kind: 'idea', title: 'Lo que un gerente hace de verdad',
      lead: 'Henry Mintzberg siguió a directivos con cronómetro. No encontró a nadie planeando en silencio.',
      left: [{ tabla: { head: ['Grupo', 'Roles'], rows: [['Interpersonales', 'Figura visible, líder, enlace'], ['Informativos', 'Monitor, difusor, vocero'], ['Decisorios', 'Emprendedor, gestor de crisis, asignador de recursos, negociador']] }, pasos: true }],
      right: [{ panel: [{ p: 'La mitad de las actividades que observó duraban <b>menos de nueve minutos</b>.' }, { pie: 'Mintzberg (1990), Harvard Business Review' }], h: 'Breve, variado, fragmentado', paso: true }],
      izq: 58,
      nota: 'La pregunta útil no es si esto está bien, sino: si el día va a ser fragmentado, ¿qué proteges? Conecta con la siguiente slide.' },
    { kind: 'demo', title: '¿En qué se te va la semana?',
      lead: 'Clasifica cada caso antes de ver la respuesta.',
      left: [{ fig: 'eisenhower' }], right: [{ p: 'La matriz de Eisenhower separa lo que <b>grita</b> de lo que <b>importa</b>.' }, { ul: ['Lo urgente lo decide el reloj.', 'Lo importante lo decides tú.'], pasos: true }, { clave: 'Dirigir vive arriba a la izquierda: importante y no urgente.', paso: true }], izq: 60,
      nota: 'Haz los cuatro casos con el grupo votando por chat. El caso 3 divide siempre: una reunión urgente para otro no es importante para ti. Cierra con: dirigir vive en lo importante y no urgente.' },
    { kind: 'industria', title: 'El jefe directo sí importa, y hay datos',
      full: [{ juegos: [
        { j: 'Google · Proyecto Oxygen', t: 'Quiso probar que los jefes no importaban. Halló ocho conductas de los mejores; la pericia técnica quedó de última.', src: 'Garvin (2013), HBR' },
        { j: 'Gallup', t: 'El jefe directo explica al menos el 70 % de la variación en el compromiso de un equipo.', src: 'Gallup (2015), State of the American Manager' },
        { j: 'Microsoft', t: 'Nadella pidió a sus directivos pasar de «saberlo todo» a «aprenderlo todo».', src: 'Nadella (2017), Hit Refresh' }], pasos: true }],
      nota: 'No leas las tres. Cuenta Oxygen con detalle: ingenieros que no creían en los jefes midieron y cambiaron de opinión. Pregunta cuál de las tres le serviría para convencer a su propio jefe.' },
    { kind: 'antipatron', title: 'El mejor técnico, el peor jefe',
      left: [{ panel: [{ ul: ['Revisa y corrige todo él mismo.', 'Las decisiones esperan su visto bueno.', 'El equipo deja de proponer.', 'Trabaja 60 horas y siente que nadie ayuda.'], pasos: true }], tono: 'malo', h: 'La trampa del experto' }],
      right: [{ panel: [{ ul: ['Define qué es «bien hecho» antes de empezar.', 'Revisa el criterio, no cada entrega.', 'Pregunta «¿tú qué harías?» antes de opinar.', 'Mide su semana por lo que el equipo resolvió sin él.'], pasos: true }], tono: 'bueno', h: 'El oficio' }],
      nota: 'Aquí va tu ejemplo propio: el día que entendiste que resolverlo tú era el problema. Cuéntalo con la parte donde te equivocaste. Tres minutos.' },
    { kind: 'idea', title: 'Las habilidades que vamos a entrenar',
      lead: 'Whetten y Cameron las ordenan de adentro hacia afuera. El curso sigue ese orden.',
      full: [{ tabla: { head: ['Nivel', 'Habilidad', 'Semana'], rows: [['Personales', 'Autoconciencia e inteligencia emocional', '1 y 2'], ['Personales', 'Solución creativa de problemas', '3'], ['Interpersonales', 'Liderar, delegar y desarrollar a otros', '4'], ['Grupales', 'Formar equipos que se dicen las cosas', '5'], ['Interpersonales', 'Manejar conflictos y negociar', '6 y 7']] }, pasos: true }],
      nota: 'Es el contrato del curso. Subraya que resolución de conflictos tiene dos semanas porque el syllabus le da el doble de horas, y porque es donde más se pierde dinero y gente.' },
    { kind: 'idea', title: 'Lo que yo no veo de mí',
      lead: 'La ventana de Johari (Luft e Ingham, 1955).',
      left: [{ fig: 'johari' }], right: [{ ul: ['El área <b>ciega</b> se achica pidiendo retroalimentación.', 'El área <b>oculta</b> se achica contando a tiempo.'], pasos: true }, { clave: 'Ninguna de las dos se achica pensando a solas.', paso: true }], izq: 60,
      nota: 'El área ciega es la razón del mini 360 del ACA 1. Deja claro que no se achica reflexionando: se achica preguntando.' },
    { kind: 'reto', title: '¿Cuánta gente se conoce de verdad?',
      left: [{ p: 'Una investigación con casi 5.000 participantes midió cuántos cumplen los criterios de autoconciencia.' }, { check: { q: 'La mayoría cree que sí se conoce. ¿Cuántos lo logran?', opts: ['Entre 60 y 70 %', 'Cerca de la mitad', 'Alrededor de un tercio', 'Entre 10 y 15 %'], ok: 3, why: 'Eurich (2018): el 95 % cree ser consciente de sí mismo y solo entre el 10 y el 15 % cumple los criterios. Además, con más poder y experiencia la brecha suele crecer, porque menos gente se atreve a decirte la verdad.' } }],
      right: [{ panel: [{ p: 'Más cargo, menos retroalimentación honesta.' }, { p: 'Por eso en este curso <b>vas a salir a pedirla</b>.' }], h: 'La paradoja del poder', paso: true }],
      nota: 'Fuente: Eurich, T. (2018). What Self-Awareness Really Is. HBR. Que voten antes. El dato baja las defensas para el inventario que sigue.' },
    { kind: 'demo', title: 'Inventario rápido: tu punto de partida',
      lead: 'De 1 (rara vez) a 5 (casi siempre). Nadie más lo ve.',
      left: [{ fig: 'inventario' }], right: [{ p: 'Cinco frentes del curso. Califícate con honestidad.' }, { clave: 'Anota tu eje más bajo. En la semana 8 lo repetimos.', paso: true }], izq: 62,
      nota: 'Tres minutos en silencio, cada quien en su pantalla. Pide que anoten el eje más bajo: en la semana 8 lo repetimos. No pidas que lo compartan.' },
    { kind: 'idea', title: 'El hilo del curso: tu equipo, tu problema',
      lead: 'Todo se trabaja sobre un equipo real que tú eliges hoy.',
      full: [{ tabla: { head: ['Corte', 'Qué entregas', 'Cuándo', 'Peso'], rows: [['I', 'Quiz-parcial: 20 situaciones de criterio', 'Semana 2', '30 %'], ['II', 'ACA 1 · La radiografía de ti y de tu equipo', 'Semana 5', '30 %'], ['III', 'ACA 2 · La intervención y el pitch a junta', 'Semana 7', '32 %'], ['III', 'Autoevaluación y coevaluación', 'Semana 8', '8 %']] }, pasos: true }, { clave: 'Nada de lo que entregas es para el profesor. Es para usarlo el lunes.', paso: true }],
      nota: 'Abre el sitio del curso y muestra dónde están las consignas. Aclara la confidencialidad: se cambian nombres de personas y, si quieren, de la empresa.' },
    { kind: 'actividad', title: 'Taller: la ficha de mi caso',
      lead: 'Salas de tres personas · 25 minutos',
      left: [{ ol: ['El equipo en tres líneas: qué hace, cuántos son, a quién responde.', 'Un hecho reciente que te incomodó. Hecho, no opinión.', 'Tus compañeros solo preguntan: tres minutos por persona.', 'Tres nombres para tu retroalimentación del ACA 1.'], pasos: true }],
      right: [{ panel: [{ p: '«Juan es irresponsable» es un juicio.' }, { p: '«Juan entregó el cierre dos días tarde en marzo y en abril» es un hecho.' }], h: 'La regla de la cámara', paso: true }],
      nota: 'Pasa por las salas. El error típico es elegir un problema demasiado grande (la cultura de la empresa). Empuja a que sea un equipo y un hecho.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['Dirigir es otro oficio y se mide por lo que logra tu gente.', 'La habilidad humana pesa igual en todos los niveles.', 'Lo que otros ven y tú no solo se descubre preguntando.'], pasos: true }],
      right: [{ panel: [{ ul: ['Sube tu ficha de caso.', 'Audita tu calendario: H, C, P, E.', 'Consigue tus tres personas.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 2: inteligencia emocional y quiz-parcial.', paso: true }],
      nota: 'Cierra pidiendo una palabra en el chat: ¿con qué se van? Recuerda que el quiz-parcial es de situaciones y se presenta en C Digital al cierre de la semana 2.' }
  ],
  quiz: [
    { tema: 'Katz', q: 'Según Katz, ¿qué habilidad conserva un peso similar en todos los niveles directivos?', opts: ['La técnica', 'La humana', 'La conceptual', 'La financiera'], ok: 1, why: 'La técnica pesa más abajo y la conceptual más arriba. La humana es constante: en cualquier nivel los resultados se logran a través de personas.' },
    { tema: 'El oficio', q: 'Tu mejor vendedor acaba de ser nombrado jefe de ventas. ¿Cuál es la señal más clara de que cayó en la trampa del experto?', opts: ['Pide capacitación en liderazgo', 'Sigue cerrando él mismo los negocios grandes de su equipo', 'Delega la proyección de ventas', 'Se reúne cada semana con cada vendedor'], ok: 1, why: 'Sigue midiendo su éxito por lo que él vende. El equipo aprende que los negocios importantes no son suyos.' },
    { tema: 'Mintzberg', q: 'Mintzberg observó el trabajo real de los directivos. ¿Qué encontró?', opts: ['Dedican la mayor parte del día a planear sin interrupciones', 'Su trabajo es breve, variado, fragmentado y sobre todo verbal', 'Casi no interactúan con personas fuera de su área', 'Deciden solo con información completa'], ok: 1, why: 'La imagen del directivo que planea con calma es folclor. La habilidad está en decidir bien entre interrupciones y proteger tiempo para lo importante.' },
    { tema: 'Urgente e importante', q: 'Llevas tres meses aplazando la conversación de desarrollo con tu mejor analista. ¿En qué cuadrante está esa tarea?', opts: ['Urgente e importante', 'Urgente y no importante', 'Importante y no urgente', 'Ni urgente ni importante'], ok: 2, why: 'Nadie te la va a exigir hoy, y por eso se aplaza. El día que se vuelva urgente será porque esa persona ya renunció.' },
    { tema: 'Johari', q: 'Tu equipo sabe que interrumpes en las reuniones. Tú no lo has notado. ¿Qué área de la ventana de Johari es?', opts: ['Abierta', 'Oculta', 'Desconocida', 'Ciega'], ok: 3, why: 'Lo ven los demás y tú no. Solo se reduce pidiendo retroalimentación y escuchándola sin defenderte.' },
    { tema: 'Autoconciencia', q: '¿Cuál de estas frases es un hecho y no un juicio?', opts: ['Carolina no está comprometida con el proyecto', 'El equipo tiene mala actitud', 'Carolina llegó tarde a tres de las cuatro reuniones de abril', 'A Carolina no le importa el cliente'], ok: 2, why: 'Un hecho es algo que una cámara habría grabado. Las otras tres son interpretaciones: pueden ser ciertas, pero no se pueden conversar sin pelear.' }
  ]
};
