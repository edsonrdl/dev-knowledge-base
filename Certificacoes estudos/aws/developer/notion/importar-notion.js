'use strict';
// Importa os simulados DVA-C03 para o Notion.
// Uso: node importar-notion.js
// O token é digitado no terminal (oculto) e não é gravado em lugar nenhum.
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { parseSimulado } = require('../leitor.js');

const PASTA = path.join(__dirname, '..', 'simulados');
let token = '';

// Diário para diagnóstico. O token é sempre removido antes de gravar.
const DIARIO = path.join(require('os').tmpdir(), 'importar-notion.log');
const limpar = (t) => (token ? String(t).split(token).join('[token]') : String(t)).replace(/(ntn_|secret_)[A-Za-z0-9]+/g, '[token]');
function anotar(mensagem) {
  fs.appendFileSync(DIARIO, `${new Date().toISOString()} ${limpar(mensagem)}\n`);
}

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(metodo, rota, corpo) {
  for (let tentativa = 1; ; tentativa++) {
    const r = await fetch(`https://api.notion.com/v1/${rota}`, {
      method: metodo,
      headers: {
        Authorization: `Bearer ${token}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
      body: corpo ? JSON.stringify(corpo) : undefined,
    });
    if (r.ok) return r.json();
    // Só repete em 429: nesse caso o Notion não executou o pedido.
    if (r.status === 429 && tentativa < 8) {
      await espera(1000 * Number(r.headers.get('retry-after') || tentativa));
      continue;
    }
    const detalhe = await r.json().catch(() => ({}));
    throw new Error(`${metodo} ${rota} -> ${r.status} ${detalhe.message || ''}`);
  }
}

// Texto com **negrito**, *itálico* e `código` no formato do Notion.
function rico(texto) {
  const partes = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g;
  for (const parte of texto.split(re)) {
    if (!parte) continue;
    let conteudo = parte;
    const estilo = {};
    if (/^\*\*.+\*\*$/s.test(parte)) { conteudo = parte.slice(2, -2).replace(/[`*]/g, ''); estilo.bold = true; }
    else if (/^`.+`$/s.test(parte)) { conteudo = parte.slice(1, -1); estilo.code = true; }
    else if (/^\*.+\*$/s.test(parte)) { conteudo = parte.slice(1, -1); estilo.italic = true; }
    for (let i = 0; i < conteudo.length; i += 1900) {
      partes.push({ type: 'text', text: { content: conteudo.slice(i, i + 1900) }, annotations: estilo });
    }
  }
  return partes;
}

const bloco = (tipo, texto) => ({ object: 'block', type: tipo, [tipo]: { rich_text: rico(texto) } });
const titulo = (texto) => [{ type: 'text', text: { content: texto } }];
const simples = (texto) => texto.replace(/<br\s*\/?>/gi, '\n').replace(/\*\*|`|\*/g, '');

// Linhas viram parágrafos; trechos entre ``` viram um bloco de código.
function blocosDoEnunciado(texto) {
  return texto.split(/^```(\w*)\n([\s\S]*?)\n```$/m).reduce((blocos, parte, i, partes) => {
    if (i % 3 === 0) {
      blocos.push(...parte.split('\n').filter((l) => l.trim()).map((l) => bloco('paragraph', l)));
    } else if (i % 3 === 2) {
      const language = ['javascript', 'python', 'json', 'yaml'].includes(partes[i - 1]) ? partes[i - 1] : 'plain text';
      blocos.push({ object: 'block', type: 'code', code: { language, rich_text: [{ type: 'text', text: { content: parte } }] } });
    }
    return blocos;
  }, []);
}

function corpoDaQuestao(q) {
  const blocos = blocosDoEnunciado(q.enunciado);
  if (q.corretas.length > 1) blocos.push(bloco('paragraph', `**Marque ${q.corretas.length} alternativas.**`));
  for (const o of q.opcoes) blocos.push(bloco('paragraph', `**${o.letra}.** ${o.texto}`));
  return blocos;
}

function perguntar(pergunta, oculto = false) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  return new Promise((resolve, reject) => {
    let respondeu = false;
    rl.on('close', () => {
      if (!respondeu) reject(new Error('Entrada cancelada (Ctrl+C?). Para colar, use Ctrl+V ou o botão direito.'));
    });
    rl.question(pergunta, (resposta) => {
      respondeu = true;
      rl.close();
      if (oculto) process.stdout.write('\n');
      resolve(resposta.trim());
    });
    if (oculto) rl._writeToOutput = () => {};
  });
}

