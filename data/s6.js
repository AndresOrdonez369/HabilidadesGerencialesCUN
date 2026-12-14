/* Semana 6 · Conflictos I: la conversación difícil
   Esquema de una clase: TEMARIOS[n] (grafo de temas) + CLASE (página de la clase, slides y quiz). Valida con: node tools/validar.js 6 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[6] = {
  titulo: 'Hoy armamos este mapa', lead: 'Ocho temas. Un cable va de lo que necesitas primero a lo que se construye encima.',
  nodos: [
    ['dato', 'El conflicto es un dato', 'no una falla', 'idea', 'Donde hay personas con metas, recursos y criterios distintos hay conflicto. No indica que el equipo esté mal: indica dónde mirar.'],
    ['tipos', 'Tarea y relación', 'sobre qué es la pelea', 'idea', 'El desacuerdo sobre el trabajo puede mejorar la decisión. El que se vuelve personal casi siempre la empeora. La tarea del gerente es que el primero no se convierta en el segundo.'],
    ['callar', 'El costo de callar', 'la olla sin válvula', 'riesgo', 'El conflicto que no se conversa no desaparece: se vuelve rumor, lentitud, renuncias. Se cobra después, con intereses.'],
    ['tk', 'Cinco estilos', 'Thomas-Kilmann', 'patron', 'Competir, colaborar, transigir, evadir y ceder. Ninguno es el correcto: cada uno sirve para una situación. El problema es usar siempre el mismo.'],
    ['escalera', 'Escalera de inferencias', 'del dato a la acción', 'patron', 'Subimos en segundos de un hecho a una conclusión y actuamos como si la conclusión fuera el hecho. Bajar la escalera es volver a lo que una cámara habría grabado.'],
    ['tres', 'Tres conversaciones', 'hechos, sentimientos, identidad', 'patron', 'Toda conversación difícil son tres a la vez: qué pasó, qué siento y qué dice esto de mí. La tercera es la que más nos saca de control.'],
    ['guion', 'Guion de apertura', 'hecho, impacto, pregunta, pedido', 'codigo', 'Los primeros treinta segundos deciden si el otro oye o se defiende. Se escriben antes y se dicen casi de memoria.'],
    ['ficha', 'Mi conversación', 'pieza del ACA 2', 'practica', 'Cada quien prepara la conversación difícil real de su caso y la ensaya en su junta de pares. Se ejecuta antes de la semana 7.']
  ],
  cables: [['dato', 'tipos', 'llamada'], ['dato', 'callar', 'evento'], ['tipos', 'tk', 'llamada'], ['callar', 'tk', 'evento'], ['escalera', 'tres', 'datos'], ['tk', 'guion', 'llamada'], ['tres', 'guion', 'datos'], ['guion', 'ficha', 'llamada'], ['escalera', 'ficha', 'datos']]
};

window.CLASE = {
  n: 6, titulo: 'Conflictos I: la conversación difícil',
  objetivos: [
    'Tratar el conflicto como información sobre el equipo y no como una falla que hay que esconder.',
    'Distinguir un conflicto de tarea de uno de relación y evitar que el primero se convierta en el segundo.',
    'Reconocer tu estilo habitual entre los cinco de Thomas-Kilmann y elegir el que pide cada situación.',
    'Bajar la escalera de inferencias: separar lo que pasó de lo que tú concluiste.',
    'Preparar y abrir una conversación difícil real con el guion hecho, impacto, pregunta y pedido.'
  ],
  analogia: 'En una olla a presión la válvula no es un defecto: es la pieza que deja salir vapor poco a poco para que la olla no explote. En un equipo la válvula son las conversaciones incómodas dichas a tiempo. Quien tapa la válvula para que «no haya mal ambiente» no elimina la presión: solo decide que salga toda junta.',
  conceptos: [
    { t: 'Conflicto de tarea y conflicto de relación', d: 'El de tarea es un desacuerdo sobre el trabajo: qué hacer, cómo, con qué prioridad. El de relación es un choque entre personas: desconfianza, molestia, ataques. Jehn (1995) mostró que no pesan igual sobre el equipo.', ej: '«No estoy de acuerdo con lanzar en junio» es de tarea. «Contigo no se puede trabajar» es de relación.' },
    { t: 'Estilos de manejo del conflicto', d: 'Thomas y Kilmann cruzan dos ejes: cuánto defiendo lo mío (asertividad) y cuánto cuido lo del otro (cooperación). Salen cinco estilos: competir, colaborar, transigir, evadir y ceder.', ej: 'Si siempre cedes para no pelear, tu equipo aprende que insistir funciona. Si siempre compites, aprende a no contarte nada.' },
    { t: 'Escalera de inferencias', d: 'Modelo de Chris Argyris, difundido por Peter Senge. Describe cómo pasamos de un dato observable a una acción subiendo peldaños que nadie ve: selecciono, interpreto, supongo, concluyo, creo.', ej: 'Laura no respondió tu correo (dato). «No le importa» (conclusión). La sacas del proyecto (acción). Laura estaba incapacitada.' },
    { t: 'Hecho y juicio', d: 'Un hecho es lo que una cámara habría grabado. Un juicio es lo que yo opino sobre eso. Las conversaciones se rompen cuando presento mi juicio como si fuera el hecho.', ej: '«Entregaste el informe el jueves y era para el martes» se puede conversar. «Eres incumplido» solo se puede negar.' },
    { t: 'Las tres conversaciones', d: 'Stone, Patton y Heen: en toda conversación difícil corren tres al tiempo. La de los hechos (qué pasó), la de los sentimientos (qué siento) y la de la identidad (qué dice esto de mí).', ej: 'Le señalas un error a un coordinador con veinte años en la empresa. Él no oye «hay un error»: oye «ya no sirvo».' },
    { t: 'Guion de apertura', d: 'Cuatro frases preparadas para empezar: el hecho, el impacto que tuvo, una pregunta genuina y un pedido concreto. Sirve para que el otro escuche en lugar de defenderse.', ej: '«En las últimas tres reuniones llegaste después de empezar. El equipo repite lo ya dicho. ¿Qué está pasando? Necesito que acordemos cómo resolverlo.»' }
  ],
  industria: [
    { j: 'Pixar · el Braintrust', t: 'Reuniones donde colegas critican con franqueza una película en producción. La regla es atacar el problema y no a la persona, y que el director decide qué hacer con lo oído.', src: 'Catmull, E. y Wallace, A. (2014). Creativity, Inc. Random House.' },
    { j: 'NASA · Challenger', t: 'La noche anterior al lanzamiento, ingenieros del contratista advirtieron del riesgo de las juntas con frío. La comisión investigadora concluyó que el proceso de decisión falló al no llevar esas objeciones a quien decidía.', src: 'Presidential Commission on the Space Shuttle Challenger Accident (1986). Report to the President.' },
    { j: 'Amazon · discrepar y comprometerse', t: 'Uno de sus principios pide a los líderes objetar por escrito y en voz alta cuando no están de acuerdo y, una vez tomada la decisión, apoyarla por completo.', src: 'Bezos, J. (2017). 2016 Letter to Shareholders. Amazon.com.' }
  ],
  errores: [
    { mito: 'En un buen equipo no hay conflictos.', real: 'En un buen equipo los conflictos se ven y se conversan. Donde no se ve ninguno, lo más probable es que la gente dejó de decir lo que piensa.' },
    { mito: 'Si no digo nada, se le pasa.', real: 'A veces sí. Pero si llevas tres semanas pensando en eso, no se pasó: se está acumulando, y saldrá en el peor momento y con peor tono.' },
    { mito: 'El mejor estilo siempre es colaborar.', real: 'Colaborar cuesta tiempo y energía. Para un tema menor o una emergencia es el estilo equivocado. La habilidad es elegir, no tener un favorito.' },
    { mito: 'Yo solo digo las cosas como son.', real: 'Dices las cosas como tú las concluiste. Entre lo que pasó y lo que afirmas hay varios peldaños que el otro no vio y con los que puede no estar de acuerdo.' }
  ],
  taller: {
    titulo: 'la ficha de mi conversación difícil',
    desc: 'En tu junta de pares de tres personas, que se conforma hoy y te acompaña hasta la semana 8. Cada quien prepara la conversación real que su caso necesita y que lleva tiempo aplazando. La vas a tener de verdad antes de la semana 7 y su bitácora es una pieza del ACA 2.',
    pasos: [
      'Escribe con quién es la conversación y por qué la has aplazado. Cambia los nombres propios.',
      'Anota dos o tres hechos, con fecha, que una cámara habría grabado. Tacha todo adjetivo.',
      'Escribe tu parte: qué hiciste o dejaste de hacer tú para que esto llegara hasta aquí.',
      'Define qué quieres para ti, para la otra persona y para la relación.',
      'Redacta tu apertura con el guion: hecho, impacto, pregunta, pedido.',
      'Ensáyala en la junta: uno abre, otro responde como lo haría esa persona y el tercero observa y devuelve en qué frase se habría defendido.'
    ],
    entregable: 'La ficha de preparación completa y una apertura ya ensayada. Con ella tienes la conversación real esta semana y escribes la bitácora para el ACA 2.'
  },
  herramienta: {
    t: 'bajar la escalera en dos minutos',
    desc: 'Para usar antes de responder un correo que te molestó o de entrar a una reunión tensa. Se hace en una nota del celular.',
    pasos: [
      'Escribe la conclusión que ya tienes en la cabeza, tal como la piensas.',
      'Debajo, escribe solo lo que viste u oíste: qué dijo, qué hizo, cuándo.',
      'Anota dos explicaciones distintas a la tuya para esos mismos hechos.',
      'Convierte la conclusión en pregunta y empieza por ahí: «Vi esto. ¿Qué pasó?»'
    ]
  },
  agenda: [
    ['0 a 10', 'Dilema de entrada: dos coordinadores que no se hablan. Votación sin explicación.'],
    ['10 a 35', 'Marco: el conflicto como dato, tarea y relación, cinco estilos, escalera de inferencias, tres conversaciones.'],
    ['35 a 45', 'Ejemplo propio del docente: decir que lo heredado era el problema sin culpar a nadie.'],
    ['45 a 55', 'El guion de apertura, la apertura del ACA 2 y la conformación de las juntas de pares.'],
    ['55 a 90', 'Taller en juntas de tres: la ficha de mi conversación y el ensayo con observador.'],
    ['90 a 100', 'Dos aperturas en plenaria con retroalimentación del grupo.'],
    ['100 a 105', 'Cierre, compromiso de fecha para la conversación real y tarea.']
  ],
  tarea: [
    'Ten la conversación real antes de la clase de la semana 7. Ponle fecha y hora hoy.',
    'Escribe la bitácora el mismo día: qué dije, qué respondió, qué me sorprendió, qué acordamos.',
    'Lee la consigna del ACA 2 en el sitio y redacta el objetivo medible de tu intervención.',
    'Trae identificada una negociación de tu caso: con quién, sobre qué y qué pasa si no hay acuerdo.'
  ],
  lecturas: [
    'Stone, D., Patton, B. y Heen, S. (2010). Difficult Conversations: How to Discuss What Matters Most (2.ª ed.). Penguin.',
    'Jehn, K. (1995). A Multimethod Examination of the Benefits and Detriments of Intragroup Conflict. Administrative Science Quarterly, 40(2), 256-282.',
    'Senge, P. (1990). La quinta disciplina. Granica. Capítulo sobre modelos mentales.',
    'Sáenz, K., Sena, I. y Pastor Seller, E. (2022). Las inteligencias múltiples en la persona mediadora. Dykinson. Biblioteca CUN.'
  ],
  slides: [
    { kind: 'portada', title: 'Conflictos I: la conversación difícil',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 6 de 8' }],
      nota: 'Mientras entran, pide en el chat una palabra: ¿qué sienten cuando alguien les dice «tenemos que hablar»? Guarda las respuestas para la slide de las tres conversaciones.' },
    { kind: 'reto', title: 'Tres semanas sin hablarse',
      lead: 'Dos de tus coordinadores discutieron en un comité. Desde entonces se escriben solo por correo y con copia a ti.',
      left: [{ p: 'El trabajo sale, pero más lento. El resto del equipo ya eligió bando.' }, { clave: '¿Qué haces esta semana?', paso: true }],
      right: [{ check: { q: '', opts: ['Nada: son adultos y el trabajo está saliendo.', 'Les escribo a los dos pidiéndoles que sean profesionales.', 'Hablo con cada uno por separado para entender qué pasó y luego los siento juntos.', 'Los separo de proyecto para que no tengan que cruzarse.'], ok: 2, why: 'Esperar y separar tapan la válvula: la presión sigue. El correo pide un resultado sin tocar la causa. Entender primero a cada uno y luego juntarlos es más incómodo y es lo único que resuelve.' } }],
      nota: 'Voten por chat antes de revelar. La opción A suele ganar entre quienes tienen más años dirigiendo. Pregunta: ¿cuánto cuesta cada semana que eso siga así?' },
    { kind: 'analogia', title: 'La válvula no es un defecto de la olla',
      left: [{ fig: 'olla' }],
      right: [{ ul: ['Válvula: la conversación incómoda dicha a tiempo.', 'Tapa sellada: «aquí todos nos llevamos bien».', 'Explosión: la renuncia, el grito, la queja formal.'], pasos: true }, { clave: 'El conflicto que no se conversa no desaparece: se cobra después, con intereses.', paso: true }],
      izq: 58,
      nota: 'Un minuto. Pregunta quién ha vivido una «explosión» que todos veían venir menos el jefe. Que lo cuenten en una frase, sin nombres.' },
    { kind: 'idea', title: 'El conflicto es un dato, no una falla',
      lead: 'Cambia la pregunta: de «¿quién tiene la culpa?» a «¿qué me está mostrando esto?».',
      full: [{ mapa: [['Hay conflicto: algo anda mal', 'Hay conflicto: algo le importa a alguien'], ['Mi trabajo es que no haya', 'Mi trabajo es que se converse'], ['¿Quién empezó?', '¿Qué necesita cada uno?'], ['Que no se note', 'Que se note a tiempo']], de: 'Como falla', a: 'Como dato', pasos: true }],
      nota: 'Revela fila por fila. En la tercera detente: buscar al culpable es cómodo porque nos saca a nosotros de la ecuación.' },
    { kind: 'idea', title: 'No todo conflicto pesa igual',
      lead: 'Karen Jehn (1995) estudió equipos de trabajo y separó dos tipos.',
      full: [{ escala: { de: 'De tarea: qué hacer', a: 'De relación: quién eres', intro: 'Toca cada marca: así se desliza una discusión de un polo al otro.', marcas: [{ t: '«El plan tiene un hueco»', v: 6, d: 'Ideas y datos. En trabajo no rutinario mejora la decisión.' }, { t: '«Tus datos no cuadran»', v: 32, d: 'Sigue siendo de tarea, aunque ya hay tensión.' }, { t: '«Siempre haces lo mismo»', v: 66, d: 'Pasó de la idea a la persona: es momento de intervenir.' }, { t: '«Es que tú eres así»', v: 94, d: 'Intenciones y carácter. Baja el desempeño y la satisfacción.' }] }, pasos: true }, { clave: 'Tu trabajo: que el primero no se vuelva el segundo.', paso: true }],
      nota: 'Matiz honesto: estudios posteriores muestran que el conflicto de tarea también puede dañar si es intenso o si no hay confianza. Por eso la semana 5 fue antes que esta.' },
    { kind: 'demo', title: 'Cinco formas de enfrentar un conflicto',
      lead: 'Thomas y Kilmann: cuánto defiendo lo mío y cuánto cuido lo del otro.',
      left: [{ fig: 'tk' }],
      right: [{ p: 'Todos tenemos un estilo al que volvemos bajo presión.' }, { ul: ['Toca cada estilo.', 'Luego clasifica los cinco casos.'], pasos: true }, { clave: 'Ninguno es el correcto. El error es usar siempre el mismo.', paso: true }],
      izq: 60,
      nota: 'Antes de los casos, pide que cada quien escriba en privado cuál es su estilo por defecto. Los casos 3 y 4 dividen: aprovecha para mostrar que evadir y ceder también son decisiones válidas.' },
    { kind: 'idea', title: 'Cuándo sirve cada estilo',
      full: [{ tabla: { head: ['Estilo', 'Sirve cuando', 'Cuesta'], rows: [['Competir', 'Hay urgencia o un tema no negociable', 'Relación y ganas de opinar'], ['Colaborar', 'El tema importa a ambos y hay que convivir', 'Tiempo y energía'], ['Transigir', 'Hay prisa y fuerzas parejas', 'Nadie queda del todo satisfecho'], ['Evadir', 'El tema es menor o hay que enfriar', 'El problema sigue ahí'], ['Ceder', 'Al otro le importa mucho más que a ti', 'Si es costumbre, pierdes voz']] }, pasos: true }],
      nota: 'Pregunta cuál columna de «cuesta» están pagando hoy en su equipo. Evadir sirve solo si se dice cuándo se retoma: «hoy no, el jueves a las 10».' },
    { kind: 'idea', title: 'La escalera que subes sin darte cuenta',
      lead: 'Chris Argyris. De un dato a una acción en segundos, por peldaños que nadie más ve.',
      left: [{ fig: 'escalera' }],
      right: [{ p: 'Sube la escalera con «Siguiente», desde la base.' }, { clave: 'Actuamos sobre la conclusión como si fuera el dato.', paso: true }, { pie: 'Argyris (1990); difundida por Senge en La quinta disciplina.', paso: true }],
      izq: 60,
      nota: 'Recorre los siete peldaños con el ejemplo de Laura y el correo. Luego pregunta: ¿en qué peldaño habrían podido preguntar en lugar de suponer? En cualquiera, pero casi nadie lo hace.' },
    { kind: 'reto', title: '¿Dato o conclusión?',
      left: [{ p: 'Un jefe de operaciones te dice de su supervisor:' }, { big: '«Carlos está saboteando el cambio de turno.»' }],
      right: [{ check: { q: '¿Qué pregunta lo baja de la escalera?', opts: ['«¿Y desde cuándo es así Carlos?»', '«¿Qué viste u oíste exactamente, y cuándo?»', '«¿Quieres que hable yo con él?»', '«¿No será que tú también tienes parte?»'], ok: 1, why: 'Pide el dato observable. La primera refuerza la conclusión, la tercera te convierte en mensajero y la cuarta lo pone a defenderse. Con los hechos sobre la mesa, él mismo suele ver otras explicaciones.' } }],
      nota: 'Fíjense en que la opción D es cierta muchas veces, pero dicha así cierra la conversación. La pregunta por los hechos abre.' },
    { kind: 'industria', title: 'Organizaciones que conversan el desacuerdo',
      full: [{ juegos: [
        { j: 'Pixar · Braintrust', t: 'Colegas critican con franqueza la película en curso. Se ataca el problema, no a la persona.', src: 'Catmull y Wallace (2014), Creativity, Inc.' },
        { j: 'NASA · Challenger', t: 'Los ingenieros advirtieron del riesgo la noche anterior. La objeción no llegó a quien decidía.', src: 'Comisión Presidencial (1986), Report to the President' },
        { j: 'Amazon', t: 'Principio de liderazgo: objetar abiertamente y, tomada la decisión, comprometerse del todo.', src: 'Bezos (2017), 2016 Letter to Shareholders' }], pasos: true }],
      nota: 'Cuenta Challenger con calma: no faltó información, faltó un canal para que el desacuerdo subiera. Pregunta: en su empresa, ¿por dónde sube una mala noticia?' },
    { kind: 'idea', title: 'Una conversación difícil son tres',
      lead: 'Stone, Patton y Heen, del Proyecto de Negociación de Harvard.',
      full: [{ tabla: { head: ['Conversación', 'La pregunta de fondo', 'El error típico'], rows: [['Qué pasó', '¿Quién tiene la razón?', 'Creer que mi versión es la verdad'], ['Sentimientos', '¿Qué hago con lo que siento?', 'Callarlos; salen igual, en el tono'], ['Identidad', '¿Qué dice esto de mí?', 'Defenderme en vez de oír']] }, pasos: true }, { clave: 'La tercera es la que nos saca de control. A ti y al otro.', paso: true }],
      nota: 'Retoma las palabras del chat inicial: casi todas son de la conversación de identidad. Aquí va tu ejemplo propio: el día que tuviste que decir que el sistema heredado era el problema, y cómo lo dijiste para que quienes lo construyeron no oyeran «ustedes lo hicieron mal». Sirve igual para un proceso, una política o un contrato heredado.' },
    { kind: 'codigo', title: 'Los primeros treinta segundos',
      lead: 'Un guion de cuatro frases. Se escribe antes y se dice casi de memoria.',
      left: [{ fig: 'apertura' }],
      right: [{ ul: ['Sin «siempre» ni «nunca».', 'Sin adjetivos sobre la persona.', 'La pregunta es de verdad: aún no sabes la respuesta.'], pasos: true }, { clave: 'Después de la pregunta, cállate y escucha.', paso: true }],
      izq: 60,
      nota: 'Lee el ejemplo completo en voz alta, despacio. Luego pide a un voluntario que lo diga con un caso suyo. El silencio después de la pregunta es lo que más cuesta.' },
    { kind: 'antipatron', title: 'Dos formas de empezar la misma conversación',
      left: [{ panel: [{ ul: ['«Tenemos que hablar de tu actitud.»', '«Todo el mundo se queja de ti.»', '«Siempre llegas tarde.»', '«No lo tomes personal, pero...»'], pasos: true }], tono: 'malo', h: 'Abre con el juicio' }],
      right: [{ panel: [{ ul: ['«Quiero hablar de las tres últimas entregas.»', '«Ayer en comité interrumpiste dos veces a Ana.»', '«Esto me preocupa por el cierre del mes.»', '«¿Cómo lo ves tú?»'], pasos: true }], tono: 'bueno', h: 'Abre con el hecho' }],
      nota: 'Pide que reescriban en el chat la peor apertura que les han hecho a ellos. Suele ser la mejor parte de la clase.' },
    { kind: 'idea', title: 'Hoy abre el ACA 2: la intervención',
      lead: 'Individual, sobre la tensión que priorizaste en el ACA 1. Te acompaña una junta de pares de tres.',
      full: [{ tabla: { head: ['Pieza', 'Dónde se trabaja'], rows: [['Objetivo medible y dos alternativas', 'Trabajo autónomo'], ['Plan 30-60-90', 'Trabajo autónomo'], ['Conversación difícil real y bitácora', 'Hoy, semana 6'], ['Ficha de negociación', 'Semana 7'], ['Primera acción con evidencia y pitch', 'Semanas 7 y 8']] }, pasos: true }, { clave: 'Se entrega al cierre de la semana 7. Vale 32 %.', paso: true }],
      nota: 'Abre la consigna en el sitio y muestra la rúbrica. Conforma las juntas de tres ahora, antes del taller: mezcla sectores. Esa misma junta escucha el pitch y coevalúa en la semana 8.' },
    { kind: 'actividad', title: 'Taller: mi conversación difícil',
      lead: 'Junta de pares de tres personas · 35 minutos',
      left: [{ ol: ['Con quién es y por qué la has aplazado.', 'Dos o tres hechos con fecha. Tu parte en el problema.', 'Qué quieres para ti, para el otro y para la relación.', 'Tu apertura: hecho, impacto, pregunta, pedido.'], pasos: true }],
      right: [{ panel: [{ p: 'Uno abre. Otro responde como lo haría esa persona.' }, { p: 'El tercero observa y dice <b>en qué frase se habría defendido</b>.' }], h: 'El ensayo', paso: true }],
      nota: 'Quince minutos para escribir, veinte para ensayar con rotación. Pasa por las salas: el error típico es que la «pregunta» sea una acusación con signos de interrogación.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['El conflicto es un dato: muestra qué le importa a quién.', 'Hay cinco estilos y ninguno sirve para todo.', 'Se abre con el hecho y una pregunta, no con el juicio.'], pasos: true }],
      right: [{ panel: [{ ul: ['Ten la conversación real esta semana.', 'Escribe la bitácora el mismo día.', 'Trae una negociación de tu caso.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 7: negociar y mediar. Entrega del ACA 2.', paso: true }],
      nota: 'Pide que cada quien escriba en el chat el día y la hora de su conversación. Decirlo en público sube mucho la probabilidad de que ocurra.' }
  ],
  quiz: [
    { tema: 'Tarea y relación', q: 'Dos analistas discuten con cifras cuál proveedor conviene más. El tono es firme pero nadie se ataca. ¿Qué tipo de conflicto es?', opts: ['De tarea: conviene dejar que se dé y cuidar que no se vuelva personal', 'De relación: hay que separarlos cuanto antes', 'De valores: no tiene solución', 'No es un conflicto porque no hay gritos'], ok: 0, why: 'Discuten sobre el trabajo, con datos. Ese desacuerdo puede mejorar la decisión. El papel de quien dirige es protegerlo y vigilar que no pase a lo personal.' },
    { tema: 'Thomas-Kilmann', q: 'Una auditoría encuentra un riesgo de seguridad en planta. Hay que detener la línea hoy y el jefe de producción se opone. ¿Qué estilo pide la situación?', opts: ['Evadir hasta que se calme', 'Ceder para cuidar la relación', 'Competir: es urgente y no es negociable', 'Transigir: detener media línea'], ok: 2, why: 'Con urgencia y un tema innegociable se decide con firmeza y se explica por qué. La relación se cuida después, explicando y escuchando.' },
    { tema: 'Escalera de inferencias', q: '«Pedro no contestó mi correo: no le importa el proyecto. Lo voy a sacar del equipo.» ¿Qué pasó en la escalera?', opts: ['No pasó nada: es una decisión basada en datos', 'Faltó consultar a recursos humanos', 'Se quedó en los datos y no actuó', 'Saltó de un dato a una conclusión y a una acción sin verificar los peldaños intermedios'], ok: 3, why: 'El único dato es que no hubo respuesta. Lo demás es interpretación. Preguntar «vi que no respondiste, ¿qué pasó?» cuesta un minuto.' },
    { tema: 'Tres conversaciones', q: 'Mientras le señalas un error, tu coordinadora piensa: «si acepto esto, ¿significa que no soy buena en mi trabajo?». ¿Cuál de las tres conversaciones es?', opts: ['La de los hechos', 'La de la identidad', 'La de los sentimientos', 'Ninguna: es inseguridad'], ok: 1, why: 'Es la conversación sobre qué dice esto de mí. Cuando se activa, la persona deja de oír el contenido. Ayuda separar el hecho del valor de la persona.' },
    { tema: 'Guion de apertura', q: '¿Cuál es la mejor apertura para hablar con alguien que ha llegado tarde a varias reuniones?', opts: ['«Tenemos que hablar de tu falta de compromiso.»', '«El equipo está molesto contigo.»', '«En las tres últimas reuniones llegaste después de empezar y repetimos lo ya dicho. ¿Qué está pasando?»', '«No quiero que lo tomes a mal, pero siempre llegas tarde.»'], ok: 2, why: 'Tiene hecho, impacto y una pregunta genuina. Las otras abren con un juicio, con terceros ausentes o con un «siempre» que el otro va a discutir.' },
    { tema: 'Estilos', q: '¿Cuándo es buena decisión evadir un conflicto?', opts: ['Cuando el tema es menor o hace falta enfriar, y dejas dicho cuándo se retoma', 'Cuando la otra persona tiene más cargo', 'Siempre que haya riesgo de mal ambiente', 'Nunca: evadir siempre es un error'], ok: 0, why: 'Evadir es un estilo legítimo para temas pequeños o momentos calientes. Deja de serlo cuando se vuelve la respuesta a todo o cuando nunca se retoma.' }
  ]
};
