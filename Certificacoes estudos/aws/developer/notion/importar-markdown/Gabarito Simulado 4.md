# Gabarito Simulado 4 (abra só no final)

**Q1 · C**

Autorizam vários arquivos mantendo as URLs originais.

**A** (errada): Não protege conteúdo servido pelo CloudFront.

**B** (errada): Muda as URLs e contorna a distribuição.

**D** (errada): Não há controle de acesso.

**Q2 · A**

Restringe a ação e o recurso.

**B** (errada): Libera muito mais que o necessário.

**C** (errada): Não impede outras chamadas com as mesmas permissões.

**D** (errada): Privilégio excessivo e credencial de longo prazo.

**Q3 · C**

Retorna a conta, o ARN e o ID do principal das credenciais em uso.

**A** (errada): Lista usuários, não identifica o chamador atual.

**B** (errada): Descreve trilhas, não as credenciais.

**D** (errada): Mostra perfis configurados, não a identidade efetiva.

**Q4 · C**

Faz *pooling* e compartilha conexões.

**A** (errada): Cria ainda mais conexões.

**B** (errada): Piora o problema.

**D** (errada): É uma reescrita que não preserva o modelo relacional.

**Q5 · B**

É o padrão de *envelope encryption*.

**A** (errada): `Encrypt` aceita no máximo 4 KB.

**C** (errada): Anula a proteção.

**D** (errada): Gera um número enorme de chamadas, com custo e risco de *throttling*.

**Q6 · A**

Menos variações na chave aumentam a taxa de acerto.

**B** (errada): Reduz ainda mais o aproveitamento.

**C** (errada): Multiplica as variações.

**D** (errada): Impede o reaproveitamento do cache.

**Q7 · C**

Mostra o que será adicionado, modificado, removido e se haverá substituição.

**A** (errada): Verifica a sintaxe, não o efeito nos recursos.

**B** (errada): Compara o estado real com o template atual, não prevê a atualização.

**D** (errada): A mudança já estaria em andamento.

**Q8 · A**

Elimina a invocação recursiva.

**B** (errada): Não interrompe a recursão.

**C** (errada): Cada gravação continuaria disparando o evento.

**D** (errada): Permitiria que o loop crescesse mais.

**Q9 · B**

O API Gateway devolve 400 sem invocar a integração.

**A** (errada): Authorizers decidem acesso e não recebem o corpo da requisição.

**C** (errada): Funciona, mas exige código e invoca o backend.

**D** (errada): Cache não valida entrada.

**Q10 · C**

Os trechos são exibidos à medida que são gerados.

**A** (errada): Dobra o custo e não antecipa a exibição incremental.

**B** (errada): Adiciona uma etapa.

**D** (errada): Os usuários continuariam esperando a resposta completa.

**Q11 · C**

O circuito aberto interrompe temporariamente as chamadas que provavelmente falhariam.

**A** (errada): Multiplica a carga.

**B** (errada): Prende recursos por mais tempo.

**D** (errada): Amplifica a carga no serviço instável.

**Q12 · C**

O ARN do alias é estável; para promover basta repontar o alias.

**A** (errada): Não controla qual versão o chamador invoca.

**B** (errada): Executa `$LATEST`, que muda a cada alteração de código.

**D** (errada): É estável, mas obriga a alterar todos os chamadores a cada release.

**Q13 · D**

A função na VPC não ganha acesso à internet sozinha.

**A** (errada): Serve apenas ao S3 e não à API pública.

**B** (errada): Colocar a função em subnet pública não lhe dá IP público.

**C** (errada): IAM não controla conexões a APIs públicas de terceiros.

**Q14 · D**

7 KB arredonda para 2 blocos de 4 KB, ou 2 RCUs por leitura forte; 2 × 60 = 120.

**A** (errada): Seria o valor com consistência eventual.

**B** (errada): Divide 7 por 4 sem arredondar cada item para cima.

**C** (errada): Seria o valor para leituras transacionais.

**Q15 · C**

Código gerado precisa passar pelos mesmos controles de qualidade.

**A** (errada): Remove justamente uma proteção necessária.

**B** (errada): Compilar não prova correção nem segurança.

**D** (errada): A autoavaliação não substitui testes e revisão.

**Q16 · D**

Cache em memória compatível com a API do DynamoDB.

**A** (errada): Custam mais e não reduzem a latência a microssegundos.

**B** (errada): Muda o padrão de acesso, não leva a latência a microssegundos.

