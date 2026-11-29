---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 6
data: 2026-11-28
questoes: 65
---

# 📝 Simulado 6 — AWS Certified Developer – Associate (DVA-C03) · cenários longos

**Data de elaboração:** 28/11/2026 · **Tempo:** 130 min, sem consulta · **Questões:** 65

> **Estilo:** cenários mais longos, alternativas que diferem em detalhes, trechos de código e domínios misturados. Escolha única, ou duas quando indicado "Selecione DUAS".
> Questões geradas por IA, **sem calibração com a prova real**: a nota não prevê aprovação. Se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado 6".

---

**Q1.** Um assistente de IA da AWS sugere adicionar um cache em memória, fora do handler, para os preços consultados por uma função Lambda, o que reduziria leituras no banco. A regra de negócio permite preços com até 60 segundos de atraso. Qual implementação aproveita a sugestão e respeita a regra?
- [ ] A. Guardar os preços sem expiração, pois o serviço recicla os ambientes de execução com intervalo menor que 60 segundos.
- [ ] B. Configurar o timeout da função como 60 segundos, para que o cache em memória expire junto com cada execução.
- [ ] C. Guardar os preços em `/tmp` sem expiração, pois o conteúdo é compartilhado e atualizado entre todos os ambientes.
- [ ] D. Guardar cada preço com o horário da leitura e consultar o banco novamente quando a entrada tiver mais de 60 segundos.

**Q2.** Uma aplicação precisa verificar, com as mesmas políticas de um Amazon Bedrock Guardrail, textos gerados por um modelo hospedado **fora** do Bedrock, antes de exibi-los ao usuário. A equipe não quer invocar um modelo do Bedrock só para fazer essa verificação. Qual solução atende?
- [ ] A. Associar o guardrail ao VPC endpoint do Bedrock, para que todo tráfego de saída da aplicação passe pelas políticas dele.
- [ ] B. Chamar a API `ApplyGuardrail` com o identificador e a versão do guardrail, enviando o texto como saída a ser avaliada.
- [ ] C. Chamar `Converse` com `guardrailConfig` e um modelo de baixo custo, pedindo que repita o texto para que o guardrail o avalie.
- [ ] D. Chamar `InvokeModel` com o cabeçalho do guardrail e o identificador do modelo externo, para que o Bedrock intercepte a resposta.

**Q3.** Um produtor envia eventos em JSON para uma fila SQS. Uma nova versão passará a incluir campos opcionais e, por semanas, consumidores antigos e novos vão conviver. Mensagens antigas também podem ser reprocessadas a partir da DLQ. Qual prática de serialização reduz o risco de quebrar o processamento?
- [ ] A. Adicionar os novos campos como obrigatórios e esvaziar a fila e a DLQ antes de cada deploy dos consumidores.
- [ ] B. Versionar o esquema, renomear os campos antigos para o novo padrão e fazer os consumidores rejeitarem mensagens com campos desconhecidos durante a transição.
- [ ] C. Versionar o esquema, apenas adicionar campos opcionais e fazer os consumidores ignorarem campos desconhecidos e aplicarem padrões aos ausentes.
- [ ] D. Serializar o objeto nativo da linguagem do produtor em Base64, para que os consumidores recebam exatamente a mesma estrutura de classes.

**Q4.** Uma API em Lambda é implantada com SAM. A equipe quer enviar uma pequena parte do tráfego à nova versão por alguns minutos antes de mudar todo o restante, e reverter automaticamente se a taxa de erros **da nova versão** subir. Os clientes invocam a função por um alias. Selecione DUAS configurações.
- [ ] A. Definir uma `DeploymentPreference` do tipo linear com um único incremento de 100% depois do período de espera.
- [ ] B. Incluir em `DeploymentPreference` um alarme sobre os erros do alias, filtrado pela versão nova.
- [ ] C. Criar um alarme de erros da função inteira e configurar uma notificação SNS para a equipe decidir pelo rollback.
- [ ] D. Definir `AutoPublishAlias` e uma `DeploymentPreference` do tipo canary na função.
- [ ] E. Configurar *provisioned concurrency* na nova versão com 10% do total, para limitar a parcela do tráfego recebido.

**Q5.** Uma equipe criou um *metric filter* para contar a mensagem `PAYMENT_TIMEOUT` e um alarme sobre a métrica. A mensagem apareceu centenas de vezes ontem, mas o gráfico da métrica não mostra nada desse período. Novas ocorrências aparecem corretamente. Além disso, nos períodos sem erro o alarme fica em `INSUFFICIENT_DATA`. Qual explicação está correta?
- [ ] A. O padrão do filtro está incorreto, pois um filtro válido preencheria o histórico e publicaria zero em todos os períodos.
- [ ] B. Metric filters processam eventos antigos com atraso de 24 horas; o alarme sairá do estado atual quando o reprocessamento terminar.
- [ ] C. Metric filters não processam eventos antigos; para períodos sem ocorrências, configurar o tratamento de dados ausentes no alarme.
- [ ] D. O log group precisa de retenção infinita para métricas retroativas, e o alarme exige um período mínimo de uma hora.

**Q6.** Um serviço em contêineres no ECS Fargate está instrumentado com o SDK do AWS X-Ray, mas nenhum trace aparece no console. A aplicação não registra erros de negócio. A definição de tarefa tem somente o contêiner da aplicação. Selecione DUAS ações necessárias para o envio dos traces com essa instrumentação.
- [ ] A. Conceder somente à *task execution role* as permissões do X-Ray, usadas pelo código durante o envio dos segmentos.
- [ ] B. Adicionar à tarefa um contêiner *sidecar* com o daemon do X-Ray, ou um coletor compatível, recebendo os segmentos.
- [ ] C. Habilitar o *active tracing* no cluster do ECS, o que injeta automaticamente o daemon em todas as tarefas Fargate.
- [ ] D. Expor a porta UDP 2000 no security group para a internet, para que o serviço X-Ray busque os segmentos na tarefa.
- [ ] E. Conceder à *task role* as permissões para enviar segmentos de trace ao X-Ray.

**Q7.** Um desenvolvedor usa um assistente de IA da AWS para investigar erros intermitentes. O assistente conclui que a causa é falta de memória e sugere dobrá-la. Os relatórios da Lambda mostram `Max Memory Used` de 180 MB com 1.024 MB configurados, e os erros registrados são timeouts de uma API externa. O que fazer?
- [ ] A. Dobrar a memória como sugerido, pois o assistente analisou os logs, e reavaliar a taxa de erros depois de uma semana em produção com tráfego real.
- [ ] B. Enviar ao assistente o dump completo do ambiente, com credenciais, para que ele refaça a análise com todo o contexto.
- [ ] C. Rejeitar a hipótese com base nas evidências, fornecer ao assistente logs e traces das falhas, sem segredos, e investigar a chamada externa.
- [ ] D. Aumentar o timeout da função para o máximo de 15 minutos, para que todas as chamadas externas tenham tempo de terminar antes de a função ser interrompida.

**Q8.** Uma API REST usa integração Lambda proxy. Alguns usuários recebem `502`. Os logs da função mostram execução concluída sem erros em todos os casos. Os logs de execução do API Gateway registram resposta malformada. O trecho abaixo é o retorno da função. Qual é a causa?
```javascript
return {
  statusCode: 200,
  headers: { 'Content-Type': 'application/json' },
  body: { orderId: id, status: 'OK' }
};
```
- [ ] A. Falta o cabeçalho `Access-Control-Allow-Origin`, sem o qual o API Gateway considera a resposta malformada.
- [ ] B. O campo `body` é um objeto; na integração proxy ele precisa ser uma string, por exemplo com `JSON.stringify`.
- [ ] C. Falta o campo `isBase64Encoded`, obrigatório em toda resposta JSON enviada por uma integração proxy.
- [ ] D. O campo `statusCode` é um número; na integração proxy ele precisa ser enviado como uma chave chamada `status`.

**Q9.** Os clientes relatam respostas lentas em uma API. No CloudWatch, a métrica `Latency` do API Gateway tem p99 de 4,2 s, e `IntegrationLatency` tem p99 de 4,1 s. A métrica `Duration` da função Lambda tem p99 de 900 ms. A função é invocada de forma síncrona e não há erros. O que o desenvolvedor deve investigar primeiro?
- [ ] A. O tempo gasto pelo API Gateway antes da integração, como o authorizer e a validação, que explica a diferença para a duração da função do handler.
- [ ] B. O tempo gasto dentro da integração mas fora do handler, como a inicialização de ambientes, observando `Init Duration` nos logs e os traces.
- [ ] C. O código do handler, aumentando a memória da função, pois quase toda a latência da API é consumida durante a execução do código.
- [ ] D. A rede entre os clientes e o API Gateway, habilitando o cache do stage para reduzir o tempo de transferência das respostas.

**Q10.** Um serviço recebe documentos que serão criptografados mais tarde por um trabalhador separado. O componente de ingestão precisa criar e armazenar, para cada documento, uma chave de dados protegida pelo KMS, mas por política de segurança **nunca** pode ter acesso à chave de dados em texto claro. Qual operação a ingestão deve chamar?
- [ ] A. `GenerateRandom`, usando os bytes retornados como chave de dados e guardando-os junto ao documento para o trabalhador.
- [ ] B. `Encrypt`, enviando o documento ao KMS para receber uma chave de dados criptografada associada ao conteúdo.
- [ ] C. `GenerateDataKey`, armazenando a cópia criptografada e descartando imediatamente da memória a cópia em texto claro recebida.
- [ ] D. `GenerateDataKeyWithoutPlaintext`, armazenando a chave criptografada para o trabalhador descriptografar quando for usá-la.

