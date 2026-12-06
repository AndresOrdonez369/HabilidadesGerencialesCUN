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

<h2>El ACA en una mirada</h2>
${tabla(['Qué haces', 'Qué entregas', 'Cuánto te toma', 'Cuándo'], [[
  'Un diagnóstico de ti como directivo y de tu equipo real, con evidencia. Todavía no propones soluciones.',
  '<b>1.</b> Un PDF de máximo 8 páginas con siete secciones. <b>2.</b> Un resumen ejecutivo de una página (anexo). <b>3.</b> Un protocolo de media página del Seminario Alemán que haces con dos compañeros.',
  'Unas 18 horas repartidas en tres semanas. Lo que más tarda no es escribir: es esperar las respuestas del mini 360. Envíalo en la semana 3.',
  `Abre el ${F('ini', 3, 'largo')}. Cierra el ${F('fin', 5, 'largo')} a las 23:59.`
]])}
<div class="note key"><p><b>El resultado esperado, en una frase.</b> Al terminar tienes un documento que podrías poner sobre el escritorio de tu jefe: dice qué pasa en tu equipo con hechos y cifras, reconoce qué parte te toca a ti, y deja elegida una sola tensión para intervenir en el ACA 2.</p></div>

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
<p><b>¿Qué equipo?</b> Elige uno: el que diriges hoy, uno del que haces parte, o uno que conoces de cerca y donde tres personas aceptan darte retroalimentación. Si no tienes personal a cargo, analiza el equipo al que perteneces y tu papel en él: se dirige también hacia los lados y hacia arriba.</p>
<h3>Paso a paso: qué haces y en qué orden</h3>
<p>Sigue los pasos en orden. Cada uno deja lista una sección del informe, así que al llegar al paso 9 solo te falta armar el PDF. <b>Todo lo que necesitas está en este documento:</b> las instrucciones, los formatos y los ejemplos. No depende de lo que se alcance a ver en las sesiones.</p>
${tabla(['Paso', 'Qué haces', 'Cuándo', 'Tiempo', 'Qué te queda listo'], [
  ['1', 'Elige el equipo y escribe el <b>contexto del caso</b>. Responde el <b>autodiagnóstico</b> y empieza a registrar tu semana para la auditoría de calendario.', `Semana 3 · ${F('ini', 3, 'corto')} a ${F('fin', 3, 'corto')}`, '1 h', 'Sección 1'],
  ['2', '<b>Envía las cinco preguntas del mini 360</b> a un jefe, un par y un colaborador. Dales cinco días de plazo y ofrece hacerlo por llamada.', 'Semana 3, antes del miércoles', '30 min', 'Tres personas con fecha de respuesta'],
  ['3', 'Escribe <b>tres tensiones</b> de tu equipo, cada una con dos hechos. Después estima cuánto cuesta cada una.', 'Semana 3', '2 h', 'Sección 3'],
  ['4', 'Aplica los <b>cinco porqués</b> a una de las tres y responde cuál es tu parte.', 'Semana 3', '1 h', 'Sección 4'],
  ['5', 'Busca y elige tu <b>artículo indexado</b> en la biblioteca CUN. Léelo completo.', `Semana 4 · ${F('ini', 4, 'corto')} a ${F('fin', 4, 'corto')}`, '3 h', 'Artículo leído y subrayado'],
  ['6', 'Con las respuestas del mini 360, arma la <b>tabla de brechas</b>. Suma tu autodiagnóstico y tu auditoría de calendario.', 'Semana 4', '2 h', 'Sección 2'],
  ['7', 'Construye el <b>mapa situacional</b> de tres personas con la guía de la sección 5.', 'Semana 4', '1 h', 'Sección 5'],
  ['8', 'Escribe el <b>RAE</b> y la <b>priorización</b> de la tensión con los tres criterios.', `Semana 5 · ${F('ini', 5, 'corto')} a ${F('fin', 5, 'corto')}`, '3 h', 'Secciones 6 y 7'],
  ['9', 'Redacta el <b>resumen ejecutivo</b>, arma el PDF y pásale la lista de chequeo.', 'Semana 5', '3 h', 'Informe completo'],
  ['10', 'Reúnete con dos compañeros para el <b>Seminario Alemán</b> (en persona o por videollamada), ajusta lo que te hayan hecho ver y <b>sube a C Digital</b>.', `Semana 5, hasta el ${F('fin', 5, 'corto')}`, '2 h', 'Entrega y protocolo']
])}

<h2>Producto(s) final(es) a entregar</h2>
<p>Los productos se entregan exclusivamente en C Digital, en los formatos solicitados.</p>
<h3>Producto principal: informe de radiografía (PDF, máximo 8 páginas de contenido, sin contar portada, referencias ni anexos)</h3>
<p>El informe tiene siete secciones, en este orden y con estos títulos. Para cada una encuentras qué debe contener, cuánto ocupa y un ejemplo de cómo se ve bien hecha.</p>
<div class="note"><p><b>El caso de ejemplo es ficticio</b> y sirve solo para mostrar el nivel de detalle que se espera. Laura coordina el área de cartera de una cooperativa de ahorro: siete analistas, y le responde al gerente financiero. No copies su caso ni su redacción: el tuyo tiene otros hechos.</p></div>

<h3>Sección 1 · Contexto del caso (media página)</h3>
<p><b>Qué debe contener:</b> qué hace el equipo, cuántas personas son, a quién responde, cuál es tu papel y desde cuándo, y por qué elegiste este equipo. Nombres de personas cambiados.</p>
<p><b>Ejemplo:</b> <i>«Área de cartera de una cooperativa de ahorro y crédito (nombre reservado). Siete analistas que registran pagos, concilian y preparan el cierre mensual. Respondemos al gerente financiero. Coordino el área desde hace 14 meses; antes fui analista en ella durante cuatro años. La elegí porque el cierre mensual se ha vuelto cada vez más pesado y no tengo claro por qué.»</i></p>