// Uma página por simulado, para abrir só depois de terminar.
async function criarGabarito(maeId, prova) {
  const blocos = prova.questoes.map((q) => {
    const certas = q.opcoes.filter((o) => q.corretas.includes(o.letra)).map((o) => `${o.letra}. ${o.texto}`);
    const porque = q.explicacao.split(/<br\s*\/?>/i).join('\n');
    return bloco('paragraph', `**Q${String(q.n).padStart(2, '0')} · gabarito ${q.corretas.join(', ')}**\n${certas.join('\n')}\n${porque}`);
  });
  const pagina = await api('POST', 'pages', {
    parent: { page_id: maeId },
    icon: { type: 'emoji', emoji: '🔒' },
    properties: { title: { title: titulo(`Gabarito Simulado ${prova.n} (abra só no final)`) } },
    children: blocos.slice(0, 100),
  });
  for (let i = 100; i < blocos.length; i += 100) {
    await api('PATCH', `blocks/${pagina.id}/children`, { children: blocos.slice(i, i + 100) });
  }
}

const nomeDaPagina = (p) => {
  const t = Object.values(p.properties || {}).find((x) => x.type === 'title');
  return t?.title.map((x) => x.plain_text).join('') || '(sem título)';
};

async function criarBancos(paginaId) {
  const simulados = await api('POST', 'databases', {
    parent: { type: 'page_id', page_id: paginaId },
    title: titulo('Placar dos simulados'),
    is_inline: true,
    properties: { Nome: { title: {} }, Total: { number: {} } },
  });
  const questoes = await api('POST', 'databases', {
    parent: { type: 'page_id', page_id: paginaId },
    title: titulo('Questões'),
    is_inline: true,
    properties: {
      Questão: { title: {} },
      'Nº': { number: {} },
      'Minha resposta': { multi_select: { options: [...'ABCDEF'].map((name) => ({ name })) } },
      Marcar: { number: {} },
      Domínio: { select: { options: [1, 2, 3, 4].map((d) => ({ name: `D${d}` })) } },
      Simulado: { relation: { database_id: simulados.id, type: 'dual_property', dual_property: {} } },
      _gabarito: { rich_text: {} },
    },
  });
  const formula = (id, nome, expression) => api('PATCH', `databases/${id}`, { properties: { [nome]: { formula: { expression } } } });

  await formula(questoes.id, 'Respondida', 'if(length(prop("Minha resposta")) == prop("Marcar"), 1, 0)');
  await formula(questoes.id, 'Ponto', 'if(join(sort(prop("Minha resposta")), ",") == prop("_gabarito"), 1, 0)');

  // O Notion cria sozinho o lado inverso da relação, no placar.
  const esquema = await api('GET', `databases/${simulados.id}`);
  const [nomeInverso] = Object.entries(esquema.properties).find(([, p]) => p.type === 'relation');
  await api('PATCH', `databases/${simulados.id}`, { properties: { [nomeInverso]: { name: 'Questões' } } });
  const rollup = (nome, alvo) => api('PATCH', `databases/${simulados.id}`, {
    properties: { [nome]: { rollup: { relation_property_name: 'Questões', rollup_property_name: alvo, function: 'sum' } } },
  });
  await rollup('Respondidas', 'Respondida');
  await rollup('Pontos', 'Ponto');
  await formula(simulados.id, 'Resultado',
    'if(prop("Respondidas") < prop("Total"), "Faltam " + format(prop("Total") - prop("Respondidas")), format(prop("Pontos")) + "/" + format(prop("Total")) + " (" + format(round(prop("Pontos") / prop("Total") * 100)) + "%)")');

  return { simulados: simulados.id, questoes: questoes.id };
}

