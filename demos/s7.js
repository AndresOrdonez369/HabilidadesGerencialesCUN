/* Figuras de la semana 7. Las genéricas (matriz, pasos, radar, zopa...) viven en demos/comunes.js */
window.DEMOS.harvard = HG.pasos({
  pasos: [
    { t: 'Personas', sub: 'aparte del problema', d: '<b>Separa a las personas del problema.</b> El proveedor no es tu enemigo: el alza es el problema que los dos tienen sobre la mesa. Se cuida la relación y se discute el asunto.' },
    { t: 'Intereses', sub: 'no posiciones', d: '<b>Pregunta para qué.</b> «¿Qué hay detrás del 15 %?» Tal vez subieron los repuestos, o tú le pagas a 60 días y él necesita caja.' },
    { t: 'Opciones', sub: 'de beneficio mutuo', d: '<b>Inventa antes de decidir.</b> Pago a 15 días, contrato a dos años, más sedes, alza escalonada. Primero se generan muchas; después se eligen.' },
    { t: 'Criterios', sub: 'objetivos', d: '<b>Que decida un dato y no la terquedad.</b> El IPC, un índice de costos del sector, tres cotizaciones de mercado. Nadie cede ante el otro: los dos ceden ante el criterio.' }],
  intro: 'Cuatro principios aplicados al proveedor que sube el 15 %. Avanza con «Siguiente».'
});
window.DEMOS.zopa = HG.zopa({ unidad: 'millones', min: 60, max: 140, vendedor: 90, comprador: 110, a: 'Proveedor', b: 'Cliente' });
window.DEMOS.mediacion = HG.pasos({
  pasos: [
    { t: 'Por separado', sub: 'oír a cada uno', d: 'Hablas con cada persona a solas. Preguntas qué pasó, qué necesita y qué estaría dispuesta a hacer. No opinas ni llevas recados.' },
    { t: 'Reglas', sub: 'antes de empezar', d: 'Ya juntos, acuerdas el marco: se habla por turnos, de hechos y no de cómo es el otro, y lo dicho queda en la sala.' },
    { t: 'Versiones', sub: 'uno a la vez', d: 'Cada uno cuenta su versión sin interrupciones. Tú resumes en voz alta lo que oíste hasta que cada quien diga «sí, eso es».' },
    { t: 'Intereses', sub: 'qué necesita cada uno', d: 'Pasas de «quién tuvo la culpa» a «qué necesitas de aquí en adelante». Buscas lo que tienen en común, que casi siempre existe.' },
    { t: 'Acuerdo', sub: 'de ellos, escrito', d: 'Ellos proponen; tú preguntas si es concreto y verificable. Queda por escrito: quién hace qué, desde cuándo, y una fecha para revisar cómo va.' }],
  intro: 'Cinco pasos para mediar entre dos colaboradores. Avanza con «Siguiente» o toca un paso.'
});
