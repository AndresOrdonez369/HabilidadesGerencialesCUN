/* Figuras de la semana 5. Las genéricas (matriz, pasos, radar, red...) viven en demos/comunes.js */
window.DEMOS.tuckman = HG.pasos({
  pasos: [
    { t: 'Formación', sub: 'nos conocemos', d: 'Todos son corteses y nadie sabe bien qué se espera. El líder dirige: aclara propósito, roles y primeras metas.' },
    { t: 'Conflicto', sub: 'chocamos', d: 'Aparecen los choques por roles, ritmos y formas de trabajar. Es normal. El líder no los tapa: los pone sobre la mesa y ayuda a conversarlos.' },
    { t: 'Normas', sub: 'acordamos', d: 'El equipo define cómo decide, cómo discrepa y cómo se avisa. El líder facilita y deja que los acuerdos sean del equipo.' },
    { t: 'Desempeño', sub: 'rendimos', d: 'El equipo se regula solo y resuelve sin escalar. El líder delega, quita obstáculos y cuida que no se duerma en lo que ya funciona.' }],
  intro: 'Cuatro etapas. Avanza con «Siguiente» y fíjate en qué le toca hacer al líder en cada una.'
});
window.DEMOS.lencioni = HG.pasos({
  forma: 'piramide',
  pasos: [
    { t: 'Ausencia de confianza', sub: 'nadie muestra sus dudas ni sus errores', d: 'La base. Si no puedo decir «no sé» o «me equivoqué» sin que me cueste, me protejo. Se construye cuando el líder lo hace primero.' },
    { t: 'Temor al conflicto', sub: 'armonía artificial', d: 'Sin confianza, nadie discute las ideas de frente. Las reuniones son tranquilas y las discusiones reales ocurren en el pasillo.' },
    { t: 'Falta de compromiso', sub: 'sí en la reunión, no en la práctica', d: 'Quien no pudo opinar no se compromete. Hay acuerdos aparentes y decisiones que se vuelven a discutir cada semana.' },
    { t: 'Evitar rendir cuentas', sub: 'nadie exige a nadie', d: 'Si nunca me comprometí de verdad, no me siento con derecho a reclamarle a un compañero. Todo reclamo termina subiendo al jefe.' },
    { t: 'Sin resultados', d: 'Cada quien cuida su meta, su área o su imagen por encima del resultado común. Es lo que se ve, y es consecuencia de todo lo de abajo.' }],
  intro: 'Empieza por la base con «Siguiente». Cada piso existe porque falla el de abajo.'
});
window.DEMOS.zonas = HG.matriz({
  ejeX: 'menos exigencia  →  más exigencia', ejeY: 'menos seguridad  →  más seguridad',
  celdas: [
    { t: 'Zona de confort', sub: 'segura, poco exigente', d: 'La gente se lleva bien y dice lo que piensa, pero nadie se estira. Es agradable y no aprende.' },
    { t: 'Zona de aprendizaje', sub: 'segura y exigente', d: 'Metas altas y permiso para decir la verdad. Los errores se cuentan pronto y se corrigen. Aquí rinden los equipos.' },
    { t: 'Zona de apatía', sub: 'ni segura ni exigente', d: 'Cada quien cumple el mínimo y cuida su puesto. Nadie arriesga porque no hay nada que ganar.' },
    { t: 'Zona de ansiedad', sub: 'exigente y sin seguridad', d: 'Metas altas y miedo a hablar. La gente esconde los problemas hasta que explotan. Parece rendimiento, hasta el primer error grave.' }],
  casos: [
    { t: 'En el área comercial la meta sube cada mes y quien reporta que no va a cumplir recibe un regaño público.', ok: 3, why: 'Exigencia alta sin seguridad: las malas noticias se esconden y el jefe se entera cuando ya no hay nada que hacer.' },
    { t: 'En el comité todos se aprecian, las reuniones son amenas y hace un año nadie cuestiona una meta.', ok: 0, why: 'Hay seguridad pero no exigencia. No falta amabilidad: falta un reto que obligue a discutir en serio.' },
    { t: 'En la planta, cualquier operario puede detener la línea si ve un defecto, y la meta de calidad es la más alta del grupo.', ok: 1, why: 'Estándar alto y permiso real para hablar. Las dos cosas juntas hacen que el problema se vea cuando todavía es barato.' }],
  intro: 'Cuatro zonas según cuánto se exige y cuánto se puede decir. Toca una, y luego clasifica los tres casos.'
});
window.DEMOS.canales = HG.red({ inicial: 5 });