async function main() {
  const provas = [1, 2, 3, 4, 5, 6].map((n) => ({
    n,
    questoes: parseSimulado(fs.readFileSync(path.join(PASTA, `DVA-C03 - Simulado ${n}.md`), 'utf8')),
  }));

  fs.writeFileSync(DIARIO, '');
  anotar('Início: simulados lidos, aguardando token.');

  token = await perguntar('Cole o token NOVO do Notion (não aparece na tela) e tecle Enter: ', true);
  // Remove caracteres de controle que algumas colagens acrescentam.
  token = token.replace(/\x1b\[20[01]~/g, '').replace(/[^\x21-\x7e]/g, '');
  if (!token) throw new Error('Token vazio.');
  anotar(`Token recebido (${token.length} caracteres).`);

  const eu = await api('GET', 'users/me');
  const workspace = eu.bot?.workspace_name || '(nome não informado pela API)';
  console.log(`\nWorkspace deste token: ${workspace}`);
  anotar(`Workspace: ${workspace}`);
  if (/zerdis/i.test(workspace)) throw new Error('Este token é do workspace do Zerdis. Nada foi criado.');

  const busca = await api('POST', 'search', { filter: { property: 'object', value: 'page' }, page_size: 50 });
  const paginas = busca.results.filter((p) => !p.archived && !p.in_trash && p.parent?.type !== 'database_id');
  if (!paginas.length) {
    throw new Error('A integração não enxerga nenhuma página. No Notion, crie uma página, abra ••• > Conexões, adicione a integração e rode de novo.');
  }
  anotar(`Páginas visíveis para a integração: ${paginas.length}`);
  console.log('\nOnde criar a seção?');
  paginas.forEach((p, i) => console.log(`  ${i + 1}. ${nomeDaPagina(p)}`));
  const mae = paginas[Number(await perguntar('Número da página: ')) - 1];
  if (!mae) throw new Error('Número inválido. Nada foi criado.');
  const ok = await perguntar(`Criar em "${nomeDaPagina(mae)}", workspace "${workspace}"? (s/n): `);
  if (ok.toLowerCase() !== 's') {
    anotar('Cancelado na confirmação.');
    return console.log('Cancelado. Nada foi criado.');
  }

  const secao = await api('POST', 'pages', {
    parent: { page_id: mae.id },
    icon: { type: 'emoji', emoji: '📱' },
    properties: { title: { title: titulo('Simulados DVA-C03') } },
    children: [
      bloco('numbered_list_item', 'Abra uma questão, leia e marque em **Minha resposta**. O campo **Marcar** diz quantas alternativas.'),
      bloco('numbered_list_item', 'No **Placar**, a coluna **Resultado** mostra quantas faltam e, no fim, os acertos.'),
      bloco('numbered_list_item', 'Com todas respondidas, abra o **Gabarito** daquele simulado para ler as justificativas.'),
      bloco('numbered_list_item', 'Para ver os erros, filtre as **Questões** por esse simulado e **Ponto = 0**.'),
      bloco('numbered_list_item', 'Antes de começar, oculte as propriedades **_gabarito** e **Ponto**.'),
    ],
  });
  console.log(`\nSeção criada: ${secao.url}`);

  anotar('Seção criada. Criando tabelas e fórmulas.');
  const bancos = await criarBancos(secao.id);
  anotar('Tabelas e fórmulas criadas.');
  for (const prova of provas) {
    const linha = await api('POST', 'pages', {
      parent: { database_id: bancos.simulados },
      properties: { Nome: { title: titulo(`Simulado ${prova.n}`) }, Total: { number: prova.questoes.length } },
    });
    for (const q of prova.questoes) {
      await api('POST', 'pages', {
        parent: { database_id: bancos.questoes },
        properties: {
          Questão: { title: titulo(`S${prova.n} · Q${String(q.n).padStart(2, '0')}`) },
          'Nº': { number: q.n },
          Marcar: { number: q.corretas.length },
          Domínio: { select: { name: `D${q.dominio}` } },
          Simulado: { relation: [{ id: linha.id }] },
          _gabarito: { rich_text: titulo([...q.corretas].sort().join(',')) },
        },
        children: corpoDaQuestao(q),
      });
      process.stdout.write(`\rSimulado ${prova.n}: ${q.n}/${prova.questoes.length}   `);
    }
    console.log();
    await criarGabarito(secao.id, prova);
    anotar(`Simulado ${prova.n} importado.`);
  }
  anotar('Pronto.');
  console.log(`\nPronto: ${secao.url}`);
}

main().catch((e) => {
  console.error(`\nErro: ${limpar(e.message)}`);
  anotar(`Erro: ${e.message}`);
  console.error('Se a seção já tinha sido criada, apague-a no Notion antes de rodar de novo.');
  process.exitCode = 1;
});