**C** (errada): Funciona, mas exige reescrever a lógica de acesso.

**Q17 · B**

É a regra central da avaliação de políticas.

**A** (errada): Não existe essa prioridade sobre um deny.

**C** (errada): A ordem não é considerada.

**D** (errada): A abrangência não supera um deny.

**Q18 · D**

Registra a identidade, o horário e a origem da chamada.

**A** (errada): A mudança pode ter ocorrido fora dela.

**B** (errada): Mostram números, não o autor.

**C** (errada): Rastreiam requisições de aplicações.

**Q19 · A, E**

Coloca um controle antes de uma ação sensível. A decisão de acesso não depende do texto gerado pelo modelo.

**B** (errada): Não é um controle de segurança.

**C** (errada): Amplia o dano possível.

**D** (errada): Expõe a credencial ao modelo.

**Q20 · D**

Cada chamada devolve no máximo 1.000 chaves.

**A** (errada): Essa ação lista buckets, não objetos.

**B** (errada): Versionamento não afeta o limite por página.

**C** (errada): Só acelera transferências.

**Q21 · A**

Parâmetros standard não têm custo adicional de armazenamento e suportam criptografia com KMS.

**B** (errada): Expõe dados sensíveis.

**C** (errada): Não protege os valores sensíveis por si só.

**D** (errada): Há cobrança por segredo.

**Q22 · B**

O EC2 já publica esses eventos no barramento padrão.

**A** (errada): Não observa o ciclo de vida da instância.

**C** (errada): Não têm relação com o estado do EC2.

**D** (errada): É *polling*.

**Q23 · B**

Evita a exposição na origem e adiciona uma camada de mascaramento.

**A** (errada): Codificação é reversível e não protege.

**C** (errada): Mantém o dado exposto por mais tempo.

**D** (errada): Aumenta a exposição.

**Q24 · D**

O recurso permanece após a exclusão da stack.

**A** (errada): Solicita justamente a exclusão.

**B** (errada): Só define ordem de criação.

**C** (errada): Não altera o ciclo de vida.

**Q25 · A**

Testes gerados podem apenas confirmar o comportamento atual, inclusive um defeito; as asserções precisam refletir o requisito.

**B** (errada): Cobertura alta não garante que as regras foram verificadas.

**C** (errada): Passar não prova que a asserção está certa.

**D** (errada): Teste unitário não deve depender de produção.

**Q26 · C**

Concorrência = 200 requisições/s × 0,5 s.

**A** (errada): Ignora a duração.

**B** (errada): Divide pela duração em vez de multiplicar.

**D** (errada): Não decorre dos dados.

**Q27 · D**

Tem integração de rotação para credenciais do RDS.

**A** (errada): Criptografa, mas não tem rotação nativa.

**B** (errada): A rotação teria de ser construída.

**C** (errada): Não há rotação.

**Q28 · A, B**

Mostra o tempo de cada chamada downstream. Gera traces ponta a ponta.

**C** (errada): Não tem relação com rastreamento.

**D** (errada): Registra chamadas de API para auditoria, não a latência ponta a ponta.

**E** (errada): Não cria correlação nem medições.

**Q29 · C**

É um recurso nativo e pode notificar via SNS.

**A** (errada): Frágil e sem registro formal de aprovação.

**B** (errada): Complica o fluxo e não é uma aprovação.

**D** (errada): Tem limite de duração e exige código.

**Q30 · B**

Provisiona os recursos que o CDK usa para implantar naquele ambiente.

**A** (errada): Remove stacks.

**C** (errada): Apenas gera o template.

**D** (errada): Apenas compara mudanças.

**Q31 · B, E**

Um alarme acionado durante o deploy provoca rollback. O SAM cria a implantação gradual com CodeDeploy.

**A** (errada): Não permite deslocamento controlado de tráfego.

**C** (errada): Desloca todo o tráfego de uma vez.

**D** (errada): Bloqueia todas as invocações.

**Q32 · B**

Aplica a chave escolhida e registra o uso no CloudTrail.

**A** (errada): Não criptografa.

**C** (errada): Usa chaves gerenciadas pelo S3, sem a chave do cliente.

**D** (errada): Protege apenas o trânsito.

**Q33 · B**

O User Pool emite tokens; o Identity Pool os troca por credenciais.

**A** (errada): Não escala e distribui chaves de longo prazo.

**C** (errada): Pode ser extraída do aplicativo.

**D** (errada): Os JWTs não são credenciais AWS para chamar o S3 diretamente.

**Q34 · A**

