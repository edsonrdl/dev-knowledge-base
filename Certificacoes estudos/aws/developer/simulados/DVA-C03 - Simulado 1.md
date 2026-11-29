---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 1
data: 2026-11-04
questoes: 65
---

# 📝 Simulado 1 — AWS Certified Developer – Associate (DVA-C03)

**Data de elaboração:** 04/11/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Aprovação (referência):** ≥ 72% (nota 720/1000 é escalonada; use ~47 acertos como meta)

> **Instruções:** questões originais no estilo da prova (escolha única, ou múltipla resposta quando indicado "Selecione DUAS"). Responda tudo antes de abrir o **Gabarito** no final. Aqui as questões vêm agrupadas por domínio (D1→D4) para facilitar o estudo; na prova real elas vêm misturadas.
> Conteúdo baseado em [[DVA-C03 - Glossario]]. Registre seus erros e use o prompt de revisão em [[DVA-C03 - Prompts de Questoes]].
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado 1".

---

## Domínio 1 — Development with AWS Services

**Q1.** Uma função Lambda é acionada por uma fila Amazon SQS com lotes de 10 mensagens. Quando uma única mensagem do lote causa exceção, todas as 10 mensagens voltam à fila e são reprocessadas, gerando efeitos duplicados. Qual solução resolve com o MENOR esforço?
- [ ] A. Reduzir o tamanho do lote para 1 mensagem e remover a DLQ, para que uma falha afete somente a própria invocação, aceitando o aumento no número de invocações.
- [ ] B. Trocar a fila Standard por uma fila FIFO.
- [ ] C. Aumentar o timeout da função para 15 minutos.
- [ ] D. Habilitar `ReportBatchItemFailures` no event source mapping e retornar apenas os IDs das mensagens que falharam.

**Q2.** Um serviço de pedidos chama de forma síncrona um serviço de estoque. Em picos, o serviço de estoque fica lento e os pedidos falham. O desenvolvedor quer absorver os picos e manter o serviço de pedidos disponível, com a MENOR mudança de código. O que usar?
- [ ] A. Aumentar o timeout do cliente HTTP do serviço de pedidos.
- [ ] B. Colocar um Application Load Balancer com várias instâncias na frente do serviço de estoque, mantendo a chamada síncrona entre os dois serviços.
- [ ] C. Publicar em um tópico Amazon SNS e fazer o estoque consultar o tópico periodicamente.
- [ ] D. Publicar os pedidos em uma fila Amazon SQS e fazer o serviço de estoque consumir da fila.

**Q3.** Uma aplicação recebe esporadicamente `ProvisionedThroughputExceededException` ao gravar no Amazon DynamoDB durante picos curtos. Qual é a prática recomendada no código?
- [ ] A. Repetir a requisição com backoff exponencial e jitter.
- [ ] B. Repetir a requisição imediatamente, em um loop sem intervalo, até que a gravação tenha sucesso.
- [ ] C. Desabilitar o retry automático do SDK para evitar sobrecarga e registrar cada falha no log.
- [ ] D. Substituir as gravações por um `Scan` prévio da tabela, gravando apenas o que mudou.

**Q4.** Uma API REST do Amazon API Gateway invoca uma Lambda que leva cerca de 45 segundos para processar. Os clientes recebem erro 504. Qual mudança de arquitetura é a MAIS adequada?
- [ ] A. Trocar a integração para MOCK.
- [ ] B. Aumentar a memória da função para 10 GB e manter a chamada síncrona, para que o processamento sempre termine dentro do limite da integração.
- [ ] C. Retornar `202 Accepted` imediatamente e processar o trabalho de forma assíncrona (por exemplo, via SQS ou Step Functions), expondo um endpoint de consulta de status.
- [ ] D. Habilitar o cache de 3.600 segundos no stage, para que o API Gateway responda enquanto a função ainda processa a requisição.

**Q5.** Um stream do Amazon Kinesis Data Streams recebe eventos de sensores usando o tipo do sensor (3 valores possíveis) como *partition key*. Um shard recebe quase todo o tráfego e há `ProvisionedThroughputExceededException`. O que fazer?
- [ ] A. Aumentar a retenção do stream para 7 dias, para que os registros rejeitados possam ser reprocessados depois.
- [ ] B. Usar uma *partition key* de alta cardinalidade, como o ID do dispositivo.
- [ ] C. Trocar o stream por uma fila SQS Standard com consumidores separados para cada tipo de sensor.
- [ ] D. Registrar o consumidor com *enhanced fan-out*, para aumentar o limite de gravação disponível no shard sobrecarregado.

**Q6.** Uma tabela DynamoDB em modo provisionado recebe 100 leituras **eventualmente consistentes** por segundo de itens com 9 KB. Quantas RCUs são necessárias?
- [ ] A. 225
- [ ] B. 150
- [ ] C. 300
- [ ] D. 450

**Q7.** Uma aplicação grava 50 itens de 2,5 KB por segundo em uma tabela DynamoDB provisionada (gravações padrão, não transacionais). Quantas WCUs são necessárias?
- [ ] A. 125
- [ ] B. 63
- [ ] C. 300
- [ ] D. 150