**Q11.** Uma função Lambda foi associada a subnets privadas para acessar um banco Aurora. Depois da mudança, o acesso ao banco funciona, mas a leitura de um segredo no Secrets Manager passa a expirar por timeout. A empresa não permite tráfego pela internet, e as subnets não têm rota para um NAT gateway. A *execution role* já permite ler o segredo. Qual é a solução?
- [ ] A. Criar um VPC endpoint de interface para o Secrets Manager, com security group que permita HTTPS a partir da função.
- [ ] B. Mover a função para uma subnet pública, mantendo o security group, para que ela receba um IP público e alcance o serviço.
- [ ] C. Adicionar na resource policy do segredo uma permissão para o security group da função, liberando a conexão pela porta 443.
- [ ] D. Criar um VPC endpoint do tipo gateway para o Secrets Manager e associá-lo às route tables das subnets privadas.

**Q12.** Uma aplicação chama um modelo no Amazon Bedrock com a API `Converse`. Em horários de pico, parte das chamadas falha com `ThrottlingException`, e respostas longas fazem o usuário esperar vários segundos sem nenhum retorno na tela. O modelo precisa continuar o mesmo. Selecione DUAS mudanças de código que tratam esses dois problemas.
- [ ] A. Usar `ConverseStream` e exibir os trechos da resposta conforme chegam.
- [ ] B. Enviar a mesma requisição várias vezes em paralelo e usar a primeira que retornar com sucesso.
- [ ] C. Aumentar `maxTokens` na configuração de inferência, para que o modelo conclua a resposta em menos tempo.
- [ ] D. Aplicar retry com backoff exponencial e jitter, com número máximo de tentativas, nas chamadas limitadas.
- [ ] E. Repetir imediatamente cada chamada limitada, sem limite de tentativas, até receber uma resposta completa.

**Q13.** Um bug crítico foi encontrado na versão em produção, identificada pela tag Git `v3.4.0`. A branch `main` já contém funcionalidades ainda não aprovadas. A equipe precisa publicar somente a correção. Qual fluxo atende com MENOR risco?
- [ ] A. Editar o pacote implantado diretamente no console para corrigir o bug e registrar a mudança depois no repositório principal da equipe.
- [ ] B. Aplicar a correção na `main`, marcar o commit mais recente como `v3.4.1` e implantar essa tag em produção, depois de executar o pipeline completo de testes.
- [ ] C. Criar uma branch a partir da tag `v3.4.0`, aplicar e testar a correção, marcar `v3.4.1` e depois integrar a correção também na `main`.
- [ ] D. Mover a tag `v3.4.0` para um novo commit com a correção feita na `main` e executar o pipeline outra vez.

**Q14.** Uma aplicação grava sessões no DynamoDB com o atributo `expiresAt`, em segundos desde a época Unix, e o TTL está habilitado nesse atributo. Testes mostram que sessões vencidas ainda aparecem em consultas por algum tempo. A regra de negócio determina que uma sessão vencida nunca pode ser aceita. O que o desenvolvedor deve fazer?
- [ ] A. Habilitar o DynamoDB Streams, que antecipa a remoção ao publicar um evento no momento em que o TTL do item vence.
- [ ] B. Usar leituras fortemente consistentes, que fazem o DynamoDB ocultar os itens cujo TTL já venceu antes da exclusão.
- [ ] C. Manter o TTL para a limpeza e rejeitar na aplicação, ou com filtro na consulta, os itens cujo `expiresAt` já passou.
- [ ] D. Gravar `expiresAt` em milissegundos, para que o DynamoDB exclua cada item no instante exato em que a sessão vencer.

**Q15.** Um serviço ECS no Fargate usa a imagem `api:latest` do ECR. A equipe publica uma nova imagem com a mesma tag, mas as tarefas em execução continuam com o código antigo. Além disso, em um rollback não é possível saber qual versão estava em produção. Qual prática resolve os dois problemas?
- [ ] A. Manter a tag `latest`, habilitar a imutabilidade de tags no repositório e reiniciar as tarefas depois de cada publicação.
- [ ] B. Publicar com tag única, mas manter a definição de tarefa apontando para `latest` e escalar o serviço para zero e de volta para forçar a troca.
- [ ] C. Manter a tag `latest` e habilitar *image scanning*, que faz o ECS substituir as tarefas quando uma imagem nova é analisada no momento do push.
- [ ] D. Publicar cada build com uma tag única e imutável, registrar nova revisão da definição de tarefa e atualizar o serviço para ela.

**Q16.** Uma tabela DynamoDB provisionada armazena leituras de sensores. A aplicação executa, 20 vezes por segundo, uma `Query` que retorna 40 itens de 1,5 KB da mesma partição, usando leitura **eventualmente consistente**. Nenhum filtro é aplicado e o resultado cabe em uma página. Qual é a capacidade de leitura mínima necessária, em RCUs, para sustentar essa carga?
- [ ] A. 800 RCUs
- [ ] B. 150 RCUs
- [ ] C. 400 RCUs
- [ ] D. 300 RCUs

**Q17.** Uma API síncrona em Lambda recebe tráfego previsível das 8h às 18h, com pico logo na abertura. Com *provisioned concurrency* configurada no alias `live`, a equipe ainda vê *cold starts* em todas as invocações. A integração do API Gateway aponta para o ARN da função sem qualificador. O que corrigir?
- [ ] A. Aumentar o valor provisionado até igualar a cota da conta, para que o serviço o aplique também ao ARN sem qualificador.
- [ ] B. Configurar *reserved concurrency* igual à provisionada, para que invocações sem qualificador usem os ambientes já inicializados.
- [ ] C. Mover a *provisioned concurrency* para `$LATEST`, que atende as invocações feitas pelo ARN sem qualificador.
- [ ] D. Apontar a integração para o ARN do alias `live` e conceder ao API Gateway permissão para invocar esse alias.

**Q18.** Um desenvolvedor usa um assistente de IA da AWS para refatorar uma função que calcula permissões de acesso. O assistente produz um código mais curto, que passa nos testes existentes. Os testes cobrem somente usuários com acesso permitido. Antes do merge, qual ação trata o MAIOR risco dessa mudança?
- [ ] A. Escrever testes para os casos em que o acesso deve ser negado, a partir das regras de negócio, e revisar as diferenças de comportamento.
- [ ] B. Medir a duração da função antes e depois da refatoração e aprovar a mudança se a versão nova for mais rápida e usar menos memória.
- [ ] C. Pedir ao assistente que explique a refatoração e anexar a explicação ao pull request como evidência de equivalência do comportamento entre as versões.
- [ ] D. Aumentar a cobertura de linhas gerando mais casos de usuários com acesso permitido, até que todas as linhas sejam executadas.

**Q19.** Uma aplicação grava logs em JSON com os campos `level`, `tenantId` e `latencyMs`. O desenvolvedor precisa listar os cinco *tenants* com maior p95 de latência na última hora, considerando somente registros de nível `INFO`. Qual consulta do CloudWatch Logs Insights atende?
- [ ] A. `filter level = "INFO" | stats avg(latencyMs) as p95 by tenantId | sort p95 desc | limit 5`
- [ ] B. `stats pct(latencyMs, 95) as p95 by tenantId | filter level = "INFO" | sort p95 desc | limit 5`
- [ ] C. `filter level = "INFO" | stats pct(latencyMs, 95) as p95 by tenantId | sort p95 desc | limit 5`
- [ ] D. `filter level = "INFO" | sort latencyMs desc | limit 5 | stats pct(latencyMs, 95) as p95 by tenantId`

**Q20.** Uma equipe publica um domínio personalizado em uma API REST **regional** na região `sa-east-1` e quer um certificado público com renovação automática. O DNS está no Route 53. Onde o certificado do ACM deve ser solicitado, e qual validação favorece a renovação sem ação manual?
- [ ] A. Em `sa-east-1`, com validação por e-mail, aprovando a mensagem enviada ao contato do domínio.
- [ ] B. Em qualquer região, com validação por DNS, pois certificados do ACM são recursos globais.
- [ ] C. Em `us-east-1`, com validação por DNS, mantendo o registro de validação na zona hospedada.
- [ ] D. Em `sa-east-1`, com validação por DNS, mantendo o registro de validação na zona.

**Q21.** Uma função Lambda consulta todos os pedidos pendentes de um cliente em uma tabela DynamoDB. A chave de partição é `customerId`, e o código usa `Query` com um `FilterExpression` sobre o atributo `status`. Para clientes com histórico grande, a função retorna só parte dos pedidos pendentes, às vezes nenhum, embora eles existam. Nenhum erro é registrado. O que o desenvolvedor deve fazer?
```python
resp = table.query(
    KeyConditionExpression=Key('customerId').eq(cid),
    FilterExpression=Attr('status').eq('PENDING'))
return resp['Items']
```
- [ ] A. Repetir a `Query` somente quando `Items` vier com resultados, usando como `ExclusiveStartKey` a chave do último item retornado, até vir uma página vazia.
- [ ] B. Repetir a `Query` enquanto a resposta contiver `LastEvaluatedKey`, passando esse valor em `ExclusiveStartKey` e acumulando os itens.
- [ ] C. Aumentar o valor de `Limit` na `Query` para que o DynamoDB aplique o filtro a todos os itens do cliente em uma única chamada.
- [ ] D. Acrescentar `ConsistentRead=True` à `Query`, para que os pedidos gravados recentemente sejam considerados pelo filtro.

**Q22.** Um pipeline precisa receber eventos de telemetria, permitir que duas aplicações os processem de forma independente com latência baixa e permitir reprocessar os últimos três dias após a correção de um erro. Os eventos de um mesmo dispositivo precisam ser lidos em ordem. Qual solução atende?
- [ ] A. Amazon Data Firehose com buffer mínimo, entregando às duas aplicações e mantendo três dias de registros no próprio serviço para releitura.
- [ ] B. Kinesis Data Streams com retenção estendida para pelo menos 72 horas e o ID do dispositivo como chave de partição.
- [ ] C. Uma fila SQS FIFO com o ID do dispositivo como `MessageGroupId` e retenção de quatro dias, lida pelas duas aplicações.
- [ ] D. Um tópico SNS FIFO com duas filas assinantes e retenção de três dias nas filas, reprocessando as mensagens já consumidas.