O CloudWatch extrai as métricas de logs estruturados.

**B** (errada): É voltado à auditoria de chamadas de API.

**C** (errada): Avalia configurações de recursos.

**D** (errada): Acrescenta latência e chamadas.

**Q35 · A**

A integração proxy exige esse formato; qualquer outro gera 502.

**B** (errada): Timeout resultaria em 504.

**C** (errada): *Throttling* retorna 429.

**D** (errada): Não corrige uma resposta malformada.

**Q36 · B**

Declara os arquivos de saída do build.

**A** (errada): Executa comandos de instalação, sem declarar a saída.

**C** (errada): Guarda arquivos para acelerar builds futuros.

**D** (errada): Define variáveis de ambiente.

**Q37 · A**

O SDK obtém automaticamente credenciais temporárias e rotacionadas.

**B** (errada): Ela serve ao agente (baixar imagem, enviar logs), não à aplicação.

**C** (errada): Qualquer um com a imagem obtém as chaves.

**D** (errada): Chaves de longo prazo ficam expostas.

**Q38 · A**

A CPU alocada cresce proporcionalmente à memória, mesmo que a memória extra não seja usada.

**B** (errada): A Lambda não tem um ajuste separado de vCPU.

**C** (errada): Permite executar por mais tempo, sem acelerar nada.

**D** (errada): Dá mais disco, não mais CPU.

**Q39 · B**

Executa a função em várias configurações e compara custo e tempo.

**A** (errada): Pode alongar a duração e não ser o mais barato.

**C** (errada): O timeout não altera os recursos alocados.

**D** (errada): Pode pagar por recursos sem ganho.

**Q40 · D**

A fila Standard é *at-least-once*; a escrita condicional garante que só a primeira execução prossiga.

**A** (errada): Reduz respostas vazias, mas não impede reentrega.

**B** (errada): A retenção não influencia a quantidade de entregas.

**C** (errada): Isola falhas, mas não evita que a mensagem seja entregue duas vezes.

**Q41 · A**

Automatiza as transições e usa a classe mais barata para o acesso previsto.

**B** (errada): Custa mais sem necessidade.

**C** (errada): Código desnecessário diante do lifecycle nativo.

**D** (errada): O acesso frequente nos primeiros 30 dias ficaria inviável.

**Q42 · D**

Mantém ambientes já inicializados no período necessário.

**A** (errada): Não reduz a inicialização.

**B** (errada): Torna o fluxo assíncrono, o que não atende uma API síncrona.

**C** (errada): Reserva capacidade, mas não pré-inicializa ambientes.

**Q43 · D**

*Fan-out* com um buffer durável e independente por consumidor.

**A** (errada): Sem fila, uma indisponibilidade longa pode esgotar as tentativas de entrega.

**B** (errada): Cada mensagem seria processada por apenas um consumidor.

**C** (errada): Acopla fortemente e falha se qualquer um cair.

**Q44 · A, C**

O chamador também precisa da permissão. Define o que pode ser feito e quem pode assumir.

**B** (errada): Tabelas não devem ser expostas assim.

**D** (errada): Viola o requisito de não usar chaves de longo prazo.

**E** (errada): Conectividade de rede não concede permissão IAM.

**Q45 · A**

Só dispara quando ambas as condições estão em alarme.

**B** (errada): Cada um notificaria isoladamente.

**C** (errada): Não envia alerta.

**D** (errada): Não combina erro e latência da API.

**Q46 · D**

Entrega gerenciada, com buffer, conversão para Parquet e escala automática.

**A** (errada): SNS não tem o S3 como protocolo de assinatura.

**B** (errada): Gera muitos objetos pequenos e exige código de conversão.

**C** (errada): Exige gerenciar consumidores.

**Q47 · D**

Imagens podem ter até 10 GB.

**A** (errada): O limite de 250 MB inclui as layers.

**B** (errada): O limite total é de 4 KB.

**C** (errada): O limite descompactado de pacotes zip é de 250 MB.

**Q48 · B**

A chamada aguarda mensagens e reduz respostas vazias.

**A** (errada): Provoca processamento duplicado.

**C** (errada): Não resolve o *polling* vazio.

**D** (errada): Arrisca perder mensagens.

**Q49 · D, E**

O registro deixa de ser repetido indefinidamente e a referência a ele é enviada ao destino. O lote com erro é dividido até isolar o registro problemático.

**A** (errada): Mais registros ficariam presos ao mesmo erro.

