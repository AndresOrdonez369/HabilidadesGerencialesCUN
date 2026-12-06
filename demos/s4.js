/* Figuras de la semana 4. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */
window.DEMOS.situacional = HG.matriz({
  ejeX: 'menos dirección  →  más dirección', ejeY: 'menos apoyo  →  más apoyo',
  celdas: [
    { t: 'Apoyar', sub: 'mucho apoyo, poca dirección', d: 'La persona sabe hacerlo pero duda o está desmotivada. Escuchas, preguntas y decides con ella. No le expliques lo que ya sabe.' },
    { t: 'Entrenar', sub: 'mucho apoyo, mucha dirección', d: 'Ya sabe algo y se desanimó al ver que era difícil. Sigues diciendo qué y cómo, pero explicas el porqué, pides su opinión y reconoces avances.' },
    { t: 'Delegar', sub: 'poco apoyo, poca dirección', d: 'Sabe y quiere. Acuerdas resultado y fecha, y te quitas del camino. Revisarla de cerca la ofende.' },
    { t: 'Dirigir', sub: 'poco apoyo, mucha dirección', d: 'Es nueva en la tarea y tiene ganas. Necesita instrucciones claras, ejemplos y seguimiento cercano. Preguntarle «¿tú qué opinas?» la angustia.' }],
  casos: [
    { t: 'Analista recién llegado, entusiasmado, que nunca ha hecho una conciliación bancaria.', ok: 3, why: 'Mucho compromiso y poca competencia: necesita el qué, el cómo y revisión frecuente. Por ahora no necesita que lo animen.' },
    { t: 'Coordinadora con ocho años que hace el cierre mensual sola, bien y a tiempo.', ok: 2, why: 'Competencia y compromiso altos. Acuerdas el resultado y la dejas. Tu seguimiento diario sería ruido.' },
    { t: 'Vendedor con tres meses: ya cierra algunas ventas, falla otras y dice que «esto no es para él».', ok: 1, why: 'Algo de competencia y el ánimo abajo. Todavía necesita dirección, y además apoyo: explicarle, escucharlo y mostrarle su avance.' },
    { t: 'Tu mejor ingeniera domina el proyecto, pero duda de presentarlo ella misma ante la junta.', ok: 0, why: 'Sabe de sobra; le falta confianza. No le digas cómo hacerlo: pregúntale, ensaya con ella y respáldala.' }],
  intro: 'Toca un cuadrante para ver a quién le sirve ese estilo. Luego clasifica los cuatro casos.'
});
window.DEMOS.delegacion = HG.pasos({
  pasos: [
    { t: 'Ejecuta', sub: 'yo digo cómo', d: '«Hazlo así.» Sirve para tareas nuevas o de alto riesgo. La persona no decide nada todavía.' },
    { t: 'Investiga', sub: 'yo decido', d: '«Averigua las opciones y me las traes.» Ella reúne la información; la decisión sigue siendo tuya.' },
    { t: 'Propón', sub: 'decidimos', d: '«Tráeme tu recomendación y la conversamos.» Ya pone su criterio sobre la mesa. Aquí se forma el juicio.' },
    { t: 'Avisa', sub: 'tú decides', d: '«Decide y me cuentas qué decidiste.» La decisión es suya; tú te enteras para no quedar por fuera.' },
    { t: 'Es tuyo', sub: 'sin reportar', d: '«Es tu tema.» Solo sabrás de él por los resultados. Reserva este escalón para quien ya lo demostró en el anterior.' }],
  intro: 'Cinco escalones de autoridad. Avanza con «Siguiente» y piensa en qué escalón está tu última delegación.'
});
window.DEMOS.grow = HG.pasos({
  pasos: [
    { t: 'Meta', sub: '¿qué quieres?', d: '«¿Qué quieres lograr con esto? ¿Cómo sabrás que lo lograste?» Sin meta clara, la conversación se vuelve una queja.' },
    { t: 'Realidad', sub: '¿qué pasa hoy?', d: '«¿Qué está pasando? ¿Qué has intentado y qué resultado dio?» Hechos, no juicios. Aquí aparece lo que ya se probó.' },
    { t: 'Opciones', sub: '¿qué podrías hacer?', d: '«¿Qué más podrías hacer? ¿Y si no tuvieras esa restricción?» Pide al menos tres antes de evaluar ninguna.' },
    { t: 'Voluntad', sub: '¿qué harás?', d: '«¿Qué vas a hacer, cuándo, y qué podría impedirlo?» Sin fecha y primer paso, fue solo una charla agradable.' }],
  intro: 'Cuatro pasos, cuatro tipos de pregunta. Avanza con «Siguiente» o toca un paso.'
});
