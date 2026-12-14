/* Semana 2 · Inteligencia emocional
   Esquema de una clase: TEMARIOS[n] (grafo de temas) + CLASE (página de la clase, slides y quiz). Valida con: node tools/validar.js 2 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[2] = {
  titulo: 'Hoy armamos este mapa', lead: 'Siete temas. Primero lo que pasa dentro de ti; después lo que haces con los demás.',
  nodos: [
    ['clima', 'El clima lo fijas tú', 'termómetro y termostato', 'idea', 'El estado de ánimo de quien dirige se contagia al equipo. No puedes elegir si influyes: solo cómo.'],
    ['goleman', 'Cuatro dominios', 'el modelo de Goleman', 'patron', 'Autoconciencia, autogestión, conciencia social y gestión de relaciones. Los dos primeros son contigo; los otros dos, con los demás.'],
    ['secuestro', 'Secuestro emocional', 'cuando decide la amígdala', 'riesgo', 'Ante una amenaza el cerebro reacciona antes de pensar. Lo que dices en ese momento suele costar caro.'],
    ['pausa', 'La pausa', 'entre el estímulo y la respuesta', 'codigo', 'Nombrar la emoción, respirar, preguntar y aplazar lo escrito. No es reprimir: es elegir cuándo y cómo responder.'],
    ['empatia', 'Tres empatías', 'entender, sentir, ayudar', 'patron', 'Cognitiva, emocional y preocupación empática. Empatía no es estar de acuerdo ni bajar la exigencia.'],
    ['sbi', 'Retroalimentación SBI', 'situación, conducta, impacto', 'codigo', 'Decir dónde y cuándo, qué hizo la persona y qué efecto tuvo. Hechos que una cámara habría grabado, sin juicios.'],
    ['mini360', 'Mi mini 360', 'cinco preguntas, tres personas', 'practica', 'Sales a pedir retroalimentación a un jefe, un par y un colaborador. Es la segunda pieza del ACA 1.']
  ],
  cables: [['clima', 'goleman', 'llamada'], ['goleman', 'secuestro', 'evento'], ['secuestro', 'pausa', 'datos'], ['goleman', 'empatia', 'llamada'], ['empatia', 'sbi', 'datos'], ['pausa', 'sbi', 'datos'], ['sbi', 'mini360', 'llamada']]
};

window.CLASE = {
  n: 2, titulo: 'Inteligencia emocional',
  objetivos: [
    'Explicar los cuatro dominios del modelo de Goleman y ubicar en cuál tienes más trabajo pendiente.',
    'Reconocer en ti las señales de un secuestro emocional y usar una pausa antes de responder.',
    'Distinguir empatía cognitiva, emocional y preocupación empática, y por qué ninguna equivale a ceder.',
    'Dar una retroalimentación con el modelo SBI: situación, conducta e impacto.',
    'Dejar listas las cinco preguntas y las tres personas de tu mini 360 para el ACA 1.'
  ],
  analogia: 'El termómetro solo marca la temperatura de la sala: si el ambiente se calienta, él sube. El termostato hace otra cosa: mide, y luego cambia la temperatura. Cuando diriges, tu equipo te lee todo el día para saber cómo están las cosas. Si llegas alterado, la sala se altera. No puedes elegir si influyes en el clima; solo puedes elegir si lo haces como termómetro o como termostato.',
  conceptos: [
    { t: 'Inteligencia emocional', d: 'Capacidad de reconocer las emociones propias y ajenas y de usarlas para orientar lo que piensas y haces. Goleman la organiza en cuatro dominios: autoconciencia, autogestión, conciencia social y gestión de relaciones.', ej: 'Notas que estás irritado antes del comité, lo dices en una frase y pides empezar por el punto fácil.' },
    { t: 'Secuestro emocional', d: 'Reacción rápida e intensa ante algo que el cerebro lee como amenaza. La amígdala dispara la respuesta antes de que la parte que razona termine de evaluar. Goleman lo llamó secuestro de la amígdala.', ej: 'Respondes un correo en caliente con copia a medio mundo y a los diez minutos ya te arrepentiste.' },
    { t: 'Autogestión', d: 'Manejar lo que haces con lo que sientes. No es reprimir ni fingir calma: es poner un espacio entre el impulso y la respuesta para elegirla.', ej: 'Escribes la respuesta, la guardas como borrador y la envías después de almorzar, con otra redacción.' },
    { t: 'Contagio emocional', d: 'Las emociones se transmiten entre personas sin que nadie lo decida, y las de quien tiene más poder pesan más. El ánimo del jefe se vuelve el ánimo del equipo.', ej: 'Entras a la reunión del lunes sin saludar y con el ceño fruncido. Nadie propone nada en toda la hora.' },
    { t: 'Empatía', d: 'Entender cómo ve las cosas el otro (cognitiva), sentir algo de lo que siente (emocional) y querer ayudar (preocupación empática). No es estar de acuerdo ni bajar la exigencia.', ej: 'Le dices a un coordinador que entiendes su cansancio por el cierre, y aun así mantienes la fecha y revisas con él qué quitarle de encima.' },
    { t: 'Retroalimentación SBI', d: 'Modelo del Center for Creative Leadership: describes la situación, la conducta observable y el impacto que tuvo. Deja por fuera las intenciones y los adjetivos.', ej: '«Ayer en el comité (situación) interrumpiste dos veces a Laura (conducta) y ella no volvió a intervenir (impacto)».' }
  ],
  industria: [
    { j: 'El efecto dominó de las emociones', t: 'En un experimento con grupos de trabajo, un solo integrante entrenado para mostrar cierto ánimo cambió el ánimo de todo el grupo, y con él la cooperación y el conflicto.', src: 'Barsade, S. (2002). The Ripple Effect: Emotional Contagion and Its Influence on Group Behavior. Administrative Science Quarterly, 47(4).' },
    { j: 'El líder contagioso', t: 'Cuando el líder llegaba de buen ánimo, los integrantes terminaban de mejor ánimo y el grupo se coordinaba mejor. Con el líder de mal ánimo pasaba lo contrario.', src: 'Sy, T., Côté, S. y Saavedra, R. (2005). The Contagious Leader. Journal of Applied Psychology, 90(2).' },
    { j: 'Qué distingue a los mejores directivos', t: 'Al comparar directivos sobresalientes con promedio en grandes empresas, Goleman encontró que la diferencia en los cargos altos se explicaba sobre todo por competencias emocionales, más que por las técnicas.', src: 'Goleman, D. (1998). What Makes a Leader? Harvard Business Review.' }
  ],
  errores: [
    { mito: 'Inteligencia emocional es ser amable y no incomodar a nadie.', real: 'Incluye decir cosas difíciles. Lo que cambia es que las dices de una manera que el otro puede oír.' },
    { mito: 'Un buen gerente deja las emociones en la casa.', real: 'Nadie las deja. Las que no se reconocen igual se notan, y se contagian sin control.' },
    { mito: 'Si soy empático, tengo que ceder.', real: 'Entender al otro no obliga a darle la razón. Puedes comprender el cansancio y mantener la fecha.' },
    { mito: 'La retroalimentación se da en la evaluación anual.', real: 'Para entonces ya nadie recuerda el hecho. Sirve cuando es cercana al momento, concreta y frecuente.' }
  ],
  taller: {
    titulo: 'preparo mi mini 360',
    desc: 'En salas de tres personas. Dejas listo el instrumento con el que vas a pedir retroalimentación a un jefe, un par y un colaborador, y practicas dar una retroalimentación con SBI. Es la segunda pieza del ACA 1.',
    pasos: [
      'Ajusta a tu lenguaje las cinco preguntas del mini 360 y confirma tus tres personas.',
      'Escribe en dos líneas cómo se lo vas a pedir: para qué es, cuánto toma y que no vas a discutir lo que te digan.',
      'Piensa en alguien de tu equipo y redacta una retroalimentación SBI: situación, conducta, impacto y una pregunta.',
      'En el trío: uno la dice en voz alta, otro la recibe, el tercero marca cada juicio que se cuele. Rotan.'
    ],
    entregable: 'Tu guion de mini 360 listo para enviar y una retroalimentación SBI redactada. Las respuestas que recojas entran al ACA 1.'
  },
  herramienta: {
    t: 'la pausa y el SBI',
    desc: 'Dos hábitos pequeños para esta misma semana. Uno es contigo; el otro, con tu equipo.',
    pasos: [
      'Cuando sientas el golpe (calor, mandíbula apretada, ganas de responder ya), nombra en silencio lo que sientes: «estoy molesto».',
      'Si la respuesta es por escrito, guárdala como borrador y vuelve a leerla una hora después.',
      'Da esta semana una retroalimentación SBI positiva y una de mejora. Empieza por la positiva: se practica igual.',
      'Cierra cada SBI con una pregunta: «¿tú cómo lo viste?». Y escucha sin interrumpir.'
    ]
  },
  agenda: [
    ['0 a 10', 'El correo de las 4:50 p. m. Votan qué harían en los siguientes diez minutos.'],
    ['10 a 20', 'Repaso de la semana 1 y totales de la auditoría de calendario.'],
    ['20 a 45', 'Marco: termómetro y termostato, cuatro dominios, secuestro emocional y pausa.'],
    ['45 a 55', 'Ejemplo propio del docente: el día que mi frustración se contagió en una hora.'],
    ['55 a 70', 'Empatía, escucha activa y retroalimentación SBI.'],
    ['70 a 95', 'Taller en salas: preparo mi mini 360 y practico un SBI.'],
    ['95 a 105', 'Dos SBI en plenaria, cierre e instrucciones del quiz-parcial.']
  ],
  tarea: [
    'Presenta el quiz-parcial del Corte I (30 %) en C Digital antes del cierre de esta semana. Son 20 situaciones de criterio, no memoria.',
    'Envía tu mini 360 a tus tres personas y agenda quince minutos con cada una.',
    'Da una retroalimentación SBI real y anota qué pasó.',
    'Lleva durante tres días un registro breve: qué te disparó, qué sentiste, qué hiciste.'
  ],
  lecturas: [
    'Goleman, D. (1998). What Makes a Leader? Harvard Business Review.',
    'Goleman, D., Boyatzis, R. y McKee, A. (2002). El líder resonante crea más. Plaza y Janés.',
    'García del Junco, J. y Brás-Dos-Santos, J. (2020). Habilidades directivas (3.ª ed.). Pirámide. Biblioteca CUN.',
    'Sáenz, K., Sena, I. y Pastor Seller, E. (2022). Las inteligencias múltiples en la persona mediadora. Dykinson. Biblioteca CUN.'
  ],
  slides: [
    { kind: 'portada', title: 'Inteligencia emocional',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 2 de 8' }],
      nota: 'Mientras entran, pide en el chat una palabra: ¿cómo llegas hoy a clase? Guarda dos o tres respuestas para la analogía del termostato.' },
    { kind: 'reto', title: 'Jueves, 4:50 p. m. Llega un correo',
      lead: 'Un cliente se queja de tu equipo, con copia a tu jefe. La mitad de lo que dice no es cierto.',
      left: [{ p: 'Sientes calor en la cara. Tienes el dedo sobre «Responder a todos».' }, { clave: '¿Qué haces en los próximos diez minutos?', paso: true }],
      right: [{ check: { q: '', opts: ['Respondo de una vez a todos, punto por punto, para dejar las cosas claras.', 'Reenvío el correo al equipo preguntando quién fue el responsable.', 'No respondo todavía: reviso los hechos con el equipo y llamo al cliente cuando ya pueda oírlo.', 'Lo ignoro hasta el lunes para que se enfríe solo.'], ok: 2, why: 'En caliente respondes a la amenaza, no al problema. Verificar hechos y pasar del correo a la voz te devuelve el control. Ignorarlo no es pausa: es evasión, y tu jefe ya lo leyó.' } }],
      nota: 'Que voten antes de revelar. Pregunta quién ha enviado alguna vez un correo del que se arrepintió a los diez minutos. Casi todos levantan la mano: ese es el tema de hoy.' },
    { kind: 'analogia', title: 'Termómetro o termostato',
      left: [{ fig: 'termostato' }],
      right: [{ ul: ['El termómetro <b>marca</b> la temperatura de la sala.', 'El termostato la <b>cambia</b>.', 'Tu equipo te lee todo el día para saber cómo están las cosas.'], pasos: true }, { clave: 'No eliges si influyes en el clima. Solo eliges cómo.', paso: true }],
      izq: 58,
      nota: 'Aquí va tu ejemplo propio: liderando un equipo de quince ingenieros, el día que entendiste que tu frustración por un problema técnico se contagiaba a todos en menos de una hora. Cuenta qué hiciste mal y qué cambiaste. Sirve igual para un gerente de ventas o de planta.' },
    { kind: 'idea', title: 'Cuatro dominios, dos direcciones',
      lead: 'El modelo de Daniel Goleman. Primero contigo, después con los demás.',
      full: [{ tabla: { head: ['Dominio', 'La pregunta', 'Con quién'], rows: [['Autoconciencia', '¿Qué estoy sintiendo y por qué?', 'Conmigo'], ['Autogestión', '¿Qué hago con esto que siento?', 'Conmigo'], ['Conciencia social', '¿Qué está sintiendo el otro?', 'Con los demás'], ['Gestión de relaciones', '¿Qué hacemos juntos con esto?', 'Con los demás']] }, pasos: true }, { clave: 'El orden importa: no puedes manejar lo que no has notado.', paso: true }],
      nota: 'Conecta con la semana 1: autoconciencia ya la empezamos con Johari. Hoy bajamos a los otros tres dominios.' },
    { kind: 'demo', title: '¿Cómo estás en cada dominio?',
      lead: 'De 1 (rara vez) a 5 (casi siempre). Piensa en la última semana difícil.',
      left: [{ fig: 'ie' }],
      right: [{ p: 'Califícate pensando en hechos, no en cómo te gustaría ser.' }, { clave: 'Tu dominio más bajo es tu foco de la semana.', paso: true }],
      izq: 62,
      nota: 'Dos minutos en silencio. No pidas que compartan el resultado; pide solo que escriban en el chat cuál dominio les salió más bajo. Suele ganar autogestión.' },
    { kind: 'idea', title: 'El secuestro emocional',
      lead: 'Ante una amenaza, el cerebro reacciona antes de pensar.',
      left: [{ fig: 'secuestro' }],
      right: [{ ul: ['La parte que reacciona es más rápida que la que razona.', 'Un correo agresivo se lee como una amenaza real.', 'La pausa no borra la emoción: le da tiempo a la razón.'], pasos: true }, { pie: 'Goleman (1995), Inteligencia emocional', paso: true }],
      izq: 60,
      nota: 'Avanza la figura paso a paso. Detente en «Pausa»: es el único punto de la secuencia donde uno puede intervenir. Pregunta cuáles son sus señales físicas de alarma.' },
    { kind: 'codigo', title: 'La pausa: cuatro maneras de ganar tiempo',
      lead: 'Ordenadas de la más rápida a la que más tiempo te da.',
      full: [{ linea: [{ t: 'Nombra', sub: 'segundos', d: '«Estoy molesto.» Ponerle nombre baja la intensidad.' }, { t: 'Respira', sub: 'segundos', d: 'Lento, antes de decir nada.' }, { t: 'Pregunta', sub: 'minutos', d: '«¿Me explicas más?» Ganas tiempo e información.' }, { t: 'Aplaza', sub: 'horas', d: 'Lo escrito queda en borrador y sale después.' }], pasos: true }, { clave: 'Reprimir es hacer como si no pasara nada. Pausar es elegir cuándo y cómo respondes.', paso: true }],
      nota: 'Pide que cada uno elija una de las cuatro para probar esta semana. La de preguntar es la más útil en reuniones: gana tiempo y además trae información.' },
    { kind: 'industria', title: 'El ánimo del jefe se contagia, y está medido',
      full: [{ juegos: [
        { j: 'El efecto dominó', t: 'Una sola persona con un ánimo marcado cambió el ánimo de todo su grupo, y con él la cooperación.', src: 'Barsade (2002), Administrative Science Quarterly' },
        { j: 'El líder contagioso', t: 'Con el líder de buen ánimo, el grupo terminaba de mejor ánimo y se coordinaba mejor.', src: 'Sy, Côté y Saavedra (2005), Journal of Applied Psychology' },
        { j: 'Qué distingue a los mejores', t: 'En los cargos altos, lo que separa a los directivos sobresalientes es sobre todo emocional, no técnico.', src: 'Goleman (1998), HBR' }], pasos: true }],
      nota: 'Cuenta con detalle el de Barsade: nadie en el grupo sabía que había un actor. Pregunta: si una persona cualquiera logra eso, ¿cuánto logra la que firma las evaluaciones?' },
    { kind: 'idea', title: 'Tres empatías distintas',
      lead: 'Se pueden tener por separado. Dirigir bien pide las tres.',
      full: [{ tabla: { head: ['Empatía', 'Qué es', 'Cómo suena'], rows: [['Cognitiva', 'Entiendo cómo lo ves', '«Para ti esto es una carga más»'], ['Emocional', 'Siento algo de lo que sientes', '«Noto que estás agotada»'], ['Preocupación empática', 'Quiero ayudarte', '«¿Qué te puedo quitar de encima?»']] }, pasos: true }, { clave: 'Empatía no es estar de acuerdo ni bajar la exigencia.', paso: true }],
      nota: 'Fuente: Goleman (2013), The Focused Leader, HBR. Subraya la clave: muchos gerentes evitan la empatía porque creen que los obliga a ceder.' },
    { kind: 'reto', title: 'Tu mejor analista dice que no da más',
      left: [{ p: 'Faltan seis días para el cierre. Entra a tu oficina y te dice: «Estoy agotada, no sé si llego».' }, { check: { q: '¿Qué respuesta muestra empatía sin soltar el resultado?', opts: ['«Todos estamos cansados, hay que aguantar una semana más».', '«Tranquila, entrega cuando puedas».', '«Deberías organizarte mejor, yo a tu edad...».', '«Te creo. Miremos juntas qué de tu lista puede esperar o pasar a otro».'], ok: 3, why: 'Reconoce lo que siente, mantiene la fecha y ofrece ayuda concreta. La primera minimiza, la segunda cede el resultado y la tercera juzga.' } }],
      right: [{ panel: [{ p: 'Primero la persona.' }, { p: 'Después el problema.' }, { p: '<b>Nunca solo uno de los dos.</b>' }], h: 'El orden', paso: true }],
      nota: 'Pide que alguien diga la opción correcta con sus propias palabras, como la diría en su empresa. La frase del libro no sirve si no suena a uno.' },
    { kind: 'antipatron', title: 'Oír no es escuchar',
      left: [{ panel: [{ ul: ['Preparas tu respuesta mientras el otro habla.', 'Interrumpes para dar la solución.', 'Miras el celular «un segundo».', 'Dices «te entiendo» y cambias de tema.'], pasos: true }], tono: 'malo', h: 'Oír' }],
      right: [{ panel: [{ ul: ['Dejas terminar, aunque haya silencio.', 'Repites con tus palabras lo que entendiste.', 'Preguntas antes de aconsejar.', 'Nombras lo que notas: «te veo preocupado».'], pasos: true }], tono: 'bueno', h: 'Escuchar' }],
      nota: 'Ejercicio de un minuto: en parejas por chat privado, uno cuenta algo de su semana y el otro solo puede parafrasear. Casi nadie aguanta sin aconsejar.' },
    { kind: 'codigo', title: 'Retroalimentación SBI',
      lead: 'Modelo del Center for Creative Leadership: situación, conducta, impacto.',
      left: [{ fig: 'sbi' }],
      right: [{ p: 'La regla de la cámara de la semana 1, ahora con estructura.' }, { clave: 'Sin adjetivos y sin adivinar intenciones.', paso: true }, { pie: 'Sirve igual para reconocer que para corregir.', paso: true }],
      izq: 60,
      nota: 'Recorre los cuatro pasos de la figura con el ejemplo. Insiste en que el SBI positivo se practica primero: es más fácil y casi nadie lo hace.' },
    { kind: 'codigo', title: 'Del juicio al hecho',
      lead: 'La misma retroalimentación, dicha de dos maneras.',
      full: [{ mapa: [['«Eres desordenado»', '«El informe del lunes llegó sin los anexos»'], ['«No te importa el cliente»', '«Ayer el cliente esperó tres días tu respuesta»'], ['«Siempre llegas tarde»', '«Esta semana llegaste tarde a dos comités»'], ['«Buen trabajo»', '«Tu resumen le ahorró a la junta media hora»']], de: 'Juicio', a: 'Conducta e impacto', pasos: true }],
      nota: 'Revela fila por fila y pide que traduzcan la siguiente antes de verla. La última fila muestra que un elogio vago tampoco sirve.' },
    { kind: 'demo', title: 'Franqueza radical: cuidar y exigir a la vez',
      lead: 'Kim Scott (2017). Clasifica cada caso antes de ver la respuesta.',
      left: [{ fig: 'franqueza' }],
      right: [{ ul: ['Callar por no incomodar también hace daño.', 'Decirlo sin cuidado tampoco funciona.'], pasos: true }, { clave: 'Arriba a la derecha: me importas y por eso te lo digo.', paso: true }],
      izq: 60,
      nota: 'El caso que más discuten es el de la empatía ruinosa: creen que callar es ser buen jefe. Pregunta quién está pagando hoy por una conversación que no ha dado.' },
    { kind: 'actividad', title: 'Taller: preparo mi mini 360',
      lead: 'Salas de tres personas · 25 minutos',
      left: [{ ol: ['Ajusta las cinco preguntas y confirma tus tres personas.', 'Escribe cómo lo vas a pedir, en dos líneas.', 'Redacta un SBI para alguien de tu equipo.', 'Dilo en voz alta al trío. El tercero caza los juicios.'], pasos: true }],
      right: [{ panel: [{ ol: ['¿Qué hago que más te ayuda?', '¿Qué hago que te lo dificulta?', '¿Qué notas en mí bajo presión?', '¿Qué debería empezar a hacer?'] }, { p: 'Y la quinta: si fueras yo, ¿qué cambiarías primero?' }], h: 'Las cinco preguntas', paso: true }],
      nota: 'Pasa por las salas. Regla de oro para el mini 360: al recibir las respuestas solo se dice «gracias». Nada de explicar ni defenderse. Es la segunda pieza del ACA 1.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['Tu ánimo se contagia: sé termostato, no termómetro.', 'Entre el golpe y la respuesta cabe una pausa.', 'La retroalimentación se da con hechos: situación, conducta, impacto.'], pasos: true }],
      right: [{ panel: [{ ul: ['Presenta el quiz-parcial en C Digital.', 'Envía tu mini 360 a tres personas.', 'Da un SBI real esta semana.'] }], h: 'Para la próxima', paso: true }, { pie: 'Quiz-parcial: 20 situaciones de criterio, 30 %. Cierra con la semana 2.', paso: true }],
      nota: 'Recuerda que el quiz-parcial no pregunta autores ni definiciones: son situaciones como las de hoy. Semana 3: Creativity Workshop y apertura del ACA 1.' }
  ],
  quiz: [
    { tema: 'Goleman', q: '¿Cuál de estos pares corresponde a los dos dominios de la inteligencia emocional que son «contigo mismo»?', opts: ['Autoconciencia y autogestión', 'Conciencia social y gestión de relaciones', 'Empatía y liderazgo', 'Autogestión y conciencia social'], ok: 0, why: 'Primero notas lo que sientes (autoconciencia) y luego decides qué hacer con eso (autogestión). Los otros dos dominios miran hacia los demás.' },
    { tema: 'Secuestro emocional', q: 'Recibes un correo injusto con copia a tu jefe y sientes el impulso de responder ya. ¿Qué es lo más útil en ese momento?', opts: ['Responder de inmediato para que no parezca que aceptas la culpa', 'Reenviarlo al equipo para encontrar al responsable', 'Guardar la respuesta como borrador, verificar los hechos y contestar después', 'Borrarlo y esperar a que el tema pase'], ok: 2, why: 'La pausa le da tiempo a la parte que razona. Responder en caliente atiende la amenaza, no el problema; ignorarlo es evadir.' },
    { tema: 'Contagio emocional', q: 'En la analogía de la clase, ¿qué hace un jefe «termostato»?', opts: ['Refleja el ánimo que encuentra en el equipo', 'Se hace cargo del clima que él mismo produce y lo ajusta', 'Oculta todo lo que siente', 'Mide el clima con una encuesta cada año'], ok: 1, why: 'El termómetro solo marca; el termostato cambia la temperatura. Quien dirige influye en el clima quiera o no, así que conviene hacerlo a propósito.' },
    { tema: 'Empatía', q: 'Un coordinador te dice que está agotado a seis días del cierre. ¿Qué respuesta combina empatía y exigencia?', opts: ['«Todos estamos igual, toca aguantar»', '«Entrega cuando puedas, no te preocupes»', '«Eso es falta de organización»', '«Te creo. Revisemos qué puede esperar o pasar a otra persona»'], ok: 3, why: 'Reconoce lo que siente, ofrece ayuda concreta y no suelta la fecha. Empatía no es ceder ni minimizar.' },
    { tema: 'SBI', q: '¿Cuál de estas frases sigue el modelo SBI?', opts: ['«Eres muy poco profesional con los clientes»', '«Siento que no te importa el equipo»', '«En la reunión de ayer interrumpiste tres veces a Camilo y él dejó de participar»', '«Tienes que mejorar tu actitud en las reuniones»'], ok: 2, why: 'Tiene situación (la reunión de ayer), conducta observable (interrumpir tres veces) e impacto (Camilo dejó de participar). Las otras son juicios.' },
    { tema: 'Franqueza radical', q: 'Tu asistente comete el mismo error en las actas hace dos meses. No le has dicho nada «para no hacerla sentir mal». ¿Cómo se llama eso en el modelo de Kim Scott?', opts: ['Franqueza radical', 'Empatía ruinosa', 'Agresión ofensiva', 'Insinceridad manipuladora'], ok: 1, why: 'Te importa la persona pero no la desafías. Parece amabilidad y la deja sin la información que necesita para mejorar.' }
  ]
};
