// Genera docs/aca1.html, docs/aca2.html, docs/auto-coevaluacion.html y docs/plantillas.html. Uso: node tools/build-docs.js
// Las fechas NO se escriben aquí: se ponen como <span data-f="fin:5:num"></span> y el sitio las calcula desde data/curso.js.
const fs = require('fs'), path = require('path');
const F = (que, sem, como) => `<span data-f="${que}:${sem}:${como || 'num'}"></span>`;
const head = t => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,500..800&family=Atkinson+Hyperlegible+Next:wght@400..700&family=JetBrains+Mono:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/style.css">
<title>${t} · Habilidades Gerenciales</title>
</head>`;
const tools = (pdf, extra) => `<div class="doctools"><a class="btn" href="../entregables/${pdf}" download>Descargar PDF</a><button class="btn alt" onclick="print()">Imprimir</button>${extra || ''}</div>`;
const lista = items => `<h2>Lista de chequeo antes de entregar</h2><table class="tbl lista"><tbody>${items.map(x => `<tr><td class="box"></td><td>${x}</td></tr>`).join('')}</tbody></table>`;
const foot = `<div id="foot"></div>
<script src="../data/curso.js"></script>
<script src="../assets/app.js"></script>
</body>
</html>`;
const rub = (t, peso, d) => `<table class="tbl"><thead><tr><th class="g" colspan="2">${t} · Peso: ${peso}</th></tr></thead><tbody>
${d.map((x, i) => `<tr><td class="pct">${5 - i}.0</td><td>${x}</td></tr>`).join('\n')}
</tbody></table>`;
const ficha = rows => `<table class="tbl ficha"><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table>`;
const ras = a => `<table class="tbl"><tbody>${a.map((x, i) => `<tr><td><b>RA${i + 1}</b></td><td>${x}</td></tr>`).join('')}</tbody></table>`;
const tabla = (h, rows) => `<table class="tbl"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const cun = '<p>Corporación Unificada Nacional de Educación Superior, CUN · Escuela de Transformación Empresarial · Especialización en Alta Gerencia</p>';
const comp = '«Aplica los conceptos asociados a la gerencia, mediante talleres de creatividad, para apropiarse del alcance de la sinergia en la gestión organizacional.»';
const raProg = '«Desarrolla consultorías en la perspectiva gerencial, con base en la capacidad de comprender la problemática de las partes interesadas, para el logro de los objetivos y el desarrollo innovador de las organizaciones.»';
const ia = `<h2>Uso de inteligencia artificial y confidencialidad</h2>
<ul>
<li><b>IA permitida</b> para ordenar ideas, mejorar redacción y revisar ortografía. <b>No permitida</b> para inventar retroalimentación, hechos, conversaciones o fuentes. Declara en una línea al final qué herramienta usaste y para qué.</li>
<li><b>Confidencialidad.</b> Cambia los nombres de las personas. Puedes cambiar también el nombre de la organización. No adjuntes documentos internos sin permiso: descríbelos.</li>
<li><b>Hechos antes que juicios.</b> En todo el documento, un hecho es algo que una cámara habría grabado. Las interpretaciones se marcan como interpretaciones.</li>
</ul>`;

