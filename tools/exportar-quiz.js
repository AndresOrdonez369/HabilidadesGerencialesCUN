// Exporta el quiz-parcial a ../docente/: archivo GIFT para importar en C Digital (Moodle) y versión imprimible con clave.
// Uso: node tools/exportar-quiz.js      (lee data/parcial.js)
const fs = require('fs'), path = require('path'), win = {};
new Function('window', fs.readFileSync(path.join(__dirname, '..', 'data', 'parcial.js'), 'utf8'))(win);
const Q = win.PARCIAL.quiz, L = 'ABCD', out = path.join(__dirname, '..', '..', 'docente');
fs.mkdirSync(out, { recursive: true });
const g = s => String(s).replace(/<[^>]+>/g, '').replace(/([~=#{}:])/g, '\$1');
const gift = '// Quiz-parcial Corte I · Habilidades Gerenciales · Alta Gerencia\n// Importar en C Digital: Banco de preguntas > Importar > Formato GIFT\n$CATEGORY: Habilidades Gerenciales/Quiz-parcial Corte I\n\n' +
  Q.map((q, i) => `::P${String(i + 1).padStart(2, '0')} ${g(q.tema)}::${g(q.q)} {\n${q.opts.map((o, j) => `\t${j === q.ok ? '=' : '~'}${g(o)}${j === q.ok ? '#' + g(q.why) : ''}`).join('\n')}\n\t####${g(q.why)}\n}`).join('\n\n') + '\n';
fs.writeFileSync(path.join(out, 'Quiz-parcial-CorteI.gift.txt'), gift);
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Quiz-parcial Corte I · con clave</title>
<style>body{font:15px/1.5 "Segoe UI",system-ui,sans-serif;max-width:820px;margin:2rem auto;padding:0 1rem;color:#111}h1{font-size:1.5rem}h2{font-size:1.05rem;margin:1.6rem 0 .3rem}table{border-collapse:collapse;width:100%;margin:1rem 0}td,th{border:1px solid #bbb;padding:.35rem .6rem;text-align:left}ol{list-style:upper-alpha;margin:.3rem 0}.ok{font-weight:700}.why{background:#eef7f0;border:1px solid #9c9;border-radius:6px;padding:.4rem .7rem;font-size:.92rem}.q{break-inside:avoid}.meta{color:#555;font-size:.85rem}@media print{.why{background:none}}</style></head><body>
<h1>Quiz-parcial · Corte I · 30 %</h1>
<p>Habilidades Gerenciales · Especialización en Alta Gerencia · CUN · <b>Documento del docente, con clave. No publicar.</b></p>
<table><tr><th>Configuración en C Digital</th><td>20 preguntas · orden aleatorio de preguntas y opciones · 1 intento · 45 minutos · 0,25 puntos cada una</td></tr>
<tr><th>Qué evalúa</th><td>Criterio gerencial aplicado a situaciones de las semanas 1 y 2: el oficio de dirigir, Katz, Mintzberg, urgente e importante, autoconciencia, inteligencia emocional, empatía, retroalimentación y escucha.</td></tr>
<tr><th>Qué no evalúa</th><td>Memoria de autores o definiciones. Todas las opciones son decisiones que se toman a diario en organizaciones reales.</td></tr>
<tr><th>Cómo importarlo</th><td>Banco de preguntas &gt; Importar &gt; formato GIFT &gt; archivo <code>Quiz-parcial-CorteI.gift.txt</code>. La retroalimentación de cada pregunta ya va incluida.</td></tr></table>
${Q.map((q, i) => `<div class="q"><h2>${i + 1}. ${q.q}</h2><p class="meta">${q.tema}</p><ol>${q.opts.map((o, j) => `<li class="${j === q.ok ? 'ok' : ''}">${o}</li>`).join('')}</ol><p class="why"><b>Respuesta: ${L[q.ok]}.</b> ${q.why}</p></div>`).join('\n')}
<h2>Clave rápida</h2><p>${Q.map((q, i) => (i + 1) + L[q.ok]).join(' · ')}</p></body></html>`;
fs.writeFileSync(path.join(out, 'Quiz-parcial-CorteI-con-clave.html'), html);
const d = [0, 0, 0, 0]; Q.forEach(q => d[q.ok]++);
console.log(`${Q.length} preguntas · correctas A/B/C/D: ${d.join('/')} · escrito en ${out}`);