**Q8.** Uma tabela DynamoDB tem `orderId` como chave de partição. A aplicação precisa listar frequentemente todos os pedidos de um `customerId`, e hoje faz `Scan` com filtro, que é lento e caro. Qual solução é a MAIS eficiente?
- [ ] A. Aumentar a capacidade de leitura da tabela.
- [ ] B. Criar um índice secundário local (LSI) com `customerId` como chave de ordenação na tabela já existente.
- [ ] C. Criar um índice secundário global (GSI) com `customerId` como chave de partição e consultar com `Query`.
- [ ] D. Habilitar o DynamoDB Streams.

**Q9.** Dois usuários podem atualizar o mesmo item DynamoDB simultaneamente e a última gravação sobrescreve a anterior sem aviso. Como evitar a perda de atualizações?
- [ ] A. Aumentar as WCUs da tabela.
- [ ] B. Usar `Scan` antes de cada gravação.
- [ ] C. Habilitar leituras fortemente consistentes antes de cada gravação, para que cada usuário sobrescreva sempre a versão mais recente.
- [ ] D. Usar bloqueio otimista: atributo de versão com `ConditionExpression` que valida a versão lida.

**Q10.** Uma função Lambda em subnets privadas de uma VPC precisa chamar uma API pública de terceiros e também acessar o Amazon DynamoDB sem tráfego pela internet pública e com o MENOR custo. Selecione DUAS ações.
- [ ] A. Criar um NAT gateway em uma subnet pública e adicionar rota `0.0.0.0/0` na route table das subnets privadas.
- [ ] B. Criar um VPC endpoint do tipo *gateway* para o DynamoDB e associá-lo às route tables das subnets privadas.
- [ ] C. Colocar a Lambda em uma subnet pública com IP público.
- [ ] D. Criar um VPC endpoint do tipo *interface* para a API de terceiros.
- [ ] E. Anexar um Internet Gateway às subnets privadas.

**Q11.** Uma função Lambda em Java tem *cold starts* de vários segundos e afeta a latência. Qual abordagem reduz o *cold start* SEM pagar por instâncias pré-aquecidas permanentemente?
- [ ] A. Habilitar o Lambda SnapStart.
- [ ] B. Aumentar o timeout para 15 minutos.
- [ ] C. Adicionar mais camadas (layers) à função.
- [ ] D. Configurar *reserved concurrency* igual a 1.

**Q12.** Uma função Lambda invocada de forma assíncrona falha após as tentativas automáticas. A equipe quer enviar o evento original **e o contexto do erro** a uma fila SQS. Qual recurso usar?
- [ ] A. Uma regra do EventBridge em `Invocations`.
- [ ] B. Um alarme do CloudWatch em `Errors`.
- [ ] C. Um *destination* de falha (on-failure) apontando para a fila SQS.
- [ ] D. Uma *dead-letter queue* da função apontando para SQS (somente o evento).

**Q13.** Um tópico Amazon SNS publica eventos de pagamento com o atributo de mensagem `type`. Uma fila SQS deve receber apenas mensagens com `type = "refund"`. Qual é a solução com o MENOR esforço operacional?
- [ ] A. Fazer o consumidor da fila descartar mensagens que não sejam `refund`.
- [ ] B. Configurar uma *filter policy* na assinatura SNS da fila.
- [ ] C. Usar uma função Lambda intermediária que lê o atributo `type` e encaminha somente os reembolsos para a fila.
- [ ] D. Criar um tópico SNS para cada tipo de evento e alterar o produtor para escolher o tópico na publicação.

**Q14.** Eventos de um parceiro SaaS chegam a um *partner event bus* do Amazon EventBridge. É preciso rotear eventos com `detail.status = "FAILED"` para uma Lambda e os demais para uma fila SQS. O que configurar?
- [ ] A. Um stream do Kinesis como alvo do barramento, usando o status do evento como partition key para separar os consumidores.
- [ ] B. Uma regra com *schedule expression*.
- [ ] C. Duas regras no barramento, cada uma com um *event pattern* apropriado e seu alvo.
- [ ] D. Um tópico SNS assinado no barramento, com *filter policies* separadas para a fila e para a função.

**Q15.** Um fluxo de aprovação deve pausar por horas até que um gerente aprove em um sistema externo, sem manter recursos de computação ocupados. Qual solução é adequada?
- [ ] A. Um Step Functions *Express* com estado `Wait` de 6 horas.
- [ ] B. Um Step Functions *Standard* com um estado `Task` usando o padrão `.waitForTaskToken`.
- [ ] C. Uma fila SQS com *visibility timeout* de 12 horas e uma função Lambda fazendo polling contínuo até receber a aprovação.
- [ ] D. Um loop com `sleep` em uma Lambda.

