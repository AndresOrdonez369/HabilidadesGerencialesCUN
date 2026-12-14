// Valida los archivos de clase: node tools/validar.js [n]
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const KINDS = ['portada', 'analogia', 'idea', 'codigo', 'demo', 'reto', 'antipatron', 'actividad', 'cierre', 'industria', 'mapa', 'pregunta', 'cita'];
const BLOQUES = ['big', 'p', 'h', 'pie', 'clave', 'ul', 'ol', 'mapa', 'tabla', 'panel', 'fig', 'svg', 'check', 'ruta', 'juegos', 'ciclo', 'escala', 'linea', 'versus', 'iceberg', 'cita', 'dato', 'datos', 'barras', 'tarjetas', 'ilus', 'img'];
const solo = +process.argv[2] || 0; let fallos = 0;
const stub = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : stub()), apply: () => stub(), construct: () => stub() });
for (let n = 1; n <= 8; n++) {
  if (solo && n !== solo) continue;
  const f = path.join(root, 'data', `s${n}.js`);
  if (!fs.existsSync(f)) { console.log(`S${n}: (sin archivo)`); continue; }
  const err = m => { fallos++; console.log('  FALLA: ' + m); }, avisos = [], win = { DEMOS: {} };
  try { new Function('window', fs.readFileSync(f, 'utf8'))(win); } catch (e) { err(`s${n}.js no carga: ${e.message}`); continue; }
  for (const d of ['comunes', 's' + n]) { const p = path.join(root, 'demos', d + '.js'); if (fs.existsSync(p)) { try { new Function('window', 'document', 'FIG', 'HG', fs.readFileSync(p, 'utf8'))(win, stub(), stub(), win.HG || stub()); } catch (e) { err(`demos/${d}.js no carga: ${e.message}`); } } }
  const K = win.CLASE, T = (win.TEMARIOS || {})[n], demos = Object.keys(win.DEMOS);
  if (!K) { err('no define window.CLASE'); continue; }
  if (K.n !== n) err('n incorrecto');
  if (!T) err('falta TEMARIOS[' + n + ']'); else { const ids = T.nodos.map(x => x[0]); if (T.nodos.length < 5 || T.nodos.length > 8) err('el temario debe tener de 5 a 8 nodos'); T.nodos.forEach(x => { if (x.length !== 5) err('nodo de temario incompleto: ' + x[0]); }); T.cables.forEach(c => { if (!ids.includes(c[0]) || !ids.includes(c[1])) err('cable con nodo inexistente: ' + c); }); }
  for (const k of ['titulo', 'objetivos', 'analogia', 'agenda', 'taller', 'herramienta', 'tarea', 'slides', 'quiz', 'conceptos', 'industria', 'errores', 'lecturas']) if (!K[k]) err('falta ' + k);
  (K.conceptos || []).forEach((c, i) => { if (!c.t || !c.d || !c.ej) err(`concepto ${i + 1}: requiere t, d y ej`); });
  if ((K.conceptos || []).length < 5) err('menos de 5 conceptos clave');
  (K.industria || []).forEach((c, i) => { if (!c.j || !c.t || !c.src) err(`caso real ${i + 1}: requiere j, t y src`); });
  if ((K.industria || []).length < 3) err('menos de 3 casos reales');
  (K.errores || []).forEach((c, i) => { if (!c.mito || !c.real) err(`error común ${i + 1}: requiere mito y real`); });
  if (K.taller && (!K.taller.titulo || !K.taller.desc || !K.taller.pasos || !K.taller.entregable)) err('taller incompleto');
  if (K.herramienta && (!K.herramienta.t || !K.herramienta.desc || !K.herramienta.pasos)) err('herramienta incompleta');
  if (/—/.test(fs.readFileSync(f, 'utf8'))) err('usa raya larga (—): cámbiala por coma, dos puntos o paréntesis');
  const mc = (c, w) => { if (!c.opts || c.opts.length !== 4) err(w + ': no tiene 4 opciones'); if (!(c.ok >= 0 && c.ok <= 3)) err(w + ': ok fuera de rango'); if (!c.why) err(w + ': sin explicación'); };
  const quita = s => String(s).replace(/<[^>]+>/g, ' '), cuenta = s => quita(s).split(/\s+/).filter(Boolean).length;
  let figs = new Set(), conPasos = 0, checks = 0, citas = 0, visuales = 0;
  if (!K.slides.some(s => s.kind === 'industria')) err('ninguna slide de casos reales (kind industria)');
  if (K.slides[0].kind !== 'portada') err('la primera slide debe ser portada');
  if (K.slides[K.slides.length - 1].kind !== 'cierre') err('la última slide debe ser cierre');
  K.slides.forEach((s, i) => {
    const w = `slide ${i + 1}`;
    if (!KINDS.includes(s.kind)) err(w + ' kind ' + s.kind);
    if (!s.title) err(w + ' sin título'); else if (quita(s.title).length > (s.kind === 'pregunta' ? 120 : 52)) err(`${w} título de ${quita(s.title).length} caracteres (máx. ${s.kind === 'pregunta' ? 120 : 52})`);
    if (n < 8 && /taller/i.test(quita(s.title + ' ' + (s.lead || '')))) err(w + ': las slides no anuncian talleres (el taller es material opcional de la página de la clase)');
    if (!s.nota) err(w + ' sin nota');
    if (s.lead && quita(s.lead).length > 150) err(`${w} lead de ${quita(s.lead).length} caracteres (máx. 150)`);
    if (s.full && (s.left || s.right)) err(w + ' mezcla full con left/right');
    let palabras = 0, pasos = false;
    const walk = list => (list || []).forEach(b => {
      if (typeof b === 'string') { palabras += cuenta(b); return; }
      const tipo = BLOQUES.filter(k => b[k] !== undefined && !(b.panel && k === 'h'));
      if (tipo.length !== 1) err(`${w}: bloque con tipos ${JSON.stringify(Object.keys(b))}`);
      if (b.paso || b.pasos) pasos = true;
      for (const k of ['big', 'p', 'h', 'pie', 'clave']) if (typeof b[k] === 'string') palabras += cuenta(b[k]);
      (b.ul || b.ol || []).forEach(x => { palabras += cuenta(x); });
      if ((b.ul || b.ol || []).length > 4) err(`${w}: lista de ${(b.ul || b.ol).length} ítems (máx. 4)`);
      (b.juegos || []).forEach(x => { palabras += cuenta(x.j + ' ' + x.t); if (!x.src) err(`${w}: caso real sin fuente (${x.j})`); });
      if (b.juegos && b.juegos.length > 3) err(`${w}: más de 3 casos en una slide`);
      (b.mapa || []).forEach(r => { palabras += cuenta(r.join(' ')); });
      if (b.mapa && b.mapa.length > 4) err(`${w}: mapa de ${b.mapa.length} filas (máx. 4)`);
      if (b.tabla) { b.tabla.rows.forEach(r => { palabras += cuenta(r.join(' ')); }); if (b.tabla.rows.length > 5) err(`${w}: tabla de ${b.tabla.rows.length} filas (máx. 5)`); }
      if (b.panel) walk(b.panel);
      (b.linea || b.ciclo || []).forEach(x => { palabras += cuenta([x.t, x.sub, x.d].filter(Boolean).join(' ')); });
      if (b.versus) [b.versus.a, b.versus.b].forEach(l => { palabras += cuenta((l.h || '') + ' ' + l.items.join(' ')); });
      if (b.iceberg) [b.iceberg.sobre, b.iceberg.bajo].forEach(l => { palabras += cuenta((l.h || '') + ' ' + l.items.join(' ')); });
      if (b.escala) { const e = b.escala; palabras += cuenta([e.de, e.a, e.yo].filter(Boolean).join(' ')); (e.marcas || []).forEach(m => { palabras += cuenta(m.t + ' ' + (m.d || '')); }); }
      if ((b.linea || []).length > 5) err(`${w}: línea de ${b.linea.length} etapas (máx. 5)`);
      if (b.cita) { citas++; palabras += cuenta(b.cita.t); if (!b.cita.autor) err(w + ': cita sin autor'); }
      (b.datos || (b.dato ? [b.dato] : [])).forEach(d => { palabras += cuenta(d.n + ' ' + d.t); });
      if (b.datos && b.datos.length > 3) err(`${w}: más de 3 datos`);
      (b.barras || []).forEach(x => { palabras += cuenta(x.t); if (typeof x.v !== 'number') err(w + ': barra sin valor numérico'); });
      if (b.barras && b.barras.length > 5) err(`${w}: más de 5 barras`);
      (b.tarjetas || []).forEach(x => { palabras += cuenta(x.t + ' ' + (x.sub || '')); if (!x.d) err(w + ': tarjeta sin dorso (d)'); else if (cuenta(x.d) > 24) err(`${w}: dorso de tarjeta de ${cuenta(x.d)} palabras (máx. 24)`); });
      if (b.tarjetas && (b.tarjetas.length < 2 || b.tarjetas.length > 4)) err(`${w}: las tarjetas van de 2 a 4`);
      if (b.ilus) { visuales++; if (!(win.ILUS || {})[b.ilus]) err(`${w}: ilustración inexistente ${b.ilus}`); }
      for (const im of [b.img, b.cita && b.cita.foto]) if (im) { if (!im.alt) err(w + ': imagen sin texto alternativo'); if (!fs.existsSync(path.join(root, im.src))) err(`${w}: no existe la imagen ${im.src}`); }
      if (b.fig) { figs.add(b.fig); if (!demos.includes(b.fig)) err(`${w}: figura inexistente ${b.fig}`); }
      if (b.check) { checks++; mc(b.check, w); }
    });
    walk(s.full); walk(s.left); walk(s.right);
    if (pasos) conPasos++;
    if (palabras > 75) err(`${w}: ${palabras} palabras (máx. 75). Parte la slide o pasa texto a la nota`);
    else if (palabras > 62) avisos.push(`${w}: ${palabras} palabras`);
  });
  K.quiz.forEach((q, i) => mc(q, `quiz ${i + 1}`));
  if (K.quiz.length < 6) err('menos de 6 preguntas de quiz');
  const dist = [0, 0, 0, 0]; K.quiz.forEach(q => dist[q.ok]++);
  if (Math.max(...dist) > K.quiz.length * .5) err('respuestas correctas mal repartidas: ' + dist);
  const min = n === 8 ? { figs: 1, pasos: 4, checks: 1 } : { figs: 3, pasos: 7, checks: 2 };
  if (K.slides.length < (n === 8 ? 9 : 13) || K.slides.length > 22) err(`${K.slides.length} slides (entre ${n === 8 ? 9 : 13} y 22)`);
  if (!K.slides.some(s => s.kind === 'pregunta')) err('falta la pregunta orientadora (kind pregunta)');
  if (!citas) err('falta al menos una cita para pensar (bloque cita)');
  if (visuales < (n === 8 ? 1 : 2)) err(`solo ${visuales} ilustraciones (mín. ${n === 8 ? 1 : 2})`);
  if (figs.size < min.figs) err(`solo ${figs.size} figuras interactivas (mín. ${min.figs})`);
  if (conPasos < min.pasos) err(`solo ${conPasos} slides con revelado por pasos (mín. ${min.pasos})`);
  if (checks < min.checks) err(`solo ${checks} preguntas en slides (mín. ${min.checks})`);
  console.log(`S${n}: ${K.slides.length} slides, ${K.quiz.length} preguntas de quiz, figuras [${[...figs].join(', ')}], pasos ${conPasos}, checks ${checks}, citas ${citas}, ilustraciones ${visuales}`);
  if (avisos.length) console.log('  aviso (texto algo largo): ' + avisos.join(' · '));
}
console.log(fallos ? `\n${fallos} fallas` : '\nTodo en orden');
process.exit(fallos ? 1 : 0);