/* ============================== ACA 1 ============================== */
const aca1 = `${head('ACA 1 · La radiografía')}
<body data-page="docs" data-base="../">
<header class="mast" id="mast" data-meta="Actividad de Construcción Aplicada N.º 1 · Corte II · 30 %" data-h1="ACA 1: la radiografía" data-q="Antes de intervenir tu equipo, demuestra que entiendes qué está pasando de verdad y qué parte de eso pasa por ti."></header>
<main class="wrap">
${tools('ACA1-La-radiografia.pdf', '<a class="btn alt" href="plantillas.html">Ver plantillas</a>')}
<article class="doc">
<h1>Actividad de Construcción Aplicada (ACA) 1</h1>
${cun}
${ficha([
  ['Asignatura', 'Habilidades Gerenciales', 'Docente / facilitador', '<span data-f="docente"></span>'],
  ['Periodo / bloque / corte', '<span data-f="periodo"></span> · Corte II (semanas 3 a 5)', 'ACA N.º', '1'],
  ['Fecha de apertura (C Digital)', F('ini', 3, 'largo'), 'Fecha de cierre (C Digital)', F('fin', 5, 'largo')],
  ['Ponderación', '30 % de la nota final', 'Modalidad', 'Individual, sobre un equipo real']
])}

<h2>Objetivo del ACA</h2>
<p>Diagnosticar las habilidades gerenciales propias y las tensiones humanas de un equipo de trabajo real, contrastando la autopercepción con la retroalimentación de tres personas y sustentando el análisis en hechos observables y en literatura indexada, con el fin de priorizar con criterio explícito la tensión que será intervenida en el ACA 2.</p>

<h2>Pregunta orientadora o situación problema</h2>
<p>Casi todos los directivos pueden describir lo que anda mal en su equipo. Muy pocos pueden separar lo que pasó de lo que ellos creen que significa, y menos todavía pueden decir qué parte del problema sostienen ellos mismos. <b>¿Qué está pasando de verdad en mi equipo, con qué evidencia lo sé, y qué parte de eso pasa por mí?</b></p>
<p><i>Se alinea con la competencia del curso: ${comp} Y con el resultado de aprendizaje del programa: ${raProg}</i></p>

<h2>Resultados de aprendizaje esperados</h2>
<p>Al finalizar esta actividad, el estudiante estará en capacidad de:</p>
${ras([
  'Contrastar su autopercepción como directivo con la retroalimentación de un jefe, un par y un colaborador, e identificar brechas y fortalezas confirmadas.',
  'Analizar un equipo real distinguiendo hechos de juicios, identificando sus tensiones humanas, las partes interesadas afectadas y la causa raíz de una de ellas.',
  'Sintetizar críticamente un artículo indexado mediante el formato RAE y relacionar sus hallazgos con el caso, reconociendo los límites de lo que esa fuente permite afirmar.',
  'Comunicar el diagnóstico en un resumen ejecutivo de una página y sustentarlo ante sus pares en un Seminario Alemán.'
])}

<h2>Descripción de la actividad</h2>
<p>Durante tres semanas te comportas como <b>consultor de tu propio equipo</b>. No vas a proponer soluciones todavía: un consultor que receta antes de diagnosticar es un vendedor. Vas a mirar dos cosas con el mismo rigor: a ti como directivo (el espejo) y a tu equipo (el mapa).</p>
<p><b>¿Qué equipo?</b> El que elegiste en la ficha de caso de la semana 1: el que diriges hoy, uno del que haces parte, o uno que conoces de cerca y donde tres personas aceptan darte retroalimentación. Si no tienes personal a cargo, analiza el equipo al que perteneces y tu papel en él: se dirige también hacia los lados y hacia arriba.</p>
<h3>Ventana de trabajo: tres semanas, una pieza por semana</h3>
<ul>
<li><b>Semana 3 (${F('ini', 3, 'corto')} a ${F('fin', 3, 'corto')}) · El mapa.</b> En el taller de clase levantas tres tensiones con sus hechos y aplicas cinco porqués a una. Esa semana envías las cinco preguntas del mini 360. <i>Meta: tres tensiones escritas sin un solo adjetivo.</i></li>
<li><b>Semana 4 (${F('ini', 4, 'corto')} a ${F('fin', 4, 'corto')}) · El espejo.</b> Recibes las respuestas del mini 360 y armas la tabla de brechas. En el taller construyes el mapa situacional de tres personas clave. La sesión incluye asesoría: trae tu borrador. <i>Meta: sabes qué ven los otros que tú no veías.</i></li>
<li><b>Semana 5 (${F('ini', 5, 'corto')} a ${F('fin', 5, 'corto')}) · La lectura y la entrega.</b> Escribes el RAE, priorizas la tensión, redactas el resumen ejecutivo y sustentas en el Seminario Alemán de la clase. Subes todo a C Digital antes del ${F('fin', 5, 'largo')}. <i>Meta: un diagnóstico que podrías mostrarle a tu jefe.</i></li>
</ul>

<h2>Producto(s) final(es) a entregar</h2>
<p>Los productos se entregan exclusivamente en C Digital, en los formatos solicitados.</p>
<h3>Producto principal: informe de radiografía (PDF, máximo 8 páginas de contenido, sin contar portada, referencias ni anexos)</h3>
<p>Estructura obligatoria:</p>
<ol>
<li><b>Ficha del caso (media página).</b> Qué hace el equipo, cuántas personas, a quién responde, cuál es tu papel y desde cuándo.</li>
<li><b>El espejo.</b> Tu inventario de la semana 1 y tu auditoría de calendario (horas en hacer, coordinar, desarrollar personas y pensar a futuro). Luego el <b>mini 360</b>: las mismas cinco preguntas a un jefe, un par y un colaborador. Cierra con una <b>tabla de brechas</b> de al menos tres filas: qué creía yo, qué me dijeron (cita textual corta), qué hago con eso. Debe aparecer al menos una fortaleza confirmada y al menos dos brechas.</li>
<li><b>El mapa de tensiones.</b> Tres tensiones humanas del equipo (de comunicación, liderazgo, confianza, carga, roles o conflicto). Para cada una: dos hechos observables con fecha aproximada, a qué partes interesadas afecta y cuánto cuesta (horas, dinero, reprocesos, rotación, clientes). Si no puedes estimar el costo, di qué dato te falta.</li>
<li><b>Causa raíz y mi parte.</b> Cinco porqués sobre una de las tres tensiones. Termina con la pregunta incómoda: ¿qué hago o dejo de hacer yo que ayuda a sostenerla?</li>
<li><b>Mapa situacional.</b> Para tres personas clave: una tarea concreta, su nivel de competencia y de compromiso en esa tarea, el estilo que usas hoy con ella y el que necesitaría (dirigir, entrenar, apoyar o delegar).</li>
<li><b>RAE (una página).</b> Resumen Analítico de Estudio de un artículo de revista indexada (Scopus, Web of Science, SciELO o Redalyc; de 2015 en adelante) relacionado con tu tensión principal. Usa la plantilla del curso. Sugeridos de la bibliografía: Giraud et al. (2023), Megheirkouni et al. (2018), Leyva et al. (2017), Ramírez et al. (2019).</li>
<li><b>Tensión priorizada.</b> Cuál de las tres vas a intervenir en el ACA 2 y por qué esa, calificando las tres con tres criterios: impacto en resultados, influencia real que tienes sobre ella y urgencia.</li>
</ol>
<h3>Anexo obligatorio: resumen ejecutivo de una página</h3>
<p>Dirigido a tu jefe inmediato o a tu junta, escrito para que lo lea en dos minutos: qué encontraste, con qué evidencia, qué recomiendas mirar primero y qué necesitas de esa persona. No tienes que enviarlo, pero debe poderse enviar.</p>
<h3>Producto complementario: Seminario Alemán (en la sesión de la semana 5)</h3>
<p>En grupos de tres, cada quien rota por tres papeles: <b>relator</b> (presenta su diagnóstico en cinco minutos), <b>correlator</b> (lo contrasta: qué evidencia falta, qué otra causa cabría) y <b>protocolante</b> (registra acuerdos y desacuerdos). Subes a C Digital el protocolo de media página que escribiste cuando fuiste protocolante.</p>

<h2>Las cinco preguntas del mini 360</h2>
<p>Se hacen por escrito o en una conversación de quince minutos. Avisa que es para un trabajo de posgrado y que quieres ejemplos, no elogios.</p>
<ol>
<li>¿Qué es lo que hago que más te ayuda a hacer bien tu trabajo? Dame un ejemplo.</li>
<li>¿Qué hago que te lo dificulta? Dame un ejemplo reciente.</li>
<li>Cuando estoy bajo presión, ¿qué notas que cambia en mí?</li>
<li>¿Qué debería empezar a hacer, dejar de hacer y seguir haciendo?</li>
<li>¿Qué crees que yo no sé sobre cómo me perciben en el equipo?</li>
</ol>

<h2>Pistas y errores comunes</h2>
<ul>
<li>«Falta de compromiso» no es una tensión, es un juicio. «Tres de siete personas no entregaron el reporte en las últimas cuatro semanas» sí es un punto de partida.</li>
<li>Una tensión demasiado grande no se puede intervenir. «La cultura de la empresa» no; «en mi área nadie contradice al director en el comité» sí.</li>
<li>En los cinco porqués, si la respuesta final es una persona («porque Marta es así»), todavía no llegaste: sigue hasta encontrar un proceso, un acuerdo que falta o una conducta tuya.</li>
<li>El mini 360 duele un poco. Si las tres personas solo te dijeron cosas buenas, preguntaste mal o todavía no hay confianza: eso también es un hallazgo y se reporta.</li>
<li>El RAE no es un resumen del artículo: es lo que el artículo permite afirmar sobre tu caso, y lo que no.</li>
</ul>

${ia}

<h2>Formato de entrega</h2>
<ul>
<li>Un PDF con nombre <code>ACA1_Apellido_Nombre.pdf</code>, letra de 11 o 12 puntos, tablas legibles.</li>
<li>El resumen ejecutivo va como anexo en el mismo PDF. El protocolo del Seminario Alemán se sube aparte (<code>ACA1_Protocolo_Apellido.pdf</code>).</li>
<li>Referencias y citas en APA 7.</li>
</ul>
${lista([
  'La ficha del caso describe el equipo sin nombres reales de personas.',
  'El mini 360 tiene respuestas de un jefe, un par y un colaborador (o explico por qué no fue posible).',
  'La tabla de brechas tiene al menos una fortaleza confirmada y dos brechas, con cita textual corta.',
  'Cada una de las tres tensiones tiene dos hechos observables y un costo estimado.',
  'Los cinco porqués no terminan en una persona, y respondí cuál es mi parte.',
  'El mapa situacional cubre tres personas, cada una con una tarea concreta.',
  'El RAE es de un artículo indexado de 2015 en adelante y lo relaciono con mi caso.',
  'La tensión priorizada está elegida con los tres criterios a la vista.',
  'El resumen ejecutivo cabe en una página y se podría enviar.',
  'Declaré el uso de inteligencia artificial y las citas están en APA 7.'
])}

<h2>Rúbrica analítica</h2>
<p>Cada criterio se califica de 1.0 a 5.0 y se pondera. La nota del ACA es la suma ponderada.</p>
${rub('Criterio 1 · El espejo: autoconciencia y mini 360', '25 %', [
  'Contrasta autopercepción y retroalimentación de las tres fuentes con citas textuales; identifica brechas no evidentes y una fortaleza confirmada; saca de cada brecha una conducta concreta que va a cambiar.',
  'Presenta las tres fuentes y una tabla de brechas clara; las conclusiones son razonables pero generales («debo comunicar mejor»).',
  'Recoge retroalimentación de dos fuentes o las respuestas son superficiales; la tabla describe pero no contrasta.',
  'Solo hay autoevaluación o la retroalimentación es de una fuente; no se identifican brechas.',
  'No presenta el espejo o no es verificable que se haya consultado a nadie.'
])}
${rub('Criterio 2 · El mapa: hechos, tensiones y causa raíz', '30 %', [
  'Las tres tensiones se sostienen en hechos observables, con partes interesadas y costo estimado; la causa raíz llega a un proceso, acuerdo o conducta, y reconoce con honestidad la parte propia; el mapa situacional es coherente con los hechos.',
  'Tensiones bien descritas con hechos; el costo o las partes interesadas quedan incompletos; la causa raíz es plausible pero se detiene un nivel antes.',
  'Mezcla hechos con juicios; la causa raíz señala a personas; el mapa situacional es genérico.',
  'Las tensiones son opiniones sin evidencia; no hay análisis de causa.',
  'No presenta mapa de tensiones.'
])}
${rub('Criterio 3 · RAE y uso de la literatura', '20 %', [
  'Artículo indexado, pertinente y reciente; el RAE sigue la plantilla, distingue lo que la fuente afirma de lo que el estudiante infiere y lo conecta con su tensión señalando límites; APA 7 sin errores.',
  'Artículo pertinente y RAE completo; la conexión con el caso existe pero es breve; errores menores de APA.',
  'Resume el artículo sin relacionarlo con el caso, o la fuente no es indexada.',
  'Fuente no académica o RAE incompleto.',
  'Sin RAE, o con fuente inexistente o inventada.'
])}
${rub('Criterio 4 · Priorización, resumen ejecutivo y Seminario Alemán', '25 %', [
  'Prioriza con los tres criterios a la vista; el resumen ejecutivo se entiende en dos minutos y pide algo concreto; en el seminario sustenta con evidencia, contrasta a su par con respeto y entrega un protocolo fiel.',
  'Priorización justificada y resumen claro; participación correcta en el seminario con aportes generales.',
  'Prioriza sin criterio explícito o el resumen excede la página o no pide nada; participación mínima en el seminario.',
  'No prioriza o el resumen repite el informe; no entrega protocolo.',
  'No presenta priorización ni participa en el seminario.'
])}
</article>
</main>
${foot}`;

