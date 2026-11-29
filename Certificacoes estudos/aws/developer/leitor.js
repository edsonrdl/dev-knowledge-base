'use strict';
// Lê o markdown de um simulado: questões, alternativas e gabarito.
// Usado por corrigir.js e por notion/importar-notion.js.

function parseSimulado(md) {
  const linhas = md.split(/\r?\n/);
  const inicioGabarito = linhas.findIndex((l) => /^#\s.*GABARITO/i.test(l));
  if (inicioGabarito < 0) throw new Error('Seção GABARITO não encontrada.');

  const questoes = [];
  let atual = null;
  let opcao = null;
  let dominio = null;
  let emCodigo = false;

  for (const linha of linhas.slice(0, inicioGabarito)) {
    if (/^\s*```/.test(linha)) emCodigo = !emCodigo;
    if (!emCodigo) {
      const d = linha.match(/^##\s+Dom[ií]nio\s+(\d)/i);
      if (d) { dominio = Number(d[1]); atual = null; continue; }
      const q = linha.match(/^\*\*Q(\d+)\.\*\*\s*(.*)$/);
      if (q) {
        atual = { n: Number(q[1]), enunciado: q[2], opcoes: [], dominio };
        questoes.push(atual);
        opcao = null;
        continue;
      }
      if (/^(---|#)/.test(linha)) { atual = null; continue; }
      const o = atual && linha.match(/^-\s+(?:\[[ xX]\]\s+)?([A-F])\.\s+(.*)$/);
      if (o) {
        opcao = { letra: o[1], texto: o[2] };
        atual.opcoes.push(opcao);
        continue;
      }
    }
    if (!atual) continue;
    if (opcao) {
      if (linha.trim()) opcao.texto += ' ' + linha.trim();
    } else {
      atual.enunciado += '\n' + linha;
    }
  }

  const gabarito = new Map();
  for (const linha of linhas.slice(inicioGabarito)) {
    const g = linha.match(/^\|\s*(\d+)\s*\|\s*\*\*([A-F](?:\s*,\s*[A-F])*)\*\*\s*\|([^|]*)\|(.*)\|\s*$/);
    if (g) {
      gabarito.set(Number(g[1]), {
        corretas: g[2].split(',').map((s) => s.trim()),
        skill: g[3].trim(),
        explicacao: g[4].trim().replace(/\\\|/g, '|'),
      });
    }
  }

  for (const q of questoes) {
    const g = gabarito.get(q.n);
    if (!g) throw new Error(`Q${q.n} sem linha no gabarito.`);
    Object.assign(q, g);
    if (!q.dominio) q.dominio = Number(g.skill[0]);
    q.enunciado = q.enunciado.trim();
    const letras = q.opcoes.map((o) => o.letra);
    if (q.opcoes.length < 2 || !q.corretas.every((c) => letras.includes(c))) {
      throw new Error(`Q${q.n} com alternativas inconsistentes com o gabarito.`);
    }
  }
  if (!questoes.length) throw new Error('Nenhuma questão encontrada.');
  return questoes;
}

module.exports = { parseSimulado };