**Q16.** Mensagens de um mesmo cliente precisam ser processadas na ordem em que foram enviadas, mas clientes diferentes podem ser processados em paralelo. Qual configuração atende?
- [ ] A. Tópico SNS Standard com uma assinatura por cliente.
- [ ] B. Fila SQS FIFO com um único `MessageGroupId` fixo para todas as mensagens.
- [ ] C. Fila SQS FIFO usando o ID do cliente como `MessageGroupId`.
- [ ] D. Fila SQS Standard com *long polling* e um consumidor dedicado que ordena as mensagens por horário de envio.

**Q17.** Uma aplicação usa *lazy loading* com Amazon ElastiCache e usuários às vezes veem dados desatualizados após alterações no banco. Qual mudança limita o tempo de dado velho com o MENOR esforço?
- [ ] A. Aumentar o tamanho do nó.
- [ ] B. Adicionar um TTL às chaves do cache.
- [ ] C. Trocar o Redis por Memcached, que descarta automaticamente as chaves alteradas no banco.
- [ ] D. Desativar o cache.

**Q18.** Arquivos em um bucket S3 são muito acessados por 30 dias, depois raramente, mas precisam permanecer disponíveis em milissegundos por 1 ano e depois ser removidos. Qual regra de *lifecycle* atende com o MENOR custo?
- [ ] A. Manter os objetos em S3 Standard durante todo o período e configurar apenas a expiração aos 365 dias.
- [ ] B. Transição para S3 Glacier Deep Archive aos 30 dias e expiração aos 365 dias.
- [ ] C. Transição para S3 One Zone-IA com 1 dia, mantendo uma única zona, e expiração aos 30 dias.
- [ ] D. Transição para S3 Standard-IA aos 30 dias e expiração aos 365 dias.

**Q19.** Uma equipe precisa de um serviço de streaming onde **vários consumidores independentes** possam reler eventos das últimas 72 horas. Selecione DUAS ações.
- [ ] A. Usar uma fila SQS Standard.
- [ ] B. Configurar o período de retenção do stream para 72 horas ou mais.
- [ ] C. Usar o Amazon Kinesis Data Streams.
- [ ] D. Usar um tópico SNS Standard.
- [ ] E. Usar o Amazon Data Firehose com buffer de 60 segundos.

**Q20.** Uma aplicação precisa trocar de modelo de IA no Amazon Bedrock sem reescrever o formato das requisições e do histórico de mensagens para cada provedor. Qual API usar?
- [ ] A. `InvokeAgent`.
- [ ] B. A API `Converse`.
- [ ] C. `ApplyGuardrail`.
- [ ] D. `InvokeModel` com o corpo específico de cada modelo.

---

## Domínio 2 — Security

**Q21.** Um aplicativo móvel deve permitir que usuários autenticados enviem fotos diretamente ao S3 usando **credenciais temporárias da AWS** com escopo por usuário. O que usar?
- [ ] A. Somente um Cognito User Pool, enviando o ID token do usuário diretamente nas requisições ao S3.
- [ ] B. Um bucket com escrita pública.
- [ ] C. Uma chave de acesso de longo prazo de um usuário IAM com permissão restrita, armazenada de forma ofuscada no aplicativo.
- [ ] D. Cognito Identity Pool (identidades federadas) com uma role IAM apropriada.

**Q22.** Uma API REST do API Gateway deve aceitar apenas requisições com JWT válido emitido por um Cognito User Pool, com o MENOR código. O que configurar?
- [ ] A. Autorização IAM (SigV4) em todos os métodos.
- [ ] B. Um Lambda authorizer que valide o token manualmente.
- [ ] C. Um *Cognito user pool authorizer* no método.
- [ ] D. Uma chave de API em cada requisição.

**Q23.** Uma função Lambda na conta A precisa ler objetos de um bucket S3 na conta B. Selecione DUAS ações.
- [ ] A. Conceder `s3:GetObject` na *execution role* da função na conta A para o bucket da conta B.
- [ ] B. Criar um usuário IAM na conta A com a senha da conta B.
- [ ] C. Tornar o bucket público.
- [ ] D. Adicionar uma *bucket policy* na conta B permitindo `s3:GetObject` à role da função da conta A.
- [ ] E. Compartilhar a chave de acesso do root da conta B.

**Q24.** Uma aplicação precisa criptografar um arquivo de 500 MB usando uma chave do AWS KMS. Qual abordagem usar?
- [ ] A. Dividir o arquivo em partes de 4 KB, chamar `Encrypt` para cada parte e concatenar os blocos cifrados em um único objeto, guardando a ordem das partes.
- [ ] B. Chamar `GenerateDataKey`, criptografar o arquivo localmente com a chave de dados e guardar a chave de dados criptografada junto ao arquivo.
- [ ] C. Chamar `Encrypt` do KMS enviando o arquivo inteiro.
- [ ] D. Usar `CreateGrant` para cada bloco do arquivo.

**Q25.** A senha de um banco Amazon RDS deve ser rotacionada automaticamente a cada 30 dias sem alterações de código além da leitura do segredo. Qual serviço usar?
- [ ] A. AWS Systems Manager Parameter Store (Standard).
- [ ] B. Variáveis de ambiente criptografadas da Lambda.
- [ ] C. Um arquivo de configuração no S3.
- [ ] D. AWS Secrets Manager com rotação habilitada.

