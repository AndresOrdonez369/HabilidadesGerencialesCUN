/* Semana 7 · Conflictos II: negociar y mediar
   Esquema de una clase: TEMARIOS[n] (grafo de temas) + CLASE (página de la clase, slides y quiz). Valida con: node tools/validar.js 7 */
window.TEMARIOS = window.TEMARIOS || {};
window.TEMARIOS[7] = {
  titulo: 'Hoy armamos este mapa', lead: 'Ocho temas. Un cable va de lo que necesitas primero a lo que se construye encima.',
  nodos: [
    ['interes', 'Posiciones e intereses', 'la naranja', 'idea', 'La posición es lo que pido; el interés es para qué lo quiero. Dos posiciones opuestas pueden esconder intereses compatibles.'],
    ['harvard', 'Cuatro principios', 'método Harvard', 'patron', 'Separar a las personas del problema, concentrarse en intereses, inventar opciones de beneficio mutuo e insistir en criterios objetivos.'],
    ['maan', 'MAAN', 'qué hago si no hay acuerdo', 'patron', 'Mejor alternativa a un acuerdo negociado. Es tu poder real en la mesa: quien tiene mejor alternativa necesita menos el acuerdo.'],
    ['zopa', 'Zona de posible acuerdo', 'entre dos límites', 'codigo', 'El espacio entre lo mínimo que acepta una parte y lo máximo que acepta la otra. Si no existe, ningún talento negociador lo crea con precio solo.'],
    ['torta', 'Repartir o agrandar', 'distributiva e integrativa', 'idea', 'Si solo se discute una variable, lo que gana uno lo pierde el otro. Con más variables en la mesa se puede crear valor antes de repartirlo.'],
    ['mediar', 'El gerente mediador', 'entre dos colaboradores', 'codigo', 'No eres juez: eres dueño del proceso. Ellos son dueños del acuerdo. Un acuerdo impuesto se cumple mientras tú miras.'],
    ['crisis', 'Comunicar en crisis', 'rápido y con hechos', 'riesgo', 'El silencio lo llena el rumor. Se reconoce pronto, se dice lo que se sabe y lo que no, qué se está haciendo y cuándo vuelves a informar.'],
    ['ficha', 'Mi negociación', 'pieza del ACA 2', 'practica', 'Cada quien llena la ficha de negociación de su caso y la prueba en un juego de roles con su junta de pares.']
  ],
  cables: [['interes', 'harvard', 'llamada'], ['harvard', 'torta', 'llamada'], ['maan', 'zopa', 'datos'], ['zopa', 'torta', 'datos'], ['harvard', 'mediar', 'llamada'], ['mediar', 'crisis', 'evento'], ['torta', 'ficha', 'llamada'], ['maan', 'ficha', 'datos'], ['mediar', 'ficha', 'llamada']]
};

