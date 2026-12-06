/* Figuras de la semana 6. Las genéricas (matriz, pasos, radar...) viven en demos/comunes.js */
window.DEMOS.tk = HG.matriz({
  ejeX: 'menos cooperación  →  más cooperación', ejeY: 'menos asertividad  →  más asertividad',
  celdas: [
    { t: 'Competir', sub: 'defiendo lo mío', d: 'Impongo mi posición. Sirve en una emergencia o ante algo no negociable (seguridad, ética, ley). Usado a diario, el equipo deja de contarte lo que piensa.' },
    { t: 'Colaborar', sub: 'lo mío y lo tuyo', d: 'Buscamos juntos una salida que atienda a los dos. Sirve cuando el tema importa a ambos y vamos a seguir trabajando juntos. Cuesta tiempo.' },
    { t: 'Evadir', sub: 'ni lo mío ni lo tuyo', d: 'Lo dejo pasar o lo aplazo. Sirve si el tema es menor o si hoy nadie está para oír. Solo funciona si dices cuándo se retoma.' },
    { t: 'Ceder', sub: 'cuido lo tuyo', d: 'Dejo que gane el otro. Sirve cuando a él le importa mucho más que a mí o cuando me equivoqué. Como costumbre, enseña que insistir funciona.' }],
  centro: { t: 'Transigir', d: 'Cada uno suelta algo y partimos la diferencia. Sirve cuando hay prisa y fuerzas parejas. Es rápido, pero nadie queda del todo satisfecho.' },
  casos: [
    { t: 'Se detecta una fuga de datos de clientes. Hay que bloquear accesos ya y el área comercial se opone porque pierde ventas hoy.', ok: 0, why: 'Urgente y no negociable: se decide con firmeza y se explica. La conversación sobre cómo compensar a comercial viene después.' },
    { t: 'Finanzas y operaciones deben rediseñar juntas el proceso de facturación con el que van a convivir años.', ok: 1, why: 'Importa a los dos y la relación continúa. Vale la pena invertir tiempo en una solución que ambos sientan propia.' },
    { t: 'Dos analistas discuten acalorados al final del día. El tema puede esperar a mañana.', ok: 2, why: 'Hoy nadie va a oír. Aplazas con hora fijada: «lo vemos mañana a las 9». Eso es evadir bien usado.' },
    { t: 'Tu coordinadora quiere hacer la reunión semanal los lunes y no los martes. A ti te da casi igual; a ella le resuelve un cruce.', ok: 3, why: 'A ella le importa mucho más. Ceder aquí no te cuesta nada y construye confianza para cuando seas tú quien pida.' },
    { t: 'Quedan dos días para el cierre y dos áreas piden al mismo analista, las dos con buenas razones.', ok: 4, why: 'Hay prisa y fuerzas parejas: medio tiempo para cada una. No es lo ideal, pero es rápido y justo.' }],
  intro: 'Dos ejes, cinco estilos. Toca cada uno para ver cuándo sirve. Luego clasifica los casos.'
});
window.DEMOS.escalera = HG.pasos({
  forma: 'piramide',
  pasos: [
    { t: 'Datos observables', d: 'Lo que una cámara habría grabado. <b>Laura no respondió el correo que le envié el lunes.</b> Es lo único que de verdad sé.' },
    { t: 'Datos que selecciono', d: 'De todo lo que pasó, me fijo en una parte. <b>Me quedo con que no respondió</b> y paso por alto que tampoco estuvo en el comité del martes.' },
    { t: 'Les doy un significado', d: 'Interpreto con mi historia. <b>«No responder es una falta de respeto.»</b> Para otra persona sería solo un buzón lleno.' },
    { t: 'Hago supuestos', d: 'Lleno los vacíos con lo que imagino. <b>«Lo leyó y decidió ignorarlo.»</b> No lo sé: lo supongo.' },
    { t: 'Saco conclusiones', d: '<b>«A Laura no le importa el proyecto.»</b> Ya no hablo de un correo: hablo de cómo es Laura.' },
    { t: 'Adopto creencias', d: '<b>«Con Laura no se puede contar.»</b> Desde aquí, todo lo que haga lo voy a leer para confirmar esto.' },
    { t: 'Actúo', d: '<b>La saco del proyecto.</b> Laura estaba incapacitada. Actué sobre mi conclusión como si fuera el dato de la base.' }],
  intro: 'La base es lo que pasó. Cada peldaño hacia arriba lo pones tú. Sube con «Siguiente».'
});
window.DEMOS.apertura = HG.pasos({
  pasos: [
    { t: 'Hecho', sub: 'lo que pasó', d: 'Lo que una cámara habría grabado, con fecha. <b>«En las tres últimas reuniones de seguimiento llegaste después de que empezáramos.»</b>' },
    { t: 'Impacto', sub: 'qué produjo', d: 'El efecto sobre el trabajo o sobre ti, sin juzgar la intención. <b>«Repetimos lo ya dicho y el equipo terminó veinte minutos tarde.»</b>' },
    { t: 'Pregunta', sub: 'genuina', d: 'Una pregunta cuya respuesta no conoces. <b>«¿Qué está pasando?»</b> Y después, silencio: escuchas hasta que termine.' },
    { t: 'Pedido', sub: 'concreto', d: 'Lo que necesitas de aquí en adelante, y lo construyen juntos. <b>«Necesito que acordemos cómo hacemos para empezar completos.»</b>' }],
  intro: 'Cuatro frases para abrir. Avanza con «Siguiente» y lee cada ejemplo en voz alta.'
});