**Q26.** Uma função Lambda lê um parâmetro `SecureString` do Parameter Store criptografado com uma chave gerenciada pelo cliente (CMK). Quais permissões a *execution role* precisa?
- [ ] A. `ssm:GetParameter` e `kms:Decrypt` na CMK.
- [ ] B. `secretsmanager:GetSecretValue`.
- [ ] C. `kms:Encrypt` e `kms:GenerateDataKey` na chave gerenciada pelo cliente.
- [ ] D. Apenas `ssm:GetParameter`, pois o Parameter Store descriptografa o valor com a própria role de serviço.

**Q27.** Um cliente externo, sem conta AWS, precisa baixar um relatório privado do S3 durante 10 minutos. Qual a abordagem MAIS segura?
- [ ] A. Gerar uma *presigned URL* com expiração de 10 minutos.
- [ ] B. Criar um usuário IAM para o cliente.
- [ ] C. Tornar o objeto público por 10 minutos.
- [ ] D. Enviar a chave de acesso do desenvolvedor.

**Q28.** Como garantir que todas as requisições a um bucket S3 usem TLS?
- [ ] A. Habilitar o S3 Transfer Acceleration, que passa a recusar qualquer requisição feita ao bucket sem criptografia TLS.
- [ ] B. Adicionar uma *bucket policy* com `Deny` quando `aws:SecureTransport` for `false`.
- [ ] C. Habilitar versionamento.
- [ ] D. Habilitar SSE-KMS.

**Q29.** Uma role tem política de identidade que permite `s3:*` no bucket `dados`, e a *bucket policy* contém um `Deny` explícito para essa role em `s3:DeleteObject`. Qual é o resultado de uma chamada `DeleteObject` feita pela role?
- [ ] A. Permitida, pois a política de identidade concede `s3:*`.
- [ ] B. Depende da ordem em que as políticas foram criadas.
- [ ] C. Negada, pois um `Deny` explícito sempre prevalece.
- [ ] D. Permitida, pois políticas de recurso têm prioridade menor.

**Q30.** Um fornecedor terceirizado precisa assumir uma role IAM na conta do cliente. Qual recurso previne o problema do *confused deputy*?
- [ ] A. Usar `GetSessionToken`.
- [ ] B. Reduzir a duração da sessão da role para o mínimo e exigir que o fornecedor a assuma novamente a cada hora.
- [ ] C. Habilitar MFA no usuário root e exigir o código na chamada do fornecedor.
- [ ] D. `ExternalId` na trust policy e na chamada `AssumeRole`.

**Q31.** Um certificado público ACM será usado em uma distribuição do Amazon CloudFront. Em qual Região o certificado deve ser solicitado?
- [ ] A. Em qualquer Região, pois o ACM é global.
- [ ] B. us-east-1
- [ ] C. Na mesma Região do bucket de origem.
- [ ] D. Na Região mais próxima dos usuários.

**Q32.** Uma função Lambda usa uma senha de banco em uma variável de ambiente em texto claro. Qual é a melhor prática?
- [ ] A. Armazenar o segredo no Secrets Manager e buscá-lo na inicialização, com cache.
- [ ] B. Guardar o segredo em um bucket S3 público.
- [ ] C. Manter a variável em texto claro, pois a Lambda já criptografa as variáveis de ambiente em repouso.
- [ ] D. Codificar o valor em Base64 e decodificá-lo no código durante a inicialização da função, antes de abrir a conexão com o banco.

**Q33.** Um chatbot construído sobre Amazon Bedrock deve bloquear tentativas de *prompt injection* e se recusar a responder sobre aconselhamento de investimentos. Selecione DUAS configurações.
- [ ] A. Aumentar o número máximo de tokens.
- [ ] B. Habilitar CloudTrail data events.
- [ ] C. Um VPC endpoint para o Bedrock Runtime.
- [ ] D. Filtro de ataque a prompts (*prompt attack*) em um Bedrock Guardrail.
- [ ] E. *Denied topics* em um Bedrock Guardrail.

**Q34.** Um agente de IA pode executar a ação "excluir registros de clientes". Qual controle reduz o risco de exclusões indevidas?
- [ ] A. Aumentar o *system prompt* com instruções detalhadas pedindo que o modelo só exclua registros quando tiver certeza absoluta de que a solicitação é legítima.
- [ ] B. Desativar logs.
- [ ] C. Conceder ao agente permissões administrativas.
- [ ] D. Exigir aprovação humana (*human-in-the-loop*) antes de ações sensíveis, além de permissão mínima por ferramenta.

**Q35.** Uma aplicação em instâncias EC2 precisa acessar o S3 sem armazenar credenciais. O que usar?
- [ ] A. Um usuário IAM compartilhado.
- [ ] B. Uma role IAM associada à instância por meio de um *instance profile*.
- [ ] C. Chaves de acesso de um usuário IAM, injetadas como variáveis de ambiente pelo *user data*.
- [ ] D. Gravar na AMI um arquivo `~/.aws/credentials` de um usuário IAM com permissão restrita ao bucket necessário.

