---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 2
data: 2026-11-04
questoes: 65
---

# 📝 Simulado 2 — AWS Certified Developer – Associate (DVA-C03)

**Data de elaboração:** 04/11/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta:** ~47 acertos (≈72%)

> **Instruções:** questões originais no estilo da prova. "Selecione DUAS" indica múltipla resposta (marque todas). Questões agrupadas por domínio para estudo; na prova elas são misturadas. Abra o **Gabarito** só no final.
> Base: [[DVA-C03 - Glossario]] · Prompts: [[DVA-C03 - Prompts de Questoes]] · Simulado anterior: [[DVA-C03 - Simulado 1]].
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado 2".

---

## Domínio 1 — Development with AWS Services

**Q1.** Uma rotina de processamento em lote leva cerca de 40 minutos e hoje roda em uma função Lambda, que expira. A equipe quer a MENOR reescrita de código e nenhum servidor para gerenciar. O que usar?
- [ ] A. Aumentar o timeout da função para 40 minutos.
- [ ] B. Aumentar a memória da Lambda para 10 GB.
- [ ] C. Dividir manualmente o código em três funções Lambda encadeadas, cada uma salvando o estado parcial no S3 e invocando a próxima de forma assíncrona.
- [ ] D. Empacotar o código em um contêiner e executá-lo como tarefa no AWS Fargate (ECS), disparada por um evento.

**Q2.** Quando uma função Lambda, invocada de forma assíncrona, conclui com sucesso, o resultado deve ser publicado em um barramento do Amazon EventBridge sem código adicional. O que configurar?
- [ ] A. Uma layer com o SDK do EventBridge, anexada à função para publicar o resultado ao final.
- [ ] B. Uma DLQ do tipo SNS.
- [ ] C. Um alarme do CloudWatch na métrica `Invocations`, com uma ação que publica o resultado da função no barramento.
- [ ] D. Um *destination* de sucesso (on-success) apontando para o EventBridge.

**Q3.** Um desenvolvedor define *reserved concurrency* = 0 em uma função Lambda. O que acontece?
- [ ] A. A função passa a executar no máximo uma invocação por vez, e as demais ficam em uma fila interna até haver capacidade.
- [ ] B. Todas as invocações da função são limitadas (*throttled*) e nenhuma é executada.
- [ ] C. A função perde a reserva e passa a disputar sem limite a concorrência disponível em toda a conta.
- [ ] D. A função deixa de usar a concorrência sob demanda e passa a executar somente com a provisionada.

**Q4.** Vinte funções Lambda usam a mesma biblioteca interna de 30 MB. Como evitar duplicar a biblioteca em cada pacote?
- [ ] A. Colocar a biblioteca em variável de ambiente.
- [ ] B. Publicar a biblioteca como *Lambda layer* e associá-la às funções.
- [ ] C. Aumentar o limite do pacote .zip para 500 MB e incluir a biblioteca em cada função.
- [ ] D. Guardar a biblioteca no S3 e baixá-la para o diretório `/tmp` no início de cada invocação das vinte funções.

**Q5.** Cada mensagem enviada a uma fila SQS só deve ficar visível para consumo 5 minutos depois de enviada. Qual configuração usar?
- [ ] A. `VisibilityTimeout` = 300 na fila.
- [ ] B. `WaitTimeSeconds` = 300.
- [ ] C. `DelaySeconds` = 300 (fila de atraso).
- [ ] D. `MessageRetentionPeriod` = 300.

**Q6.** Uma mensagem que falhar em 3 recebimentos deve ser movida automaticamente para outra fila para análise. Como configurar?
- [ ] A. Na DLQ, definir `maxReceiveCount` = 3.
- [ ] B. Habilitar *long polling*.
- [ ] C. Na fila de origem, definir a *redrive policy* com `maxReceiveCount` = 3 apontando para a DLQ.
- [ ] D. Na função Lambda consumidora, definir `MaximumRetryAttempts` = 3 no event source mapping, indicando a outra fila como destino.

**Q7.** Uma aplicação precisa enviar mensagens de 5 MB por SQS. Qual abordagem funciona?
- [ ] A. Compactar a mensagem em Base64.
- [ ] B. Dividir a mensagem em 4 KB.
- [ ] C. SQS Extended Client Library, que guarda o payload no S3 e envia a referência.
- [ ] D. Aumentar o atributo `MaximumMessageSize` da fila para 5 MB e usar *long polling* nos consumidores.