<h3>Sección 2 · El espejo (una página y media)</h3>
<p><b>Qué debe contener, en este orden:</b></p>
<ol>
<li>Tu <b>autodiagnóstico</b>: los cinco puntajes de la tabla de abajo, el hecho que respalda cada uno y cuál fue tu habilidad más baja.</li>
<li>Tu <b>auditoría de calendario</b>: horas de una semana en hacer, coordinar, desarrollar personas y pensar a futuro, y una frase sobre lo que te sorprendió.</li>
<li>El <b>mini 360</b>: a quiénes preguntaste (por rol, no por nombre), cómo y cuándo.</li>
<li>La <b>tabla de brechas</b>, de mínimo tres filas, con al menos una fortaleza confirmada y dos brechas.</li>
<li>Un párrafo de cierre: qué conducta concreta vas a cambiar.</li>
</ol>
<p><b>Cómo hacer el autodiagnóstico (15 minutos).</b> Califícate de 1 (casi nunca) a 5 (casi siempre) en cada habilidad y escribe al lado un hecho del último mes que respalde la nota. Sin hecho, la nota no cuenta.</p>
${tabla(['Habilidad', 'Pregunta para calificarte'], [
  ['Dirigir en vez de hacer', 'Cuando hay presión, ¿logro que el equipo resuelva, en lugar de resolver yo?'],
  ['Inteligencia emocional', '¿Noto lo que siento antes de reaccionar, y mi equipo puede traerme malas noticias sin miedo?'],
  ['Creatividad', 'Ante un problema que se repite, ¿busco con el equipo más de una salida antes de decidir?'],
  ['Liderazgo y trabajo en equipo', '¿Cada persona sabe qué espero de ella, y ajusto mi forma de dirigir según quién es y qué tarea tiene?'],
  ['Manejo de conflictos', '¿Tengo a tiempo las conversaciones incómodas, o las aplazo hasta que estallan?']
])}
<p><b>Cómo hacer la auditoría de calendario (30 minutos).</b> Toma tu agenda de una semana laboral completa (la pasada, o la que empieza hoy). Clasifica cada bloque en una de cuatro categorías y suma las horas: <b>hacer</b> (trabajo técnico que ejecutas tú), <b>coordinar</b> (reuniones, seguimiento, reportes), <b>desarrollar personas</b> (retroalimentación, enseñar, delegar con acompañamiento) y <b>pensar a futuro</b> (planear, mejorar procesos). Reporta las cuatro cifras y el porcentaje de cada una.</p>
<p><b>Ejemplo de la tabla de brechas:</b></p>
${tabla(['Tema', 'Lo que yo creía', 'Lo que me dijeron', 'Qué hago con eso'], [
  ['Disponibilidad', 'Soy accesible: mi puerta siempre está abierta.', 'Colaborador: «En semana de cierre preferimos no preguntarte, respondes cortante».', 'En semana de cierre abro quince minutos diarios de dudas a las 8:00, antes de que empiece la presión.'],
  ['Errores', 'Corrijo los errores con firmeza y eso sube el estándar.', 'Par: «Después de lo de octubre, tu gente te cuenta menos cosas».', 'No vuelvo a corregir a nadie delante del grupo. Es la brecha que más me costó oír.'],
  ['Conocimiento técnico (fortaleza confirmada)', 'Conozco el proceso mejor que nadie.', 'Jefe: «Cuando hay una duda de norma, todos confiamos en tu criterio».', 'La conservo, pero dejo de usarla para resolver yo lo que el equipo puede resolver.']
])}

<h3>Sección 3 · El mapa de tensiones (una página y media)</h3>
<p><b>Qué debe contener:</b> tres tensiones humanas del equipo (de comunicación, liderazgo, confianza, carga, roles o conflicto). Cada una se escribe con el mismo formato de cinco renglones:</p>
<ol>
<li><b>La tensión</b>, en una frase y sin adjetivos.</li>
<li><b>Hecho 1</b> y <b>hecho 2</b>, con fecha aproximada. Un hecho es lo que una cámara habría grabado.</li>
<li><b>A quién afecta</b>: las partes interesadas, dentro y fuera del equipo.</li>
<li><b>Cuánto cuesta</b>: horas, dinero, reprocesos, rotación o clientes. Si no puedes estimarlo, di qué dato te falta.</li>
<li><b>Mi interpretación</b>, marcada como interpretación.</li>
</ol>
<p><b>Ejemplo de una tensión:</b></p>
${tabla(['Renglón', 'Caso de Laura'], [
  ['Tensión', 'Los errores de registro se descubren en el cierre y no antes.'],
  ['Hechos', 'En octubre y en noviembre el cierre se reabrió dos veces por errores detectados el último día. En la revisión de noviembre, tres de los siete analistas dijeron que ya conocían el error y no lo habían reportado.'],
  ['A quién afecta', 'A los analistas (trabajan hasta tarde tres noches), al gerente financiero (entrega tarde a la junta) y a los asociados cuyos saldos quedan mal un día.'],
  ['Cuánto cuesta', 'Unas 22 horas extra del equipo por cierre y un día de retraso en el informe a la junta.'],
  ['Mi interpretación', 'Creo que reportar un error se volvió riesgoso en mi área. Es una hipótesis: todavía no la he verificado con ellos.']
])}
<p><b>No sirve así:</b> «En el equipo falta compromiso y la comunicación es deficiente». No tiene hechos, no se sabe a quién afecta y no se puede intervenir.</p>

<h3>Sección 4 · Causa raíz y mi parte (una página)</h3>
<p><b>Qué debe contener:</b> los cinco porqués sobre una de las tres tensiones, escritos como cadena, y la respuesta a la pregunta «¿qué hago o dejo de hacer yo que ayuda a sostenerla?».</p>
<p><b>Ejemplo:</b></p>
<ol>
<li>¿Por qué los errores se descubren en el cierre? Porque nadie los reporta antes.</li>
<li>¿Por qué nadie los reporta? Porque reportar se vive como admitir una culpa.</li>
<li>¿Por qué se vive así? Porque la última persona que reportó un error recibió un llamado de atención delante de todos.</li>
<li>¿Por qué pasó eso? Porque no hay un acuerdo sobre cómo se reporta un error ni sobre qué pasa después.</li>
<li>¿Por qué no hay acuerdo? Porque nunca lo conversamos: yo di por hecho que avisar era obvio.</li>
</ol>
<p><i>Mi parte: ese llamado de atención lo hice yo, en la reunión de octubre. Desde ese día no he recibido un solo reporte anticipado.</i></p>
<p><b>No sirve así:</b> una cadena que termina en «porque Camilo es descuidado». Si el último porqué es una persona, falta al menos uno más.</p>