window.CLASE = {
  n: 7, titulo: 'Conflictos II: negociar y mediar',
  objetivos: [
    'Distinguir la posición de una parte de los intereses que la sostienen, empezando por los tuyos.',
    'Preparar una negociación con los cuatro principios del método Harvard.',
    'Calcular tu MAAN y estimar la de la otra parte antes de sentarte a la mesa.',
    'Reconocer cuándo hay zona de posible acuerdo y cuándo lo sensato es no cerrar.',
    'Mediar entre dos colaboradores sin convertirte en juez, y comunicar una crisis sin sembrar pánico.'
  ],
  analogia: 'Dos hermanas se pelean por la única naranja de la casa. La mamá, para ser justa, la parte por la mitad. Una exprime su mitad y bota la cáscara; la otra ralla la cáscara para una torta y bota la pulpa. Las dos pedían «la naranja», pero una quería el jugo y la otra la cáscara. Si alguien hubiera preguntado para qué, cada una habría tenido el doble.',
  conceptos: [
    { t: 'Posición e interés', d: 'La posición es lo que una parte dice que quiere. El interés es la necesidad, el miedo o el objetivo que hay detrás. Las posiciones suelen chocar; los intereses a veces caben juntos.', ej: 'Posición: «necesito dos personas más». Interés: no volver a incumplir el cierre mensual. Ese interés admite otras soluciones.' },
    { t: 'Método Harvard', d: 'Negociación basada en principios, de Fisher, Ury y Patton. Cuatro reglas: separar a las personas del problema, concentrarse en intereses, inventar opciones de beneficio mutuo e insistir en criterios objetivos.', ej: 'En lugar de discutir si el aumento «es mucho», acuerdan mirar la encuesta salarial del sector para ese cargo.' },
    { t: 'MAAN', d: 'Mejor alternativa a un acuerdo negociado (en inglés, BATNA). Es lo que harás si esta negociación no cierra. No es lo que deseas: es tu mejor plan B real.', ej: 'Si el proveedor no baja el precio, tu MAAN es la cotización firmada que ya tienes de otro. Si no tienes ninguna, tu MAAN es aceptar.' },
    { t: 'Precio de reserva y zona de posible acuerdo', d: 'El precio de reserva es tu límite: el punto en que te conviene más levantarte. La zona de posible acuerdo es el espacio entre el límite de una parte y el de la otra.', ej: 'El proveedor no baja de 90 millones; tú no subes de 110. Cualquier cifra entre 90 y 110 les sirve a los dos.' },
    { t: 'Negociación distributiva e integrativa', d: 'En la distributiva se reparte algo fijo: lo que gana uno lo pierde el otro. En la integrativa se agregan variables que cada parte valora distinto y así se crea valor antes de repartirlo.', ej: 'Solo precio: distributiva. Precio, plazo de pago, volumen y tiempo de entrega: integrativa.' },
    { t: 'Mediación gerencial', d: 'Un tercero ayuda a dos partes a construir su propio acuerdo. El mediador cuida el proceso (turnos, reglas, resumen) y no decide el resultado.', ej: 'Dos coordinadores chocan por el uso de una camioneta. Tú no asignas turnos: los sientas, cada uno explica qué necesita, y ellos proponen el esquema.' }
  ],
  industria: [
    { j: 'Camp David, 1978 · el Sinaí', t: 'Egipto exigía recuperar todo el Sinaí; Israel se negaba a devolverlo. El interés de Egipto era la soberanía; el de Israel, la seguridad. Acuerdo: el territorio volvió a Egipto y amplias zonas quedaron desmilitarizadas.', src: 'Fisher, R., Ury, W. y Patton, B. (2011). Getting to Yes (3.ª ed.). Penguin.' },
    { j: 'Mary Parker Follett · la ventana de la biblioteca', t: 'Dos lectores discuten: uno quiere la ventana abierta y el otro cerrada. Uno quería aire fresco y el otro evitar la corriente. Se abrió la ventana de la sala contigua. Es el origen de la idea de integrar intereses.', src: 'Follett, M. P. (1925/1940). Constructive Conflict. En Metcalf y Urwick (Eds.), Dynamic Administration. Harper.' },
    { j: 'Johnson & Johnson · Tylenol, 1982', t: 'Ante muertes por cápsulas adulteradas con cianuro, la empresa alertó al público de inmediato, retiró el producto del mercado y volvió con envases a prueba de manipulación. Es el caso de referencia en comunicación de crisis.', src: 'Rehak, J. (2002, 23 de marzo). Tylenol made a hero of Johnson & Johnson. The New York Times.' }
  ],
  errores: [
    { mito: 'Negociar bien es no ceder.', real: 'Negociar bien es conseguir lo que te interesa. A veces eso exige ceder en lo que a ti te cuesta poco y al otro le vale mucho.' },
    { mito: 'El que habla primero pierde; no hay que mostrar nada.', real: 'Si nadie cuenta qué le interesa, nadie puede proponer algo que le sirva al otro. Se protege el límite, no los intereses.' },
    { mito: 'Siempre es mejor un mal acuerdo que ningún acuerdo.', real: 'Un acuerdo peor que tu MAAN es una pérdida firmada. Por eso la alternativa se calcula antes de sentarse, no en la mesa.' },
    { mito: 'Si dos colaboradores pelean, yo decido quién tiene la razón y listo.', real: 'Decides el caso y heredas el siguiente. El que perdió no cumple con ganas y los dos aprenden a subir sus peleas hasta ti.' }
  ],
  taller: {
    titulo: 'la ficha de mi negociación',
    desc: 'En tu junta de pares. Toda intervención necesita que alguien diga que sí: un jefe que aprueba, un par que cede recursos, un equipo que cambia una rutina. Cada quien prepara esa negociación de su caso. La ficha es una pieza del ACA 2.',
    pasos: [
      'Escribe las partes: quién decide, quién influye y quién se ve afectado.',
      'Anota tu posición y, debajo, tus intereses. Haz lo mismo con lo que crees de la otra parte.',
      'Define tu MAAN real y estima la de la otra parte. Si la tuya es débil, anota cómo mejorarla esta semana.',
      'Inventa al menos tres opciones que atiendan intereses de los dos. No las juzgues todavía.',
      'Elige un criterio objetivo que ambos aceptarían: un dato, una norma, un precedente.',
      'Juego de roles de cinco minutos: uno negocia, otro hace de contraparte y el tercero anota qué intereses nuevos aparecieron.'
    ],
    entregable: 'La ficha de negociación de una página, probada en un juego de roles. Va en tu entrega del ACA 2.'
  },
  herramienta: {
    t: 'la tarjeta de los cinco renglones',
    desc: 'Cabe en media hoja. Se llena antes de cualquier reunión donde vayas a pedir o a defender algo: presupuesto, plazos, personal, un aumento.',
    pasos: [
      'Mi interés: para qué quiero lo que voy a pedir.',
      'Su interés: qué le preocupa o qué necesita la otra parte. Si no lo sé, mi primera frase es una pregunta.',
      'Mi MAAN: qué hago si hoy no hay acuerdo.',
      'Dos opciones además de la obvia.',
      'El criterio: qué dato o referencia externa puede decidir sin que nadie pierda la cara.'
    ]
  },
  agenda: [
    ['0 a 10', 'Dilema de entrada: el proveedor sube el precio. Votación y la historia de la naranja.'],
    ['10 a 35', 'Marco: posiciones e intereses, cuatro principios, MAAN, zona de posible acuerdo, repartir o agrandar.'],
    ['35 a 45', 'Ejemplo propio del docente: negociar el alcance con una entidad pública y sus tiempos.'],
    ['45 a 60', 'El gerente como mediador y cómo comunicar en una crisis.'],
    ['60 a 90', 'Taller en juntas de pares: la ficha de mi negociación y el juego de roles.'],
    ['90 a 100', 'Dos negociaciones en plenaria. Entrega del ACA 2 con su pitch en video, y auto y coevaluación.'],
    ['100 a 105', 'Cierre y tarea.']
  ],
  tarea: [
    'Entrega el ACA 2 en C Digital antes del cierre de la semana 7: es el domingo. Revisa la lista de chequeo de la consigna.',
    'Ejecuta la primera acción de tu plan y guarda la evidencia: un acta, un correo, una cifra de antes y después.',
    'Graba tu pitch de cinco minutos (tensión, intervención, evidencia y qué harías distinto) y pon el enlace en la portada del ACA 2.',
    'Diligencia la autoevaluación y ten a la mano el instrumento de coevaluación de tu junta de pares.'
  ],
  lecturas: [
    'Fisher, R., Ury, W. y Patton, B. (2011). Sí, de acuerdo: cómo negociar sin ceder (3.ª ed.). Norma / Penguin.',
    'Zapata, A. (2009). Negociación: arte empresarial. ProQuest Ebook Central. Bibliografía del syllabus.',
    'Sáenz, K., Sena, I. y Pastor Seller, E. (2022). Las inteligencias múltiples en la persona mediadora. Dykinson. Biblioteca CUN.',
    'Lax, D. y Sebenius, J. (1986). The Manager as Negotiator. Free Press.'
  ],
  slides: [
    { kind: 'portada', title: 'Conflictos II: negociar y mediar',
      full: [{ p: 'Habilidades Gerenciales · Especialización en Alta Gerencia · Semana 7 de 8' }],
      nota: 'Mientras entran, pregunta en el chat: ¿tuvieron la conversación difícil? Una palabra sobre cómo salió. Dos voluntarios la cuentan en un minuto antes de empezar.' },
    { kind: 'reto', title: 'El proveedor te sube el 15 %',
      lead: 'Es tu proveedor de mantenimiento desde hace cuatro años. El contrato vence en un mes.',
      left: [{ p: 'Te escribe: «Por costos, el nuevo valor sube 15 %. No es negociable».' }, { clave: '¿Qué haces primero?', paso: true }],
      right: [{ check: { q: '', opts: ['Le respondo que máximo acepto el 5 %.', 'Averiguo qué alternativas reales tengo y le pregunto qué hay detrás del aumento.', 'Acepto: cambiar de proveedor es un riesgo.', 'Le digo que entonces termino el contrato.'], ok: 1, why: 'Antes de dar una cifra necesitas dos cosas: tu alternativa (¿hay otro proveedor serio?) y su interés (¿insumos, flujo de caja, un cliente que paga tarde?). Sin eso, cualquier número es una apuesta.' } }],
      nota: 'Voten por chat. Muchos van por A: contraofertar es el reflejo. Pregunta: ¿de dónde salió ese 5 %? Si no saben, es regateo, no negociación.' },
    { kind: 'analogia', title: 'Las dos hermanas y la naranja',
      left: [{ fig: 'naranja' }],
      right: [{ ul: ['Una quería el jugo y botó la cáscara.', 'La otra quería la cáscara y botó la pulpa.', 'Nadie preguntó «¿para qué la quieres?».'], pasos: true }, { clave: 'Partir por la mitad parece justo y deja a las dos con la mitad de lo que podían tener.', paso: true }],
      izq: 58,
      nota: 'Cuéntala despacio y deja que alguien adivine el final. La historia aparece en el libro de Fisher, Ury y Patton. Pregunta: ¿cuál fue la última «naranja» que partieron por la mitad en su empresa?' },
    { kind: 'idea', title: 'Lo que pido y para qué lo quiero',
      lead: 'La posición es lo que se dice en la mesa. El interés es lo que hay debajo.',
      full: [{ mapa: [['«Necesito dos personas más»', 'No volver a incumplir el cierre'], ['«El aumento no es negociable»', 'Cubrir un alza de insumos'], ['«Quiero teletrabajo total»', 'Dos horas diarias de trayecto'], ['«Ese informe es para el viernes»', 'Llegar preparado al comité del lunes']], de: 'Posición', a: 'Interés posible', pasos: true }],
      nota: 'Revela fila por fila y, antes de mostrar la derecha, pide que adivinen el interés. Suelen salir tres o cuatro distintos: ese es el punto. No se supone, se pregunta.' },
    { kind: 'codigo', title: 'Cuatro principios para negociar',
      lead: 'Fisher, Ury y Patton, Proyecto de Negociación de Harvard.',
      left: [{ fig: 'harvard' }],
      right: [{ p: 'No es ser blando ni ser duro.' }, { clave: 'Duro con el problema, suave con la persona.', paso: true }, { pie: 'Fisher, Ury y Patton (2011), Sí, de acuerdo.', paso: true }],
      izq: 60,
      nota: 'Recorre los cuatro con el caso del proveedor. En el cuarto pregunta qué criterio objetivo usarían: IPC, índice de costos del sector, cotizaciones de mercado.' },
    { kind: 'idea', title: 'MAAN: qué haces si no hay acuerdo',
      lead: 'Mejor alternativa a un acuerdo negociado. Tu poder en la mesa no es tu cargo: es tu plan B.',
      left: [{ ul: ['Es real, no deseada: lo que harías mañana.', 'Se calcula antes de sentarte.', 'Se puede mejorar antes de negociar.', 'También estimas la de la otra parte.'], pasos: true }],
      right: [{ escala: { de: 'Sin plan B', a: 'Plan B firme', yo: '¿Qué tan firme es el tuyo?', yoV: 25, intro: 'Toca cada marca: es el caso del proveedor.', marcas: [{ t: 'Aceptar el 15 %', v: 8, d: 'Sin otra cotización, tu MAAN es aceptar el alza.' }, { t: 'Cotización verbal', v: 50, d: 'Ya puedes comparar, pero nadie la firmó.' }, { t: 'Cotización firmada', v: 92, d: 'Tu MAAN es cambiar. La misma reunión, otro poder.' }] }, paso: true }],
      izq: 44,
      nota: 'Insiste en que la MAAN no se le anuncia al otro como amenaza. Se usa para saber cuándo levantarse. Pregunta: ¿cuál es su MAAN real en la negociación de su caso?' },
    { kind: 'demo', title: '¿Hay espacio para un acuerdo?',
      lead: 'Contrato anual de mantenimiento, en millones de pesos. Mueve los dos límites.',
      left: [{ fig: 'zopa' }],
      right: [{ ul: ['Cada parte tiene un límite que no dice.', 'Entre los dos límites está la zona de posible acuerdo.'], pasos: true }, { clave: 'Si los límites no se cruzan, no falta habilidad: falta zona.', paso: true }],
      izq: 60,
      nota: 'Primero deja la zona amplia y pregunta dónde cerrarían. Luego sube el mínimo del proveedor por encima del máximo del cliente: ¿y ahora? Ahí entran plazo, volumen y servicio.' },
    { kind: 'reto', title: 'El límite antes de la mesa',
      left: [{ p: 'Vas a negociar el arriendo de la bodega. Tienes otra bodega equivalente ofrecida en 18 millones al mes, lista para firmar.' }],
      right: [{ check: { q: 'El dueño actual pide 21. ¿Cuál es tu límite razonable?', opts: ['21: es lo que pide', '19,5: el punto medio', 'Cerca de 18, más lo que te cueste mudarte', 'El más bajo posible; no hay límite'], ok: 2, why: 'Tu MAAN es la otra bodega en 18. Tu precio de reserva es esa cifra ajustada por lo que vale no mudarte. Por encima de eso, te conviene más irte.' } }],
      nota: 'El punto medio es la trampa: parece justo y no tiene nada que ver con tu alternativa. El límite sale de la MAAN, no de lo que pide el otro.' },
    { kind: 'idea', title: 'Repartir la torta o agrandarla',
      full: [{ versus: { tachar: false, a: { h: 'Distributiva', items: ['Una sola variable: el precio.', 'Lo que gana uno lo pierde el otro.', 'Se oculta información.'] }, b: { h: 'Integrativa', items: ['Varias variables: plazo, volumen, servicio.', 'Cada parte cede en lo que le cuesta poco.', 'Se comparten intereses, no límites.'] } }, pasos: true }, { clave: 'Primero se agranda. Después se reparte.', paso: true }],
      nota: 'Vuelve al proveedor: él necesita flujo de caja, tú necesitas precio. Pago a 15 días en vez de 60 a cambio de menor alza. Nadie perdió. La distributiva no es mala: es la que queda cuando solo hay una variable.' },
    { kind: 'industria', title: 'Intereses que sí cabían juntos',
      full: [{ juegos: [
        { j: 'Camp David, 1978', t: 'Egipto quería soberanía sobre el Sinaí; Israel, seguridad. El territorio volvió a Egipto, desmilitarizado.', src: 'Fisher, Ury y Patton (2011), Getting to Yes' },
        { j: 'La ventana de Follett', t: 'Uno quería aire y el otro evitar la corriente. Abrieron la ventana de la sala de al lado.', src: 'Follett (1925), Constructive Conflict' },
        { j: 'Johnson & Johnson, 1982', t: 'Ante cápsulas adulteradas, avisó de inmediato y retiró el producto. Referente en comunicación de crisis.', src: 'Rehak (2002), The New York Times' }], pasos: true }],
      nota: 'Camp David es la naranja a escala de países: las posiciones eran incompatibles y los intereses no. El caso de Tylenol prepara la slide de crisis: no lo expliques todo aquí.' },
    { kind: 'idea', title: 'Cuando el conflicto es entre dos de los tuyos',
      lead: 'No eres juez. Eres dueño del proceso; ellos son dueños del acuerdo.',
      left: [{ fig: 'mediacion' }],
      right: [{ ul: ['Tú cuidas turnos, reglas y resumen.', 'Ellos proponen la solución.'], pasos: true }, { clave: 'Un acuerdo impuesto se cumple mientras tú miras.', paso: true }],
      izq: 60,
      nota: 'Conecta con el dilema de la semana 6: los dos coordinadores que no se hablaban. Este es el paso a paso de «los siento juntos». El primer paso, por separado, es el que más se saltan.' },
    { kind: 'antipatron', title: 'El jefe que falla como juez',
      left: [{ panel: [{ ul: ['Oye a uno y ya tiene veredicto.', 'Decide quién tiene la razón.', 'Cierra con «y no quiero más problemas».', 'En un mes vuelve el mismo caso.'], pasos: true }], tono: 'malo', h: 'Juez' }],
      right: [{ panel: [{ ul: ['Oye a cada uno por separado primero.', 'Pregunta qué necesita cada quien.', 'Hace que ellos propongan.', 'Deja el acuerdo escrito y con fecha de revisión.'], pasos: true }], tono: 'bueno', h: 'Mediador' }],
      nota: 'Aclara el límite: si hay acoso, fraude o riesgo para alguien, no se media. Se decide y se activa el conducto formal de la empresa.' },
    { kind: 'codigo', title: 'Comunicar en una crisis',
      lead: 'El silencio no calma: lo llena el rumor.',
      full: [{ linea: [{ t: 'Reconoce', sub: 'de inmediato', d: '«Pasó esto.»' }, { t: 'Hechos', sub: 'lo que sabes', d: 'Y lo que aún no sabes.' }, { t: 'Acción', sub: 'qué y quién', d: 'Qué se hace y quién responde.' }, { t: 'Próximo aviso', sub: 'hora fija', d: 'Cuándo vuelves a informar.' }], pasos: true }, { panel: [{ p: '«A las 9:10 se cayó el sistema de facturación. No sabemos aún la causa. Soporte está en eso con el proveedor. Les escribo de nuevo a las 11, haya o no novedad.»' }], h: 'Suena así', paso: true }],
      nota: 'Aquí va tu ejemplo propio: una falla en producción con usuarios activos y cómo se lo dijiste al equipo y al cliente sin sembrar pánico, incluida la parte donde tardaste en avisar. Cierra con la transferencia: una línea parada, un error en nómina, una queja pública.' },
    { kind: 'idea', title: 'Entrega del ACA 2 y pitch en video',
      lead: 'Cierra el domingo de la semana 7 en C Digital. El video va con la entrega.',
      full: [{ tabla: { head: ['Minuto', 'Tu pitch en video'], rows: [['0 a 1', 'La tensión: un hecho y tu línea base'], ['1 a 2:30', 'La intervención: qué elegiste y con qué criterio'], ['2:30 a 4', 'La evidencia: qué pasó con la primera acción'], ['4 a 5', 'Qué harías distinto y qué sigue']] }, pasos: true }, { clave: 'Tu junta de pares te coevalúa. Tú te autoevalúas. Juntas valen 8 %.', paso: true }],
      nota: 'Muestra en el sitio la lista de chequeo del ACA 2 y los instrumentos de auto y coevaluación. Insiste en que cinco minutos son cinco: una sola toma, sin edición, y el enlace debe abrir sin iniciar sesión.' },
    { kind: 'actividad', title: 'Taller: la ficha de mi negociación',
      lead: 'Junta de pares de tres personas · 30 minutos',
      left: [{ ol: ['Partes: quién decide, quién influye, a quién afecta.', 'Mi posición y mis intereses. Los suyos.', 'Mi MAAN y la suya.', 'Tres opciones, un criterio objetivo y mi primera frase.'], pasos: true }],
      right: [{ panel: [{ p: 'Cinco minutos por persona: uno negocia, otro es la contraparte.' }, { p: 'El tercero anota <b>qué intereses nuevos aparecieron</b>.' }], h: 'El juego de roles', paso: true }],
      nota: 'Quince minutos para la ficha y quince para los roles. Pasa por las salas: el error típico es escribir como «interés» del otro lo que en realidad es su posición.' },
    { kind: 'cierre', title: 'Lo que te llevas hoy',
      left: [{ ol: ['Se negocian intereses, no posiciones. Se pregunta «¿para qué?».', 'A la mesa se llega con alternativa y con límite.', 'Entre dos de los tuyos, cuidas el proceso; el acuerdo es de ellos.'], pasos: true }],
      right: [{ panel: [{ ul: ['Entrega el ACA 2 antes del domingo.', 'Ejecuta tu primera acción y guarda evidencia.', 'Graba tu pitch de cinco minutos.'] }], h: 'Para la próxima', paso: true }, { pie: 'Semana 8: socialización, auto y coevaluación y cierre.', paso: true }],
      nota: 'Cierra con una ronda rápida en el chat: ¿cuál es el interés de la otra parte en su negociación que hoy descubrieron que no conocían?' }
  ],
  quiz: [
    { tema: 'Posiciones e intereses', q: 'Una jefe de área dice: «Necesito dos analistas más o no respondo por el cierre». ¿Cuál es su interés más probable?', opts: ['Tener el equipo más grande de la gerencia', 'Cumplir el cierre sin que su gente se queme', 'Ganarle la discusión a finanzas', 'Contratar a dos personas que ya conoce'], ok: 1, why: 'Dos analistas es la posición. El interés es cumplir el cierre. Ese interés admite otras salidas: automatizar, mover fechas, apoyo temporal.' },
    { tema: 'MAAN', q: '¿Qué es tu MAAN en una negociación?', opts: ['El precio más bajo que podrías conseguir con suerte', 'Lo mínimo que la otra parte está dispuesta a aceptar', 'El punto medio entre las dos ofertas iniciales', 'Lo mejor que puedes hacer por tu cuenta si esta negociación no cierra'], ok: 3, why: 'Es tu mejor alternativa real fuera de la mesa. De ella sale tu límite: ningún acuerdo peor que tu MAAN vale la pena.' },
    { tema: 'Zona de posible acuerdo', q: 'El proveedor no baja de 90 millones. Tu presupuesto máximo es 80. Solo se discute el precio. ¿Qué pasa?', opts: ['No hay zona de acuerdo: o entran otras variables, o alguien mejora su alternativa, o no se cierra', 'Hay zona de acuerdo entre 80 y 90', 'Se cierra en 85, el punto medio', 'Gana quien presione más'], ok: 0, why: 'Los límites no se cruzan. Presionar no crea zona. Agregar plazo, volumen o alcance del servicio puede crearla; si no, lo sensato es no cerrar.' },
    { tema: 'Criterios objetivos', q: 'Discutes con un colaborador su aumento. Él pide 20 % y tú ofreces 6 %. ¿Qué movida aplica el cuarto principio de Harvard?', opts: ['Ofrecer 13 % para partir la diferencia', 'Recordarle quién aprueba los aumentos', 'Acordar revisar juntos la referencia salarial del sector para ese cargo', 'Aplazar la conversación un trimestre'], ok: 2, why: 'Un criterio externo que ambos aceptan permite moverse sin que nadie sienta que cedió ante la presión del otro.' },
    { tema: 'Mediación', q: 'Dos de tus coordinadores están enfrentados. Decides mediar. ¿Cuál es tu primer paso?', opts: ['Reunirlos y pedirles que se den la mano', 'Hablar con cada uno por separado para oír su versión y lo que necesita', 'Decidir quién tiene la razón y comunicarlo', 'Pedirle a recursos humanos que los cambie de área'], ok: 1, why: 'Por separado cada uno habla sin defenderse delante del otro, y tú llegas a la reunión conjunta sabiendo qué le importa a cada quien.' },
    { tema: 'Crisis', q: 'Se cae el sistema de pedidos a media mañana y aún no sabes la causa. ¿Qué le comunicas a tu equipo?', opts: ['Nada hasta tener el diagnóstico completo', 'Que todo está bajo control', 'Que fue culpa del proveedor', 'Qué pasó, qué se sabe y qué no, qué se está haciendo y a qué hora vuelves a informar'], ok: 3, why: 'Reconocer rápido y con hechos, aunque falten datos, frena el rumor. Prometer la hora del próximo aviso, y cumplirla, sostiene la confianza.' }
  ]
};