**Q8.** Um evento de pedido deve ser entregue a três filas SQS independentes (faturamento, estoque, notificação), de forma durável e desacoplada. Qual arquitetura usar?
- [ ] A. Um stream Kinesis com um único shard, lido por um consumidor que repassa os eventos.
- [ ] B. Um tópico SNS com as três filas SQS como assinaturas (*fan-out*).
- [ ] C. Uma única fila SQS lida pelos três serviços, em que cada um apaga a mensagem somente depois que os outros dois a tiverem processado.
- [ ] D. Três chamadas síncronas do produtor, uma para cada serviço, com retry em caso de falha.

**Q9.** Uma tabela DynamoDB existente tem chave composta (`customerId`, `orderDate`). Precisa-se consultar os pedidos de um cliente ordenados por `status` (outro atributo). O que fazer?
- [ ] A. Alterar a chave de ordenação da tabela existente para `status` e manter `customerId` como chave de partição.
- [ ] B. Adicionar um LSI à tabela existente.
- [ ] C. Criar um GSI com `customerId` como chave de partição e `status` como chave de ordenação.
- [ ] D. Usar `Scan` com filtro.

**Q10.** Uma operação deve debitar um saldo e registrar um lançamento em duas tabelas, tudo ou nada. Qual API do DynamoDB usar?
- [ ] A. `PutItem` duas vezes
- [ ] B. `BatchWriteItem`
- [ ] C. `UpdateItem` com `ReturnValues`
- [ ] D. `TransactWriteItems`

**Q11.** Sessões de usuário em uma tabela DynamoDB devem expirar automaticamente, sem consumir capacidade de gravação para a exclusão. O que usar?
- [ ] A. TTL com um atributo de epoch (segundos).
- [ ] B. Um `Scan` diário que apaga os itens cuja data de expiração passou.
- [ ] C. Uma Lambda agendada que usa `Query` em um índice por data de expiração e apaga as sessões vencidas com `BatchWriteItem`.
- [ ] D. Habilitar DynamoDB Streams, que remove os itens depois de entregá-los ao consumidor.

**Q12.** Um valor agregado (total de vendas por loja) deve ser atualizado sempre que um item é inserido em uma tabela DynamoDB. Qual padrão usar?
- [ ] A. DynamoDB Streams acionando uma função Lambda que atualiza o agregado.
- [ ] B. Polling de 1 segundo.
- [ ] C. Trigger de banco relacional.
- [ ] D. `Scan` periódico.

**Q13.** Uma aplicação lê 40 itens de 5 KB por segundo com leitura **fortemente consistente**. Quantas RCUs?
- [ ] A. 80
- [ ] B. 40
- [ ] C. 160
- [ ] D. 100

**Q14.** Uma aplicação faz 20 gravações **transacionais** por segundo de itens de 3 KB. Quantas WCUs?
- [ ] A. 60
- [ ] B. 80
- [ ] C. 120
- [ ] D. 240

**Q15.** Uma chamada `BatchWriteItem` retorna `UnprocessedItems` não vazio. O que fazer?
- [ ] A. Reenviar apenas os itens não processados com backoff exponencial.
- [ ] B. Trocar para `Scan`.
- [ ] C. Reenviar imediatamente o lote inteiro, em loop, até que a resposta volte sem itens pendentes.
- [ ] D. Ignorar os itens retornados, pois o DynamoDB os grava automaticamente em segundo plano.

**Q16.** Um API Gateway REST tem stages `dev` e `prod`; cada stage deve chamar o alias correspondente (`dev`/`prod`) da mesma função Lambda. Qual recurso usar?
- [ ] A. Variáveis de ambiente da Lambda.
- [ ] B. Variáveis de stage referenciadas na integração (por exemplo, `${stageVariables.alias}`).
- [ ] C. Duas APIs separadas obrigatoriamente.
- [ ] D. Um domínio personalizado para cada alias, mapeando cada domínio diretamente para a versão da função.

**Q17.** Como rejeitar com `400` requisições sem o parâmetro obrigatório `orderId`, sem invocar a Lambda?
- [ ] A. Usar cache.
- [ ] B. Usar um WAF.
- [ ] C. Validar no código da Lambda.
- [ ] D. Habilitar *request validation* no método com parâmetro/modelo obrigatório.