**B** (errada): Streams não têm *visibility timeout*; isso é do SQS.

**C** (errada): Não trata o erro.

**Q50 · B**

Oferece estratégias graduais, validação e rollback por alarme.

**A** (errada): Mudar exige atualizar a configuração da função e não há rollout gradual nativo.

**C** (errada): É um repositório de pacotes.

**D** (errada): Armazena valores, sem estratégia de liberação e rollback.

**Q51 · D**

Permite lógica de validação personalizada e retorna uma política de acesso.

**A** (errada): Exige requisições assinadas com SigV4.

**B** (errada): Servem para identificar clientes e controlar cotas, não para autenticar.

**C** (errada): Só valida tokens do Cognito.

**Q52 · B**

O API Gateway compara os scopes do access token com os exigidos no método.

**A** (errada): Funciona, mas exige código repetido.

**C** (errada): Não controla autorização.

**D** (errada): Não avalia scopes do token.

**Q53 · B**

O ID permanece e o material antigo é mantido para descriptografar dados anteriores.

**A** (errada): Os dados cifrados com a chave excluída ficam irrecuperáveis.

**C** (errada): Muda o ID e exige gerenciamento manual.

**D** (errada): Não troca o material da chave KMS.

**Q54 · B**

A sugestão é uma hipótese: menos memória também reduz a CPU e pode aumentar a duração e o custo.

**A** (errada): A duração pode crescer e anular a economia.

**C** (errada): Respostas repetidas não são uma medição.

**D** (errada): A ferramenta é útil quando a sugestão é validada.

**Q55 · A**

`Query` com `ScanIndexForward=false` retorna as maiores pontuações.

**B** (errada): Não busca todos os jogadores de um jogo.

**C** (errada): O LSI usa a mesma chave de partição da tabela.

**D** (errada): Lê a tabela inteira a cada consulta.

**Q56 · A**

Cria um lote extra primeiro e preserva a capacidade.

**B** (errada): Causa indisponibilidade.

**C** (errada): Mantém a capacidade, mas cria um grupo completo, com custo adicional maior.

**D** (errada): Reduz a capacidade enquanto cada lote é atualizado.

**Q57 · A**

Aplica políticas sobre entradas e saídas.

**B** (errada): Ajudam, mas não são um controle confiável.

**C** (errada): Procura vulnerabilidades em cargas de trabalho.

**D** (errada): Não entende temas nem mascara a resposta do modelo.

**Q58 · B, D**

Executa a função localmente com o evento. Gera o JSON de um evento de exemplo.

**A** (errada): Publica a aplicação no repositório de aplicações serverless.

**C** (errada): Remove a stack.

**E** (errada): Implanta na AWS.

**Q59 · C**

Permite validar o ambiente novo antes de deslocar o tráfego.

**A** (errada): Não controla tráfego nem teste.

**B** (errada): Causa indisponibilidade e não testa antes.

**D** (errada): Não é suportada para ECS.

**Q60 · A**

O CloudFront exige que certificados do ACM estejam nessa região.

**B** (errada): O CloudFront é global e exige `us-east-1`.

**C** (errada): Certificados de outras regiões não podem ser associados à distribuição.

**D** (errada): A região da origem não determina o certificado do CloudFront.

**Q61 · C**

É o hook de verificação, executado após `ApplicationStart`.

**A** (errada): Roda antes de instalar os novos arquivos.

**B** (errada): Roda antes de a aplicação ser iniciada.

**D** (errada): Serve para parar a versão anterior.

**Q62 · D**

Um único template se adapta ao ambiente na criação da stack.

**A** (errada): Cria *drift*.

**B** (errada): Expõe valores, não configura recursos.

**C** (errada): Aumenta a duplicação e o risco de divergência.

**Q63 · C**

Enquanto falha, o pod sai dos endpoints do Service sem reiniciar o contêiner.

**A** (errada): Não controla o roteamento.

**B** (errada): Pods não prontos ainda podem receber tráfego.

**D** (errada): Pode reiniciar o contêiner durante o carregamento.

**Q64 · C**

Garante atomicidade entre vários itens.

**A** (errada): A segunda pode falhar depois de a primeira ter sido aplicada.

**B** (errada): Não é atômica; parte do lote pode falhar.

**D** (errada): Consistência de leitura não fornece atomicidade.

**Q65 · C**

Filtra e agrega campos de logs estruturados.

**A** (errada): Controlam a amostragem de traces.

**B** (errada): Não conta erros em logs.

**D** (errada): Lento e desnecessário.
