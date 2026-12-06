/* Figuras de la semana 8 */
window.DEMOS.pitch = HG.pasos({
  pasos: [
    { t: 'La tensión', sub: '1 minuto', d: 'Qué encontraste, con un hecho y tu línea base. Sin historia: la junta ya sabe qué es un equipo.' },
    { t: 'La intervención', sub: '1 minuto y medio', d: 'Qué decidiste hacer y por qué eso y no la otra alternativa. Incluye la conducta tuya que cambió.' },
    { t: 'La evidencia', sub: '1 minuto y medio', d: 'La conversación que tuviste, la primera acción y qué dice el indicador hoy. Si no se movió, se dice.' },
    { t: 'Lo distinto', sub: '1 minuto', d: 'Qué harías diferente si empezaras de nuevo, y qué le pides a esta junta.' }],
  intro: 'Cuatro movimientos. Avanza con «Siguiente» para ver qué va en cada uno.'
});
window.DEMOS.rpa = HG.pasos({
  pasos: [
    { t: '¿Qué esperábamos?', d: 'Una frase por persona. No se discute: solo se pone sobre la mesa lo que cada quien creía que iba a pasar.' },
    { t: '¿Qué pasó?', d: 'Hechos, en orden. Lo que una cámara habría grabado. Todavía sin explicaciones.' },
    { t: '¿Por qué?', d: 'Qué del proceso hizo posible la diferencia. Si la respuesta es el nombre de una persona, falta un porqué.' },
    { t: '¿Qué cambiamos?', d: 'Máximo dos cambios para la próxima vez, cada uno con dueño y fecha. Más de dos no se cumplen.' }],
  intro: 'Cuatro preguntas, en este orden. Quince minutos, sin rangos.'
});
window.DEMOS.inventario8 = HG.radar({
  ejes: ['Conocerme', 'Decidir', 'Liderar', 'Hacer equipo', 'Conversar conflictos'],
  consejo: ['Vuelve a hacer el mini 360 en seis meses, con las mismas tres personas.', 'Antes de tu próxima decisión grande, haz un premortem de quince minutos.', 'Rehaz el mapa situacional cada trimestre: la gente cambia de nivel.', 'Empieza tu próxima reunión preguntando en qué no están de acuerdo.', 'Elige la siguiente conversación que estás aplazando y prepárala con la ficha.'],
  intro: 'Califícate otra vez, de 1 a 5, y compara con lo que anotaste en la semana 1.'
});