**Q18.** Qual tipo de API do Amazon API Gateway oferece cache de respostas integrado por stage?
- [ ] A. REST API
- [ ] B. WebSocket API
- [ ] C. HTTP API
- [ ] D. Todos os tipos

**Q19.** Três aplicações consomem o mesmo stream Kinesis e cada uma precisa de 2 MB/s por shard sem competir entre si. O que usar?
- [ ] A. Aumentar a retenção.
- [ ] B. Fazer cada consumidor chamar `GetRecords` com mais frequência, usando um iterador próprio por shard.
- [ ] C. Registrar cada consumidor com *enhanced fan-out*.
- [ ] D. Trocar para SQS FIFO.

**Q20.** Uma fila SQS Standard entrega mensagens ao menos uma vez e às vezes duplica. Selecione DUAS formas de garantir efeito único no processamento.
- [ ] A. Aumentar o *visibility timeout* para 12 horas.
- [ ] B. Usar uma fila FIFO com `MessageDeduplicationId`.
- [ ] C. Gravar um identificador único do pedido no DynamoDB com `ConditionExpression attribute_not_exists` antes de processar.
- [ ] D. Remover a DLQ.
- [ ] E. Reduzir o tamanho do lote para 1.

---

## Domínio 2 — Security

**Q21.** Uma aplicação web precisa de cadastro, login, recuperação de senha e emissão de tokens JWT para seus usuários. Qual serviço atende?
- [ ] A. Amazon Cognito User Pool.
- [ ] B. AWS IAM Identity Center.
- [ ] C. AWS Directory Service.
- [ ] D. AWS STS.

**Q22.** Um Lambda authorizer é executado em toda requisição e aumenta a latência. Como reduzir mantendo a autorização?
- [ ] A. Aumentar a memória da função Lambda do backend, para compensar o tempo gasto pelo authorizer.
- [ ] B. Habilitar o cache do resultado do authorizer com TTL adequado.
- [ ] C. Substituir o authorizer por uma chave de API validada pelo API Gateway em cada método.
- [ ] D. Remover o authorizer.

**Q23.** Uma empresa quer que desenvolvedores criem roles IAM para suas aplicações, mas sem poder conceder mais permissões do que um teto definido. O que usar?
- [ ] A. Uma SCP na conta de gerenciamento que limita as permissões das roles criadas nessa própria conta.
- [ ] B. Políticas inline em cada role criada, revisadas periodicamente pela equipe de segurança.
- [ ] C. Grupos IAM aninhados.
- [ ] D. *Permissions boundary* aplicado aos desenvolvedores.

**Q24.** A exclusão de objetos em um bucket só deve ser permitida a usuários autenticados com MFA. O que adicionar à política?
- [ ] A. `Condition` com `aws:SourceIp`.
- [ ] B. `Condition` com `s3:prefix`.
- [ ] C. `Condition` com `aws:MultiFactorAuthPresent` = `true`.
- [ ] D. `Condition` com `aws:SecureTransport`.

**Q25.** Objetos em um bucket da conta A estão criptografados com SSE-KMS usando uma CMK da conta A. A role da conta B recebe `AccessDenied` ao ler. O que corrigir?
- [ ] A. Permitir a role da conta B na *key policy* da CMK e conceder `kms:Decrypt` na política da role.
- [ ] B. Habilitar versionamento no bucket.
- [ ] C. Aumentar a duração da sessão da role na conta B e conceder `s3:GetObject` na bucket policy da conta A.
- [ ] D. Trocar para SSE-S3 e manter a CMK.

**Q26.** Uma chamada ao KMS retorna `KMSInvalidStateException`. Qual causa é mais provável?
- [ ] A. O relógio do cliente está dessincronizado em mais de 5 minutos em relação ao horário da AWS.
- [ ] B. A região do cliente está errada.
- [ ] C. A chave está desabilitada ou pendente de exclusão.
- [ ] D. Payload acima de 4 KB.

**Q27.** Segredos no Secrets Manager precisam estar disponíveis em outra Região para recuperação de desastre. O que usar?
- [ ] A. Armazenar o valor em um parâmetro *standard* do Parameter Store, que é global por padrão.
- [ ] B. Replicação de segredos para a Região secundária (réplicas do segredo).
- [ ] C. Exportar o segredo diariamente para um bucket S3 com replicação entre Regiões habilitada.
- [ ] D. Copiar manualmente o valor do segredo para a outra Região uma vez por mês, seguindo um runbook.

