'use strict';
// Plugin local, sem dependências e sem acesso à rede.
// Uso numa nota:
//   ```simulado
//   DVA-C03 - Simulado 1
//   ```
const obsidian = require('obsidian');

const DOMINIOS = {
  1: 'D1 · Development',
  2: 'D2 · Security',
  3: 'D3 · Testing and Deployment',
  4: 'D4 · Troubleshooting and Optimization',
};
const META = 0.72;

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
      const o = atual && linha.match(/^-\s+([A-F])\.\s+(.*)$/);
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

function respondida(q, marcadas) {
  return (marcadas || []).length === q.corretas.length;
}

function acertou(q, marcadas) {
  return respondida(q, marcadas) && q.corretas.every((c) => marcadas.includes(c));
}

function corrigir(questoes, respostas) {
  const porDominio = {};
  let acertos = 0;
  for (const q of questoes) {
    const d = (porDominio[q.dominio] ||= { acertos: 0, total: 0 });
    d.total++;
    if (acertou(q, respostas[q.n])) { d.acertos++; acertos++; }
  }
  return { acertos, total: questoes.length, porDominio };
}

const pct = (a, t) => Math.round((a / t) * 100);

// Formatação inline (negrito, itálico, código) sem usar innerHTML.
function inline(el, texto) {
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
  for (const parte of texto.split(re)) {
    if (!parte) continue;
    if (parte.startsWith('**') && parte.endsWith('**') && parte.length > 4) inline(el.createEl('strong'), parte.slice(2, -2));
    else if (parte.startsWith('`') && parte.endsWith('`') && parte.length > 2) el.createEl('code', { text: parte.slice(1, -1) });
    else if (parte.startsWith('*') && parte.endsWith('*') && parte.length > 2) el.createEl('em', { text: parte.slice(1, -1) });
    else el.appendText(parte);
  }
}

class SimuladoView extends obsidian.MarkdownRenderChild {
  constructor(el, plugin, arquivo, questoes) {
    super(el);
    this.plugin = plugin;
    this.arquivo = arquivo;
    this.questoes = questoes;
  }

  get estado() {
    const todos = this.plugin.dados.simulados;
    return (todos[this.arquivo.path] ||= { respostas: {}, finalizado: false, historico: [] });
  }

  onload() { this.desenhar(); }

  desenhar() {
    const raiz = this.containerEl;
    raiz.empty();
    raiz.addClass('sim');
    this.refs = new Map();
    if (this.estado.finalizado) this.desenharResultado(raiz);
    else this.desenharProva(raiz);
  }

  enunciado(card, q) {
    const el = card.createDiv({ cls: 'sim-enunciado' });
    obsidian.MarkdownRenderer.render(this.plugin.app, q.enunciado, el, this.arquivo.path, this);
  }