**Q23.** Um desenvolvedor usa AWS SAM e precisa testar localmente uma API com duas funções Lambda. As funções leem o nome da tabela de uma variável de ambiente, e o valor local deve ser diferente do definido no template. Os desenvolvedores querem enviar requisições HTTP ao ambiente local. Selecione DUAS ações.
- [ ] A. Passar um arquivo JSON com os valores locais pela opção `--env-vars`.
- [ ] B. Passar os valores locais pela opção `--parameter-overrides`, que altera diretamente variáveis literais declaradas nas funções.
- [ ] C. Executar `sam local start-api` para expor os endpoints definidos no template em um servidor HTTP local.
- [ ] D. Executar `sam sync --watch`, que mantém uma cópia local da API e redireciona as chamadas HTTP para ela.
- [ ] E. Executar `sam local start-lambda`, que cria as rotas HTTP definidas nos eventos do tipo `Api` do template.

**Q24.** Uma função Lambda processa milhares de pedidos por segundo. A equipe quer uma métrica de pedidos rejeitados por região de venda, sem chamadas síncronas a APIs de métricas, e também quer consultar o ID de cada pedido nos logs. O ID não deve gerar uma métrica por pedido. Qual implementação atende?
- [ ] A. Emitir logs no formato EMF com região como dimensão da métrica e o ID do pedido como propriedade fora das dimensões.
- [ ] B. Chamar `PutMetricData` a cada pedido, com a região como dimensão e o ID do pedido como unidade da métrica.
- [ ] C. Criar um *metric filter* separado para cada ID de pedido, usando o nome da região como nome da métrica.
- [ ] D. Emitir logs no formato EMF com região e ID do pedido como dimensões, para permitir consultar cada pedido pela métrica.

**Q25.** Um template do CloudFormation define uma tabela DynamoDB com a propriedade `TableName` fixa. Um desenvolvedor altera o esquema de chaves da tabela e executa a atualização, que falha informando que não é possível atualizar uma stack quando um recurso com nome personalizado exige substituição. Por que isso ocorre?
- [ ] A. A mudança exige criar um recurso substituto antes de remover o atual, e o novo não pode usar o mesmo nome físico enquanto o antigo existe.
- [ ] B. A tabela com nome fixo recebe proteção contra exclusão automaticamente, e é preciso desativá-la antes de atualizar o esquema das chaves da tabela.
- [ ] C. A propriedade `TableName` torna o recurso imutável, e qualquer alteração nele, mesmo de capacidade, passa a ser rejeitada.
- [ ] D. A mudança no esquema de chaves só pode ser aplicada por um *change set*, e atualizações diretas rejeitam recursos com nome fixo que exige substituição.

**Q26.** Uma atualização de stack do CloudFormation falhou e, durante o rollback, um recurso não pôde ser restaurado porque havia sido excluído manualmente. A stack está em `UPDATE_ROLLBACK_FAILED` e contém um banco de dados de produção que não pode ser recriado. O que o desenvolvedor deve fazer?
- [ ] A. Executar a detecção de *drift*, que recria o recurso excluído e move a stack para `UPDATE_ROLLBACK_COMPLETE`.
- [ ] B. Excluir a stack e criá-la novamente a partir do último template válido, definindo `DeletionPolicy: Retain` nesse novo template.
- [ ] C. Executar `update-stack` com o último template válido e a opção de desabilitar rollback, para sobrescrever o estado com falha.
- [ ] D. Corrigir a causa quando possível e executar *continue update rollback*, indicando, se necessário, os recursos a ignorar; depois reconciliar o template com a realidade.

**Q27.** Uma equipe usa o mesmo artefato de uma função Lambda em homologação e produção. Um limite de negócio precisa mudar sem novo deploy, de forma gradual, com validação do formato antes da liberação e reversão se um alarme disparar. A função é muito acionada e não pode buscar a configuração remota a cada invocação. Qual solução atende?
- [ ] A. Um arquivo JSON no S3 com versionamento, carregado fora do handler e revertido por uma função acionada pelo alarme.
- [ ] B. Parameter Store com versionamento e política de parâmetro, lido pela função a cada invocação com `WithDecryption`.
- [ ] C. AWS AppConfig com validador, estratégia gradual e alarme, lido pela extensão do AppConfig para Lambda.
- [ ] D. Variáveis de ambiente atualizadas pelo CloudFormation, com `DeploymentPreference` canary e um alarme de erros.

**Q28.** Uma função Lambda na conta A precisa enviar mensagens para uma fila SQS na conta B. A fila usa SSE com uma chave KMS gerenciada pelo cliente, também na conta B. A *execution role* já tem `sqs:SendMessage` para o ARN da fila, e a política da fila permite essa role. O envio falha com erro de acesso do KMS. Selecione DUAS permissões que precisam ser adicionadas.
- [ ] A. Na política IAM da role, na conta A, permitir `kms:GenerateDataKey` e `kms:Decrypt` no ARN da chave.
- [ ] B. Na política IAM da role, na conta A, permitir `kms:CreateGrant` em todas as chaves da conta B.
- [ ] C. Na política da fila, na conta B, incluir as ações `kms:GenerateDataKey` e `kms:Decrypt` para a role da função.
- [ ] D. Na *trust policy* da role, na conta A, permitir que o serviço `kms.amazonaws.com` assuma a role durante o envio.
- [ ] E. Na política da chave, na conta B, permitir `kms:GenerateDataKey` e `kms:Decrypt` à role da função.

**Q29.** Um deploy com SAM falha, e a stack entra em rollback. A saída do terminal mostra várias linhas com `Resource creation cancelled` e, entre elas, uma função Lambda com a mensagem de que a role informada não pode ser assumida pelo serviço. A role foi criada manualmente. Qual é a correção?
- [ ] A. Conceder `iam:PassRole` à própria execution role, para que ela possa se entregar ao serviço durante o deploy.
- [ ] B. Ajustar a *trust policy* da role para permitir que `lambda.amazonaws.com` execute `sts:AssumeRole`.
- [ ] C. Ajustar a *permissions policy* da role para permitir `sts:AssumeRole` no ARN da própria função Lambda.
- [ ] D. Excluir os recursos cancelados e repetir o deploy, pois as mensagens de cancelamento indicam a origem da falha.

**Q30.** Uma API REST usa um Lambda authorizer do tipo `TOKEN`, com cache de 300 segundos. O authorizer valida o token e devolve uma política que permite somente o `methodArn` recebido. Um usuário consegue chamar `GET /orders`, mas logo em seguida recebe 403 ao chamar `POST /orders` com o mesmo token. Após alguns minutos, o `POST` funciona e o `GET` passa a falhar. O token é válido para os dois. Qual correção atende mantendo o cache?
- [ ] A. Retornar 401 quando o método mudar, para que o API Gateway descarte a entrada em cache e execute o authorizer novamente.
- [ ] B. Aumentar o TTL do cache para o tempo de validade do token, para que a primeira política permaneça disponível durante toda a sessão.
- [ ] C. Devolver uma política que cubra todos os métodos e recursos que o usuário pode acessar, em vez de apenas o `methodArn` da primeira chamada.
- [ ] D. Devolver a mesma política, incluindo o `methodArn` no campo `principalId`, para que o API Gateway crie uma entrada de cache por método distinto.

**Q31.** Uma equipe usa um assistente de IA da AWS para gerar testes de integração de uma API. Os testes gerados criam recursos reais em uma conta de testes, usam valores fixos e às vezes falham quando executados em paralelo pelo pipeline. Qual ajuste torna os testes adequados à automação?
- [ ] A. Pedir ao assistente que adicione novas tentativas a cada teste que falhar, até que a execução paralela do pipeline fique verde.
- [ ] B. Manter os valores fixos e remover as asserções que falham de forma intermitente, preservando a cobertura de código.
- [ ] C. Executar os testes gerados em produção, onde há mais capacidade, mantendo os valores fixos para facilitar a comparação.
- [ ] D. Revisar os testes para usar dados com identificadores únicos por execução, verificar o comportamento esperado e limpar os recursos mesmo em caso de falha.

**Q32.** Um desenvolvedor precisa de um par de chaves para acessar por SSH uma instância EC2 Linux de desenvolvimento. A política da empresa determina que a chave privada seja gerada na máquina do desenvolvedor e nunca seja enviada à AWS. Qual procedimento atende?
- [ ] A. Criar o *key pair* no console do EC2, baixar o arquivo da chave privada e apagar o download depois do primeiro acesso.
- [ ] B. Gerar o par localmente com `ssh-keygen` e importar somente a chave pública como *key pair* do EC2.
- [ ] C. Criar uma chave assimétrica no AWS KMS e exportar a chave privada para usar como identidade no cliente SSH.
- [ ] D. Gerar o par localmente com `ssh-keygen` e importar a chave privada no EC2 para que o serviço derive a chave pública.

**Q33.** Mensagens que falham em uma fila SQS Standard vão para uma DLQ após três recebimentos. A fila de origem e a DLQ têm retenção de 4 dias. A equipe percebeu que algumas mensagens desaparecem da DLQ pouco depois de chegar, antes de serem analisadas. As mensagens haviam esperado muito tempo na fila de origem. Qual é a correção?
- [ ] A. Aumentar o *visibility timeout* da DLQ para 12 horas.
- [ ] B. Aumentar o `maxReceiveCount` da fila de origem para 10.
- [ ] C. Habilitar *long polling* na DLQ com espera de 20 segundos.
- [ ] D. Configurar na DLQ uma retenção maior que a da fila de origem.

