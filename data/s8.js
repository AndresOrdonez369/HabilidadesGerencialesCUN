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
    ['0 a 10', 'La misma pregunta de la semana 1, las dos votaciones comparadas y las reglas de la junta.'],
    ['10 a 45', 'Juntas de pares en salas simultáneas: novedades, preguntas y retroalimentación.'],
    ['45 a 62', 'Plenaria: el indicador que no se movió y la revisión posterior a la acción del curso, sin culpables.'],
    ['62 a 77', 'Aristóteles y el mentefacto del grupo, comparado con el que cada quien entregó.'],
    ['77 a 90', 'Dos espejos: el inventario de la semana 1 otra vez y cómo leer la coevaluación.'],
    ['90 a 100', 'Las siete imágenes del curso y el plan personal de 90 días con testigo.'],
    ['100 a 105', 'Rilke, la pregunta que te llevas y cierre.']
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
    'Rilke, R. M. (1929). Cartas a un joven poeta. Carta del 16 de julio de 1903.',
    'Aristóteles. Tópicos, libros I y VI. En Tratados de lógica (Órganon) I. Gredos.',
    'Giraud, L., Zaher, A., Hernandez, S. y Akram, A. (2023). The impacts of artificial intelligence on managerial skills. Journal of Decision Systems, 32(3), 566-599.'
  ],
  slides: [
    { kind: 'portada', title: 'Socialización y cierre',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 8 de 8' }],
      nota: 'Mientras entran, pide que tengan a mano el enlace de su video y su plan 30-60-90. Ten visible el conteo de la votación de la semana 1. Hoy hablas poco: tu trabajo es cuidar los tiempos.' },
    { kind: 'pregunta', title: 'El peor proyecto de tu vida, ¿falló por lo técnico o por lo humano?',
      full: [{ p: 'Es la misma pregunta de la semana 1. Vota otra vez en el chat, con una palabra. El conteo de aquel día está guardado.' }],
      nota: 'Tres minutos. No comentes nada hasta que todos voten. Pide que piensen en el mismo proyecto que eligieron la primera vez. Cuenta los votos y pasa a la figura de la slide siguiente.' },
    { kind: 'demo', title: 'Dos votaciones, ocho semanas',
      lead: 'La pregunta no cambió. Mira si cambió quien responde.',
      left: [{ fig: 'votacion' }],
      right: [{ ul: ['El proyecto es el mismo.', 'Los ojos con que lo miras, no.'], pasos: true }, { clave: 'Antes decías «falló la gente». Hoy puedes decir qué conducta faltó, y de quién.', paso: true }],
      izq: 60,
      nota: 'Dos minutos. Mueve los dos deslizadores con los porcentajes reales: el guardado de la semana 1 y el de hoy. Pide a dos personas que digan qué ven ahora en aquel proyecto que antes no sabían nombrar. Si el conteo no cambió, la conversación es la misma: cambió el vocabulario.' },
    { kind: 'idea', title: 'Hoy ustedes son la junta directiva',
      lead: 'No hay tema nuevo. El pitch ya está en video: hoy se discute y se decide qué sigue.',
      full: [{ linea: [{ t: 'La junta pregunta', sub: 'min 10 a 45', d: 'Sobre el pitch que ya vio.' }, { t: 'Revisión', sub: 'min 45 a 62', d: 'Sin culpables.' }, { t: 'Mentefacto', sub: 'min 62 a 77', d: 'El curso en una página.' }, { t: 'Dos espejos', sub: 'min 77 a 90', d: 'Inventario y coevaluación.' }, { t: 'Plan de 90 días', sub: 'min 90 a 105', d: 'Con testigo.' }], pasos: true }, { clave: 'Una junta no aplaude ni destruye: pregunta por la evidencia.', paso: true }],
      nota: 'Un minuto. Deja clara la agenda y los tiempos. Recuerda que la coevaluación se basa en el video, en lo que vean hoy y en las dos reuniones de la junta.' },
    { kind: 'codigo', title: 'Tu pitch en video, en cuatro movimientos',
      lead: 'Antes de recibir preguntas, míralo como lo vio tu junta.',
      left: [{ fig: 'pitch' }],
      right: [{ ul: ['Abre con el hallazgo, no con la teoría.', 'Un número antes y un número después.', 'Di lo que no funcionó: da credibilidad.'], pasos: true }, { clave: '¿En cuál de los cuatro gastaste más tiempo?', paso: true }],
      izq: 60,
      nota: 'Tres minutos. Recorre los cuatro pasos de la figura. El error típico es gastar tres minutos en contexto: pide que cada quien ubique dónde se le fue el tiempo en su video. La pregunta de fondo de toda junta: ¿le creería yo a esta persona si fuera a trabajar con ella dieciocho meses?' },
    { kind: 'actividad', title: 'La junta pregunta, tú respondes con evidencia',
      lead: 'Juntas de pares en salas simultáneas · 35 minutos',
      left: [{ ol: ['Un minuto: qué pasó desde que grabaste.', 'Tres minutos de preguntas sobre el video.', 'Cada par: un SBI para reconocer y uno para mejorar.', 'Quien presentó anota un ajuste a su plan.'], pasos: true }],
      right: [{ versus: { a: { h: 'No ayuda', items: ['«Me gustó mucho.»'] }, b: { h: 'Sí ayuda', items: ['«Cuando mostraste la línea base, entendí el problema en diez segundos.»'] } }, paso: true }],
      nota: 'Diez minutos por persona. Nadie repite el pitch: si alguien de la junta no vio un video, lo ven ahí mismo y se acorta la ronda. Se pregunta por evidencia, no por intenciones. Pasa por las salas solo a medir el tiempo. Al volver, elige dos o tres casos distintos entre sí para la plenaria.' },
    { kind: 'reto', title: 'El indicador no se movió. ¿Y ahora?',
      left: [{ p: 'Tu línea base eran 6 entregas tardías al mes. Tras la primera semana de intervención, el ritmo sigue igual.' }, { clave: 'La honestidad con el dato puntúa más que un resultado bonito. Está en la rúbrica.', paso: true }],
      right: [{ check: { q: '¿Qué le dices a la junta?', opts: ['Que funcionó: el ambiente mejoró.', 'Nada: omites el dato y hablas del plan.', 'Que no se movió, y qué señal mirarás ahora.', 'Que el problema era otro: cambias de tensión.'], ok: 2, why: 'Una semana es poco. La junta confía en quien mide, dice lo que ve y sabe qué mirar después. Maquillar u omitir el dato destruye la credibilidad del resto del pitch.' } }],
      nota: 'Tres minutos, al volver de las salas. Que voten en el chat antes de revelar. Úsala sobre todo si viste videos triunfalistas. La rúbrica del ACA 2 premia la lectura honesta del indicador.' },
    { kind: 'analogia', title: 'Mirar la repetición, sin culpables',
      lead: 'La revisión posterior a la acción: cuatro preguntas, quince minutos.',
      left: [{ fig: 'rpa' }],
      right: [{ ul: ['Los que más aprenden no son los que menos fallan.', 'Son los que revisan cuando todavía se acuerdan.'], pasos: true }, { clave: 'Hagámosla ahora, con este curso: ¿qué esperabas en la semana 1 y qué pasó?', paso: true }],
      izq: 60,
      nota: 'Ocho minutos. Haz la revisión del propio curso con el grupo, en vivo, pregunta por pregunta con la figura: qué esperaban en la semana 1, qué pasó, por qué, qué harían distinto. Anota lo que digan: es tu insumo para la próxima cohorte. Aquí va tu ejemplo propio: una cosa del curso que tú harías distinto.' },
    { kind: 'industria', title: 'Quiénes lo hacen por rutina',
      full: [{ juegos: [
        { j: 'Ejército de EE. UU.', t: 'Cuatro preguntas tras cada operación. El rango no protege a nadie de las preguntas.', src: 'Darling, Parry y Moore (2005), HBR' },
        { j: 'Pixar', t: 'Al terminar cada película: cinco cosas que repetirían y cinco que no.', src: 'Catmull (2008), HBR' },
        { j: 'Etsy', t: 'Quien cometió el error lo cuenta con detalle y sin sanción: es quien más sabe.', src: 'Allspaw (2012), Code as Craft' }], pasos: true }],
      nota: 'Dos minutos. Fuentes completas en la página de la clase. Pregunta: ¿en su organización, qué pasa con quien cuenta un error? La respuesta dice si allí se puede aprender. Conecta con seguridad psicológica de la semana 5.' },
    { kind: 'antipatron', title: 'Buscar al culpable o revisar el sistema',
      left: [{ panel: [{ ul: ['«¿Quién mandó el archivo equivocado?»', 'El de más rango habla primero.', 'Solo se revisa cuando algo sale mal.'], pasos: true }], tono: 'malo', h: 'El juicio' }],
      right: [{ panel: [{ ul: ['«¿Qué hizo fácil mandar el archivo equivocado?»', 'Habla primero quien estuvo más cerca.', 'Se revisa siempre, también lo que salió bien.'], pasos: true }], tono: 'bueno', h: 'La revisión' }],
      nota: 'Dos minutos. Si la revisión busca culpables, la próxima vez nadie cuenta lo que pasó. Regla práctica: si la respuesta a un porqué es el nombre de una persona, falta un porqué. Aquí va tu ejemplo propio: una revisión en la que tú eras quien se había equivocado.' },
    { kind: 'cita', title: 'Definir es trazar una frontera',
      left: [{ ilus: 'mentefacto' }],
      right: [{ cita: { t: 'Definir es enunciar el género próximo y la diferencia específica.', foto: { src: 'img/aristoteles.jpg', alt: 'Busto de Aristóteles' }, autor: 'Aristóteles', obra: 'paráfrasis escolástica de los Tópicos (libros I y VI)' } }, { clave: 'El mentefacto es esa definición dibujada. Y lo más difícil es decir con qué se confunde.', paso: true }],
      izq: 50,
      nota: 'Dos minutos. La frase no es literal: es la fórmula con que la tradición escolástica resumió la doctrina de Aristóteles (en Tópicos I, 8 dice que la definición consta de género y diferencias). El mentefacto que pide el sílabo no es un formato caprichoso: arriba el género, a un lado lo que la caracteriza, al otro lo que se le parece y no es, abajo sus clases.' },
    { kind: 'idea', title: 'Mentefacto: el curso en una página',
      lead: 'Cuatro casillas para «habilidades gerenciales». Propón qué va en cada una antes de girarla.',
      full: [{ tarjetas: [
        { t: 'Supraordinada', sub: '¿a qué clase mayor pertenece?', d: 'Competencias directivas. La elección no es inocente: define con qué se va a comparar.' },
        { t: 'Exclusiones', sub: '¿con qué se confunde y no es?', d: 'Conocimiento técnico y rasgos de personalidad. Tampoco jerarquía ni amabilidad. Es la casilla que más se discute.' },
        { t: 'Isoordinadas', sub: '¿qué la caracteriza?', d: 'Conductas observables y entrenables que logran resultados a través de otras personas.' },
        { t: 'Infraordinadas', sub: '¿qué clases tiene?', d: 'Personales, interpersonales y grupales: de dirigirme yo a dirigir la conversación de un equipo.' }] },
        { clave: 'Ya entregaste el tuyo. ¿Qué excluiste tú que el grupo no?', paso: true }],
      nota: 'Doce minutos. Construye preguntando, casilla por casilla, antes de girar cada tarjeta. Lo que está al dorso es una propuesta para discutir, no la respuesta. Detente en las exclusiones: ¿carisma?, ¿jerarquía?, ¿amabilidad? Pide un ejemplo del curso para cada clase de la última. Cada quien compara con el que entregó en el ACA 2: no se vuelve a subir.' },
    { kind: 'demo', title: 'El inventario, ocho semanas después',
      lead: 'Los mismos cinco ejes de la semana 1. Compara con lo que anotaste ese día.',
      left: [{ fig: 'inventario8' }],
      right: [{ ul: ['¿Subió tu eje más bajo?', '¿Bajó alguno? A veces pasa: ahora sabes lo que no sabías.'], pasos: true }, { clave: 'La diferencia entre las dos fotos es lo que te llevas.', paso: true }],
      izq: 62,
      nota: 'Tres minutos en silencio. Luego abre el quiz de conceptos previos desde el sitio y que lo respondan de nuevo: el sitio les muestra su intento anterior. No pidas que compartan los números.' },
    { kind: 'reto', title: 'Un equipo se pone 5,0 en todo',
      lead: 'Autoevaluación y coevaluación se responden en C Digital. Valen 4 % cada una.',
      left: [{ check: { q: '¿Qué lectura haces de ese 5,0 parejo?', opts: ['Es un equipo excelente.', 'El instrumento no sirve.', 'No se evaluó: se protegió.', 'Fueron generosos, y eso une.'], ok: 2, why: 'Una nota que no distingue no le sirve a nadie para mejorar. Protegerse entre todos de la verdad cuida el ambiente de hoy y cobra en el proyecto siguiente.' } }],
      right: [{ p: 'Evaluar bien también es una habilidad gerencial.' }, { clave: 'Si tu nota y la de tus pares difieren más de un punto, no baja: se conversa. Es tu ventana de Johari.', paso: true }],
      izq: 54,
      nota: 'Cuatro minutos. Muestra los dos instrumentos en el sitio: la autoevaluación tiene ocho afirmaciones sobre hechos y dos preguntas abiertas; la coevaluación, cinco afirmaciones y un SBI por cada integrante de la junta. Es confidencial y solo entregas el promedio. Habla de resultados agregados del grupo, nunca de notas individuales. Conecta con Lencioni, semana 5: sin confianza no hay desacuerdo honesto.' },
    { kind: 'idea', title: 'Siete imágenes: primero, dirigirme',
      lead: 'Cada semana dejó una imagen. Di qué significaba antes de girarla.',
      full: [{ tarjetas: [
        { t: 'El barco y los canteros', sub: 'semana 1', d: 'Dirigir es sostener el anhelo y el cronograma, y lograr que la catedral se vea desde la cantera.' },
        { t: 'El termostato', sub: 'semana 2', d: 'No eliges si influyes en el clima de tu equipo. Solo eliges si lo marcas o lo cambias.' },
        { t: 'La cadena a propósito', sub: 'semana 3', d: 'La restricción elegida no ata: obliga a buscar más y mejores opciones antes de decidir.' },
        { t: 'El jardinero', sub: 'semana 4', d: 'No puedes mover todas las piezas. Sí puedes cuidar las condiciones para que decidan bien sin ti.' }] },
        { clave: '¿Cuál de las cuatro ya usaste con tu equipo?', paso: true }],
      nota: 'Tres minutos. Antes de girar cada tarjeta, pide a alguien que explique la imagen con sus palabras. Si la explican mejor que el dorso, dilo. Pregunta por un uso real: no «me gustó», sino «el martes hice esto».' },
    { kind: 'idea', title: 'Siete imágenes: después, el equipo',
      lead: 'Las tres últimas hablan de lo que pasa entre personas. La octava es tuya.',
      full: [{ tarjetas: [
        { t: 'Los pits', sub: 'semana 5', d: 'Un equipo no es gente buena junta: es gente que se atreve a decirse las cosas.' },
        { t: 'La olla y el kintsugi', sub: 'semana 6', d: 'La conversación incómoda es la válvula. Y lo que se rompió se repara a la vista, sin esconder la grieta.' },
        { t: 'La naranja', sub: 'semana 7', d: 'Detrás de dos posiciones opuestas puede haber intereses compatibles. Pregunta para qué.' },
        { t: 'La pregunta', sub: 'semana 8', d: 'La que abrió el curso sigue abierta. Hoy la respondes distinto, y en un año, distinto otra vez.' }] },
        { clave: 'El curso no te enseñó a dirigir. Te mostró qué mirar y te dio con qué nombrarlo.', paso: true }],
      nota: 'Tres minutos. Igual que la anterior: primero ellos, después el dorso. La frase final es la tesis honesta del curso: ocho semanas no instalan una habilidad, dan el mapa y una primera práctica. Lo demás es repetición con testigo, que es la slide siguiente.' },
    { kind: 'actividad', title: 'Tu plan de 90 días cabe en una frase',
      lead: 'Escríbela en el chat · 3 minutos',
      full: [{ linea: [{ t: 'Una conducta', d: 'No una intención.' }, { t: 'Un testigo', d: 'Alguien que te pedirá cuentas.' }, { t: 'Una fecha', d: 'En el calendario de los dos.' }], pasos: true }, { panel: [{ p: '«Cada viernes doy una retroalimentación SBI a cada persona de mi equipo. Laura me pregunta el último viernes del mes.»' }], h: 'Así se ve', tono: 'bueno', paso: true }],
      nota: 'Pide que todos escriban su frase en el chat al mismo tiempo. Lee tres en voz alta. No aceptes «ser mejor líder» ni «comunicarme más»: son intenciones, no se pueden cumplir ni incumplir. Es el compromiso con testigo: funciona porque lo vieron otros.' },
    { kind: 'cita', title: 'Vivir las preguntas',
      left: [{ ilus: 'camino' }],
      right: [{ cita: { t: 'Tenga paciencia con todo lo que esté sin resolver en su corazón y trate de amar las preguntas mismas.', foto: { src: 'img/rilke.jpg', alt: 'Retrato de Rainer Maria Rilke en 1900' }, autor: 'Rainer Maria Rilke', obra: 'Cartas a un joven poeta, carta del 16 de julio de 1903' } }, { clave: 'Dirigir personas no se resuelve: se practica. Quien deja de preguntarse deja de mirar a su equipo.', paso: true }],
      izq: 48,
      nota: 'Dos minutos, despacio. La carta sigue, en paráfrasis: no busque ahora las respuestas, porque no podría vivirlas; viva ahora las preguntas, y quizá un día, sin notarlo, viva dentro de la respuesta. El plan de 90 días es lo concreto; esto es lo que queda abierto. Aquí va tu ejemplo propio: una pregunta sobre dirigir que tú todavía no has resuelto.' },
    { kind: 'pregunta', title: 'Si casi siempre falla lo humano, ¿qué pregunta le harás a tu equipo el lunes que antes no hacías?',
      full: [{ p: 'Una línea, por escrito. No la respondas tú: llévasela a tu equipo.' }],
      nota: 'Dos minutos de escritura en silencio y tres voces. Es la pregunta de la semana 1 vuelta decisión. No aceptes preguntas retóricas ni disfrazadas de regaño («¿por qué nunca entregan a tiempo?»): pide una que de verdad no sepan responder.' },
    { kind: 'cierre', title: 'Ahora ve a dirigir a alguien',
      left: [{ ol: ['Dirigir se mide por lo que logra tu gente.', 'Lo que no ves de ti se descubre preguntando.', 'La conversación que aplazas se cobra con intereses.'], pasos: true }],
      right: [{ panel: [{ ul: ['Auto y coevaluación en C Digital.', 'Primera revisión de tu plan, agendada.', 'Una revisión posterior a la acción con tu equipo.'] }], h: 'Lo que sigue', paso: true }, { clave: 'El error no es la excepción del oficio: es el oficio.', paso: true }],
      nota: 'Cierra con una ronda de una palabra en el chat. Agradece la honestidad de las bitácoras: es lo más difícil de lo que hicieron. Si quieres recomendar una sola cosa para seguir: Zuleta, «Elogio de la dificultad», e Itay Talgam, «Lead like the great conductors» (TED, 2009). Di la frase final tú, sin leerla.' }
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