<h3>Sección 5 · Mapa situacional (media página)</h3>
<p><b>Qué debe contener:</b> una tabla con tres personas clave y, debajo, dos o tres líneas sobre dónde estás usando el estilo equivocado.</p>
${tabla(['Persona', 'Tarea concreta', 'Competencia', 'Compromiso', 'Estilo que uso hoy', 'Estilo que necesita'], [
  ['Camilo', 'Conciliación bancaria', 'Alta', 'Variable desde octubre', 'Dirigir: le reviso todo', 'Apoyar: escuchar y devolverle la decisión'],
  ['Marcela', 'Registro de pagos en el sistema nuevo', 'Baja', 'Alto', 'Delegar: la dejo sola', 'Dirigir: instrucciones y seguimiento cercano'],
  ['Óscar', 'Informe de mora', 'Alta', 'Alto', 'Entrenar: le explico lo que ya sabe', 'Delegar: acordar resultado y fecha']
])}

<h3>Sección 6 · RAE (una página)</h3>
<p><b>Qué debe contener:</b> un RAE (resumen analítico de estudio) con estas ocho casillas: referencia en APA 7 y base de datos donde está indexado; palabras clave; pregunta u objetivo del estudio; método (quiénes, cuántos, cómo midieron); hallazgos principales (máximo tres); límites que reconocen los autores; qué me permite afirmar sobre mi caso; qué no me permite afirmar. Se hace sobre un artículo de revista indexada (Scopus, Web of Science, SciELO o Redalyc; de 2015 en adelante) que tenga que ver con tu tensión principal. Las dos últimas casillas son las que más pesan: qué te permite afirmar el artículo sobre tu caso y qué no.</p>
<p><b>Cómo encontrarlo:</b> entra a la biblioteca virtual de la CUN, busca en Scopus o SciELO con dos o tres palabras de tu tensión («reporte de errores», «seguridad psicológica», «liderazgo y rotación», «conflicto en equipos») y filtra por artículos de 2015 en adelante. También sirven estos, que están en la bibliografía de la asignatura: Giraud et al. (2023), Megheirkouni et al. (2018), Leyva et al. (2017), Ramírez et al. (2019).</p>
<p><b>Ejemplo de las dos casillas finales:</b> <i>«Me permite afirmar que en otros equipos la disposición a reportar errores depende de cómo reacciona el jefe inmediato, lo que hace razonable mi hipótesis. No me permite afirmar que esa sea la causa en mi área: el estudio es de otro sector y de otro país, y yo todavía no le he preguntado a mi equipo.»</i></p>

<h3>Sección 7 · Tensión priorizada (media página)</h3>
<p><b>Qué debe contener:</b> una tabla que califique las tres tensiones de 1 a 5 en tres criterios, y un párrafo que diga cuál eliges y por qué. No siempre gana la del total más alto: si eliges otra, explícalo.</p>
${tabla(['Tensión', 'Impacto en resultados', 'Influencia que tengo', 'Urgencia', 'Total'], [
  ['Los errores se descubren en el cierre', '5', '5', '4', '14'],
  ['Dos analistas concentran todo el conocimiento del sistema', '4', '3', '3', '10'],
  ['Las prioridades cambian desde la gerencia sin aviso', '4', '2', '3', '9']
])}
<p><i>«Elijo la primera: es la que más horas cuesta, depende casi por completo de mí y la puedo empezar a mover el lunes. La tercera me pesa más en el ánimo, pero mi influencia sobre ella es baja.»</i></p>

<h3>Anexo obligatorio: resumen ejecutivo de una página</h3>
<p>Dirigido a tu jefe inmediato o a tu junta, escrito para que lo lea en dos minutos: qué encontraste, con qué evidencia, qué recomiendas mirar primero y qué necesitas de esa persona. No tienes que enviarlo, pero debe poderse enviar.</p>
<p><b>Estructura sugerida, cuatro párrafos cortos:</b> (1) qué revisé y cómo; (2) qué encontré, con una cifra; (3) qué recomiendo mirar primero y por qué; (4) qué necesito de ti. <b>Ejemplo del último párrafo:</b> <i>«Para probar un cambio en la forma de reportar errores necesito tu respaldo en dos cosas: que durante dos meses los errores reportados a tiempo no cuenten en la evaluación individual, y quince minutos en el comité de febrero para mostrarte el resultado.»</i></p>

<h3>Producto complementario: Seminario Alemán (lo organizas con dos compañeros, antes del cierre)</h3>
<p>Arma un grupo de tres con compañeros de la especialización y reúnanse una vez, en persona o por videollamada, unos 45 minutos. Ustedes eligen el día, siempre que sea antes del cierre. Cada quien rota por tres papeles: <b>relator</b> (presenta su diagnóstico en cinco minutos), <b>correlator</b> (lo contrasta: qué evidencia falta, qué otra causa cabría) y <b>protocolante</b> (registra acuerdos y desacuerdos). Cada ronda dura doce minutos: cinco de presentación, tres de contraste, tres de discusión y uno para leer los acuerdos. Subes a C Digital el protocolo de media página que escribiste cuando fuiste protocolante: nombre del relator, tesis de su diagnóstico, dos objeciones del correlator, acuerdos, desacuerdos abiertos y una pregunta para el relator. Si no logras armar grupo, escríbele al docente antes de la semana 5.</p>