**Q34.** Um serviço publica eventos `OrderUpdated` em um barramento personalizado do EventBridge. A equipe de fraude quer receber somente pedidos com valor acima de 5.000 e país diferente de `BR`, sem executar código para descartar eventos. O evento já traz os campos `detail.total`, numérico, e `detail.country`. Qual configuração atende?
- [ ] A. Uma regra com *event pattern* que combine filtro numérico em `detail.total` e `anything-but` em `detail.country`, com a fila de fraude como alvo.
- [ ] B. Duas regras, uma para cada critério, com a mesma fila como alvo, para que a fila receba somente os eventos que satisfaçam as duas ao mesmo tempo.
- [ ] C. Um *schema* no EventBridge Schema Registry com restrições de valor mínimo e de país, associado ao barramento como validação.
- [ ] D. Uma regra que capture todos os `OrderUpdated` e use um *input transformer* para remover os pedidos que não atendem aos dois critérios definidos.

**Q35.** Uma equipe implanta uma função Lambda com CodeDeploy usando uma função de validação no hook `BeforeAllowTraffic`. Os testes da função de validação terminam com sucesso em poucos segundos, como mostram os logs, mas o deployment fica parado no hook e depois falha por tempo esgotado. O que está faltando?
- [ ] A. A função que está sendo implantada deve enviar um sinal com `cfn-signal` depois que a função de validação terminar os testes no ambiente.
- [ ] B. A função de validação deve retornar um objeto com `statusCode` 200 e o campo `status` igual a `Succeeded` no corpo da resposta da função de validação.
- [ ] C. A função de validação deve chamar `PutLifecycleEventHookExecutionStatus` com os IDs recebidos no evento e o status `Succeeded` ou `Failed`.
- [ ] D. A função de validação deve ser declarada no hook `ValidateService`, que é o único que aguarda o retorno de funções Lambda.

**Q36.** Uma função Lambda processa uma fila SQS Standard com lotes de 10 mensagens e `ReportBatchItemFailures` habilitado. O timeout da função é de 60 segundos e o *visibility timeout* da fila é de 60 segundos. Nos picos, há *throttling* da função e mensagens válidas vão para a DLQ, configurada com `maxReceiveCount` igual a 2. Selecione DUAS alterações que reduzem esse problema.
- [ ] A. Reduzir o *visibility timeout* para 30 segundos, para que as mensagens limitadas voltem a ficar disponíveis mais cedo.
- [ ] B. Aumentar o *visibility timeout* da fila para pelo menos seis vezes o timeout da função.
- [ ] C. Aumentar o `maxReceiveCount` da fila de origem para pelo menos 5.
- [ ] D. Remover `ReportBatchItemFailures`, para que o lote inteiro retorne à fila sempre que uma mensagem falhar.
- [ ] E. Configurar um *destination* de falha na função, para receber os eventos que a fila entregar durante o *throttling*.

**Q37.** Um agente de IA recebe pedidos de usuários e chama uma ferramenta que consulta faturas. A ferramenta aceita o parâmetro `accountId`, que hoje é preenchido pelo modelo a partir da conversa. Um teste mostrou que um usuário consegue obter faturas de outra conta pedindo isso no chat. Qual correção elimina o problema?
- [ ] A. Validar no backend que o `accountId` informado pelo modelo existe e tem o formato correto antes de consultar as faturas.
- [ ] B. Aplicar um guardrail com *denied topic* sobre faturas de terceiros e manter o parâmetro preenchido pelo modelo.
- [ ] C. Incluir no prompt de sistema a instrução de usar somente o `accountId` do próprio usuário e recusar pedidos sobre outras contas.
- [ ] D. Fazer a ferramenta obter a conta da identidade autenticada da sessão e validar a autorização no backend, ignorando o valor escolhido pelo modelo.

**Q38.** Uma aplicação usa ElastiCache com *lazy loading* e TTL de 10 minutos para o cadastro de produtos. Quando o preço é alterado, os clientes não podem ver o valor antigo por mais de alguns segundos. As atualizações são raras, as leituras são muito frequentes, e todas as gravações passam por um único serviço. Qual mudança atende sem reduzir significativamente a taxa de acerto?
- [ ] A. Adicionar réplicas de leitura ao cluster do cache, para que a replicação entregue o preço novo a todos os nós em poucos segundos.
- [ ] B. Reduzir o TTL de todas as chaves para 5 segundos, para que cada produto seja recarregado do banco logo após qualquer alteração.
- [ ] C. No serviço de gravação, atualizar o banco e em seguida atualizar ou invalidar a chave do produto no cache, mantendo o TTL.
- [ ] D. Gravar o novo preço somente no cache e deixar o item expirar, persistindo o valor no banco quando a chave for removida.

**Q39.** Uma função de pagamentos registra o evento recebido no CloudWatch Logs para depuração. Uma auditoria encontrou números de cartão nos logs. O desenvolvedor precisa impedir que novos números sejam gravados em texto claro e manter os demais campos para diagnóstico. Qual abordagem atende de forma MAIS confiável?
- [ ] A. Sanitizar o evento no código, antes do registro, mascarando os campos sensíveis com uma lista explícita do que pode ser registrado.
- [ ] B. Criptografar o log group com uma chave KMS gerenciada pelo cliente e restringir `kms:Decrypt` à equipe de segurança.
- [ ] C. Criar um *metric filter* que detecte o padrão de cartão e acione uma função que apague o log stream correspondente assim que o padrão for encontrado.
- [ ] D. Reduzir a retenção do log group para um dia e exportar para o S3 somente as linhas que não contenham números de cartão em texto claro.

**Q40.** Uma tabela DynamoDB de pedidos tem um índice secundário global (GSI) por `status`. A tabela e o índice usam capacidade provisionada. Durante uma campanha, as gravações na tabela começam a receber *throttling*, embora o consumo de WCU da tabela esteja em 40% do provisionado. A maioria dos pedidos novos tem o mesmo valor de `status`. Qual é a explicação e a correção MAIS adequada?
- [ ] A. A escrita no GSI está limitada; revisar a chave de partição do índice, distribuindo os valores com *sharding*, e dimensionar a capacidade de escrita dele.
- [ ] B. A tabela atingiu o limite de itens por partição do índice; converter o GSI em um índice secundário local sem recriar a tabela.
- [ ] C. A leitura no GSI está limitada; habilitar o DynamoDB Accelerator para que as consultas por `status` deixem de consumir capacidade do índice.
- [ ] D. As gravações usam consistência forte no GSI; mudar a aplicação para solicitar propagação eventualmente consistente para o índice.

**Q41.** Uma empresa habilitou o *model invocation logging* do Amazon Bedrock para auditoria. Os prompts podem conter dados pessoais. Somente a equipe de auditoria deve ler o conteúdo, e os registros devem ser removidos após o prazo legal. Qual configuração atende MELHOR?
- [ ] A. Enviar os logs a um destino criptografado com chave gerenciada pela AWS, dar leitura aos desenvolvedores e manter retenção indefinida no destino.
- [ ] B. Desabilitar o logging e confiar nos eventos de gerenciamento do CloudTrail, que registram o texto completo de prompts e respostas enviados ao modelo.
- [ ] C. Enviar os logs a um log group compartilhado da aplicação e mascarar os dados somente na tela de consulta usada pela auditoria.
- [ ] D. Enviar os logs a um destino criptografado com chave KMS do cliente, restringir leitura e uso da chave à auditoria e configurar a expiração.

**Q42.** Uma função Lambda consome uma fila SQS e grava em um banco relacional que suporta no máximo 50 conexões. Cada ambiente da função usa uma conexão. A função também atende a invocações diretas de outro sistema, que não devem ser limitadas pela configuração da fila. Nos picos, o banco recusa conexões, e os ambientes originados pela fila são a causa. Qual ajuste atende?
- [ ] A. Definir a concorrência máxima no *event source mapping* do SQS com um valor abaixo do limite do banco, deixando folga para as chamadas diretas.
- [ ] B. Definir *reserved concurrency* da função com um valor abaixo do limite do banco, para conter os ambientes acionados pela fila.
- [ ] C. Reduzir o `BatchSize` do event source mapping, para que cada ambiente use uma conexão por menos tempo e abra menos conexões.
- [ ] D. Aumentar o *visibility timeout* da fila, para que o serviço Lambda reduza o número de ambientes que fazem polling.

**Q43.** Uma API recebe solicitações de pagamento. Por causa de timeouts de rede, os clientes às vezes repetem a mesma requisição, enviando o mesmo cabeçalho `Idempotency-Key`. Duas repetições podem chegar ao mesmo tempo em ambientes Lambda diferentes. O desenvolvedor precisa garantir que somente uma delas inicie a cobrança. Qual implementação atende?
- [ ] A. Ler a chave com `GetItem` e `ConsistentRead`; quando o item não existir, cobrar e em seguida gravar a chave com `PutItem`.
- [ ] B. Guardar as chaves já processadas em um conjunto em memória, declarado fora do handler, e consultar o conjunto antes de cobrar de uma nova solicitação.
- [ ] C. Configurar *reserved concurrency* igual a 10 e cobrar somente depois de registrar a chave recebida no CloudWatch Logs, consultando os registros anteriores.
- [ ] D. Gravar a chave no DynamoDB com `PutItem` e `attribute_not_exists`, antes de cobrar, e prosseguir somente se a escrita condicional tiver sucesso.

**Q44.** Uma aplicação envia arquivos grandes a um bucket S3 com criptografia padrão SSE-KMS e chave gerenciada pelo cliente. Uploads pequenos funcionam. Uploads em partes (*multipart*) falham com `AccessDenied`, embora a role tenha `s3:PutObject` no bucket e `kms:GenerateDataKey` na chave. Selecione DUAS afirmações que explicam o erro e a correção.
- [ ] A. Deve-se acrescentar `kms:Decrypt` na chave às permissões usadas pela role.
- [ ] B. A conclusão do upload multipart exige que o S3 leia e descriptografe as chaves de dados das partes.
- [ ] C. Uploads multipart não são compatíveis com SSE-KMS, e o bucket precisa passar a usar SSE-S3 para arquivos grandes.
- [ ] D. Deve-se acrescentar `kms:Encrypt` na chave, pois cada parte é enviada diretamente à operação de criptografia do KMS.
- [ ] E. O upload multipart usa uma chave de dados gerada no cliente, que precisa ser enviada em cada parte do arquivo.