**Q28.** Uma Lambda busca um segredo a cada invocação, aumentando latência e custo. Qual melhoria é recomendada?
- [ ] A. Usar a Lambda extension (ou cache em memória fora do handler) para reutilizar o segredo.
- [ ] B. Reduzir a memória.
- [ ] C. Gravar o valor do segredo como uma constante global no código-fonte, para que seja carregado uma única vez por ambiente de execução e reutilizado entre as invocações.
- [ ] D. Aumentar o timeout.

**Q29.** Um site de vídeo (HLS) com centenas de segmentos privados no CloudFront deve liberar acesso a um usuário autenticado. O que usar?
- [ ] A. Chave de API.
- [ ] B. *Signed cookies* do CloudFront.
- [ ] C. Uma *presigned URL* do S3 por segmento.
- [ ] D. Bucket público.

**Q30.** Um navegador precisa enviar um arquivo grande diretamente ao S3, sem expor credenciais. O que o backend deve gerar?
- [ ] A. Um usuário IAM para cada upload, com a access key apagada ao final do envio.
- [ ] B. Uma credencial temporária do usuário root, enviada ao navegador com expiração de poucos minutos.
- [ ] C. Uma bucket policy que libere `s3:PutObject` ao público somente no prefixo de uploads do usuário.
- [ ] D. Uma *presigned URL* para `PUT` (ou *presigned POST*) com expiração curta.

**Q31.** Uma aplicação em EC2 acessa o S3. Para reduzir o risco de roubo de credenciais via SSRF, selecione DUAS ações.
- [ ] A. Gravar as chaves em variáveis de ambiente do `.bashrc`.
- [ ] B. Usar uma role de instância (*instance profile*) em vez de chaves de acesso.
- [ ] C. Desativar o CloudTrail.
- [ ] D. Abrir a porta 22 para o mundo.
- [ ] E. Exigir o IMDSv2 nas instâncias.

**Q32.** Um ALB precisa de um certificado TLS público que se renove automaticamente, sem manutenção. O que usar?
- [ ] A. Um certificado público de outra autoridade, importado no ACM e substituído manualmente antes de expirar.
- [ ] B. Um certificado gerado com OpenSSL, armazenado no Secrets Manager e instalado no ALB por um script agendado.
- [ ] C. Certificado público do AWS Certificate Manager (ACM) com validação DNS.
- [ ] D. Certificado autoassinado no ALB.

**Q33.** Serviços internos precisam de TLS mútuo (mTLS) usando uma autoridade certificadora privada gerenciada. Qual serviço usar?
- [ ] A. AWS KMS
- [ ] B. AWS WAF
- [ ] C. AWS Private CA
- [ ] D. AWS Secrets Manager

**Q34.** Como mascarar automaticamente dados sensíveis (como números de documentos) nos logs do CloudWatch Logs?
- [ ] A. Habilitar o CloudTrail.
- [ ] B. Habilitar o X-Ray.
- [ ] C. Reduzir a retenção.
- [ ] D. *Data protection policy* no grupo de logs.

**Q35.** Uma política IAM deve permitir invocar apenas um modelo específico do Amazon Bedrock. O que configurar?
- [ ] A. Uma política de bucket no S3 que negue o acesso aos artefatos de todos os modelos que não sejam o modelo aprovado.
- [ ] B. O ARN do modelo de fundação no elemento `Resource` da permissão `bedrock:InvokeModel`.
- [ ] C. Um alarme do CloudWatch.
- [ ] D. `Resource: "*"` em `bedrock:InvokeModel`.

**Q36.** Uma aplicação em subnets privadas chama o Bedrock. Requisitos: tráfego sem passar pela internet e só um grupo de roles pode invocar um modelo aprovado. Selecione DUAS ações.
- [ ] A. Desativar o IAM.
- [ ] B. Permitir IP público nas instâncias.
- [ ] C. Criar um NAT gateway com rota para a internet.
- [ ] D. Criar um VPC endpoint de interface para o Bedrock Runtime.
- [ ] E. Restringir a permissão `bedrock:InvokeModel` ao ARN do modelo aprovado nas roles autorizadas.