**Q36.** Requisito de conformidade: os dados devem ser criptografados na aplicação **antes** de sair para a AWS, de modo que o serviço nunca veja o texto claro. O que usar?
- [ ] A. Criptografia no cliente (*client-side*), por exemplo com o AWS Encryption SDK.
- [ ] B. Apenas HTTPS.
- [ ] C. SSE-S3.
- [ ] D. SSE-KMS.

**Q37.** Uma CMK simétrica gerenciada pelo cliente deve ter o material criptográfico rotacionado a cada 180 dias. O que fazer?
- [ ] A. Habilitar a rotação automática com `RotationPeriodInDays` = 180.
- [ ] B. Excluir a chave a cada 180 dias.
- [ ] C. Trocar para uma chave AWS managed.
- [ ] D. Chaves gerenciadas pelo cliente só podem ser rotacionadas anualmente.

---

## Domínio 3 — Testing and Deployment

**Q38.** Uma equipe quer liberar uma *feature flag* para produção sem novo deploy e reverter automaticamente se o alarme de erros do CloudWatch disparar. Qual serviço usar?
- [ ] A. Parameter Store sem versionamento.
- [ ] B. Variáveis de ambiente da Lambda, atualizadas por um script que publica uma nova configuração quando o alarme dispara.
- [ ] C. AWS AppConfig com estratégia de implantação gradual e monitores do CloudWatch.
- [ ] D. Um arquivo JSON no S3.

**Q39.** Um desenvolvedor alterou uma integração no API Gateway REST, mas as chamadas ao stage `prod` ainda se comportam como antes. Qual é a causa mais provável?
- [ ] A. As alterações em uma REST API só são propagadas depois que o cache do stage `prod` expira, o que pode levar até 24 horas.
- [ ] B. O navegador dos clientes mantém em cache as respostas anteriores da integração.
- [ ] C. É necessário publicar uma nova versão da função Lambda e reiniciar os ambientes de execução.
- [ ] D. Faltou criar um novo *deployment* e associá-lo ao stage.

**Q40.** Como testar localmente uma função Lambda com um evento de notificação do S3?
- [ ] A. `sam deploy --guided` em uma stack temporária, enviando o evento pelo console da AWS.
- [ ] B. `sam local generate-event s3 put` e `sam local invoke` com o evento gerado.
- [ ] C. `cdk synth`.
- [ ] D. `aws s3 sync`.

**Q41.** Um deploy de Lambda via CodeDeploy deve aumentar o tráfego da nova versão em 10% a cada 3 minutos. Qual configuração usar?
- [ ] A. `HalfAtATime`
- [ ] B. `AllAtOnce`
- [ ] C. `Canary10Percent5Minutes`
- [ ] D. `Linear10PercentEvery3Minutes`

**Q42.** Em um deploy EC2/on-premises com CodeDeploy, onde executar um *smoke test* depois que a aplicação já foi iniciada?
- [ ] A. Hook `AfterAllowTraffic`
- [ ] B. Hook `ValidateService`
- [ ] C. Hook `ApplicationStop`
- [ ] D. Hook `BeforeInstall`

**Q43.** Em um `buildspec.yml` do CodeBuild, em qual fase deve ficar o `docker push` da imagem recém-construída?
- [ ] A. `pre_build`
- [ ] B. `build`
- [ ] C. `install`
- [ ] D. `post_build`

**Q44.** Um pipeline deve exigir aprovação manual antes de implantar em produção e notificar o aprovador por e-mail. O que configurar?
- [ ] A. Uma action de aprovação manual no CodePipeline com um tópico SNS.
- [ ] B. Um alarme do CloudWatch na action de build, que pausa o pipeline até o aprovador desativá-lo.
- [ ] C. Uma action de teste do CodeBuild que fica em execução até que o aprovador altere um parâmetro no Parameter Store.
- [ ] D. Uma regra do EventBridge que inicia um build no CodeBuild e envia o resultado por e-mail.

**Q45.** Ao criar uma stack, o CloudFormation falhou e a stack ficou em `ROLLBACK_COMPLETE`. O que fazer?
- [ ] A. Identificar o primeiro evento `CREATE_FAILED`, corrigir a causa, excluir a stack e criá-la novamente.
- [ ] B. Executar `cdk bootstrap`.
- [ ] C. Executar *continue update rollback*.
- [ ] D. Atualizar a stack existente com o template corrigido por meio de um *change set*, preservando os recursos já registrados.

**Q46.** Como visualizar o que mudará em uma stack do CloudFormation antes de aplicar um template atualizado?
- [ ] A. Drift detection.
- [ ] B. `DeletionPolicy`.
- [ ] C. Um *change set*.
- [ ] D. Um nested stack.

**Q47.** Em um template SAM, como configurar a liberação gradual de uma Lambda com CodeDeploy?
- [ ] A. `AutoPublishAlias` + `DeploymentPreference` na função.
- [ ] B. `Layers` com a nova versão do código e `Environment` com o percentual de tráfego.
- [ ] C. Dois eventos do tipo `Api` em `Events`, cada um apontando para uma versão da função.
- [ ] D. `ReservedConcurrentExecutions` com valores diferentes para a versão antiga e para a nova.