**Q45.** Uma API REST do API Gateway usa integração Lambda sem proxy. Um novo backend passou a exigir o campo `customer_id`, mas os aplicativos móveis publicados continuam enviando `clientId` e não podem ser atualizados agora. O desenvolvedor não quer alterar o código da função. Qual é a solução com o MENOR esforço operacional?
- [ ] A. Criar um *model* com `customer_id` obrigatório e habilitar a validação de requisição, para o API Gateway renomear o campo.
- [ ] B. Criar um *mapping template* na requisição de integração que monte o payload com `customer_id` a partir de `clientId`.
- [ ] C. Adicionar um Lambda authorizer que leia `clientId` e devolva o corpo reescrito, com `customer_id`, no contexto de autorização.
- [ ] D. Mudar para integração Lambda proxy e definir o *mapping template*, que passa a ser aplicado antes de o evento chegar à função.

**Q46.** Um desenvolvedor precisa testar o tratamento de mensagens com falha de uma função consumidora de SQS. A função retorna `batchItemFailures`. Ele quer um teste automatizado e repetível, sem depender de uma fila real, que verifique exatamente quais mensagens serão reentregues. Qual abordagem atende?
- [ ] A. Invocar o handler com um evento de teste e comparar os `receiptHandle` retornados com os das mensagens que falharam.
- [ ] B. Enviar as mensagens a uma fila de produção e conferir depois, no console, quais delas aparecem na DLQ configurada.
- [ ] C. Invocar o handler com um evento SQS de teste com várias mensagens, forçar a falha em algumas e verificar se o handler lança uma exceção.
- [ ] D. Invocar o handler com um evento SQS de teste com várias mensagens, forçar a falha em algumas e comparar os `itemIdentifier` retornados com os `messageId` esperados.

**Q47.** Uma distribuição CloudFront usa *Origin Access Control* (OAC) para ler objetos de um bucket S3 privado. A bucket policy já permite a distribuição. Os objetos novos passaram a ser gravados com SSE-KMS usando uma chave gerenciada pelo cliente, e somente eles retornam `AccessDenied` pelo CloudFront. Qual é a correção?
- [ ] A. Anexar a uma role IAM da distribuição a permissão `kms:Decrypt` na chave e selecionar essa role nas configurações da origem.
- [ ] B. Alterar a política da chave para permitir `kms:Decrypt` ao principal de serviço do CloudFront, com condição pelo ARN da distribuição.
- [ ] C. Configurar a política de cache para encaminhar o cabeçalho com o ID da chave KMS em todas as requisições à origem.
- [ ] D. Adicionar `kms:Decrypt` à bucket policy para o principal de serviço do CloudFront, com condição pelo ARN da distribuição.

**Q48.** Um aplicativo móvel autentica usuários em um Cognito User Pool e usa um Identity Pool para obter credenciais AWS. Cada usuário deve ler e gravar somente os próprios arquivos em um bucket S3, sob um prefixo individual. Há dezenas de milhares de usuários, e a empresa não quer uma role ou uma política por pessoa. Qual solução atende?
- [ ] A. Uma bucket policy que compare o prefixo de cada objeto com o claim `email` do ID token enviado no cabeçalho das requisições ao S3.
- [ ] B. Uma única role autenticada, com política que limite os objetos ao prefixo formado pela variável `${cognito-identity.amazonaws.com:sub}`.
- [ ] C. Um grupo do User Pool por usuário, cada um associado a uma role própria com acesso ao prefixo correspondente no bucket.
- [ ] D. Uma única role autenticada, com acesso ao bucket inteiro, e filtro no aplicativo que monta somente chaves com o prefixo do usuário autenticado.

**Q49.** Uma API REST tem os stages `dev` e `prod`, e a URI de integração usa `${stageVariables.lambdaAlias}` para escolher o alias da mesma função Lambda. Depois de definir as variáveis nos dois stages, as chamadas retornam erro 500, e os logs de execução indicam falta de permissão para invocar a função. O que está faltando?
- [ ] A. Conceder `lambda:InvokeFunction` à *execution role* da função para os ARNs dos dois aliases usados pelos stages.
- [ ] B. Criar uma variável de ambiente `lambdaAlias` em cada versão publicada com o mesmo valor da variável de stage.
- [ ] C. Criar um deployment separado da API para cada alias e remover a variável de stage da URI de integração.
- [ ] D. Conceder ao API Gateway permissão de invocação na política de recurso de **cada alias** referenciado.

**Q50.** Um serviço grava eventos em um Kinesis Data Stream com `PutRecords`, em lotes de 500 registros. A auditoria mostra que, durante picos, parte dos eventos nunca chega ao stream, mas a aplicação não registra exceções e todas as chamadas retornam HTTP 200. O retry padrão do SDK está habilitado. Qual alteração resolve a perda?
- [ ] A. Verificar `FailedRecordCount` na resposta e reenviar, com backoff exponencial, somente os registros cujas entradas trazem `ErrorCode`.
- [ ] B. Capturar `ProvisionedThroughputExceededException` em volta da chamada e reenviar o lote inteiro com backoff exponencial e jitter, até a chamada terminar sem exceção.
- [ ] C. Aumentar o número máximo de tentativas do SDK e adotar o modo de retry `adaptive` no cliente do Kinesis.
- [ ] D. Substituir `PutRecords` por chamadas `PutRecord` em paralelo sem tratamento adicional, pois cada chamada é atômica.

**Q51.** Um backend usa a role da sua função Lambda para gerar URLs pré-assinadas do S3 com `ExpiresIn` de 24 horas. Usuários relatam que muitos links deixam de funcionar bem antes disso, com erro de token expirado. O relógio está correto, os objetos existem e as permissões não mudaram. Qual é a causa?
- [ ] A. O valor de `ExpiresIn` é limitado a uma hora para qualquer URL pré-assinada, independentemente da credencial usada para assinar.
- [ ] B. URLs pré-assinadas geradas por funções Lambda expiram quando o ambiente de execução que as criou é reciclado pelo serviço.
- [ ] C. A URL foi assinada com credenciais temporárias da role e deixa de valer quando essas credenciais expiram, mesmo que `ExpiresIn` seja maior.
- [ ] D. O timeout configurado na função Lambda limita a validade das URLs que ela assina, e precisa ser aumentado para o prazo desejado.

**Q52.** Um projeto do CodeBuild executa testes que geram relatórios JUnit. A equipe quer visualizar o resultado e a tendência dos testes no próprio CodeBuild, sem criar um painel próprio, e entregar ao próximo estágio somente o pacote da aplicação. Como configurar o `buildspec.yml`?
- [ ] A. Declarar os arquivos JUnit na seção `artifacts`, para o CodeBuild reconhecer o formato, e o pacote na seção `cache`.
- [ ] B. Declarar os arquivos JUnit na seção `reports`, com o formato correspondente, e somente o pacote na seção `artifacts`.
- [ ] C. Declarar os arquivos JUnit na seção `env`, em `exported-variables`, para que o CodeBuild calcule a tendência dos testes.
- [ ] D. Declarar os arquivos JUnit na seção `cache` e executar na fase `post_build` um comando que publique os relatórios no console.

**Q53.** Uma função Lambda gera relatórios e usa uma biblioteca que grava arquivos intermediários em `/tmp`. Após algumas horas de tráfego, invocações passam a falhar com erro de falta de espaço no dispositivo. Cada relatório usa no máximo 200 MB, e o armazenamento efêmero é de 512 MB. As primeiras invocações após um deploy sempre funcionam. Qual é a causa e a correção MAIS adequada?
- [ ] A. A biblioteca excede a cota de `/tmp` da conta; solicitar aumento da cota regional de armazenamento efêmero das funções.
- [ ] B. Invocações simultâneas compartilham o mesmo `/tmp`; definir *reserved concurrency* igual a 1 para evitar a disputa pelo espaço.
- [ ] C. O ambiente de execução é reutilizado e `/tmp` persiste entre invocações; remover os arquivos intermediários ao final de cada execução, inclusive em caso de erro.
- [ ] D. A memória da função está vazando para `/tmp`; aumentar a memória configurada, o que amplia na mesma proporção o armazenamento efêmero.

**Q54.** Uma API REST usa cache no stage. O endpoint `GET /products` aceita os parâmetros `category` e `page`. Depois de habilitar o cache, usuários passaram a receber produtos de uma categoria diferente da solicitada. O backend responde corretamente quando o cache está desligado. Qual correção atende mantendo o cache?
- [ ] A. Habilitar a criptografia dos dados em cache, para que cada requisição receba uma entrada protegida e separada.
- [ ] B. Exigir que o cliente envie `Cache-Control: max-age=0` em todas as chamadas feitas ao endpoint.
- [ ] C. Reduzir o TTL do cache para poucos segundos, para que respostas de categorias diferentes não coincidam.
- [ ] D. Marcar `category` e `page` como parâmetros que fazem parte da chave de cache do método.

**Q55.** Uma função Lambda consome um Kinesis Data Stream com 4 shards. Cada lote leva 2 segundos, e o `IteratorAge` cresce continuamente. A distribuição das chaves é uniforme, há muitas chaves distintas, a conta tem concorrência de sobra e a ordem precisa ser mantida por chave de partição. O desenvolvedor configura `ParallelizationFactor` igual a 5. Qual é o número máximo de invocações simultâneas para esse stream?
- [ ] A. 20
- [ ] B. 40
- [ ] C. 4
- [ ] D. 5

**Q56.** Uma função Lambda lê um segredo com rotação automática e o mantém em uma variável fora do handler, sem expiração. Depois de cada rotação, alguns ambientes quentes passam a falhar na autenticação no banco até serem reciclados. A equipe quer continuar evitando uma chamada ao Secrets Manager a cada invocação. Qual é a melhor mudança?
- [ ] A. Copiar o segredo para uma variável de ambiente criptografada e fazer a função de rotação publicar uma nova versão da função.
- [ ] B. Usar cache com TTL e, quando a autenticação falhar, buscar o segredo novamente e repetir a conexão uma vez.
- [ ] C. Buscar o segredo em todas as invocações, usando o estágio `AWSPREVIOUS` quando a autenticação com o valor atual falhar.
- [ ] D. Fixar no código o `VersionId` do segredo em uso, para que a rotação não altere o valor que os ambientes quentes leem.