**Q37.** Um agente de IA atende vários clientes. Como evitar que a memória de um cliente apareça para outro?
- [ ] A. Isolar o contexto/memória por sessão (e por identidade) do usuário.
- [ ] B. Aumentar a janela de contexto do modelo e instruí-lo a ignorar as informações de outros clientes.
- [ ] C. Aumentar a janela de contexto e instruir o modelo a separar os dados de cada um dos clientes.
- [ ] D. Reduzir a temperatura.

---

## Domínio 3 — Testing and Deployment

**Q38.** No CodeBuild, como injetar uma senha armazenada no Secrets Manager como variável de ambiente sem deixá-la no repositório?
- [ ] A. Seção `env.secrets-manager` no `buildspec.yml`.
- [ ] B. Commit do arquivo `.env`.
- [ ] C. Escrever a senha em `env.variables`.
- [ ] D. Colocar na imagem Docker.

**Q39.** Uma equipe quer repositório privado de pacotes npm com *proxy* para o registro público. O que usar?
- [ ] A. Amazon ECR.
- [ ] B. AWS CodeArtifact com *upstream* para npmjs.
- [ ] C. Amazon S3 com versionamento.
- [ ] D. AWS CodeCommit.

**Q40.** Como fazer o CodeDeploy reverter automaticamente um deploy se um alarme do CloudWatch disparar?
- [ ] A. Criar um alarme que notifica a equipe por SNS, para que alguém execute o rollback no console.
- [ ] B. Reduzir o tempo de espera do hook.
- [ ] C. Associar o alarme ao *deployment group* e habilitar rollback automático em caso de alarme.
- [ ] D. Criar uma regra no EventBridge que, quando o alarme disparar, chame `StopDeployment` sem configurar rollback.

**Q41.** Um serviço ECS atrás de um ALB deve ser atualizado com *blue/green*, validando a nova versão em um listener de teste antes do corte de tráfego. Selecione DUAS ações.
- [ ] A. Usar *rolling update* com `minimumHealthyPercent` = 0.
- [ ] B. Usar *in-place deployment* do CodeDeploy no ECS.
- [ ] C. Usar o tipo de deployment *blue/green* do CodeDeploy para ECS.
- [ ] D. Usar uma instância EC2 única sem balanceador.
- [ ] E. Configurar um *test listener* no ALB.

**Q42.** Antes de excluir uma stack com um banco RDS, a equipe quer que o CloudFormation tire um snapshot automaticamente. O que configurar no recurso?
- [ ] A. `DependsOn`
- [ ] B. `UpdateReplacePolicy: Delete`
- [ ] C. `DeletionPolicy: Delete`
- [ ] D. `DeletionPolicy: Snapshot`

**Q43.** Uma stack precisa usar o ID de uma VPC criada por outra stack. O que usar?
- [ ] A. Usar `!GetAtt` com o nome da outra stack e o ID lógico da VPC, sem exportar o valor.
- [ ] B. Copiar o ID da VPC manualmente para um parâmetro de cada template consumidor, a cada mudança.
- [ ] C. Exportar o valor na stack da VPC e usar `!ImportValue` na outra.
- [ ] D. `Mappings` global.

**Q44.** Como implantar o mesmo template em várias contas e Regiões com uma única operação?
- [ ] A. CloudFormation StackSets.
- [ ] B. Nested stacks.
- [ ] C. Change sets.
- [ ] D. Drift detection.

**Q45.** Qual comando do AWS CDK gera o template do CloudFormation a partir do código?
- [ ] A. `cdk bootstrap`
- [ ] B. `cdk synth`
- [ ] C. `cdk destroy`
- [ ] D. `cdk init`

**Q46.** Para acelerar a iteração de desenvolvimento de um app serverless, sincronizando mudanças de código com a nuvem sem rodar um deploy completo, qual comando do SAM usar?
- [ ] A. `sam package`
- [ ] B. `sam sync --watch`
- [ ] C. `sam delete`
- [ ] D. `sam validate`

**Q47.** Cada branch de um app web deve ter um ambiente próprio com URL, criado automaticamente. O que usar?
- [ ] A. CloudFront sem origens.
- [ ] B. AWS Amplify com deploy por branch.
- [ ] C. Um bucket S3 por branch criado manualmente.
- [ ] D. Elastic Beanstalk com uma única versão.