<h2>Cómo se ve una entrega bien hecha</h2>
<p>Tu PDF debe tener exactamente estas partes, en este orden:</p>
${tabla(['Parte', 'Contenido', 'Extensión'], [
  ['Portada', 'Título, tu nombre, asignatura, docente, fecha. Una línea: «Los nombres de personas fueron cambiados».', '1 página (no cuenta)'],
  ['1 a 7', 'Las siete secciones, con esos títulos y en ese orden.', 'Máximo 8 páginas'],
  ['Referencias', 'El artículo del RAE y cualquier otra fuente, en APA 7.', 'No cuenta'],
  ['Anexo A', 'Resumen ejecutivo de una página.', '1 página'],
  ['Anexo B', 'Las respuestas del mini 360, transcritas o resumidas por rol, sin nombres.', 'Libre'],
  ['Línea final', 'Declaración de uso de inteligencia artificial.', '1 línea']
])}
<p>Antes de subirlo, pásale estas cuatro pruebas. Si falla alguna, todavía no está listo:</p>
<ul>
<li><b>La prueba de la cámara.</b> Subraya todos los adjetivos sobre personas («desmotivado», «conflictiva», «irresponsable»). Cada uno debe poder reemplazarse por un hecho con fecha.</li>
<li><b>La prueba del espejo.</b> En algún lugar del documento hay una frase que empieza por «yo» y describe algo que haces y que sostiene el problema.</li>
<li><b>La prueba del extraño.</b> Alguien que no conoce tu empresa lee la sección 3 y puede explicar las tres tensiones con sus palabras.</li>
<li><b>La prueba del jefe.</b> Podrías enviar el resumen ejecutivo mañana, tal como está, sin pena y sin riesgo.</li>
</ul>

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

<h2>Preguntas frecuentes</h2>
<ul>
<li><b>No tengo personal a cargo.</b> Analiza el equipo al que perteneces. El mini 360 se hace con tu jefe y dos pares, y el mapa situacional lo construyes sobre tres compañeros con quienes coordinas trabajo.</li>
<li><b>Alguien no respondió el mini 360.</b> Insiste una vez y ofrece una llamada de diez minutos. Si no responde, busca otra persona del mismo rol. Si al final solo tienes dos fuentes, dilo en el informe y explica qué crees que significa ese silencio.</li>
<li><b>Me da temor preguntarle a mi jefe.</b> Es normal. Dile que es para un trabajo de posgrado y pide solo las preguntas 1 y 4. Con el par y el colaborador haz las cinco.</li>
<li><b>Mi empresa es muy pequeña o es familiar.</b> Sirve igual. Un equipo de tres personas tiene tensiones tan reales como uno de treinta.</li>
<li><b>No sé cuánto cuesta una tensión.</b> Empieza por horas: cuántas personas, cuántas horas, cuántas veces al mes. Una estimación con el cálculo a la vista vale más que ninguna cifra.</li>
<li><b>¿Puedo proponer soluciones?</b> No en este ACA. Si se te ocurren, anótalas aparte: son materia prima del ACA 2.</li>
<li><b>¿Puedo trabajar sobre el mismo equipo que un compañero de la especialización?</b> Sí, pero cada informe es individual: el espejo y el mini 360 son de cada quien.</li>
</ul>

${ia}