**Q57.** Uma empresa usa um Cognito User Pool. O backend precisa que o token de cada usuário inclua o claim `tenant_id`, obtido de um banco de dados próprio no momento da emissão, sem que o usuário possa alterá-lo. Qual solução atende?
- [ ] A. Usar o gatilho Lambda *pre token generation* para consultar o banco e adicionar o claim ao token.
- [ ] B. Fazer o aplicativo consultar o banco depois do login e incluir `tenant_id` em um cabeçalho junto com o token.
- [ ] C. Usar o gatilho Lambda *post authentication* para consultar o banco e anexar o claim ao token já assinado e entregue.
- [ ] D. Criar um atributo personalizado gravável pelo app client e pedir que o aplicativo o preencha no primeiro login do usuário.

**Q58.** Um pipeline do GitHub Actions implanta uma aplicação na AWS. Hoje ele usa uma access key de um usuário IAM guardada como segredo do repositório. A empresa exige eliminar credenciais de longa duração e permitir deploy somente a partir da branch `main` de um repositório específico. Qual solução atende?
- [ ] A. Rotacionar a access key diariamente com uma função Lambda que atualiza o segredo do repositório e restringe a chave por tag.
- [ ] B. Configurar o provedor OIDC do GitHub no IAM e uma role cuja *trust policy* restrinja os claims de audiência, repositório e branch.
- [ ] C. Guardar a access key no Secrets Manager e fazer o workflow buscá-la no início de cada execução a partir da branch `main`.
- [ ] D. Configurar o provedor OIDC do GitHub no IAM e uma role cuja *permissions policy* liste o repositório e a branch como recursos permitidos.

**Q59.** Um sistema de reservas executa quatro etapas: reservar voo, reservar hotel, reservar carro e cobrar. Se uma etapa falhar, as reservas já feitas devem ser canceladas na ordem inversa. Cada etapa é uma função Lambda, o fluxo pode levar até 20 minutos e a equipe precisa auditar o histórico de cada execução. Qual desenho atende com o MENOR código de orquestração?
- [ ] A. Quatro filas SQS encadeadas, uma por etapa, em que a DLQ de cada fila aciona uma função que reconstrói o estado e cancela as reservas.
- [ ] B. Um workflow *Express* do Step Functions, com `Retry` em cada etapa configurado para desfazer as reservas quando as tentativas se esgotarem.
- [ ] C. Um workflow *Standard* do Step Functions, com `Catch` em cada etapa direcionando para estados de compensação encadeados em ordem inversa.
- [ ] D. Uma função Lambda coordenadora que invoca as quatro de forma síncrona e executa os cancelamentos em um bloco de tratamento de exceções.

**Q60.** Um processo de integração roda em uma instância EC2 com a role A. Ele assume a role B, na mesma organização, e com as credenciais de B assume a role C em outra conta, solicitando `DurationSeconds` de 4 horas. A role C permite sessões de até 12 horas. A segunda chamada `AssumeRole` falha. Qual é a causa?
- [ ] A. Há encadeamento de roles, e uma sessão obtida dessa forma é limitada a 1 hora, independentemente da duração máxima configurada na role C.
- [ ] B. Uma role não pode assumir outra role em uma segunda conta; o processo precisa voltar a usar as credenciais da instância para chamar C diretamente.
- [ ] C. Sessões entre contas são limitadas a 2 horas, e a role C precisa de uma *permissions boundary* que autorize durações maiores.
- [ ] D. A duração solicitada precisa ser menor ou igual ao tempo restante das credenciais da role B, que são sempre emitidas por 15 minutos.

**Q61.** Uma função Lambda intensiva em CPU é executada com 512 MB e leva 8 s por invocação. Em um teste com a mesma entrada e 1.024 MB, ela leva 3,5 s. Considere que o preço de duração é proporcional à memória multiplicada pelo tempo e ignore o custo por requisição e o arredondamento. O que acontece ao adotar 1.024 MB?
- [ ] A. A duração cai e o custo de duração fica cerca de 12,5% menor.
- [ ] B. A duração cai e o custo de duração fica cerca de 12,5% maior.
- [ ] C. A duração cai e o custo de duração dobra junto com a memória.
- [ ] D. A duração cai e o custo de duração fica cerca de 56% menor.

**Q62.** Uma tarefa do Amazon ECS no Fargate precisa receber a senha do banco como variável de ambiente na inicialização do contêiner. A senha está no Secrets Manager, criptografada com a chave gerenciada pela AWS. A equipe não quer alterar o código da aplicação nem gravar o valor na definição da tarefa. Qual configuração atende?
- [ ] A. Referenciar o ARN do segredo em `secrets` na definição do contêiner e conceder `secretsmanager:GetSecretValue` à *task execution role*.
- [ ] B. Referenciar o ARN do segredo em `environment` na definição do contêiner e conceder a leitura à *task execution role*.
- [ ] C. Referenciar o segredo em um `ARG` do Dockerfile e conceder a leitura à role do CodeBuild que constrói a imagem.
- [ ] D. Referenciar o ARN do segredo em `secrets` na definição do contêiner e conceder `secretsmanager:GetSecretValue` somente à *task role*.

**Q63.** Um build no CodeBuild instala pacotes npm de um repositório do AWS CodeArtifact. Funcionava quando um desenvolvedor colocou no repositório um arquivo `.npmrc` com um token de autorização, mas no dia seguinte passou a falhar com erro 401. A solução não deve armazenar tokens no código. O que fazer?
- [ ] A. Gerar um token com duração máxima, guardá-lo no `.npmrc` do repositório e renová-lo manualmente quando o build voltar a falhar.
- [ ] B. Executar `aws codeartifact login` no build e conceder à service role as permissões do CodeArtifact e de obtenção do token.
- [ ] C. Configurar o projeto CodeBuild em modo privilegiado para que o npm use diretamente a service role sem token de autorização.
- [ ] D. Tornar o repositório do CodeArtifact público por uma resource policy, para dispensar o token nas instalações do pipeline.

**Q64.** Uma função Lambda em Python usa uma biblioteca com código compilado. O pacote .zip, criado no notebook macOS de um desenvolvedor, funciona localmente, mas falha na Lambda com erro de importação de um módulo nativo. A função usa a arquitetura arm64. Qual é a correção MAIS adequada?
- [ ] A. Alterar a arquitetura da função para x86_64, que executa binários compilados em qualquer sistema operacional.
- [ ] B. Mover o mesmo diretório de bibliotecas compilado no macOS para uma layer e anexá-la à função com arquitetura arm64.
- [ ] C. Construir as dependências em um ambiente compatível com o runtime da Lambda e com arm64, por exemplo com `sam build --use-container`.
- [ ] D. Aumentar a memória e o armazenamento efêmero da função, para que o módulo nativo possa ser carregado na inicialização.

**Q65.** Uma função Lambda é invocada por um bucket S3 definido em outra pilha. O desenvolvedor adicionou a notificação de eventos por um script e concedeu à *execution role* da função acesso de leitura ao bucket. A configuração falha com a mensagem de que não foi possível validar o destino. O bucket e a função estão na mesma conta e região. O que está faltando?
- [ ] A. Uma política baseada em recurso na função que permita a `s3.amazonaws.com` invocá-la, restrita ao ARN do bucket e à conta de origem.
- [ ] B. Uma bucket policy que permita à *execution role* da função executar `s3:PutBucketNotification` no bucket de origem.
- [ ] C. A ação `lambda:InvokeFunction` na *execution role* da função, restrita ao ARN da própria função que receberá os eventos do bucket.
- [ ] D. Uma *trust policy* na *execution role* que permita a `s3.amazonaws.com` assumir a role durante a entrega de cada evento enviado pelo bucket.

---
---