**Q48.** Como enviar 5% do tráfego para uma nova versão de uma função Lambda sem alterar o código dos clientes?
- [ ] A. Duplicar a função com outro nome e pedir que 5% dos clientes passem a invocar o novo ARN.
- [ ] B. Usar a versão `$LATEST` para a nova versão e pedir que 5% dos clientes a invoquem diretamente.
- [ ] C. Configurar *weighted alias* apontando 95%/5% entre a versão atual e a nova.
- [ ] D. Reduzir a memória da nova versão para que ela receba proporcionalmente menos requisições.

**Q49.** No Elastic Beanstalk, qual estratégia usa dois ambientes e troca a URL (CNAME) entre eles?
- [ ] A. Immutable
- [ ] B. Blue/green (*swap environment URLs*)
- [ ] C. Rolling
- [ ] D. All at once

**Q50.** Qual prática reduz o tamanho de imagens Docker de aplicações compiladas?
- [ ] A. Usar sempre a tag `latest`.
- [ ] B. Incluir o código-fonte, os testes e o compilador na imagem final, compactando todas as camadas em uma só.
- [ ] C. Instalar o compilador e as ferramentas de build na imagem final, para compilar na inicialização.
- [ ] D. *Multi-stage build*, copiando apenas os artefatos finais para a imagem de runtime.

**Q51.** Para testar integrações sem depender de serviços externos, selecione DUAS práticas.
- [ ] A. Desabilitar validação de entrada.
- [ ] B. Testar diretamente em produção com dados reais.
- [ ] C. Testes unitários com clientes AWS SDK simulados (*mocks*).
- [ ] D. Usar a integração MOCK do API Gateway para simular a dependência.
- [ ] E. Chamar a API real de pagamento em cada teste.

---

## Domínio 4 — Troubleshooting and Optimization

**Q52.** Como transformar ocorrências da palavra `ERROR` em um grupo de logs em uma métrica para alarme?
- [ ] A. CloudTrail Insights.
- [ ] B. Dashboard.
- [ ] C. Subscription filter.
- [ ] D. Metric filter.

**Q53.** Muitos alarmes disparam juntos por uma mesma causa, gerando ruído. O que combinar vários alarmes em um único estado?
- [ ] A. Ação do Auto Scaling.
- [ ] B. Composite alarm.
- [ ] C. Alarme de anomalia.
- [ ] D. Event bus.

**Q54.** Para investigar um problema, a equipe quer amostrar mais traces do caminho `/checkout` no X-Ray. O que ajustar?
- [ ] A. O período de retenção do grupo de logs do CloudWatch associado ao caminho `/checkout`.
- [ ] B. Aumentar o número de annotations gravadas nos traces do `/checkout`.
- [ ] C. O tamanho do segmento.
- [ ] D. Uma *sampling rule* específica para esse caminho.

**Q55.** Em instâncias EC2, o X-Ray daemon recebe segmentos do SDK. Em qual porta/protocolo ele escuta por padrão?
- [ ] A. TCP 443
- [ ] B. UDP 53
- [ ] C. UDP 2000
- [ ] D. TCP 2000

**Q56.** Qual parâmetro cria uma métrica customizada de alta resolução (1 segundo) via `PutMetricData`?
- [ ] A. `Unit=Count`
- [ ] B. `Dimensions` vazias
- [ ] C. `Period=60`
- [ ] D. `StorageResolution=1`

**Q57.** Uma API recebe 50 requisições por segundo e cada execução da Lambda leva em média 2 s. Qual é a concorrência aproximada necessária?
- [ ] A. 100
- [ ] B. 1.000
- [ ] C. 25
- [ ] D. 52

**Q58.** O processamento de uma mensagem SQS leva até 2 minutos, mas o *visibility timeout* é 30 s e há duplicidade. O que ajustar?
- [ ] A. Trocar a fila para FIFO.
- [ ] B. Reduzir o timeout da função Lambda para menos de 30 segundos, igualando-o ao *visibility timeout* atual.
- [ ] C. Reduzir a retenção.
- [ ] D. Definir o *visibility timeout* maior que o tempo de processamento (ou usar `ChangeMessageVisibility`).

**Q59.** Um contêiner entra em *deadlock*: o processo continua rodando, mas não responde. Qual verificação reinicia automaticamente esse contêiner?
- [ ] A. *Startup probe* somente.
- [ ] B. *Readiness probe*.
- [ ] C. *Liveness probe*.
- [ ] D. *Resource limit*.