/* ============================== ACA 2 ============================== */
const aca2 = `${head('ACA 2 · La intervención')}
<body data-page="docs" data-base="../">
<header class="mast" id="mast" data-meta="Actividad de Construcción Aplicada N.º 2 · Corte III · 32 %" data-h1="ACA 2: la intervención" data-q="Ya sabes qué pasa. Ahora haz algo distinto el lunes, ten la conversación que venías aplazando y demuestra con evidencia que algo se movió."></header>
<main class="wrap">
${tools('ACA2-La-intervencion.pdf', '<a class="btn alt" href="plantillas.html">Ver plantillas</a><a class="btn alt" href="auto-coevaluacion.html">Auto y coevaluación</a>')}
<article class="doc">
<h1>Actividad de Construcción Aplicada (ACA) 2</h1>
${cun}
${ficha([
  ['Asignatura', 'Habilidades Gerenciales', 'Docente / facilitador', '<span data-f="docente"></span>'],
  ['Periodo / bloque / corte', '<span data-f="periodo"></span> · Corte III (semanas 6 y 7)', 'ACA N.º', '2'],
  ['Fecha de apertura (C Digital)', F('ini', 6, 'largo'), 'Fecha de cierre (C Digital)', F('fin', 7, 'largo')],
  ['Ponderación', '32 % de la nota final', 'Modalidad', 'Individual, con junta de pares de tres personas']
])}

<h2>Objetivo del ACA</h2>
<p>Diseñar y poner en marcha una intervención gerencial sobre la tensión priorizada en el ACA 1, que incluya la preparación y ejecución de una conversación difícil real, un plan a 30, 60 y 90 días con indicadores y una primera acción ejecutada, y sustentarla ante una junta de pares, con el fin de demostrar con evidencia, y no con declaraciones de intención, la capacidad de dirigir a otros con asertividad y empatía.</p>

<h2>Pregunta orientadora o situación problema</h2>
<p>Los diagnósticos no cambian equipos. Los cambian las conversaciones que alguien por fin se atreve a tener y los acuerdos que alguien se toma el trabajo de sostener. <b>¿Qué voy a hacer distinto yo, a partir del lunes, para que esta tensión cambie, y cómo voy a saber que cambió?</b></p>
<p><i>Se alinea con la competencia del curso: ${comp} Y con el resultado de aprendizaje del programa: ${raProg}</i></p>

<h2>Resultados de aprendizaje esperados</h2>
<p>Al finalizar esta actividad, el estudiante estará en capacidad de:</p>
${ras([
  'Generar alternativas de intervención con una técnica creativa y elegir entre ellas con criterios explícitos, anticipando por qué podría fracasar la elegida.',
  'Preparar y conducir una conversación difícil o una negociación real con asertividad y empatía, y reflexionar críticamente sobre su propio desempeño en ella.',
  'Formular un plan de intervención con responsables e indicadores, ejecutar su primera acción y leer la evidencia inicial.',
  'Comunicar la intervención a una junta directiva simulada en cinco minutos y retroalimentar con criterio el trabajo de sus pares.'
])}

<h2>Descripción de la actividad</h2>
<p>Pasas de consultor a <b>directivo que interviene</b>. El trabajo es individual y sobre tu propio caso, pero no lo haces solo: en la semana 6 se forman <b>juntas de pares</b> de tres personas. Tu junta te asesora dos veces, ensaya contigo la conversación y escucha tu pitch. Tú haces lo mismo por ellos, y al final se coevalúan.</p>
<p><b>Regla de oro:</b> la intervención empieza por una conducta tuya. Un plan donde todos cambian menos quien lo escribe no es una intervención, es una lista de quejas.</p>
<h3>Ventana de trabajo: dos semanas</h3>
<ul>
<li><b>Semana 6 (${F('ini', 6, 'corto')} a ${F('fin', 6, 'corto')}) · Diseñar y conversar.</b> Defines la línea base y el objetivo, generas alternativas y eliges. En el taller de clase preparas la conversación difícil y la ensayas con tu junta. <b>Entre esta semana y la siguiente tienes la conversación real.</b> <i>Meta: la conversación ya ocurrió.</i></li>
<li><b>Semana 7 (${F('ini', 7, 'corto')} a ${F('fin', 7, 'corto')}) · Planear, actuar y entregar.</b> En el taller construyes la ficha de negociación. Armas el plan 30-60-90, ejecutas la primera acción, recoges la evidencia y subes el informe a C Digital antes del ${F('fin', 7, 'largo')}. <i>Meta: algo ya cambió y lo puedes mostrar.</i></li>
<li><b>Semana 8 (sesión del ${F('clase', 8, 'largo')}) · Sustentar.</b> Pitch de cinco minutos ante tu junta y el grupo, mentefacto del curso, autoevaluación y coevaluación.</li>
</ul>

<h2>Producto(s) final(es) a entregar</h2>
<p>Los productos se entregan exclusivamente en C Digital, en los formatos solicitados.</p>
<h3>Producto principal: informe de intervención (PDF, máximo 8 páginas de contenido, sin contar portada, referencias ni anexos)</h3>
<p>Estructura obligatoria:</p>
<ol>
<li><b>Punto de partida.</b> La tensión priorizada en el ACA 1 en tres líneas, y una <b>línea base</b>: un número de hoy, aunque sea un conteo simple (entregas tardías del mes, reprocesos, personas que hablan en el comité, días de respuesta a un cliente).</li>
<li><b>Objetivo de la intervención.</b> Una sola frase medible: de cuánto a cuánto, para cuándo, medido cómo.</li>
<li><b>Alternativas y elección.</b> Al menos cuatro ideas generadas con SCAMPER o seis sombreros (basta la lista), dos de ellas desarrolladas en un párrafo, y una matriz de decisión con tres o cuatro criterios ponderados. Cierra con un <b>premortem</b>: imagina que en 90 días la intervención fracasó, escribe tres causas probables y qué harás para prevenir cada una.</li>
<li><b>La conversación.</b> (a) La ficha de preparación completa. (b) La bitácora, escrita el mismo día: cómo abrí, qué respondió la otra persona, qué me sorprendió, en qué quedamos. (c) Qué haría distinto. No se graba a nadie sin su consentimiento: la evidencia es tu bitácora y, si existe, el acuerdo escrito.</li>
<li><b>Ficha de negociación.</b> Sobre un punto de tu intervención que dependa de otra parte (recursos, plazos, cargas, prioridades): intereses de cada parte, tu MAAN y el suyo, dos opciones de beneficio mutuo y el criterio objetivo que propondrás.</li>
<li><b>Plan 30-60-90.</b> De cinco a ocho acciones. Para cada una: responsable, fecha, indicador y riesgo. Al menos dos acciones son conductas tuyas.</li>
<li><b>Primera acción y evidencia.</b> Qué hiciste ya, con una evidencia anonimizada (acta, correo, tablero, foto del acuerdo) y la primera lectura del indicador frente a la línea base. Si no se movió, se dice y se explica: una semana es poco tiempo y la honestidad puntúa.</li>
<li><b>Reflexión (media página).</b> Qué habilidad del curso usaste mejor, cuál te sigue costando y qué harás al respecto en los próximos 90 días.</li>
</ol>
<h3>Productos complementarios</h3>
<ul>
<li><b>Acta de la junta de pares (una página, una por junta).</b> Fecha de las dos asesorías, qué recomendó la junta a cada integrante y qué decidió hacer cada uno con esa recomendación.</li>
<li><b>Pitch a la junta (semana 8).</b> Cinco minutos, máximo seis diapositivas o una sola página: la tensión, la intervención, la evidencia y lo que harías distinto. Dos minutos de preguntas.</li>
<li><b>Mentefacto del curso (una página).</b> Ubica «habilidades gerenciales» con su concepto superior, sus diferencias con conceptos cercanos, sus características y sus clases, usando tu caso como ejemplo. Se construye en la sesión de la semana 8.</li>
</ul>

<h2>¿Y si la conversación no se puede tener?</h2>
<p>Pasa: la persona está de vacaciones, hay un proceso disciplinario en curso o el riesgo laboral es real. En ese caso: (1) explícalo en media página; (2) ten la conversación con otra parte interesada de la misma tensión; o (3) simúlala completa con tu junta de pares, con un observador que tome la bitácora. En las opciones 2 y 3 el criterio de conversación se califica sobre un máximo de 4.0. Lo que no se acepta es una conversación inventada.</p>

<h2>Pistas y errores comunes</h2>
<ul>
<li>Un objetivo como «mejorar la comunicación» no se puede perder ni ganar. «Pasar de 6 a 2 entregas tardías al mes para el día 60» sí.</li>
<li>La conversación difícil no es un regaño ni una emboscada. Se pide con tiempo, se abre con un hecho y una pregunta, y se escucha más de lo que se habla.</li>
<li>En la bitácora importa más lo que te sorprendió que lo bien que te salió.</li>
<li>Si en tu matriz de decisión gana por paliza la alternativa que ya tenías en mente, revisa los pesos: probablemente la armaste al revés.</li>
<li>El pitch es para una junta: empieza por lo que encontraste y lo que pides, no por la teoría.</li>
</ul>

${ia}

<h2>Formato de entrega</h2>
<ul>
<li>Un PDF con nombre <code>ACA2_Apellido_Nombre.pdf</code>, letra de 11 o 12 puntos. Las fichas y la evidencia van como anexos en el mismo archivo.</li>
<li>El acta de la junta de pares la sube un integrante (<code>ACA2_Junta_Apellido1_Apellido2_Apellido3.pdf</code>).</li>
<li>La autoevaluación y la coevaluación se responden en C Digital durante la semana 8.</li>
<li>Referencias y citas en APA 7.</li>
</ul>
${lista([
  'La línea base es un número de hoy y el objetivo dice de cuánto a cuánto y para cuándo.',
  'Hay al menos cuatro ideas, dos desarrolladas, una matriz de decisión y un premortem con tres causas.',
  'La ficha de preparación de la conversación está completa y la bitácora se escribió el mismo día.',
  'La conversación fue real (o expliqué por qué no y usé una de las alternativas).',
  'La ficha de negociación tiene intereses de ambas partes, los dos MAAN y un criterio objetivo.',
  'El plan 30-60-90 tiene responsable, fecha, indicador y riesgo, y al menos dos acciones son conductas mías.',
  'Hay una primera acción ejecutada con evidencia anonimizada y una primera lectura del indicador.',
  'Mi junta de pares se reunió dos veces y el acta está subida.',
  'El pitch cabe en cinco minutos: lo ensayé con reloj.',
  'Declaré el uso de inteligencia artificial y las citas están en APA 7.'
])}

<h2>Rúbrica analítica</h2>
<p>Cada criterio se califica de 1.0 a 5.0 y se pondera. La nota del ACA es la suma ponderada.</p>
${rub('Criterio 1 · Diseño de la intervención: alternativas, elección y premortem', '20 %', [
  'Línea base y objetivo medibles; alternativas genuinamente distintas generadas con técnica; elección con criterios ponderados que podría haber dado otro resultado; premortem con causas específicas del caso y prevención concreta.',
  'Objetivo medible y alternativas válidas; la matriz justifica la elección; el premortem es correcto pero genérico.',
  'Objetivo vago o sin línea base; las alternativas son variaciones de la misma idea; premortem superficial.',
  'Una sola alternativa presentada como decisión tomada; sin criterios.',
  'No presenta diseño de la intervención.'
])}
${rub('Criterio 2 · La conversación: preparación, ejecución y reflexión', '30 %', [
  'Ficha completa que separa hechos de juicios y reconoce la parte propia; conversación real documentada con una bitácora honesta que recoge la voz del otro; la reflexión identifica con precisión qué funcionó, qué no y qué cambiaría.',
  'Ficha y bitácora completas; conversación real; la reflexión es correcta pero centrada en lo que salió bien.',
  'Preparación incompleta o bitácora que solo cuenta lo que dijo el estudiante; o conversación simulada bien documentada.',
  'La conversación se narra en términos generales, sin ficha o sin bitácora.',
  'No hay evidencia de conversación, o es inventada.'
])}
${rub('Criterio 3 · Plan, negociación, primera acción y evidencia', '30 %', [
  'Plan 30-60-90 realista con indicadores y riesgos, donde el estudiante cambia conductas propias; ficha de negociación con intereses, MAAN de ambas partes y criterio objetivo; primera acción ejecutada con evidencia y lectura honesta del indicador.',
  'Plan completo y primera acción ejecutada con evidencia; la ficha de negociación o la lectura del indicador quedan cortas.',
  'Plan sin indicadores o sin responsables; la primera acción está anunciada pero no ejecutada; negociación descrita como posiciones.',
  'Lista de intenciones sin fechas; sin evidencia.',
  'No presenta plan.'
])}
${rub('Criterio 4 · Pitch a la junta, mentefacto y trabajo con los pares', '20 %', [
  'Pitch en tiempo, que abre con el hallazgo y la petición y responde preguntas con evidencia; mentefacto correcto y aplicado al caso; el acta muestra que asesoró a sus pares con criterio y usó lo que le recomendaron.',
  'Pitch claro y en tiempo; mentefacto completo; participación cumplida en la junta.',
  'Pitch que excede el tiempo o describe sin sustentar; mentefacto incompleto; participación mínima en la junta.',
  'Pitch leído o sin estructura; sin mentefacto o sin acta.',
  'No presenta pitch.'
])}
</article>
</main>
${foot}`;