**Q48.** Uma tarefa do Amazon ECS precisa acessar uma tabela DynamoDB, e o agente precisa puxar a imagem do ECR e gravar logs. Qual combinação está correta?
- [ ] A. A *task role* concede o acesso ao DynamoDB; a *task execution role* permite puxar a imagem e gravar logs.
- [ ] B. A *task role* puxa imagens do ECR.
- [ ] C. Uma única role EC2 para ambos.
- [ ] D. A *task execution role* concede o acesso ao DynamoDB; a *task role* permite que o agente puxe a imagem do ECR e grave os logs no CloudWatch.

**Q49.** Um repositório do Amazon ECR acumula imagens antigas sem tag, aumentando o custo. Qual é a solução?
- [ ] A. Excluir manualmente todo mês.
- [ ] B. Habilitar *image scanning*.
- [ ] C. Habilitar a replicação entre Regiões para mover as imagens antigas sem tag para um repositório de menor custo.
- [ ] D. Configurar uma *lifecycle policy* que expira imagens sem tag após N dias.

**Q50.** No AWS Elastic Beanstalk, qual política de deploy mantém a capacidade total, usa novas instâncias e permite *rollback* rápido encerrando o novo grupo?
- [ ] A. Rolling
- [ ] B. Immutable
- [ ] C. Rolling com lote adicional
- [ ] D. All at once

**Q51.** Por que escolher uma função Lambda empacotada como **imagem de container** em vez de .zip? Selecione DUAS razões.
- [ ] A. O pacote com bibliotecas de ML tem alguns GB, acima do limite de 250 MB descompactados do .zip.
- [ ] B. Imagens de container removem o *cold start*.
- [ ] C. A equipe já usa Docker e quer reutilizar o mesmo fluxo de build.
- [ ] D. Imagens dispensam permissões IAM.
- [ ] E. Imagens permitem executar por mais de 15 minutos.

---

## Domínio 4 — Troubleshooting and Optimization

**Q52.** Qual consulta do CloudWatch Logs Insights calcula o percentil 95 da duração de uma Lambda a partir dos relatórios `REPORT`?
- [ ] A. `filter @message like /Duration/ | fields @timestamp, @message | limit 95`
- [ ] B. `filter @type = "REPORT" | stats avg(@duration), max(@duration) by bin(5m)`
- [ ] C. `filter @type = "REPORT" | stats pct(@duration, 95)`
- [ ] D. `stats count(*) by @logStream`

**Q53.** No AWS X-Ray, como permitir buscar traces de um cliente específico?
- [ ] A. Criar uma métrica customizada com dimensão `customerId`.
- [ ] B. Adicionar o ID do cliente como *metadata* do segmento.
- [ ] C. Adicionar o ID do cliente como *annotation*.
- [ ] D. Aumentar a taxa de amostragem para 100%.

**Q54.** Como emitir métricas customizadas de uma Lambda de alto volume SEM fazer chamadas de API `PutMetricData`?
- [ ] A. Habilitar X-Ray.
- [ ] B. Habilitar CloudTrail.
- [ ] C. Usar uma regra do EventBridge.
- [ ] D. CloudWatch Embedded Metric Format (EMF) nos logs.

**Q55.** A métrica `Throttles` de uma função crítica sobe porque outras funções consomem a concorrência da conta. O que garante capacidade para a função crítica?
- [ ] A. Configurar *reserved concurrency* para a função crítica.
- [ ] B. Aumentar a memória.
- [ ] C. Adicionar uma layer compartilhada para reduzir o tempo de inicialização das demais funções.
- [ ] D. Reduzir o timeout das outras funções, para que elas liberem a concorrência antes da função crítica.

**Q56.** Qual ferramenta ajuda a encontrar a configuração de memória com melhor relação custo × desempenho de uma Lambda?
- [ ] A. AWS Config
- [ ] B. AWS Lambda Power Tuning
- [ ] C. AWS CloudTrail
- [ ] D. AWS Artifact

**Q57.** Um consumidor SQS faz muitas chamadas `ReceiveMessage` que retornam vazias, gerando custo. Qual ajuste reduz as chamadas vazias?
- [ ] A. Reduzir a retenção.
- [ ] B. Reduzir o *visibility timeout*.
- [ ] C. Habilitar *long polling* com `WaitTimeSeconds` > 0.
- [ ] D. Usar fila FIFO.

**Q58.** Uma tabela DynamoDB tem leituras repetitivas de alta taxa e o time quer latência de microssegundos com a MENOR mudança de código. O que usar?
- [ ] A. Adicionar um GSI.
- [ ] B. Trocar para RDS.
- [ ] C. Amazon DynamoDB Accelerator (DAX).
- [ ] D. Aumentar as RCUs.