**Q60.** Nos logs: `Task timed out after 3.00 seconds`. Qual é a causa mais provável?
- [ ] A. Falta o handler.
- [ ] B. O pacote de implantação ultrapassa 250 MB e é interrompido durante o carregamento.
- [ ] C. A role não tem permissão.
- [ ] D. O timeout padrão de 3 s da função é insuficiente para a execução.

**Q61.** A Lambda falha com `Runtime.ImportModuleError: Unable to import module 'app'`. Qual é a causa mais provável?
- [ ] A. O handler aponta para arquivo/módulo inexistente ou faltam dependências no pacote.
- [ ] B. A execution role não tem permissão para ler o pacote de implantação da função no bucket de código.
- [ ] C. Timeout.
- [ ] D. Concurrency esgotada.

**Q62.** Os logs mostram `AccessDeniedException: ... is not authorized to perform: dynamodb:PutItem`. Qual correção aplicar?
- [ ] A. Adicionar `dynamodb:PutItem` à *execution role* da função para a tabela correta.
- [ ] B. Aumentar o timeout.
- [ ] C. Habilitar cache.
- [ ] D. Aumentar a memória.

**Q63.** O API Gateway mostra `IntegrationLatency` alta e `Latency` ≈ `IntegrationLatency`. Onde investigar?
- [ ] A. No backend (integração), por exemplo na Lambda ou no serviço chamado.
- [ ] B. No cache do CloudFront, cujas falhas de acerto aumentam somente o tempo medido na integração.
- [ ] C. No certificado do domínio personalizado, cujo handshake TLS é somado ao tempo de integração.
- [ ] D. Na validação de requisições e nos *mapping templates*, executados antes de o API Gateway chamar a integração.

**Q64.** Para reduzir custos de leituras repetitivas em DynamoDB, selecione DUAS ações.
- [ ] A. Usar leituras eventualmente consistentes quando a aplicação tolerar.
- [ ] B. Aumentar as WCUs.
- [ ] C. Usar o DAX para cachear leituras.
- [ ] D. Usar sempre leituras fortemente consistentes.
- [ ] E. Trocar `Query` por `Scan`.

**Q65.** Como atualizar assets estáticos imediatamente e evitar custos de invalidação no CloudFront?
- [ ] A. Invalidar `/*` a cada deploy.
- [ ] B. Reduzir o TTL para 0 em todos os arquivos, para que o CloudFront busque sempre na origem.
- [ ] C. Desabilitar o CloudFront.
- [ ] D. Versionar os nomes dos arquivos (por exemplo, `app.4f9c2.js`).

---
---