# ✅ GABARITO — Simulado 6

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **D** | 4.3.6 | O TTL limita a defasagem em cada ambiente.<br>**A** (errada): Não há garantia de reciclagem nesse intervalo.<br>**B** (errada): Timeout não controla a vida do cache.<br>**C** (errada): `/tmp` é local a cada ambiente. |
| 2 | **B** | 2.3.3 | `ApplyGuardrail` avalia conteúdo sem invocar um modelo.<br>**A** (errada): Endpoints não aplicam guardrails.<br>**C** (errada): Invoca um modelo, contrariando o requisito.<br>**D** (errada): O Bedrock não invoca esse modelo externo por esse caminho. |
| 3 | **C** | 1.1.7 | Garante compatibilidade nos dois sentidos durante a transição.<br>**A** (errada): Gera perda de dados e coordenação rígida.<br>**B** (errada): Renomear e rejeitar quebra os dois lados.<br>**D** (errada): Acopla consumidores ao runtime e à versão das classes. |
| 4 | **B, D** | 3.3.6 | O SAM cria o deployment com CodeDeploy, e o alarme informado aciona o rollback.<br>**A** (errada): Não envia uma parcela pequena primeiro.<br>**C** (errada): Não reverte automaticamente nem isola a nova versão.<br>**E** (errada): Concorrência provisionada não divide tráfego. |
| 5 | **C** | 4.2.3 | O filtro vale a partir da criação, e a falta de pontos precisa ser tratada.<br>**A** (errada): As novas ocorrências mostram que o padrão funciona.<br>**B** (errada): Não há reprocessamento retroativo.<br>**D** (errada): A retenção não torna o filtro retroativo. |
| 6 | **B, E** | 4.2.4 | O SDK envia segmentos a um daemon ou coletor, que precisa de permissão para publicá-los.<br>**A** (errada): Código e sidecar usam a task role.<br>**C** (errada): Não há essa injeção automática.<br>**D** (errada): O serviço não busca segmentos na tarefa. |
| 7 | **C** | 4.1.5 | As métricas contradizem a hipótese de memória.<br>**A** (errada): As evidências não apontam falta de memória.<br>**B** (errada): Expõe segredos.<br>**D** (errada): Esconde a lentidão e prende concorrência. |
| 8 | **B** | 4.1.1 | O formato da resposta proxy exige `body` como texto.<br>**A** (errada): CORS não causa 502.<br>**C** (errada): O campo é opcional para JSON.<br>**D** (errada): `statusCode` numérico é o correto. |
| 9 | **B** | 4.1.2 | `Duration` não inclui a inicialização; a diferença está na integração.<br>**A** (errada): A diferença entre `Latency` e `IntegrationLatency` é de apenas 100 ms.<br>**C** (errada): A duração do handler é muito menor que a latência.<br>**D** (errada): A latência medida está concentrada na integração. |
| 10 | **D** | 2.2.4 | Retorna apenas a cópia criptografada da chave de dados.<br>**A** (errada): Os bytes viriam em texto claro e sem proteção por chave KMS.<br>**B** (errada): `Encrypt` não gera chaves de dados e aceita no máximo 4 KB.<br>**C** (errada): A ingestão ainda receberia o texto claro. |
| 11 | **A** | 1.2.1 | O endpoint de interface (PrivateLink) dá acesso privado à API do serviço.<br>**B** (errada): A função não recebe IP público, e o requisito proíbe internet.<br>**C** (errada): Resource policy é autorização IAM, não conectividade.<br>**D** (errada): Endpoints gateway existem para S3 e DynamoDB. |
| 12 | **A, D** | 1.1.10 | O backoff trata o throttling transitório; o streaming reduz a espera percebida.<br>**B** (errada): Multiplica custo e consumo de cota.<br>**C** (errada): Mais tokens permitidos não aceleram a geração.<br>**E** (errada): Agrava o throttling. |
| 13 | **C** | 3.3.8 | Isola a correção sobre o código em produção e evita que o bug volte.<br>**A** (errada): Perde rastreabilidade e testes.<br>**B** (errada): Levaria as funcionalidades não aprovadas.<br>**D** (errada): Altera um ponto que deveria ser fixo e inclui código extra. |
| 14 | **C** | 1.3.1 | A exclusão por TTL é assíncrona; a validade deve ser verificada na leitura.<br>**A** (errada): O stream registra a exclusão quando ela ocorre.<br>**B** (errada): A consistência não filtra itens expirados.<br>**D** (errada): O TTL espera segundos, e a exclusão continuaria assíncrona. |
| 15 | **D** | 3.3.2 | Cada deploy referencia uma imagem identificável, e o rollback volta à revisão anterior.<br>**A** (errada): Com imutabilidade, `latest` não poderia ser sobrescrita.<br>**B** (errada): O serviço não usaria a tag nova, e há indisponibilidade.<br>**C** (errada): Scanning não dispara deploy. |
| 16 | **B** | 1.3.4 | A `Query` soma os itens (60 KB) e arredonda para blocos de 4 KB: 15 blocos × 0,5 × 20 = 150.<br>**A** (errada): Arredonda por item e usa leitura forte.<br>**C** (errada): Arredonda cada item para 4 KB, regra de `GetItem`, não de `Query`.<br>**D** (errada): É o valor para leitura fortemente consistente. |
| 17 | **D** | 4.3.1 | A concorrência provisionada só atende invocações do qualificador configurado.<br>**A** (errada): O valor não muda qual qualificador é atendido.<br>**B** (errada): Reserved concurrency não pré-inicializa nem redireciona.<br>**C** (errada): Concorrência provisionada não pode ser aplicada a `$LATEST`. |
| 18 | **A** | 1.1.9 | Sem testes negativos, uma regressão que libere acesso indevido passaria despercebida.<br>**B** (errada): Desempenho não demonstra que a autorização está correta.<br>**C** (errada): A explicação não verifica o comportamento.<br>**D** (errada): Continuaria sem verificar as negações. |
| 19 | **C** | 4.1.3 | Filtra, agrega por tenant, ordena pelo percentil e limita.<br>**A** (errada): Calcula média, não percentil.<br>**B** (errada): Depois da agregação o campo `level` não existe.<br>**D** (errada): Limita os registros antes de agregar. |
| 20 | **D** | 2.2.2 | APIs regionais usam certificado na própria região; a validação DNS permite renovação automática.<br>**A** (errada): A validação por e-mail exige ação nas renovações.<br>**B** (errada): Certificados do ACM são regionais.<br>**C** (errada): `us-east-1` é exigido em endpoints edge-optimized e no CloudFront. |
| 21 | **B** | 1.1.5 | O limite de 1 MB por página é aplicado antes do filtro; uma página pode vir vazia e ainda haver mais dados.<br>**A** (errada): Uma página pode não ter itens após o filtro e ainda ter continuação.<br>**C** (errada): `Limit` não ultrapassa o limite de 1 MB por página.<br>**D** (errada): O sintoma depende do volume de dados, não da consistência. |
| 22 | **B** | 1.1.6 | Oferece múltiplos consumidores, ordem por chave e releitura dentro da retenção.<br>**A** (errada): O Firehose é um serviço de entrega, sem releitura por consumidores.<br>**C** (errada): As aplicações dividiriam as mensagens, e as apagadas não voltam.<br>**D** (errada): Mensagens apagadas da fila não podem ser relidas dela. |
| 23 | **A, C** | 3.2.1 | `start-api` simula a API; `--env-vars` sobrescreve valores declarados no template.<br>**B** (errada): Só altera parâmetros do template, não valores literais.<br>**D** (errada): `sync` envia mudanças para a nuvem.<br>**E** (errada): `start-lambda` emula o endpoint de invocação da Lambda, não as rotas HTTP. |
| 24 | **A** | 4.2.2 | O EMF cria métricas a partir dos logs; propriedades não viram dimensões.<br>**B** (errada): Usa chamada síncrona, e unidade não aceita ID.<br>**C** (errada): Não é viável nem atende à consulta.<br>**D** (errada): O ID como dimensão cria cardinalidade enorme. |
| 25 | **A** | 3.3.3 | Para substituir, é preciso mudar o nome ou deixar o CloudFormation gerá-lo, além de planejar os dados.<br>**B** (errada): Nome fixo não ativa proteção contra exclusão.<br>**C** (errada): Atualizações sem substituição são permitidas.<br>**D** (errada): O change set mostra a substituição, mas não contorna o conflito. |
| 26 | **D** | 3.3.3 | Retorna a stack a um estado atualizável sem excluí-la.<br>**A** (errada): A detecção de drift apenas informa diferenças.<br>**B** (errada): A nova política não protege o recurso na exclusão da stack atual.<br>**C** (errada): A atualização não é aceita nesse estado. |
| 27 | **C** | 3.1.4 | A extensão faz cache local; o AppConfig valida, libera gradualmente e reverte.<br>**A** (errada): Exige construir validação, rollout e atualização do cache.<br>**B** (errada): Não há rollout gradual com rollback, e busca a cada invocação.<br>**D** (errada): Exige um novo deploy. |
| 28 | **A, E** | 2.1.6 | Em acesso entre contas, a key policy e a política IAM do chamador precisam permitir o uso da chave.<br>**B** (errada): É amplo e não é o que o envio exige.<br>**C** (errada): A política da fila não concede ações do KMS.<br>**D** (errada): O KMS não precisa assumir a role. |
| 29 | **B** | 4.1.4 | O serviço Lambda precisa ser um principal confiável da role.<br>**A** (errada): PassRole é do principal que faz o deploy e produz outra mensagem.<br>**C** (errada): A confiança é definida na trust policy.<br>**D** (errada): Cancelamentos são consequência. |
| 30 | **C** | 2.1.2 | A política em cache é reaplicada a outras chamadas com o mesmo token.<br>**A** (errada): O authorizer nem é executado quando há entrada em cache.<br>**B** (errada): Prolonga a negação para os demais métodos.<br>**D** (errada): A chave de cache do authorizer TOKEN é o valor do token. |
| 31 | **D** | 3.2.5 | Isolamento e limpeza tornam os testes repetíveis em paralelo.<br>**A** (errada): Mascara a colisão de dados.<br>**B** (errada): Reduz o que o teste verifica.<br>**C** (errada): É arriscado e mantém as colisões. |
| 32 | **B** | 2.2.5 | Apenas a chave pública sai da máquina.<br>**A** (errada): Nesse fluxo a AWS gera a chave privada.<br>**C** (errada): O KMS não exporta chaves privadas criadas nele.<br>**D** (errada): Envia a chave privada. |
| 33 | **D** | 4.3.3 | Em filas Standard, a expiração considera o momento do envio original.<br>**A** (errada): Não altera a expiração das mensagens.<br>**B** (errada): Atrasaria a chegada à DLQ e consumiria mais retenção.<br>**C** (errada): Não influencia a retenção. |
| 34 | **A** | 1.1.8 | Os padrões do EventBridge suportam comparação numérica e exclusão de valores.<br>**B** (errada): Cada regra entrega separadamente; o resultado seria um OU com duplicidade.<br>**C** (errada): O registro de schemas não filtra eventos.<br>**D** (errada): O input transformer altera o payload, não descarta eventos. |
| 35 | **C** | 3.3.4 | O CodeDeploy só avança quando o hook informa o resultado.<br>**A** (errada): `cfn-signal` é do CloudFormation.<br>**B** (errada): O valor de retorno não informa o resultado ao CodeDeploy.<br>**D** (errada): `ValidateService` é de deploys EC2/on-premises. |
| 36 | **B, C** | 1.2.3 | Dá tempo para a função repetir lotes limitados antes de a mensagem reaparecer, e mais recebimentos antes da DLQ toleram o *throttling*.<br>**A** (errada): As mensagens voltariam antes e acumulariam recebimentos.<br>**D** (errada): Aumentaria o reprocessamento de mensagens válidas.<br>**E** (errada): Destinations de função valem para invocação assíncrona, não para o polling do SQS. |
| 37 | **D** | 2.3.4 | A autorização não pode depender de texto gerado pelo modelo.<br>**A** (errada): A conta existir não significa que o usuário pode acessá-la.<br>**B** (errada): Filtros de conteúdo não substituem autorização.<br>**C** (errada): Instruções no prompt podem ser contornadas. |
| 38 | **C** | 1.3.3 | Como há um único caminho de escrita e as alterações são raras, o cache é corrigido no momento da mudança.<br>**A** (errada): Réplicas copiam o cache, não leem alterações do banco.<br>**B** (errada): Derruba a taxa de acerto de todos os produtos.<br>**D** (errada): Arrisca perder a atualização. |
| 39 | **A** | 2.2.6 | Evita que o dado chegue ao serviço de logs.<br>**B** (errada): O dado continua gravado e visível a quem lê o log group.<br>**C** (errada): Age depois da gravação e destrói o diagnóstico.<br>**D** (errada): Os números continuam sendo gravados. |
| 40 | **A** | 1.3.4 | Um GSI sem capacidade ou com partição quente aplica *back pressure* sobre as gravações da tabela base.<br>**B** (errada): LSIs só são criados junto com a tabela.<br>**C** (errada): O problema é de escrita, e o DAX não evita a propagação para o índice.<br>**D** (errada): A propagação para GSI é sempre assíncrona e não configurável. |
| 41 | **D** | 2.3.5 | Combina criptografia, menor privilégio e retenção definida.<br>**A** (errada): Não restringe o acesso nem atende à remoção.<br>**B** (errada): Eventos de gerenciamento não substituem o log de conteúdo.<br>**C** (errada): O conteúdo continua acessível a outros leitores. |
| 42 | **A** | 4.3.5 | Limita somente os ambientes acionados por essa fila.<br>**B** (errada): Limitaria também as invocações diretas.<br>**C** (errada): Não limita o número de ambientes.<br>**D** (errada): Não é um controle de concorrência. |
| 43 | **D** | 1.1.2 | A escrita condicional é atômica; apenas um dos concorrentes consegue criar o item.<br>**A** (errada): Duas execuções podem ler "não existe" antes de qualquer uma gravar.<br>**B** (errada): Cada ambiente de execução tem sua própria memória.<br>**C** (errada): Não há exclusão mútua e logs não são um controle transacional. |
| 44 | **A, B** | 2.2.4 | Em multipart com SSE-KMS, o chamador também precisa de `kms:Decrypt`.<br>**C** (errada): São compatíveis com as permissões corretas.<br>**D** (errada): O KMS não recebe o conteúdo das partes.<br>**E** (errada): Com SSE-KMS a criptografia é feita pelo S3. |
| 45 | **B** | 1.1.4 | Integrações sem proxy permitem transformar o corpo com VTL antes de chamar o backend.<br>**A** (errada): Models validam; não transformam o payload.<br>**C** (errada): O authorizer decide acesso e não reescreve o corpo.<br>**D** (errada): Na integração proxy o corpo é repassado sem mapping template. |
| 46 | **D** | 3.2.3 | Testa o contrato da resposta parcial de forma isolada.<br>**A** (errada): O identificador exigido é o `messageId`.<br>**B** (errada): Depende de recurso real e não é determinístico.<br>**C** (errada): Lançar exceção faz o lote inteiro falhar. |
| 47 | **B** | 2.2.1 | O OAC precisa de permissão na key policy para ler objetos cifrados com a chave.<br>**A** (errada): A distribuição com OAC não usa uma role selecionável.<br>**C** (errada): O cabeçalho não concede permissão de descriptografia.<br>**D** (errada): Bucket policy não concede ações do KMS. |
| 48 | **B** | 2.1.1 | A variável de política é resolvida para a identidade de cada usuário.<br>**A** (errada): O S3 não avalia JWT como condição de política.<br>**C** (errada): Não escala e viola o requisito de não criar role por pessoa.<br>**D** (errada): O controle no cliente pode ser contornado. |
| 49 | **D** | 3.1.5 | Com stage variables, a permissão não é adicionada automaticamente aos qualificadores.<br>**A** (errada): A execution role não autoriza o API Gateway.<br>**B** (errada): Não afeta permissões.<br>**C** (errada): Elimina o recurso desejado e não resolve a permissão em si. |
| 50 | **A** | 1.1.3 | `PutRecords` aceita sucesso parcial com HTTP 200; o chamador precisa tratar as entradas que falharam.<br>**B** (errada): A falha parcial não gera exceção da chamada, e reenviar tudo duplica os aceitos.<br>**C** (errada): O retry do SDK não repete uma resposta 200 com falhas parciais.<br>**D** (errada): Chamadas individuais também podem ser limitadas e aumentam o volume de requisições. |
| 51 | **C** | 1.1.5 | A validade efetiva é limitada pela sessão que assinou a URL.<br>**A** (errada): URLs com SigV4 podem durar até 7 dias com credenciais adequadas.<br>**B** (errada): O que importa é a validade das credenciais, não a vida do ambiente.<br>**D** (errada): O timeout só limita a execução. |
| 52 | **B** | 3.3.5 | `reports` cria relatórios de teste; `artifacts` define a saída do build.<br>**A** (errada): Artifacts não geram relatórios, e cache não é saída para o pipeline.<br>**C** (errada): Essa seção exporta variáveis.<br>**D** (errada): Cache apenas acelera builds. |
| 53 | **C** | 1.2.2 | O conteúdo de `/tmp` sobrevive em ambientes quentes e se acumula.<br>**A** (errada): O limite é configurado por função, e o sintoma é de acúmulo.<br>**B** (errada): Cada ambiente tem seu `/tmp`, e a concorrência não resolve o acúmulo.<br>**D** (errada): Memória e armazenamento efêmero são ajustes independentes. |
| 54 | **D** | 4.3.4 | Sem eles na chave, respostas diferentes compartilham a mesma entrada.<br>**A** (errada): Criptografia não altera a chave.<br>**B** (errada): Invalidaria o benefício do cache e requer controle de invalidação.<br>**C** (errada): A resposta errada continuaria possível. |
| 55 | **A** | 1.2.4 | São até 5 lotes concorrentes por shard: 4 × 5 = 20, mantendo a ordem por chave.<br>**B** (errada): Considera o fator máximo de 10, não o configurado.<br>**C** (errada): Esse é o padrão, com fator igual a 1.<br>**D** (errada): O fator é por shard, não por stream. |
| 56 | **B** | 2.2.7 | Mantém poucas chamadas e se recupera logo após a rotação.<br>**A** (errada): Acopla a rotação ao deploy.<br>**C** (errada): Contraria o requisito de evitar chamadas por invocação.<br>**D** (errada): A versão fixa deixa de ser válida no banco. |
| 57 | **A** | 2.1.2 | O gatilho permite personalizar os claims antes da emissão.<br>**B** (errada): O cliente poderia falsificar o valor.<br>**C** (errada): Um token assinado não pode ser alterado depois.<br>**D** (errada): O usuário poderia alterar o atributo. |
| 58 | **B** | 2.1.3 | O workflow obtém credenciais temporárias e a condição limita quem pode assumir a role.<br>**A** (errada): Continua sendo uma credencial de longa duração.<br>**C** (errada): Ainda usa chave de longa duração e precisaria de credencial para buscá-la.<br>**D** (errada): Quem pode assumir a role é definido na trust policy. |
| 59 | **C** | 1.1.1 | Standard suporta longa duração e histórico por execução; `Catch` implementa o padrão saga.<br>**A** (errada): Exige escrever a coordenação e o rastreamento.<br>**B** (errada): Express dura no máximo 5 minutos, e `Retry` não executa compensação.<br>**D** (errada): O limite de 15 minutos é menor que a duração do fluxo. |
| 60 | **A** | 2.1.7 | Com role chaining, pedir mais de 1 hora faz a chamada falhar.<br>**B** (errada): O encadeamento é permitido, apenas com limite de duração.<br>**C** (errada): Não há esse limite, e boundary não define duração.<br>**D** (errada): Não existe essa regra de 15 minutos. |
| 61 | **A** | 4.3.2 | 0,5 GB × 8 s = 4 GB-s; 1 GB × 3,5 s = 3,5 GB-s.<br>**B** (errada): Inverte o resultado.<br>**C** (errada): Ignora a redução do tempo.<br>**D** (errada): Considera apenas a redução de tempo. |
| 62 | **A** | 2.2.7 | O agente do ECS busca o segredo com a execution role antes de iniciar o contêiner.<br>**B** (errada): `environment` entregaria o texto do ARN, sem resolver o segredo.<br>**C** (errada): Grava o valor no processo de build e não acompanha a rotação.<br>**D** (errada): A injeção na inicialização usa a execution role. |
| 63 | **B** | 3.1.3 | O token é temporário e deve ser obtido a cada build com a role.<br>**A** (errada): Continua armazenando token no código.<br>**C** (errada): Modo privilegiado é para Docker.<br>**D** (errada): Expõe os pacotes e não elimina a autenticação. |
| 64 | **C** | 3.3.1 | Binários precisam ser compilados para o Linux e a arquitetura do runtime.<br>**A** (errada): Binários do macOS não funcionam no Linux.<br>**B** (errada): O binário continua incompatível.<br>**D** (errada): O erro não é de recursos. |
| 65 | **A** | 1.1.8 | Quem invoca é o serviço S3; a permissão fica na política de recurso da função.<br>**B** (errada): Isso não autoriza o S3 a invocar a função.<br>**C** (errada): A execution role define o que a função pode fazer, não quem pode invocá-la.<br>**D** (errada): O S3 não assume a execution role para invocar. |

## Contagem
58 questões de escolha única e 7 de múltipla resposta (Q4, Q6, Q12, Q23, Q28, Q36, Q44).