**Q59.** Uma distribuição CloudFront tem baixo *cache hit ratio* porque a política de cache inclui todas as query strings e headers. O que melhora o *hit ratio*?
- [ ] A. Invalidar `/*` a cada minuto, para forçar as edge locations a guardar versões atualizadas.
- [ ] B. Incluir na chave de cache apenas os headers/query strings necessários.
- [ ] C. Desativar o cache.
- [ ] D. Reduzir o TTL para 0.

**Q60.** Clientes recebem `429` do API Gateway durante picos. Qual causa e solução?
- [ ] A. O payload ultrapassou 10 MB durante o pico; compactar as respostas e habilitar a compressão na API, mantendo os limites atuais do stage.
- [ ] B. Certificado expirado; renovar no ACM.
- [ ] C. Limite de *throttling* excedido; ajustar limites do stage/*usage plan* ou solicitar aumento, e usar retry com backoff no cliente.
- [ ] D. O backend ficou indisponível; habilitar o cache do stage e reiniciar a função Lambda para restaurar as respostas.

**Q61.** Um contêiner leva 60 s para aquecer, mas o balanceador envia tráfego antes de ficar pronto, gerando erros. Qual verificação do Kubernetes resolve?
- [ ] A. *Readiness probe*, que só marca o pod como pronto quando a aplicação responde.
- [ ] B. Desativar *probes*.
- [ ] C. Uma *liveness probe* com intervalo curto, que reinicia o contêiner sempre que ele ainda não consegue responder.
- [ ] D. Reduzir réplicas a 1.

**Q62.** A métrica `IteratorAge` de uma função que lê do Kinesis está crescendo. Selecione DUAS ações para reduzir o atraso.
- [ ] A. Aumentar o `ParallelizationFactor` do event source mapping.
- [ ] B. Desativar o event source mapping.
- [ ] C. Diminuir o número de shards.
- [ ] D. Reduzir a retenção do stream.
- [ ] E. Otimizar o código e/ou aumentar a memória da função para reduzir a duração.

**Q63.** Quem excluiu uma tabela DynamoDB ontem? Qual serviço responde?
- [ ] A. AWS CloudTrail
- [ ] B. AWS X-Ray
- [ ] C. Amazon Inspector
- [ ] D. Amazon CloudWatch Logs Insights da aplicação

**Q64.** Uma Lambda abre muitas conexões a um banco RDS e esgota o limite de conexões em picos. Qual solução reduz o problema?
- [ ] A. Trocar o runtime.
- [ ] B. Habilitar Multi-AZ.
- [ ] C. Aumentar o timeout.
- [ ] D. Usar o Amazon RDS Proxy.

**Q65.** Por que adotar logs estruturados (JSON) em uma aplicação Lambda?
- [ ] A. Reduz o custo de armazenamento a zero.
- [ ] B. Substitui o X-Ray.
- [ ] C. Facilita filtrar e agregar campos no CloudWatch Logs Insights.
- [ ] D. Elimina a necessidade de métricas, pois o CloudWatch passa a gerar um alarme para cada campo do log.

---
---

# ✅ GABARITO — Simulado 1

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **D** | 1.2.3 | `ReportBatchItemFailures` devolve só as mensagens com falha; as demais são apagadas. |
| 2 | **D** | 1.1.1 | SQS absorve picos e desacopla com pouca mudança. SNS é push, não guarda para polling. |
| 3 | **A** | 1.1.3 | Retry com backoff exponencial + jitter. |
| 4 | **C** | 1.1.2 | O timeout de integração padrão é 29 s. REST APIs regionais e privadas permitem pedir aumento, mas para um processamento de cerca de 45 s o padrão assíncrono (202 + consulta de status) é o mais adequado. |
| 5 | **B** | 1.1.6 | Chave de baixa cardinalidade cria *hot shard*. |
| 6 | **B** | 1.3.4 | 9 KB → 3 blocos de 4 KB; eventual = ½ RCU por bloco → 3×100÷2 = 150. |
| 7 | **D** | 1.3.4 | 2,5 KB arredonda para 3 WCU × 50 = 150. |
| 8 | **C** | 1.3.4 | GSI + `Query`. LSI só na criação da tabela. |
| 9 | **D** | 1.3.4 | Bloqueio otimista com versão e `ConditionExpression`. |
| 10 | **A, B** | 1.2.1 | NAT para API pública; endpoint *gateway* do DynamoDB é gratuito e privado. |
| 11 | **A** | 1.2.2 | SnapStart reduz *cold start* sem concorrência provisionada contínua. |
| 12 | **C** | 1.2.3 | Destination de falha inclui contexto; DLQ só o evento. |
| 13 | **B** | 4.3.3 / 1.1.8 | *Filter policy* na assinatura. |
| 14 | **C** | 1.1.8 | Regras com *event patterns* distintos. |
| 15 | **B** | 1.1.1 | Standard + `.waitForTaskToken` (até 1 ano). Express dura no máximo 5 min. |
| 16 | **C** | 1.1.8 | FIFO com `MessageGroupId` por cliente = ordem por cliente + paralelismo. |
| 17 | **B** | 1.3.3 | TTL limita a defasagem. |
| 18 | **D** | 1.3.1 | Standard-IA (≥30 d) mantém milissegundos; Deep Archive não. |
| 19 | **B, C** | 1.1.6 | KDS permite replay e múltiplos consumidores; ajustar retenção. |
| 20 | **B** | 1.1.10 | `Converse` padroniza o formato entre modelos. |
| 21 | **D** | 2.1.1 | Identity Pool troca token por credenciais AWS temporárias. |
| 22 | **C** | 2.1.2 | *Cognito authorizer* valida o JWT sem código. |
| 23 | **A, D** | 2.1.6 | Acesso cross-account exige permissão nos dois lados. |
| 24 | **B** | 2.2.4 | Envelope encryption; `Encrypt` aceita só 4 KB. |
| 25 | **D** | 2.2.7 | Secrets Manager faz rotação nativa. |
| 26 | **A** | 2.2.7 | Também precisa de `kms:Decrypt` na CMK. |
| 27 | **A** | 2.1.4 | Presigned URL com expiração. |
| 28 | **B** | 2.2.1 | `Deny` com `aws:SecureTransport = false`. |
| 29 | **C** | 2.1.2 | Deny explícito sempre vence. |
| 30 | **D** | 2.1.7 | `ExternalId` previne *confused deputy*. |
| 31 | **B** | 2.2.2 | Certificados para CloudFront ficam em us-east-1. |
| 32 | **A** | 2.2.7 | Segredos em Secrets Manager, com cache na inicialização. |
| 33 | **D, E** | 2.3.3 | Prompt attack filter e denied topics. |
| 34 | **D** | 2.3.4 | Human-in-the-loop + permissão mínima por ferramenta. |
| 35 | **B** | 1.1.5 / 2.1.3 | Instance profile/role. |
| 36 | **A** | 2.2.3 | Client-side: o serviço nunca vê o texto claro. |
| 37 | **A** | 2.2.4 | Rotação automática aceita período customizado (padrão 365 d). |
| 38 | **C** | 3.1.4 | AppConfig: estratégias graduais e rollback por alarme. |
| 39 | **D** | 3.1.5 | Mudanças só valem após novo *deployment* no stage. |
| 40 | **B** | 3.2.3 | `generate-event` + `local invoke`. |
| 41 | **D** | 3.3.4 | Linear a cada 3 min; Canary faz 2 passos. |
| 42 | **B** | 3.3.4 | `ValidateService` roda após `ApplicationStart`. |
| 43 | **D** | 3.3.5 | Push de imagem na `post_build`. |
| 44 | **A** | 3.3.5 | Aprovação manual + SNS. |
| 45 | **A** | 4.1.4 / 3.3.3 | Stack em `ROLLBACK_COMPLETE` só pode ser excluída e recriada. |
| 46 | **C** | 3.3.3 | Change set mostra a prévia. |
| 47 | **A** | 3.3.3 | `AutoPublishAlias` + `DeploymentPreference`. |
| 48 | **A** | 3.3.2 | Task role (app) vs execution role (ECR/logs). |
| 49 | **D** | 3.1.2 | Lifecycle policy do ECR. |
| 50 | **B** | 3.3.6 | Immutable usa novo ASG; rollback encerra o novo grupo. |
| 51 | **A, C** | 3.1.2 | Pacotes grandes e reuso do Docker. Container não elimina cold start nem muda o limite de 15 min. |
| 52 | **C** | 4.1.3 | `pct(@duration, 95)` nos eventos `REPORT`. |
| 53 | **C** | 4.2.4 | Annotations são indexadas e filtráveis. |
| 54 | **D** | 4.2.2 | EMF extrai métricas dos logs. |
| 55 | **A** | 4.3.1 | *Reserved concurrency* garante capacidade (e também limita). |
| 56 | **B** | 4.3.2 | Power Tuning. |
| 57 | **C** | 4.3.3 | *Long polling* reduz respostas vazias e custo. |
| 58 | **C** | 4.3.4 | DAX é compatível com a API do DynamoDB. |
| 59 | **B** | 4.3.4 | Cache key mínima aumenta o *hit ratio*. |
| 60 | **C** | 4.1.1 | 429 = throttling. |
| 61 | **A** | 4.2.5 | Readiness controla quando recebe tráfego. |
| 62 | **A, E** | 4.3.5 | Paralelismo e função mais rápida reduzem o `IteratorAge`. |
| 63 | **A** | 4.1.2 | CloudTrail registra quem chamou qual API. |
| 64 | **D** | 4.3.1 | RDS Proxy faz *pooling* de conexões. |
| 65 | **C** | 4.2.1 | JSON estruturado facilita consultas no Logs Insights. |

## Contagem de respostas
59 questões de escolha única e 6 de múltipla resposta (Q10, Q19, Q23, Q33, Q51 e Q62), todas com "Selecione DUAS".

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Development | Q1–Q20 | | |
| D2 Security | Q21–Q37 | | |
| D3 Testing and Deployment | Q38–Q51 | | |
| D4 Troubleshooting and Optimization | Q52–Q65 | | |