# ✅ GABARITO — Simulado 2

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **D** | 1.1.1 | Lambda tem limite de 15 min; Fargate roda contêiner longo sem servidores. |
| 2 | **D** | 1.2.3 | *Destination* on-success suporta EventBridge. |
| 3 | **B** | 4.3.1 | Reserved = 0 bloqueia a função (throttle total). |
| 4 | **B** | 3.1.1 | Layer compartilha dependências. |
| 5 | **C** | 4.3.3 | `DelaySeconds` (até 15 min) atrasa a visibilidade. |
| 6 | **C** | 1.1.3 | `maxReceiveCount` fica na *redrive policy* da fila de origem. |
| 7 | **C** | 1.1.5 | Extended Client usa S3 para payloads acima do limite (1 MiB). |
| 8 | **B** | 1.1.8 | Fan-out SNS → SQS. |
| 9 | **C** | 1.3.4 | LSI só na criação; GSI resolve. |
| 10 | **D** | 1.3.4 | Transações ACID. |
| 11 | **A** | 1.3.1 | TTL não consome WCU. |
| 12 | **A** | 1.2.4 | Streams + Lambda. |
| 13 | **A** | 1.3.4 | 5 KB → 2 blocos de 4 KB × 40 = 80. |
| 14 | **C** | 1.3.4 | 3 WCU × 2 (transacional) × 20 = 120. |
| 15 | **A** | 1.1.5 | Reenviar apenas `UnprocessedItems` com backoff. |
| 16 | **B** | 3.1.5 | Stage variables. |
| 17 | **D** | 1.1.4 | *Request validation* devolve 400 sem invocar. |
| 18 | **A** | 1.1.4 | Cache integrado é de REST API. |
| 19 | **C** | 1.1.6 | *Enhanced fan-out* dá 2 MB/s por consumidor/shard. |
| 20 | **B, C** | 1.1.2 | Idempotência: escrita condicional ou FIFO com deduplicação. |
| 21 | **A** | 2.1.1 | User Pool = diretório + JWT. |
| 22 | **B** | 2.1.2 | Cache do authorizer. |
| 23 | **D** | 2.1.6 | *Permissions boundary* define o teto. |
| 24 | **C** | 2.1.2 | `aws:MultiFactorAuthPresent`. |
| 25 | **A** | 2.2.4 | Cross-account com KMS exige *key policy* e IAM. |
| 26 | **C** | 2.2.4 | Estado inválido da chave. |
| 27 | **B** | 2.2.7 | Réplicas de segredos multi-região. |
| 28 | **A** | 2.2.7 | Cache/extension. |
| 29 | **B** | 2.1.4 | *Signed cookies* para vários arquivos. |
| 30 | **D** | 2.1.4 | Presigned PUT/POST. |
| 31 | **B, E** | 2.1.3 | IMDSv2 + roles em vez de chaves. |
| 32 | **C** | 2.2.2 | ACM renova automaticamente. |
| 33 | **C** | 2.2.2 | Private CA. |
| 34 | **D** | 2.2.6 | Data protection policy. |
| 35 | **B** | 2.3.1 | ARN do modelo no `Resource`. |
| 36 | **D, E** | 2.3.1 / 2.3.2 | Endpoint privado + permissão restrita. |
| 37 | **A** | 2.3.4 | Isolamento de sessão. |
| 38 | **A** | 3.1.4 | `env.secrets-manager`. |
| 39 | **B** | 3.1.3 | CodeArtifact com upstream. |
| 40 | **C** | 3.3.7 | Alarme no *deployment group* + rollback automático. |
| 41 | **C, E** | 3.3.2 / 3.3.6 | Blue/green com CodeDeploy e *test listener*. In-place não existe para ECS. |
| 42 | **D** | 3.3.3 | `DeletionPolicy: Snapshot`. |
| 43 | **C** | 3.3.3 | Export + `!ImportValue`. |
| 44 | **A** | 3.3.3 | StackSets. |
| 45 | **B** | 3.3.3 | `cdk synth`. |
| 46 | **B** | 3.2.1 | `sam sync --watch`. |
| 47 | **B** | 3.2.4 | Amplify branches. |
| 48 | **C** | 3.2.4 | Alias ponderado. |
| 49 | **B** | 3.3.6 | Blue/green com troca de CNAME. |
| 50 | **D** | 3.1.2 | Multi-stage build. |
| 51 | **C, D** | 3.2.1 / 3.2.2 | MOCK e mocks de SDK. |
| 52 | **D** | 4.2.2 | Metric filter → métrica → alarme. |
| 53 | **B** | 4.2.3 | Composite alarm. |
| 54 | **D** | 4.2.4 | Sampling rules. |
| 55 | **C** | 4.2.4 | Daemon escuta em UDP 2000. |
| 56 | **D** | 4.2.2 | `StorageResolution=1`. |
| 57 | **A** | 4.3.1 | 50 × 2 = 100. |
| 58 | **D** | 4.3.3 | Visibility timeout > processamento. |
| 59 | **C** | 4.2.5 | Liveness reinicia; readiness só tira do tráfego. |
| 60 | **D** | 4.1.1 | Timeout padrão de 3 s. |
| 61 | **A** | 4.1.1 | Handler/módulo/dependências. |
| 62 | **A** | 4.1.1 | Corrigir a execution role. |
| 63 | **A** | 4.1.2 | `IntegrationLatency` aponta para o backend. |
| 64 | **A, C** | 4.3.4 | DAX e leituras eventuais reduzem custo. |
| 65 | **D** | 4.3.4 | Arquivos versionados evitam invalidações. |

## Contagem
59 questões de escolha única e 6 de múltipla resposta (Q20, Q31, Q36, Q41, Q51 e Q64).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Development | Q1–Q20 | | |
| D2 Security | Q21–Q37 | | |
| D3 Testing and Deployment | Q38–Q51 | | |
| D4 Troubleshooting and Optimization | Q52–Q65 | | |
