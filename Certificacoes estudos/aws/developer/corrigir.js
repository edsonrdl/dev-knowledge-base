'use strict';
// Corrige as caixas marcadas no próprio arquivo do simulado.
//   node corrigir.js 1        (Developer)
//   node corrigir.js saa 1    (Architect)
const fs = require('fs');
const path = require('path');
const { parseSimulado } = require('./leitor.js');

// Devolve { numero da questão: [letras marcadas] }.
function lerMarcacoes(md) {
  const marcadas = {};
  let n = null;
  for (const linha of md.split(/\r?\n/)) {
    if (/^#\s.*GABARITO/i.test(linha)) break;
    const q = linha.match(/^\*\*Q(\d+)\.\*\*/);
    if (q) { n = Number(q[1]); marcadas[n] = []; continue; }
    const o = linha.match(/^\s*-\s+\[[xX]\]\s+([A-F])\./);
    if (o && n) marcadas[n].push(o[1]);
  }
  return marcadas;
}

function corrigir(n, saa) {
  const md = fs.readFileSync(
    saa
      ? path.join(__dirname, '..', 'architect', 'simulados', `SAA-C03 - Simulado ${n}.md`)
      : path.join(__dirname, 'simulados', `DVA-C03 - Simulado ${n}.md`),
    'utf8',
  );
  const questoes = parseSimulado(md);
  const marcadas = lerMarcacoes(md);
  const dominios = {};
  const erradas = [];
  const brancas = [];
  let acertos = 0;
  for (const q of questoes) {
    const m = marcadas[q.n] || [];
    const ok = m.length === q.corretas.length && q.corretas.every((c) => m.includes(c));
    const d = (dominios[q.dominio] ||= [0, 0]);
    d[1]++;
    if (ok) { acertos++; d[0]++; }
    else if (!m.length) brancas.push(q.n);
    else erradas.push(`Q${q.n} (${saa ? 'task' : 'skill'} ${q.skill}): marcou ${m.join(', ')} | correta ${q.corretas.join(', ')}`);
  }
  console.log(`${saa ? 'SAA-C03' : 'DVA-C03'} Simulado ${n}: ${acertos}/${questoes.length} (${Math.round((acertos / questoes.length) * 100)}%)`);
  for (const [d, [a, t]] of Object.entries(dominios)) console.log(`  Domínio ${d}: ${a}/${t}`);
  console.log(`Em branco (${brancas.length}): ${brancas.join(', ') || 'nenhuma'}`);
  console.log(`Erradas (${erradas.length}):`);
  erradas.forEach((l) => console.log(`  ${l}`));
}

const saa = String(process.argv[2]).toLowerCase() === 'saa';
const numero = process.argv[saa ? 3 : 2];
if (/^[1-6]$/.test(numero)) corrigir(Number(numero), saa);
else console.log('Uso: node corrigir.js <1-6>  |  node corrigir.js saa <1-6>');