/* ============================== AUTO Y COEVALUACIÓN ============================== */
const esc15 = '<td class="pct">1</td><td class="pct">2</td><td class="pct">3</td><td class="pct">4</td><td class="pct">5</td>';
const inst = items => `<table class="tbl"><thead><tr><th>N.º</th><th>Afirmación</th><th colspan="5">1 = nunca · 5 = siempre</th></tr></thead><tbody>${items.map((x, i) => `<tr><td>${i + 1}</td><td>${x}</td>${esc15}</tr>`).join('')}</tbody></table>`;
const autoco = `${head('Autoevaluación y coevaluación')}
<body data-page="docs" data-base="../">
<header class="mast" id="mast" data-meta="Corte III · 4 % + 4 % · se responde en la semana 8" data-h1="Autoevaluación y coevaluación" data-q="Dos instrumentos cortos. El primero te mira a ti; el segundo, a las dos personas de tu junta de pares."></header>
<main class="wrap">
${tools('Auto-y-coevaluacion.pdf')}
<article class="doc">
<h1>Autoevaluación y coevaluación</h1>
${cun}
${ficha([
  ['Asignatura', 'Habilidades Gerenciales', 'Docente / facilitador', '<span data-f="docente"></span>'],
  ['Periodo / bloque / corte', '<span data-f="periodo"></span> · Corte III', 'Ponderación', 'Autoevaluación 4 % · Coevaluación 4 %'],
  ['Se abre', F('ini', 6, 'largo'), 'Se cierra', F('fin', 7, 'largo') + ' (se socializa en la sesión de la semana 8)']
])}
<p><b>Cómo se calcula.</b> Cada instrumento se promedia y se convierte a la escala de 1.0 a 5.0. En la coevaluación tu nota es el promedio de lo que te asignaron tus dos pares. Una diferencia de más de un punto entre tu autoevaluación y tu coevaluación no baja la nota: se conversa en el cierre, porque es exactamente la brecha de la ventana de Johari.</p>

<h2>Instrumento 1 · Autoevaluación (4 %)</h2>
<p>Responde pensando en hechos de estas ocho semanas, no en intenciones.</p>
${inst([
  'Llegué a las sesiones con el trabajo autónomo hecho y participé en los talleres.',
  'Pedí retroalimentación real a otras personas y la escuché sin defenderme.',
  'En mis entregas separé los hechos de mis interpretaciones.',
  'Tuve la conversación difícil que venía aplazando.',
  'Cambié al menos una conducta propia en mi trabajo a raíz del curso.',
  'Apoyé a mi junta de pares con preguntas y críticas útiles, no solo con ánimo.',
  'Entregué a tiempo y con el estándar que yo le exigiría a mi equipo.',
  'Puedo explicar con un ejemplo propio cada una de las cinco habilidades del curso.'
])}
<p><b>Dos preguntas abiertas (obligatorias, tres líneas cada una):</b></p>
<ol>
<li>¿Cuál fue la brecha más grande entre cómo te veías en la semana 1 y cómo te ves hoy?</li>
<li>¿Qué vas a hacer distinto en los próximos 90 días y quién te va a pedir cuentas?</li>
</ol>

<h2>Instrumento 2 · Coevaluación de la junta de pares (4 %)</h2>
<p>Diligencia uno por cada integrante de tu junta. Es confidencial: el docente entrega solo el promedio.</p>
${inst([
  'Asistió a las dos asesorías de la junta y llegó preparado.',
  'Sus preguntas y críticas me ayudaron a mejorar mi intervención.',
  'Recibió nuestras observaciones con apertura y las usó.',
  'En el ensayo de la conversación difícil se tomó en serio su papel.',
  'Su pitch mostró una intervención real, con evidencia.'
])}
<p><b>Una retroalimentación con el modelo SBI (obligatoria):</b> en una situación concreta de la junta (S), qué hizo esa persona (B) y qué efecto tuvo en ti o en el grupo (I). Una para reconocer y una para mejorar.</p>
</article>
</main>
${foot}`;