<h2>Formato de entrega</h2>
<ul>
<li>Un PDF con nombre <code>ACA1_Apellido_Nombre.pdf</code>, letra de 11 o 12 puntos, tablas legibles.</li>
<li>El resumen ejecutivo va como anexo en el mismo PDF. El protocolo del Seminario Alemán se sube aparte (<code>ACA1_Protocolo_Apellido.pdf</code>).</li>
<li>Referencias y citas en APA 7.</li>
</ul>
${lista([
  'El contexto del caso describe el equipo sin nombres reales de personas.',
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

<h2>El ACA en una mirada</h2>
${tabla(['Qué haces', 'Qué entregas', 'Cuánto te toma', 'Cuándo'], [[
  'Intervienes la tensión que priorizaste en el ACA 1: decides qué hacer, tienes una conversación difícil real, armas un plan y ejecutas la primera acción.',
  '<b>1.</b> Un PDF de máximo 8 páginas con ocho secciones y sus anexos. <b>2.</b> El acta de tu junta de pares. <b>3.</b> Un pitch en video de cinco minutos (el enlace va en la portada) y un mentefacto de una página (anexo).',
  'Unas 20 horas en dos semanas. Lo que no se puede dejar para el final es la conversación: agéndala en la semana 6.',
  `Abre el ${F('ini', 6, 'largo')}. Cierra el ${F('fin', 7, 'largo')} a las 23:59. El video del pitch se entrega en esa misma fecha.`
]])}
<div class="note key"><p><b>El resultado esperado, en una frase.</b> Al terminar puedes mostrar tres cosas que antes no existían: una conversación que venías aplazando y ya ocurrió, un plan con indicadores donde tú cambias primero, y una evidencia de que la primera acción ya se hizo.</p></div>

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
<p>Pasas de consultor a <b>directivo que interviene</b>. El trabajo es individual y sobre tu propio caso, pero no lo haces solo: al abrir el ACA armas con dos compañeros una <b>junta de pares</b> de tres personas (pueden ser los mismos del Seminario Alemán). Ustedes acuerdan cuándo reunirse, en persona o por videollamada. Tu junta te asesora dos veces, ensaya contigo la conversación y ve tu pitch en video. Tú haces lo mismo por ellos, y al final se coevalúan.</p>
<p><b>Regla de oro:</b> la intervención empieza por una conducta tuya. Un plan donde todos cambian menos quien lo escribe no es una intervención, es una lista de quejas.</p>
<h3>Paso a paso: qué haces y en qué orden</h3>
<p>Sigue los pasos en orden. Los pasos 4 y 5 son los que no admiten atraso. <b>Todo lo que necesitas está en este documento:</b> las instrucciones, los formatos y los ejemplos. No depende de lo que se alcance a ver en las sesiones.</p>
${tabla(['Paso', 'Qué haces', 'Cuándo', 'Tiempo', 'Qué te queda listo'], [
  ['1', 'Toma la tensión priorizada del ACA 1 y mide tu <b>línea base</b>: un número de hoy.', `Semana 6 · ${F('ini', 6, 'corto')} a ${F('fin', 6, 'corto')}`, '1 h', 'Sección 1'],
  ['2', 'Escribe el <b>objetivo</b> en una frase medible.', 'Semana 6', '30 min', 'Sección 2'],
  ['3', 'Genera al menos cuatro <b>alternativas</b>, desarrolla dos, elige con la matriz y haz el <b>premortem</b>.', 'Semana 6', '3 h', 'Sección 3'],
  ['4', 'Llena la <b>ficha de preparación</b> (sección 4) y <b>ensaya</b> la conversación en la primera reunión de tu junta de pares. <b>Pide la cita</b> ese mismo día.', 'Semana 6', '2 h', 'Ficha lista y cita agendada'],
  ['5', '<b>Ten la conversación real</b> y escribe la bitácora el mismo día.', 'Final de la semana 6 o comienzo de la 7', '2 h', 'Sección 4'],
  ['6', 'Cuéntale a tu junta cómo te fue (un mensaje o una llamada corta) y anota lo que te recomiendan.', 'Apenas tengas la conversación', '30 min', 'Media acta'],
  ['7', 'Arma la <b>ficha de negociación</b> con la guía de la sección 5 y pruébala en voz alta con alguien de tu junta, que hace de la otra parte.', `Semana 7 · ${F('ini', 7, 'corto')} a ${F('fin', 7, 'corto')}`, '2 h', 'Sección 5'],
  ['8', 'Escribe el <b>plan 30-60-90</b> y <b>ejecuta la primera acción</b>. Guarda la evidencia y vuelve a medir.', 'Semana 7', '4 h', 'Secciones 6 y 7'],
  ['9', 'Segunda <b>reunión de la junta</b>: revisan los planes y cierran el acta.', 'Semana 7', '1 h', 'Acta completa'],
  ['10', 'Escribe la <b>reflexión</b>, haz el <b>mentefacto</b>, ensaya con reloj y <b>graba el pitch</b>. Arma el PDF con el enlace del video y pásale la lista de chequeo.', 'Semana 7', '4 h', 'Sección 8, video y PDF'],
  ['11', '<b>Sube a C Digital</b> y comparte el enlace del video con tu junta de pares.', `Hasta el ${F('fin', 7, 'corto')}`, '15 min', 'Entrega']
])}

<h2>Producto(s) final(es) a entregar</h2>
<p>Los productos se entregan exclusivamente en C Digital, en los formatos solicitados.</p>
<h3>Producto principal: informe de intervención (PDF, máximo 8 páginas de contenido, sin contar portada, referencias ni anexos)</h3>
<p>El informe tiene ocho secciones, en este orden y con estos títulos. Para cada una encuentras qué debe contener, cuánto ocupa y un ejemplo.</p>
<div class="note"><p><b>El caso de ejemplo continúa el del ACA 1 y es ficticio.</b> Laura coordina cartera en una cooperativa; su tensión priorizada fue «los errores de registro se descubren en el cierre y no antes». Muestra el nivel de detalle esperado: no copies el caso ni la redacción.</p></div>

<h3>Sección 1 · Punto de partida (media página)</h3>
<p><b>Qué debe contener:</b> la tensión priorizada en tres líneas (resumida del ACA 1, sin repetirlo) y una <b>línea base</b>: un número de hoy, de dónde lo sacaste y de qué periodo es.</p>
<p><b>Ejemplo:</b> <i>«En los cierres de octubre y noviembre hubo dos reaperturas por mes y un promedio de 22 horas extra del equipo. Fuente: registro de novedades del área y planilla de horas. Reportes anticipados de error en esos dos meses: cero.»</i></p>
<p><b>Si no tienes registros:</b> cuenta hacia atrás lo que recuerdes del último mes y empieza a contar desde hoy. Una línea base de una semana es mejor que ninguna.</p>

<h3>Sección 2 · Objetivo de la intervención (tres líneas)</h3>
<p><b>Qué debe contener:</b> una sola frase con cuatro piezas: de cuánto, a cuánto, para cuándo y medido cómo.</p>
${tabla(['No sirve', 'Sí sirve'], [
  ['«Mejorar la comunicación y el compromiso del equipo.»', '«Pasar de 2 reaperturas del cierre a 0, y de 22 a 8 horas extra por cierre, en el segundo cierre después de iniciar (día 60), medido en el registro de novedades.»'],
  ['«Lograr que la gente reporte los errores.»', '«Pasar de 0 a por lo menos 5 errores reportados antes del día 25 de cada mes, desde el primer cierre (día 30).»']
])}

<h3>Sección 3 · Alternativas y elección (una página y media)</h3>
<p><b>Qué debe contener, en este orden:</b></p>
<ol>
<li>La <b>lista de ideas</b> (mínimo cuatro) y con qué técnica las generaste. Sirven SCAMPER (preguntarte qué puedes sustituir, combinar, adaptar, modificar, usar de otro modo, eliminar o reordenar) o los seis sombreros (mirar el problema por turnos desde los datos, las emociones, los riesgos, los beneficios, las ideas nuevas y el proceso).</li>
<li><b>Dos alternativas desarrolladas</b>, un párrafo cada una: qué es, qué exige de ti, qué exige del equipo.</li>
<li>La <b>matriz de decisión</b> con tres o cuatro criterios ponderados.</li>
<li>El <b>premortem</b>: tres causas probables de fracaso y qué harás para prevenir cada una.</li>
</ol>
<p><b>Ejemplo de matriz</b> (calificación de 1 a 5, multiplicada por el peso):</p>
${tabla(['Criterio', 'Peso', 'A · Tablero diario de errores, sin nombres', 'B · Revisión cruzada en parejas el día 20'], [
  ['Ataca la causa raíz (miedo a reportar)', '40 %', '5', '2'],
  ['Depende de mí', '25 %', '5', '3'],
  ['Esfuerzo para el equipo (5 = poco)', '20 %', '4', '2'],
  ['Rapidez para ver resultados', '15 %', '4', '3'],
  ['<b>Total ponderado</b>', '', '<b>4,65</b>', '<b>2,40</b>']
])}
<p><b>Ejemplo de una fila del premortem:</b> <i>«Causa: el tablero se usa dos semanas y se abandona. Prevención: durante el primer mes lo reviso yo cada día a las 8:00 delante del equipo y agradezco en voz alta cada reporte.»</i></p>

<h3>Sección 4 · La conversación (dos páginas)</h3>
<p><b>Con quién:</b> con la persona de quien más depende que la tensión cambie. Puede ser un colaborador, un par o tu jefe. Se pide con anticipación («quiero hablar contigo de X, ¿tienes veinte minutos mañana?») y se hace en privado.</p>
<p><b>Qué debe contener, en este orden:</b></p>
<ol>
<li>La <b>ficha de preparación</b> completa, con estas ocho casillas: con quién, cuándo y dónde; los hechos (dos o tres, con fecha); el impacto de esos hechos; mi parte en el problema; qué quiero para mí, para la otra persona y para la relación; mi frase de apertura; lo que más temo que responda y qué haré si lo dice; el acuerdo mínimo con el que saldría satisfecho.</li>
<li>La <b>bitácora</b>, escrita el mismo día: cómo abriste de verdad, qué respondió la otra persona con sus palabras, qué te sorprendió, en qué quedaron y cuándo lo revisan.</li>
<li><b>Qué harías distinto</b>, en cinco o seis líneas.</li>
</ol>
<p><b>Ejemplo de frase de apertura</b> (hecho, impacto, mi parte, pregunta): <i>«Camilo, en la reunión de octubre te llamé la atención delante de todos por el error de la conciliación. Desde entonces nadie ha vuelto a avisar un error antes del cierre, y llevamos dos meses reabriéndolo. Creo que yo tuve que ver con eso. Quiero entender cómo lo viviste tú.»</i></p>
<p><b>Ejemplo de bitácora:</b> <i>«Respondió: "Pues sí, ese día decidí que no volvía a avisar nada". Me sorprendió que dos compañeros le dijeron que había hecho bien en callar: el problema no es solo con él. Quedamos en que yo lo digo en la reunión del lunes y él propone cómo debería ser el tablero. Lo revisamos el viernes. Distinto: hablé demasiado al principio; debí callarme después de la pregunta.»</i></p>
<p><b>No sirve así:</b> «Hablé con Camilo, le expliqué la situación y entendió». No aparece su voz, no hay sorpresa y no hay acuerdo.</p>

<h3>Sección 5 · Ficha de negociación (una página)</h3>
<p><b>Qué debe contener:</b> un punto de tu intervención que dependa de otra parte (recursos, plazos, cargas, prioridades), con la ficha completa: posición (lo que pide) e intereses (para qué lo pide) de cada parte, tu MAAN y el suyo (la mejor alternativa a un acuerdo negociado: qué hace cada quien si no hay acuerdo), dos opciones de beneficio mutuo, el criterio objetivo que vas a proponer y tu primera frase. No es obligatorio haber negociado ya; sí es obligatorio que la ficha sea sobre algo real de tu plan.</p>
${tabla(['', 'Laura', 'El gerente financiero'], [
  ['Posición', 'Que los errores reportados a tiempo no cuenten en la evaluación individual.', 'Que los errores sigan contando: «si no, nadie se cuida».'],
  ['Intereses', 'Que la gente avise temprano y bajar las horas extra.', 'Llevar a la junta un informe que no haya que corregir, y no perder control de la calidad.'],
  ['MAAN', 'Hacer el tablero sin tocar la evaluación, sabiendo que funcionará menos.', 'Seguir igual, con reaperturas y un día de retraso.'],
  ['Opciones', 'Piloto de dos meses solo en cartera · contar solo los errores no reportados.', ''],
  ['Criterio objetivo', 'Número de reaperturas y fecha de entrega del informe, antes y después del piloto.', '']
])}

<h3>Sección 6 · Plan 30-60-90 (una página)</h3>
<p><b>Qué debe contener:</b> de cinco a ocho acciones en una tabla. Al menos dos son conductas tuyas, y cada una tiene responsable, fecha, indicador y riesgo.</p>
${tabla(['Plazo', 'Acción', 'Responsable', 'Indicador', 'Riesgo'], [
  ['Día 1 a 30', 'Reconozco en la reunión del lunes que el llamado de atención de octubre fue un error mío (conducta propia).', 'Laura', 'Hecho o no hecho, con fecha', 'Que suene a discurso: lo digo en dos minutos y paso al tablero.'],
  ['Día 1 a 30', 'Tablero diario de errores, sin nombres, revisado a las 8:00.', 'Camilo lo diseña, Laura lo sostiene', 'Errores reportados antes del día 25', 'Que se abandone en la segunda semana.'],
  ['Día 31 a 60', 'Acordar con el gerente el piloto de evaluación.', 'Laura', 'Acuerdo escrito', 'Que no acepte: uso mi MAAN.'],
  ['Día 61 a 90', 'Revisión posterior a la acción con el equipo y decisión de mantener o ajustar.', 'Todo el equipo', 'Reaperturas y horas extra frente a la línea base', 'Que el resultado no sea concluyente.']
])}

<h3>Sección 7 · Primera acción y evidencia (una página)</h3>
<p><b>Qué debe contener:</b> qué hiciste ya, cuándo, una evidencia anonimizada y la primera lectura del indicador comparada con la línea base.</p>
<p><b>Qué cuenta como evidencia:</b> el acta o el mensaje donde quedó el acuerdo, una foto del tablero o del formato en uso, un correo tuyo (sin nombres), una captura del registro donde se ve el número. <b>Qué no cuenta:</b> «el equipo quedó muy motivado», una foto del grupo sonriendo o una promesa de hacerlo la otra semana.</p>
<p><b>Ejemplo:</b> <i>«El lunes dije lo de octubre en la reunión y estrenamos el tablero (foto en el Anexo C). En la primera semana se reportaron cuatro errores antes del día 25; en los dos meses anteriores, cero. Las horas extra todavía no se pueden leer: el cierre es la próxima semana.»</i></p>

<h3>Sección 8 · Reflexión (media página)</h3>
<p><b>Qué debe contener:</b> respuestas directas a tres preguntas: qué habilidad gerencial usaste mejor y en qué momento exacto, cuál te sigue costando, y qué vas a hacer en los próximos 90 días con alguien que te pida cuentas.</p>

<h3>Productos complementarios</h3>
<ul>
<li><b>Acta de la junta de pares (una página, una por junta).</b> Fecha de las dos asesorías, qué recomendó la junta a cada integrante y qué decidió hacer cada uno con esa recomendación.</li>
<li><b>Pitch en video (cinco minutos).</b> Te grabas presentando tu intervención como si hablaras ante una junta directiva: la tensión, la intervención, la evidencia y lo que harías distinto. Se te debe ver y oír; puedes apoyarte en máximo seis diapositivas o una sola página. Una sola toma, sin edición: sirve el celular o una grabación de Teams, Meet o Zoom. Súbelo a OneDrive, Drive o YouTube como no listado, con permiso para que lo vea cualquiera que tenga el enlace, y pega el enlace en la portada del PDF. Compártelo también con tu junta de pares: lo ven para la coevaluación. Si pasa de cinco minutos y medio, se califica solo hasta ahí.</li>
<li><b>Mentefacto del curso (una página).</b> Ubica «habilidades gerenciales» con su concepto superior, sus diferencias con conceptos cercanos, sus características y sus clases, usando tu caso como ejemplo. Lo haces por tu cuenta y va como Anexo D del PDF. Es un esquema de una página con «habilidades gerenciales» en el centro: arriba, la categoría a la que pertenece; a un lado, lo que la caracteriza; al otro, aquello con lo que se suele confundir y no es; abajo, sus tipos.</li>
</ul>

<h2>Cómo se ve una entrega bien hecha</h2>
<p>Tu PDF debe tener exactamente estas partes, en este orden:</p>
${tabla(['Parte', 'Contenido', 'Extensión'], [
  ['Portada', 'Título, tu nombre, los nombres de tu junta de pares, asignatura, docente, fecha y el <b>enlace al video del pitch</b>.', '1 página (no cuenta)'],
  ['1 a 8', 'Las ocho secciones, con esos títulos y en ese orden.', 'Máximo 8 páginas'],
  ['Referencias', 'En APA 7, si citaste fuentes.', 'No cuenta'],
  ['Anexo A', 'Ficha de preparación de la conversación.', '1 página'],
  ['Anexo B', 'Ficha de negociación, si no cupo en la sección 5.', '1 página'],
  ['Anexo C', 'Evidencia de la primera acción, anonimizada.', 'Libre'],
  ['Anexo D', 'Mentefacto.', '1 página'],
  ['Línea final', 'Declaración de uso de inteligencia artificial.', '1 línea']
])}
<p>Antes de subirlo, pásale estas cuatro pruebas:</p>
<ul>
<li><b>La prueba del número.</b> Hay un número antes (línea base), un número meta (objetivo) y un número después (primera lectura), los tres del mismo indicador.</li>
<li><b>La prueba de la otra voz.</b> En la bitácora hay al menos una frase textual de la otra persona y algo que no esperabas oír.</li>
<li><b>La prueba del «yo».</b> Al menos dos acciones del plan empiezan por algo que tú vas a hacer distinto.</li>
<li><b>La prueba del lunes.</b> La primera acción ya ocurrió: tiene fecha en pasado y una evidencia.</li>
</ul>
<h3>Qué se espera del pitch en video</h3>
${tabla(['Minuto', 'Qué dices', 'Ejemplo'], [
  ['0 a 1', 'La tensión, con un hecho y la línea base.', '«En mi área llevábamos dos meses reabriendo el cierre: 22 horas extra cada vez.»'],
  ['1 a 2:30', 'Qué decidiste hacer, por qué eso y no lo otro, y qué cambió en ti.', '«Descarté la revisión cruzada porque no tocaba la causa. La causa era yo.»'],
  ['2:30 a 4', 'La conversación, la primera acción y qué dice el indicador hoy.', '«Cuatro errores reportados en una semana. Antes, cero.»'],
  ['4 a 5', 'Qué harías distinto y qué le pides a la junta.', '«Habría hablado con Camilo en octubre. Les pido respaldo para el piloto de dos meses.»']
])}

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

<h2>Preguntas frecuentes</h2>
<ul>
<li><b>¿Con quién tengo la conversación si no tengo personal a cargo?</b> Con un par o con tu jefe. Las conversaciones difíciles hacia arriba y hacia los lados cuentan igual, y suelen costar más.</li>
<li><b>¿Y si la conversación sale mal?</b> Se reporta tal cual. La rúbrica evalúa la preparación, la honestidad de la bitácora y lo que aprendiste, no que haya salido bien.</li>
<li><b>¿Tengo que contarle a la otra persona que es para un trabajo?</b> No hace falta, y no puedes grabarla sin su consentimiento. En el informe va con nombre cambiado.</li>
<li><b>Mi indicador no se movió.</b> En una semana es lo normal. Dilo, explica qué esperabas a esta altura y qué señal temprana vas a mirar. Maquillar el dato baja la nota; reportarlo con honestidad, no.</li>
<li><b>La primera acción me parece muy pequeña.</b> Mejor: una acción pequeña hecha vale más que una grande anunciada. Una reunión de quince minutos donde reconoces algo y acuerdan una regla es una primera acción válida.</li>
<li><b>¿La ficha de negociación tiene que ser sobre una negociación ya hecha?</b> No. Tiene que ser sobre algo real que tu plan necesita de otra parte. Si ya la tuviste, agrega tres líneas con lo que pasó.</li>
<li><b>¿Qué hace exactamente la junta de pares?</b> Dos reuniones de una hora (pueden ser virtuales). En la primera ensayan y revisan las conversaciones; en la segunda revisan los planes. El acta dice qué se le recomendó a cada quien y qué decidió hacer con eso.</li>
<li><b>Cambié de trabajo o de equipo después del ACA 1.</b> Escríbele al docente antes de empezar: se ajusta el caso, no se pierde el trabajo.</li>
</ul>

${ia}

<h2>Formato de entrega</h2>
<ul>
<li>Un PDF con nombre <code>ACA2_Apellido_Nombre.pdf</code>, letra de 11 o 12 puntos. Las fichas, la evidencia y el mentefacto van como anexos en el mismo archivo. El enlace al video del pitch va en la portada: ábrelo en una ventana privada para comprobar que se ve sin iniciar sesión.</li>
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
  'El video del pitch dura cinco minutos o menos y el enlace abre sin iniciar sesión.',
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
  'Pitch en video dentro del tiempo, que abre con el hallazgo y la petición y sustenta cada afirmación con evidencia; mentefacto correcto y aplicado al caso; el acta muestra que asesoró a sus pares con criterio y usó lo que le recomendaron.',
  'Pitch claro y en tiempo; mentefacto completo; participación cumplida en la junta.',
  'Pitch que excede el tiempo o describe sin sustentar; mentefacto incompleto; participación mínima en la junta.',
  'Pitch leído o sin estructura; sin mentefacto o sin acta.',
  'No entrega el video del pitch o el enlace no abre.'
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
  ['Se abre', F('ini', 6, 'largo'), 'Se cierra', F('fin', 7, 'largo') + '']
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
<header class="mast" id="mast" data-meta="Formatos de trabajo del curso" data-h1="Plantillas" data-q="Los siete formatos de los dos ACA, listos para llenar. Imprímelos o cópialos a tu documento."></header>
<main class="wrap">
${tools('Plantillas.pdf', '<a class="btn alt" href="aca1.html">ACA 1</a><a class="btn alt" href="aca2.html">ACA 2</a>')}
<article class="doc">
<h1>Plantillas del curso</h1>
${cun}

<h2>1 · Contexto del caso (ACA 1)</h2>
${campos(['El equipo: qué hace, cuántas personas, a quién responde', 'Mi papel en él y desde cuándo', 'Un hecho reciente que me incomodó (lo que una cámara habría grabado)', 'Qué interpreté yo de ese hecho', 'Tres personas a quienes pediré retroalimentación (jefe, par, colaborador)'])}

<h2>2 · Mini 360 y tabla de brechas (ACA 1)</h2>
<p>Las cinco preguntas están en la consigna del ACA 1. Registra aquí lo que encontraste.</p>
${vacia(['Tema', 'Lo que yo creía', 'Lo que me dijeron (cita corta y quién: jefe, par, colaborador)', 'Qué hago con eso'], 4)}

<h2>3 · Mapa de tensiones y cinco porqués (ACA 1)</h2>
${vacia(['Tensión (sin adjetivos)', 'Hecho 1', 'Hecho 2', 'A quién afecta', 'Cuánto cuesta'], 3)}
${campos(['Tensión elegida', '¿Por qué pasa? (1)', '¿Y eso por qué? (2)', '¿Y eso por qué? (3)', '¿Y eso por qué? (4)', '¿Y eso por qué? (5) Causa raíz', 'Mi parte: qué hago o dejo de hacer que la sostiene'])}

<h2>4 · Mapa situacional (ACA 1)</h2>
${vacia(['Persona (nombre cambiado)', 'Tarea concreta', 'Competencia en esa tarea (baja, media, alta)', 'Compromiso (bajo, variable, alto)', 'Estilo que uso hoy', 'Estilo que necesita'], 3)}

<h2>5 · RAE: Resumen Analítico de Estudio (ACA 1)</h2>
${campos(['Referencia en APA 7 y base de datos donde está indexado', 'Palabras clave', 'Pregunta u objetivo del estudio', 'Método: quiénes, cuántos, cómo midieron', 'Hallazgos principales (máximo tres)', 'Límites que reconocen los autores', 'Qué me permite afirmar sobre mi caso', 'Qué NO me permite afirmar sobre mi caso'])}

<h2>6 · Preparación de la conversación difícil (ACA 2)</h2>
${campos(['Con quién, cuándo y dónde (pedida con anticipación)', 'Los hechos: dos o tres, con fecha', 'El impacto de esos hechos en el trabajo, en otros o en mí', 'Mi parte en el problema', 'Qué quiero para mí, para la otra persona y para la relación', 'Mi frase de apertura (hecho + impacto + pregunta)', 'Lo que más temo que responda, y qué haré si lo dice', 'El acuerdo mínimo con el que saldría satisfecho'])}
<p><b>Bitácora (se escribe el mismo día):</b></p>
${campos(['Cómo abrí de verdad', 'Qué respondió (con sus palabras)', 'Qué me sorprendió', 'En qué quedamos y cuándo lo revisamos', 'Qué haría distinto'])}

<h2>7 · Ficha de negociación y plan 30-60-90 (ACA 2)</h2>
${vacia(['', 'Yo', 'La otra parte'], 0).replace('<tbody></tbody>', `<tbody>${['Posición (lo que pide)', 'Intereses (para qué lo pide)', 'MAAN: qué hace si no hay acuerdo', 'Límite (hasta dónde llega)'].map(x => `<tr><td><b>${x}</b></td><td>&nbsp;<br>&nbsp;</td><td>&nbsp;</td></tr>`).join('')}</tbody>`)}
${campos(['Dos opciones que sirven a los dos', 'Criterio objetivo que propondré (precio de mercado, política, dato, precedente)', 'Mi primera frase'])}
${vacia(['Plazo', 'Acción', 'Responsable', 'Indicador', 'Riesgo'], 0).replace('<tbody></tbody>', `<tbody>${['30 días', '30 días', '60 días', '60 días', '90 días', '90 días'].map(x => `<tr><td><b>${x}</b></td><td>&nbsp;<br>&nbsp;</td><td></td><td></td><td></td></tr>`).join('')}</tbody>`)}

<h2>Protocolo del Seminario Alemán (ACA 1)</h2>
${tabla(['Minuto', 'Qué pasa', 'Quién'], [['0 a 5', 'Presenta su diagnóstico: caso, tres tensiones, causa raíz y tensión priorizada', 'Relator'], ['5 a 8', 'Contrasta: qué evidencia falta, qué otra causa cabría, qué no le convence', 'Correlator'], ['8 a 11', 'Discusión abierta. El relator responde sin defenderse', 'Los tres'], ['11 a 12', 'Lee en voz alta los acuerdos y los desacuerdos que registró', 'Protocolante']])}
<p>Se rota tres veces para que cada quien pase por los tres papeles. El protocolo que entregas tiene: nombre del relator, tesis de su diagnóstico, dos objeciones del correlator, acuerdos, desacuerdos que quedaron abiertos y una pregunta para el relator.</p>
</article>
</main>
${foot}`;

const out = path.join(__dirname, '..', 'docs');
fs.mkdirSync(out, { recursive: true });
for (const [f, h] of [['aca1.html', aca1], ['aca2.html', aca2], ['auto-coevaluacion.html', autoco], ['plantillas.html', plantillas]]) { fs.writeFileSync(path.join(out, f), h); console.log('docs/' + f, Math.round(h.length / 1024) + ' KB'); }