  desenharProva(raiz) {
    const barra = raiz.createDiv({ cls: 'sim-barra' });
    this.contador = barra.createSpan();
    this.botaoProxima = barra.createEl('button', { text: 'Próxima em branco' });
    this.botaoProxima.addEventListener('click', () => {
      const q = this.questoes.find((x) => !respondida(x, this.estado.respostas[x.n]));
      if (q) this.refs.get(q.n).card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    const ultimo = this.estado.historico.at(-1);
    if (ultimo) {
      raiz.createDiv({ cls: 'sim-nota-antiga', text: `Última tentativa (${ultimo.data}): ${ultimo.acertos}/${ultimo.total} (${pct(ultimo.acertos, ultimo.total)}%)` });
    }

    for (const q of this.questoes) {
      const card = raiz.createDiv({ cls: 'sim-card' });
      card.createDiv({ cls: 'sim-titulo', text: `Questão ${q.n} de ${this.questoes.length}` });
      this.enunciado(card, q);
      if (q.corretas.length > 1) {
        card.createDiv({ cls: 'sim-dica', text: `Marque ${q.corretas.length} alternativas.` });
      }
      const botoes = new Map();
      for (const o of q.opcoes) {
        const b = card.createEl('button', { cls: 'sim-opcao' });
        b.createSpan({ cls: 'sim-letra', text: o.letra });
        inline(b.createSpan({ cls: 'sim-texto' }), o.texto);
        b.addEventListener('click', () => this.marcar(q, o.letra));
        botoes.set(o.letra, b);
      }
      this.refs.set(q.n, { card, botoes });
      this.pintar(q);
    }

    const fim = raiz.createDiv({ cls: 'sim-fim' });
    this.avisoFim = fim.createDiv();
    this.botaoFinalizar = fim.createEl('button', { cls: 'sim-principal', text: 'Finalizar e ver resultado' });
    this.botaoFinalizar.addEventListener('click', () => this.finalizar());
    this.atualizarContador();
  }

  marcar(q, letra) {
    let marcadas = this.estado.respostas[q.n] || [];
    if (marcadas.includes(letra)) marcadas = marcadas.filter((x) => x !== letra);
    else if (q.corretas.length === 1) marcadas = [letra];
    else if (marcadas.length < q.corretas.length) marcadas = [...marcadas, letra];
    else {
      new obsidian.Notice(`Esta questão aceita ${q.corretas.length}. Desmarque uma antes.`);
      return;
    }
    this.estado.respostas[q.n] = marcadas;
    this.pintar(q);
    this.atualizarContador();
    this.plugin.salvar();
  }

  pintar(q) {
    const marcadas = this.estado.respostas[q.n] || [];
    for (const [letra, b] of this.refs.get(q.n).botoes) {
      const sim = marcadas.includes(letra);
      b.toggleClass('sim-marcada', sim);
      b.setAttribute('aria-pressed', String(sim));
    }
  }

  atualizarContador() {
    const total = this.questoes.length;
    const feitas = this.questoes.filter((q) => respondida(q, this.estado.respostas[q.n])).length;
    const faltam = total - feitas;
    this.contador.setText(`Respondidas: ${feitas}/${total}`);
    this.botaoProxima.disabled = faltam === 0;
    this.botaoFinalizar.disabled = faltam > 0;
    this.avisoFim.setText(faltam ? `Faltam ${faltam} para liberar o resultado.` : 'Tudo respondido!');
  }

  finalizar() {
    if (!this.questoes.every((q) => respondida(q, this.estado.respostas[q.n]))) return;
    const r = corrigir(this.questoes, this.estado.respostas);
    this.estado.finalizado = true;
    this.estado.historico.push({ data: new Date().toLocaleDateString('pt-BR'), acertos: r.acertos, total: r.total });
    this.plugin.salvar();
    this.desenhar();
    this.containerEl.scrollIntoView({ block: 'start' });
  }

  desenharResultado(raiz) {
    const r = corrigir(this.questoes, this.estado.respostas);
    const passou = r.acertos / r.total >= META;
    const placar = raiz.createDiv({ cls: `sim-placar ${passou ? 'sim-ok' : 'sim-erro'}` });
    placar.createDiv({ cls: 'sim-nota', text: `${r.acertos}/${r.total} · ${pct(r.acertos, r.total)}%` });
    placar.createDiv({ text: passou ? 'Acima da meta de estudo (72%).' : `Abaixo da meta de estudo (72%): a meta são ${Math.ceil(r.total * META)} acertos.` });

    const tabela = raiz.createEl('table', { cls: 'sim-dominios' });
    for (const [d, v] of Object.entries(r.porDominio)) {
      const tr = tabela.createEl('tr');
      tr.createEl('td', { text: DOMINIOS[d] || `Domínio ${d}` });
      tr.createEl('td', { text: `${v.acertos}/${v.total}` });
      tr.createEl('td', { text: `${pct(v.acertos, v.total)}%` });
    }

    if (this.estado.historico.length > 1) {
      raiz.createDiv({ cls: 'sim-nota-antiga', text: 'Tentativas: ' + this.estado.historico.map((h) => `${h.data} ${pct(h.acertos, h.total)}%`).join(' · ') });
    }

    const acoes = raiz.createDiv({ cls: 'sim-acoes' });
    const filtro = acoes.createEl('button', { text: 'Mostrar só os erros' });
    filtro.addEventListener('click', () => {
      const so = !raiz.hasClass('sim-so-erros');
      raiz.toggleClass('sim-so-erros', so);
      filtro.setText(so ? 'Mostrar todas' : 'Mostrar só os erros');
    });
    const refazer = acoes.createEl('button', { text: 'Refazer simulado' });
    let confirmando = false;
    refazer.addEventListener('click', () => {
      if (!confirmando) {
        confirmando = true;
        refazer.setText('Toque de novo para apagar as marcações');
        return;
      }
      this.estado.respostas = {};
      this.estado.finalizado = false;
      this.plugin.salvar();
      this.desenhar();
      this.containerEl.scrollIntoView({ block: 'start' });
    });

    for (const q of this.questoes) {
      const marcadas = this.estado.respostas[q.n] || [];
      const ok = acertou(q, marcadas);
      const card = raiz.createDiv({ cls: `sim-card ${ok ? 'sim-acerto' : 'sim-falha'}` });
      card.createDiv({ cls: 'sim-titulo', text: `${ok ? '✅' : '❌'} Questão ${q.n} · skill ${q.skill}` });
      this.enunciado(card, q);
      for (const o of q.opcoes) {
        const certa = q.corretas.includes(o.letra);
        const sua = marcadas.includes(o.letra);
        const linha = card.createDiv({ cls: 'sim-opcao' });
        if (certa) linha.addClass('sim-certa');
        else if (sua) linha.addClass('sim-errada');
        linha.createSpan({ cls: 'sim-letra', text: o.letra });
        const t = linha.createSpan({ cls: 'sim-texto' });
        inline(t, o.texto);
        if (sua) t.createSpan({ cls: 'sim-selo', text: 'sua resposta' });
        if (certa) t.createSpan({ cls: 'sim-selo', text: 'correta' });
      }
      const just = card.createDiv({ cls: 'sim-justificativa' });
      just.createEl('strong', { text: `Gabarito: ${q.corretas.join(', ')}` });
      for (const trecho of q.explicacao.split(/<br\s*\/?>/i)) inline(just.createDiv(), trecho);
    }
  }
}

class SimuladoPlugin extends obsidian.Plugin {
  async onload() {
    this.dados = Object.assign({ simulados: {} }, await this.loadData());
    this.registerMarkdownCodeBlockProcessor('simulado', async (fonte, el, ctx) => {
      const nome = fonte.trim().replace(/^\[\[|\]\]$/g, '');
      try {
        const arquivo = this.app.metadataCache.getFirstLinkpathDest(nome, ctx.sourcePath);
        if (!arquivo) throw new Error(`Nota "${nome}" não encontrada.`);
        const questoes = parseSimulado(await this.app.vault.cachedRead(arquivo));
        ctx.addChild(new SimuladoView(el, this, arquivo, questoes));
      } catch (e) {
        el.createDiv({ text: `Simulado: ${e.message}` });
      }
    });
  }

  salvar() {
    // Grava em sequência para um toque rápido não sobrescrever o anterior.
    this.fila = (this.fila || Promise.resolve()).then(() => this.saveData(this.dados)).catch(() => {
      new obsidian.Notice('Não foi possível salvar o progresso do simulado.');
    });
  }
}

module.exports = SimuladoPlugin;
module.exports.parseSimulado = parseSimulado;
module.exports.corrigir = corrigir;