/* ============================== PLANTILLAS ============================== */
const vacia = (h, filas) => `<table class="tbl"><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${[...Array(filas)].map(() => `<tr>${h.map(() => '<td>&nbsp;<br>&nbsp;</td>').join('')}</tr>`).join('')}</tbody></table>`;
const campos = rows => `<table class="tbl ficha"><tbody>${rows.map(r => `<tr><td style="width:34%">${r}</td><td colspan="3">&nbsp;<br>&nbsp;</td></tr>`).join('')}</tbody></table>`;
const plantillas = `${head('Plantillas')}
<body data-page="docs" data-base="../">
<header class="mast" id="mast" data-meta="Formatos de trabajo del curso" data-h1="Plantillas" data-q="Los siete formatos que usas en los talleres y en los dos ACA. Imprímelos o cópialos a tu documento."></header>
<main class="wrap">
${tools('Plantillas.pdf', '<a class="btn alt" href="aca1.html">ACA 1</a><a class="btn alt" href="aca2.html">ACA 2</a>')}
<article class="doc">
<h1>Plantillas del curso</h1>
${cun}

<h2>1 · Ficha de caso (semana 1 · ACA 1)</h2>
${campos(['El equipo: qué hace, cuántas personas, a quién responde', 'Mi papel en él y desde cuándo', 'Un hecho reciente que me incomodó (lo que una cámara habría grabado)', 'Qué interpreté yo de ese hecho', 'Tres personas a quienes pediré retroalimentación (jefe, par, colaborador)'])}

<h2>2 · Mini 360 y tabla de brechas (semanas 2 a 4 · ACA 1)</h2>
<p>Las cinco preguntas están en la consigna del ACA 1. Registra aquí lo que encontraste.</p>
${vacia(['Tema', 'Lo que yo creía', 'Lo que me dijeron (cita corta y quién: jefe, par, colaborador)', 'Qué hago con eso'], 4)}

<h2>3 · Mapa de tensiones y cinco porqués (semana 3 · ACA 1)</h2>
${vacia(['Tensión (sin adjetivos)', 'Hecho 1', 'Hecho 2', 'A quién afecta', 'Cuánto cuesta'], 3)}
${campos(['Tensión elegida', '¿Por qué pasa? (1)', '¿Y eso por qué? (2)', '¿Y eso por qué? (3)', '¿Y eso por qué? (4)', '¿Y eso por qué? (5) Causa raíz', 'Mi parte: qué hago o dejo de hacer que la sostiene'])}

<h2>4 · Mapa situacional (semana 4 · ACA 1)</h2>
${vacia(['Persona (nombre cambiado)', 'Tarea concreta', 'Competencia en esa tarea (baja, media, alta)', 'Compromiso (bajo, variable, alto)', 'Estilo que uso hoy', 'Estilo que necesita'], 3)}

<h2>5 · RAE: Resumen Analítico de Estudio (semana 5 · ACA 1)</h2>
${campos(['Referencia en APA 7 y base de datos donde está indexado', 'Palabras clave', 'Pregunta u objetivo del estudio', 'Método: quiénes, cuántos, cómo midieron', 'Hallazgos principales (máximo tres)', 'Límites que reconocen los autores', 'Qué me permite afirmar sobre mi caso', 'Qué NO me permite afirmar sobre mi caso'])}

<h2>6 · Preparación de la conversación difícil (semana 6 · ACA 2)</h2>
${campos(['Con quién, cuándo y dónde (pedida con anticipación)', 'Los hechos: dos o tres, con fecha', 'El impacto de esos hechos en el trabajo, en otros o en mí', 'Mi parte en el problema', 'Qué quiero para mí, para la otra persona y para la relación', 'Mi frase de apertura (hecho + impacto + pregunta)', 'Lo que más temo que responda, y qué haré si lo dice', 'El acuerdo mínimo con el que saldría satisfecho'])}
<p><b>Bitácora (se escribe el mismo día):</b></p>
${campos(['Cómo abrí de verdad', 'Qué respondió (con sus palabras)', 'Qué me sorprendió', 'En qué quedamos y cuándo lo revisamos', 'Qué haría distinto'])}

<h2>7 · Ficha de negociación y plan 30-60-90 (semana 7 · ACA 2)</h2>
${vacia(['', 'Yo', 'La otra parte'], 0).replace('<tbody></tbody>', `<tbody>${['Posición (lo que pide)', 'Intereses (para qué lo pide)', 'MAAN: qué hace si no hay acuerdo', 'Límite (hasta dónde llega)'].map(x => `<tr><td><b>${x}</b></td><td>&nbsp;<br>&nbsp;</td><td>&nbsp;</td></tr>`).join('')}</tbody>`)}
${campos(['Dos opciones que sirven a los dos', 'Criterio objetivo que propondré (precio de mercado, política, dato, precedente)', 'Mi primera frase'])}
${vacia(['Plazo', 'Acción', 'Responsable', 'Indicador', 'Riesgo'], 0).replace('<tbody></tbody>', `<tbody>${['30 días', '30 días', '60 días', '60 días', '90 días', '90 días'].map(x => `<tr><td><b>${x}</b></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td></tr>`).join('')}</tbody>`)}

<h2>Protocolo del Seminario Alemán (semana 5)</h2>
${tabla(['Minuto', 'Qué pasa', 'Quién'], [['0 a 5', 'Presenta su diagnóstico: caso, tres tensiones, causa raíz y tensión priorizada', 'Relator'], ['5 a 8', 'Contrasta: qué evidencia falta, qué otra causa cabría, qué no le convence', 'Correlator'], ['8 a 11', 'Discusión abierta. El relator responde sin defenderse', 'Los tres'], ['11 a 12', 'Lee en voz alta los acuerdos y los desacuerdos que registró', 'Protocolante']])}
<p>Se rota tres veces para que cada quien pase por los tres papeles. El protocolo que entregas tiene: nombre del relator, tesis de su diagnóstico, dos objeciones del correlator, acuerdos, desacuerdos que quedaron abiertos y una pregunta para el relator.</p>
</article>
</main>
${foot}`;

const out = path.join(__dirname, '..', 'docs');
fs.mkdirSync(out, { recursive: true });
for (const [f, h] of [['aca1.html', aca1], ['aca2.html', aca2], ['auto-coevaluacion.html', autoco], ['plantillas.html', plantillas]]) { fs.writeFileSync(path.join(out, f), h); console.log('docs/' + f, Math.round(h.length / 1024) + ' KB'); }
