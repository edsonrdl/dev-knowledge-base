---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 4
data: 2026-11-27
questoes: 65
---

# 📝 Simulado 4 — AWS Certified Developer – Associate (DVA-C03)

**Data de elaboração:** 27/11/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72%

> **Estilo prova:** questões originais, domínios **misturados**, escolha única ou múltipla resposta quando indicado. Para marcar no celular e ver a nota, use [[Resolver Simulado 4]].
> Conteúdo baseado em [[DVA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.

---

**Q1.** Uma empresa distribui vídeos privados via CloudFront. Um assinante deve acessar vários segmentos de um curso por um período limitado, sem mudar as URLs. O que usar?
- A. Tornar o bucket público e usar nomes difíceis de adivinhar.
- B. Uma presigned URL do S3 por segmento.
- C. CloudFront *signed cookies*.
- D. Uma API key do API Gateway.

**Q2.** Uma função Lambda deve poder invocar **somente um** modelo específico no Amazon Bedrock. Como aplicar o menor privilégio?
- A. Validar o ID do modelo apenas no código.
- B. Guardar uma access key de administrador no Secrets Manager.
- C. Anexar uma política de acesso total ao Bedrock.
- D. Permitir a ação de invocação na execution role, com o ARN desse modelo em `Resource`.

**Q3.** Um desenvolvedor recebe `AccessDenied` ao chamar uma API e quer saber qual identidade o SDK está realmente usando. Qual comando responde isso?
- A. `aws configure list-profiles`
- B. `aws sts get-caller-identity`
- C. `aws cloudtrail describe-trails`
- D. `aws iam list-users`

**Q4.** Uma aplicação Lambda abre muitas conexões com um Amazon Aurora e o banco recusa novas conexões nos picos. Qual é a solução com a MENOR mudança de código?
- A. Usar o Amazon RDS Proxy.
- B. Aumentar a concorrência da Lambda.
- C. Abrir uma nova conexão a cada consulta.
- D. Migrar os dados para o S3.

**Q5.** Uma aplicação precisa criptografar arquivos de 500 MB no cliente usando uma chave do AWS KMS. Qual é a abordagem correta?
- A. Dividir o arquivo em blocos de 4 KB e chamar `Encrypt` para cada um.
- B. Enviar o arquivo inteiro para a operação `Encrypt`.
- C. Guardar a data key em texto claro junto do arquivo.
- D. Chamar `GenerateDataKey`, cifrar o arquivo localmente com a chave em texto claro, descartá-la e guardar a cópia cifrada da chave com o arquivo.

**Q6.** Uma distribuição CloudFront encaminha todos os headers e cookies à origem e tem taxa de acerto muito baixa. As respostas dependem apenas do parâmetro `lang`. O que fazer?
- A. Definir o TTL como zero.
- B. Incluir também o header `User-Agent` na chave.
- C. Incluir na *cache key* somente o parâmetro `lang`.
- D. Invalidar o cache a cada minuto.

**Q7.** Um desenvolvedor vai atualizar uma stack do CloudFormation de produção e precisa saber antes se algum recurso será substituído. O que fazer?
- A. Executar a detecção de *drift*.
- B. Criar um *change set* e revisar as mudanças antes de executá-lo.
- C. Validar o template com `validate-template`.
- D. Executar a atualização e acompanhar os eventos.

**Q8.** Uma função Lambda é invocada quando objetos são criados em um bucket e grava a versão processada **no mesmo bucket**. A conta passou a registrar milhões de invocações. Qual é a correção?
- A. Gravar a saída em outro bucket, ou restringir o gatilho a um prefixo que a saída não use.
- B. Aumentar a concorrência reservada.
- C. Habilitar versionamento no bucket.
- D. Aumentar o timeout.

**Q9.** Uma API REST precisa rejeitar requisições sem o campo obrigatório `email` no corpo, antes de invocar o backend, com a MENOR quantidade de código. O que fazer?
- A. Validar o campo no início da função Lambda.
- B. Usar um Lambda authorizer para inspecionar o corpo.
- C. Criar uma regra de cache pelo campo `email`.
- D. Criar um *model* em JSON Schema e habilitar a validação de requisição no método.

**Q10.** Uma aplicação de chat usa o Amazon Bedrock e os usuários reclamam de esperar muito até ver qualquer texto. Qual mudança melhora a latência percebida?
- A. Aumentar o timeout do cliente.
- B. Fazer a mesma chamada duas vezes em paralelo.
- C. Usar uma API de resposta em streaming, como `ConverseStream`.
- D. Armazenar o prompt no S3 antes da chamada.

**Q11.** Um serviço chama uma API externa que fica instável por alguns minutos. O desenvolvedor quer evitar que as chamadas repetidas esgotem recursos e piorem a instabilidade. Qual padrão deve aplicar?
- A. Aumentar o timeout para o máximo possível.
- B. *Circuit breaker*, combinado com retries limitados com backoff e jitter.
- C. Chamar a API em paralelo várias vezes e usar a primeira resposta.
- D. Retry imediato e ilimitado.

**Q12.** Um desenvolvedor precisa que a função Lambda de produção continue apontando para uma versão estável enquanto a equipe publica novas versões, sem alterar a configuração dos chamadores. O que deve usar?
- A. Um alias `prod` apontando para uma versão publicada, invocado pelos chamadores.
- B. O ARN não qualificado da função.
- C. Uma variável de ambiente com o número da versão.
- D. O ARN de uma versão específica configurado em cada chamador.

**Q13.** Uma função Lambda em uma subnet privada de uma VPC passou a dar timeout ao chamar uma API pública. Antes de ser colocada na VPC, funcionava. Qual é a causa MAIS provável?
- A. Não há rota de saída para a internet por um NAT gateway.
- B. Falta um gateway endpoint do S3.
- C. A função precisa de um IP público na configuração.
- D. A execution role não permite HTTPS.

**Q14.** Uma tabela DynamoDB provisionada recebe 60 leituras **fortemente consistentes** por segundo de itens com 7 KB. Quantas RCUs são necessárias?
- A. 240
- B. 120
- C. 60
- D. 105

**Q15.** Um desenvolvedor usa um assistente de IA para gerar o código de uma função que processa entrada de usuários. Antes do merge, qual prática é a MAIS adequada?
- A. Aceitar o código se ele compilar.
- B. Pedir ao próprio assistente que confirme que está correto e fazer o merge.
- C. Revisar o código, executar testes e análise de segurança no pipeline, como em qualquer outro código.
- D. Desabilitar o scanning para o código gerado, evitando falsos positivos.

**Q16.** Um catálogo de produtos tem leituras muito intensas no DynamoDB e a equipe precisa de latência de microssegundos, com a MENOR mudança no código. Qual solução usar?
- A. Leituras fortemente consistentes.
- B. ElastiCache com lazy loading implementado na aplicação.
- C. Um GSI adicional.
- D. DynamoDB Accelerator (DAX).

**Q17.** Uma política IAM do usuário permite `s3:*` em um bucket. A bucket policy contém um `Deny` para `s3:DeleteObject` aplicado a todos os principals. O que acontece quando o usuário tenta excluir um objeto?
- A. A ação é negada, porque um deny explícito prevalece sobre qualquer allow.
- B. O resultado depende da ordem de criação das políticas.
- C. A ação é permitida, porque a política de identidade tem prioridade.
- D. A ação é permitida, porque `s3:*` é mais abrangente.

**Q18.** Um bucket teve a política alterada durante a noite. A equipe precisa descobrir quem fez a mudança. Onde procurar?
- A. Logs da aplicação.
- B. Traces do AWS X-Ray.
- C. AWS CloudTrail, no evento `PutBucketPolicy`.
- D. Métricas do CloudWatch do bucket.

**Q19.** Um agente de IA pode consultar pedidos e emitir reembolsos por meio de ferramentas. Selecione DUAS medidas que reduzem o risco de uma *prompt injection* causar um reembolso indevido.
- A. Registrar no prompt a senha de administrador.
- B. Dar ao agente uma role administrativa para evitar erros de permissão.
- C. Aumentar a temperatura do modelo.
- D. Exigir aprovação humana para reembolsos.
- E. Verificar a autorização do usuário na própria ferramenta, com permissões mínimas.

**Q20.** Uma aplicação usa o AWS SDK para ler todos os objetos de um bucket com 25.000 objetos com `ListObjectsV2`, mas só processa 1.000. Qual é a causa e a correção?
- A. É preciso habilitar o S3 Transfer Acceleration.
- B. A resposta é paginada; usar o paginador do SDK ou o token de continuação.
- C. A role precisa de `s3:ListAllMyBuckets`.
- D. O bucket precisa de versionamento.

**Q21.** Uma equipe armazena 40 parâmetros de configuração, alguns sensíveis, sem necessidade de rotação, e quer o MENOR custo. Qual solução atende?
- A. Parameter Store com parâmetros *standard*, usando `SecureString` para os sensíveis.
- B. Gravar tudo no código-fonte.
- C. Uma tabela DynamoDB em texto claro.
- D. Um segredo no Secrets Manager para cada parâmetro.

**Q22.** Uma equipe quer executar uma lógica sempre que uma instância EC2 mudar para o estado `stopped`, sem fazer *polling*. Qual solução tem o MENOR esforço?
- A. Um *metric filter* nos logs da aplicação.
- B. Regra do EventBridge no barramento padrão para a mudança de estado do EC2, com a Lambda como alvo.
- C. Lambda agendada a cada minuto chamando `DescribeInstances`.
- D. Notificações de eventos do S3.

**Q23.** Os logs de uma aplicação exibem, por engano, números de documentos de clientes. Qual é a abordagem MAIS adequada?
- A. Enviar os logs para um bucket público de auditoria.
- B. Aumentar a retenção dos logs.
- C. Mascarar ou omitir os dados no código antes de registrar e aplicar uma política de proteção de dados no CloudWatch Logs.
- D. Converter os valores para Base64.

**Q24.** Ao excluir uma stack do CloudFormation, um bucket com dados de auditoria deve ser preservado. O que configurar no recurso?
- A. `DependsOn` apontando para outro bucket.
- B. Um `Output` com o nome do bucket.
- C. `DeletionPolicy: Delete`
- D. `DeletionPolicy: Retain`

**Q25.** Um desenvolvedor alterou um método de uma API REST no console do API Gateway, mas os clientes do stage `prod` continuam vendo o comportamento antigo. Qual é a causa MAIS provável?
- A. A Lambda precisa de mais memória.
- B. O CORS está desabilitado.
- C. A API não foi reimplantada no stage `prod`.
- D. O CloudTrail está desligado.

**Q26.** Uma função Lambda recebe 200 invocações por segundo e cada uma dura 500 ms em média. Qual é a concorrência aproximada necessária?
- A. 100
- B. 200
- C. 400
- D. 1.000

**Q27.** Uma aplicação precisa armazenar a senha de um banco RDS com rotação automática e a MENOR quantidade de código próprio. Qual serviço usar?
- A. Variáveis de ambiente criptografadas da Lambda.
- B. AWS Secrets Manager.
- C. Um objeto criptografado no S3.
- D. Parameter Store `SecureString`.

**Q28.** Um desenvolvedor quer descobrir qual chamada downstream causa a maior latência em uma requisição que passa por API Gateway, Lambda e DynamoDB. Selecione DUAS ações.
- A. Habilitar o versionamento da função.
- B. Consultar o histórico de eventos do CloudTrail.
- C. Aumentar a retenção dos logs.
- D. Instrumentar o AWS SDK para registrar as chamadas ao DynamoDB como subsegmentos.
- E. Habilitar o tracing ativo do AWS X-Ray no API Gateway e na Lambda.

**Q29.** Um pipeline implanta em produção automaticamente. A empresa passou a exigir que uma pessoa autorize a promoção depois dos testes em homologação. Qual é a solução com o MENOR esforço?
- A. Criar um segundo repositório para produção.
- B. Uma Lambda que dorme até alguém responder.
- C. Parar o pipeline manualmente a cada execução.
- D. Adicionar uma ação de aprovação manual no CodePipeline antes do estágio de produção.

**Q30.** Um desenvolvedor define a infraestrutura com AWS CDK e implanta pela primeira vez em uma conta e região. O deploy falha porque faltam recursos de apoio do CDK. Qual comando resolve?
- A. `cdk diff`
- B. `cdk synth`
- C. `cdk bootstrap`
- D. `cdk destroy`

**Q31.** Uma equipe implanta uma função Lambda com SAM e quer enviar 10% do tráfego à nova versão, aguardar alguns minutos e depois enviar o restante, com rollback automático se os erros aumentarem. Selecione DUAS configurações.
- A. `DeploymentPreference` do tipo `AllAtOnce`.
- B. Alarmes do CloudWatch listados em `DeploymentPreference`.
- C. Definir *reserved concurrency* igual a zero.
- D. Invocar sempre `$LATEST`.
- E. `AutoPublishAlias` com `DeploymentPreference` do tipo canary.

**Q32.** Uma empresa exige que todo objeto enviado a um bucket seja criptografado com uma chave KMS específica gerenciada pelo cliente, com auditoria de uso da chave. Qual configuração padrão usar no bucket?
- A. Criptografia padrão SSE-KMS com a chave do cliente.
- B. SSE-S3.
- C. Somente HTTPS no upload.
- D. Versionamento do bucket.

**Q33.** Um aplicativo móvel precisa permitir cadastro e login de usuários com e-mail e senha e, depois do login, enviar fotos diretamente ao S3 com credenciais temporárias. Qual combinação atende?
- A. Um usuário IAM para cada usuário do app.
- B. Somente um Cognito User Pool.
- C. Cognito User Pool para autenticação e Cognito Identity Pool para obter credenciais AWS temporárias.
- D. Uma única access key embutida no app.

**Q34.** Uma aplicação precisa publicar métricas de negócio a partir de uma função Lambda com alto volume, sem fazer uma chamada de API de métricas a cada invocação. O que usar?
- A. AWS CloudTrail.
- B. CloudWatch Embedded Metric Format (EMF) nos logs.
- C. `PutMetricData` de forma síncrona em cada invocação.
- D. AWS Config.

**Q35.** Uma API REST do API Gateway usa integração Lambda proxy. A função executa sem erros, mas retorna um objeto simples como `{"id": 10}`, e os clientes recebem 502. Qual é a correção?
- A. Retornar um objeto com `statusCode` e `body` do tipo string.
- B. Habilitar o cache do stage.
- C. Aumentar o timeout de integração.
- D. Aumentar o limite de *throttling* do stage.

**Q36.** Um `buildspec.yml` precisa baixar dependências, executar testes e gerar o pacote. Os testes devem rodar na fase destinada à compilação, e o pacote precisa ficar disponível para o próximo estágio do CodePipeline. Qual seção define os arquivos entregues?
- A. `env`
- B. `cache`
- C. `phases.install`
- D. `artifacts`

**Q37.** Um desenvolvedor executa a aplicação em uma tarefa do Amazon ECS no Fargate. O código precisa acessar o DynamoDB com o AWS SDK. Qual é a forma MAIS segura de fornecer credenciais?
- A. Usar a *task execution role* para as chamadas do código.
- B. Associar uma *task role* à definição da tarefa e usar a cadeia padrão de credenciais do SDK.
- C. Incluir um arquivo de credenciais na imagem.
- D. Colocar access keys em variáveis de ambiente da task definition.

**Q38.** Uma função Lambda transforma imagens e está limitada por CPU. Ela usa 256 MB de memória, mas o consumo máximo observado é de 120 MB. A equipe precisa reduzir a duração. O que o desenvolvedor deve fazer?
- A. Aumentar a memória configurada da função.
- B. Aumentar o armazenamento efêmero em `/tmp`.
- C. Configurar um número maior de vCPUs na função.
- D. Aumentar o timeout da função.

**Q39.** Um desenvolvedor quer escolher a configuração de memória que oferece o melhor equilíbrio entre custo e duração de uma função Lambda, com base em medições. O que usar?
- A. Escolher sempre a menor memória.
- B. Aumentar o timeout até o custo cair.
- C. AWS Lambda Power Tuning.
- D. Escolher sempre a maior memória.

**Q40.** Uma empresa processa pagamentos com uma função Lambda acionada por uma fila SQS Standard. Em raras ocasiões a mesma mensagem é entregue duas vezes e o cliente é cobrado em duplicidade. Qual solução torna o processamento seguro contra duplicidade?
- A. Aumentar o período de retenção da fila para 14 dias.
- B. Configurar uma *dead-letter queue* com `maxReceiveCount` igual a 1.
- C. Habilitar *long polling* na fila.
- D. Tornar a função idempotente, registrando o ID do pagamento no DynamoDB com uma escrita condicional antes de cobrar.

**Q41.** Documentos no S3 são acessados com frequência nos primeiros 30 dias, raramente depois, e precisam ser guardados por 7 anos. Após 1 ano, uma recuperação em até 12 horas é aceitável. Qual solução é a MAIS econômica com o MENOR esforço?
- A. Uma função Lambda diária que copia objetos entre buckets.
- B. Manter tudo em S3 Standard.
- C. Enviar tudo para Glacier Deep Archive no upload.
- D. Regra de lifecycle: Standard-IA após 30 dias, Glacier Deep Archive após 365 dias e expiração após 7 anos.

**Q42.** Uma API síncrona em Lambda sofre com latência de inicialização em um pico previsível, todos os dias às 9h, e precisa de resposta consistente. Qual solução é a MAIS adequada?
- A. Colocar a função atrás de uma fila SQS.
- B. Provisioned concurrency em um alias, agendada com Application Auto Scaling antes do pico.
- C. Reserved concurrency com o valor do pico.
- D. Aumentar o timeout.

**Q43.** Um e-commerce publica um evento `OrderPlaced`. Três serviços independentes (faturamento, estoque e e-mail) devem receber cada evento, e nenhum pode perdê-lo caso fique indisponível por algumas horas. Qual arquitetura atende?
- A. Tópico SNS com três assinaturas HTTP apontando direto para os serviços.
- B. Uma única fila SQS lida pelos três serviços.
- C. Tópico SNS com uma fila SQS assinante para cada serviço.
- D. O serviço de pedidos chamar os três de forma síncrona.

**Q44.** Uma aplicação na conta A precisa ler itens de uma tabela DynamoDB na conta B, sem chaves de longo prazo. Selecione DUAS ações.
- A. Na conta A, permitir que a role da aplicação chame `sts:AssumeRole` na role da conta B.
- B. Tornar a tabela pública.
- C. Criar um usuário IAM na conta B e armazenar a chave na aplicação.
- D. Criar um VPC peering entre as contas.
- E. Na conta B, criar uma role com permissão de leitura na tabela e trust policy que confie na role da aplicação.

**Q45.** Uma equipe quer ser avisada somente quando a taxa de erros **e** a latência de uma API estiverem altas ao mesmo tempo, para reduzir ruído. O que criar?
- A. Um dashboard com os dois gráficos.
- B. Dois alarmes independentes com notificação.
- C. Um *metric filter* no CloudTrail.
- D. Um *composite alarm* que combine os dois alarmes com `AND` e notifique via SNS.

**Q46.** Um pipeline de dados precisa entregar eventos de cliques no Amazon S3 em quase tempo real, convertidos para Parquet, sem gerenciar consumidores nem capacidade. Qual serviço é o MAIS adequado?
- A. Amazon SNS com assinatura direta no S3.
- B. Kinesis Data Streams com consumidores em EC2.
- C. Amazon Data Firehose com conversão de formato.
- D. Amazon SQS com Lambda gravando um objeto por mensagem.

**Q47.** Uma função Lambda depende de bibliotecas nativas e de um modelo que somam 3 GB descompactados. Qual formato de implantação atende?
- A. Cinco Lambda layers.
- B. Imagem de contêiner armazenada no Amazon ECR.
- C. Arquivo `.zip` enviado pelo console.
- D. Variáveis de ambiente com o conteúdo.

**Q48.** Consumidores de uma fila SQS fazem muitas chamadas `ReceiveMessage` que retornam vazias, aumentando o custo. O que fazer?
- A. Habilitar *long polling* com `WaitTimeSeconds` de até 20 segundos.
- B. Reduzir a retenção para 1 minuto.
- C. Trocar para fila FIFO.
- D. Reduzir o *visibility timeout* para zero.

**Q49.** Uma função Lambda consome um DynamoDB Stream. Um único registro malformado causa erro e bloqueia o processamento do shard até o registro expirar. Selecione DUAS configurações do *event source mapping* que reduzem o impacto desse registro.
- A. Definir limite de tentativas ou idade máxima do registro, com destino *on-failure*.
- B. Configurar *visibility timeout* no stream.
- C. Reduzir a memória da função.
- D. Aumentar o tamanho do lote.
- E. Habilitar `BisectBatchOnFunctionError`.

**Q50.** Uma equipe quer ativar um recurso novo gradualmente por *feature flag*, sem reimplantar o código, e reverter automaticamente se um alarme disparar. Qual serviço usar?
- A. AWS CodeArtifact.
- B. Variáveis de ambiente da Lambda.
- C. Parameter Store sozinho.
- D. AWS AppConfig.

**Q51.** Uma API usa tokens emitidos por um provedor próprio, com um formato proprietário que exige consultar um banco para validar. Qual mecanismo de autorização do API Gateway usar?
- A. Cognito User Pool authorizer.
- B. Lambda authorizer.
- C. API keys com *usage plan*.
- D. Autorização IAM.

**Q52.** Uma API do API Gateway usa um Cognito User Pool authorizer. A equipe quer que apenas tokens com um determinado *scope* acessem um método. Qual é a solução com o MENOR código?
- A. Habilitar CORS no método.
- B. Exigir uma API key no método.
- C. Configurar o *OAuth scope* exigido no método e enviar o access token na requisição.
- D. Validar o scope dentro de cada função Lambda.

**Q53.** Uma empresa precisa que o material de uma chave KMS simétrica gerenciada pelo cliente seja trocado periodicamente, sem alterar o ID da chave e sem recriptografar os dados existentes. O que fazer?
- A. Habilitar a rotação automática de chave no KMS.
- B. Rotacionar as access keys dos usuários.
- C. Criar uma chave nova todo ano e atualizar a aplicação.
- D. Excluir a chave e recriá-la com o mesmo alias.

**Q54.** Os logs de uma função Lambda mostram `Task timed out after 3.00 seconds` quando ela chama uma API lenta que normalmente responde em 8 segundos. Qual é a causa e a correção?
- A. Pacote grande demais; usar layers.
- B. Falta de permissão IAM; adicionar `AdministratorAccess`.
- C. O timeout da função é menor que o tempo da chamada; aumentá-lo para um valor adequado.
- D. Concorrência esgotada; pedir aumento de cota.

**Q55.** Um jogo grava pontuações em uma tabela DynamoDB com chave de partição `playerId`. É preciso exibir o ranking das maiores pontuações **por jogo** (`gameId`) com consultas eficientes. O que o desenvolvedor deve criar?
- A. Um LSI com `gameId` como chave de partição.
- B. Um GSI com `gameId` como chave de partição e `score` como chave de ordenação, consultado em ordem decrescente.
- C. Um `FilterExpression` por `gameId` em uma `Query` por `playerId`.
- D. Um `Scan` da tabela com ordenação na aplicação.

**Q56.** Um serviço no Elastic Beanstalk precisa de uma implantação que mantenha a capacidade total durante todo o processo, com o MENOR custo adicional possível e sem criar um ambiente novo. Qual política usar?
- A. *Rolling*
- B. *Immutable*
- C. *All at once*
- D. *Rolling with additional batch*

**Q57.** Um assistente baseado em modelo de linguagem responde a clientes. A empresa quer bloquear conselhos sobre investimentos e mascarar dados pessoais nas respostas. Qual recurso usar?
- A. Amazon Inspector.
- B. Somente instruções no prompt de sistema.
- C. AWS WAF com regra de limite de taxa.
- D. Amazon Bedrock Guardrails com *denied topics* e filtros de informações sensíveis.

**Q58.** Um desenvolvedor quer testar localmente uma função Lambda acionada por S3, usando um evento de exemplo, antes de implantar. Selecione DOIS comandos do AWS SAM CLI.
- A. `sam local invoke`
- B. `sam publish`
- C. `sam delete`
- D. `sam deploy`
- E. `sam local generate-event`

**Q59.** Um serviço ECS no Fargate precisa de implantação blue/green, com teste da nova versão antes de receber o tráfego de produção. O que usar?
- A. Uma implantação in-place com CodeDeploy.
- B. Parar todas as tarefas e iniciar as novas.
- C. CodeDeploy blue/green com dois *target groups* e um *test listener* no load balancer.
- D. Alterar a imagem sob a tag `latest` sem novo deployment.

**Q60.** Uma distribuição CloudFront usará um domínio próprio com HTTPS e certificado público do ACM, renovado automaticamente. Em qual região o certificado deve ser solicitado?
- A. Em qualquer região habilitada.
- B. US East (N. Virginia), `us-east-1`.
- C. Na região mais próxima dos usuários.
- D. Na região do bucket de origem.

**Q61.** Em uma implantação in-place com CodeDeploy em EC2, a equipe precisa executar um script que verifica se a aplicação está saudável depois de iniciada. Em qual hook do `appspec.yml` o script deve ficar?
- A. `ApplicationStop`
- B. `AfterInstall`
- C. `ValidateService`
- D. `BeforeInstall`

**Q62.** Uma equipe quer usar o mesmo template do CloudFormation em desenvolvimento e produção, alterando o tamanho de recursos conforme o ambiente. Qual abordagem é a MAIS adequada?
- A. Usar apenas a seção `Outputs`.
- B. Usar `Parameters` combinados com `Mappings` ou `Conditions`.
- C. Manter cópias separadas do template para cada ambiente.
- D. Editar os recursos manualmente após o deploy.

**Q63.** Em um cluster Amazon EKS, um contêiner demora para carregar dados na inicialização e não deve receber tráfego até estar pronto, sem ser reiniciado por isso. O que configurar?
- A. Um limite menor de memória.
- B. Mais réplicas sem nenhuma probe.
- C. Uma *liveness probe* agressiva.
- D. Uma *readiness probe*.

**Q64.** Uma aplicação precisa debitar uma conta e creditar outra em itens diferentes do DynamoDB, e as duas operações devem ter sucesso ou falhar juntas. Qual operação usar?
- A. `TransactWriteItems`
- B. `BatchWriteItem`
- C. Duas chamadas `UpdateItem` em sequência.
- D. `PutItem` com leitura fortemente consistente depois.

**Q65.** Os logs de uma aplicação são JSON e têm os campos `level` e `service`. O desenvolvedor quer contar erros por serviço na última hora, de forma interativa. Qual ferramenta usar?
- A. Um alarme em `CPUUtilization`.
- B. Baixar os arquivos e filtrar manualmente.
- C. CloudWatch Logs Insights com `filter level = "ERROR" | stats count(*) by service`.
- D. AWS X-Ray sampling rules.

---
---

# ✅ GABARITO — Simulado 4

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **C** | 2.1.4 | Autorizam vários arquivos mantendo as URLs originais.<br>**A** (errada): Não há controle de acesso.<br>**B** (errada): Muda as URLs e contorna a distribuição.<br>**D** (errada): Não protege conteúdo servido pelo CloudFront. |
| 2 | **D** | 2.3.1 | Restringe a ação e o recurso.<br>**A** (errada): Não impede outras chamadas com as mesmas permissões.<br>**B** (errada): Privilégio excessivo e credencial de longo prazo.<br>**C** (errada): Libera muito mais que o necessário. |
| 3 | **B** | 2.1.5 | Retorna a conta, o ARN e o ID do principal das credenciais em uso.<br>**A** (errada): Mostra perfis configurados, não a identidade efetiva.<br>**C** (errada): Descreve trilhas, não as credenciais.<br>**D** (errada): Lista usuários, não identifica o chamador atual. |
| 4 | **A** | 4.3.4 | Faz *pooling* e compartilha conexões.<br>**B** (errada): Cria ainda mais conexões.<br>**C** (errada): Piora o problema.<br>**D** (errada): É uma reescrita que não preserva o modelo relacional. |
| 5 | **D** | 2.2.4 | É o padrão de *envelope encryption*.<br>**A** (errada): Gera um número enorme de chamadas, com custo e risco de *throttling*.<br>**B** (errada): `Encrypt` aceita no máximo 4 KB.<br>**C** (errada): Anula a proteção. |
| 6 | **C** | 4.3.5 | Menos variações na chave aumentam a taxa de acerto.<br>**A** (errada): Impede o reaproveitamento do cache.<br>**B** (errada): Multiplica as variações.<br>**D** (errada): Reduz ainda mais o aproveitamento. |
| 7 | **B** | 3.3.3 | Mostra o que será adicionado, modificado, removido e se haverá substituição.<br>**A** (errada): Compara o estado real com o template atual, não prevê a atualização.<br>**C** (errada): Verifica a sintaxe, não o efeito nos recursos.<br>**D** (errada): A mudança já estaria em andamento. |
| 8 | **A** | 1.2.4 | Elimina a invocação recursiva.<br>**B** (errada): Permitiria que o loop crescesse mais.<br>**C** (errada): Cada gravação continuaria disparando o evento.<br>**D** (errada): Não interrompe a recursão. |
| 9 | **D** | 1.1.4 | O API Gateway devolve 400 sem invocar a integração.<br>**A** (errada): Funciona, mas exige código e invoca o backend.<br>**B** (errada): Authorizers decidem acesso e não recebem o corpo da requisição.<br>**C** (errada): Cache não valida entrada. |
| 10 | **C** | 1.1.10 | Os trechos são exibidos à medida que são gerados.<br>**A** (errada): Os usuários continuariam esperando a resposta completa.<br>**B** (errada): Dobra o custo e não antecipa a exibição incremental.<br>**D** (errada): Adiciona uma etapa. |
| 11 | **B** | 1.1.2 | O circuito aberto interrompe temporariamente as chamadas que provavelmente falhariam.<br>**A** (errada): Prende recursos por mais tempo.<br>**C** (errada): Multiplica a carga.<br>**D** (errada): Amplifica a carga no serviço instável. |
| 12 | **A** | 1.2.1 | O ARN do alias é estável; para promover basta repontar o alias.<br>**B** (errada): Executa `$LATEST`, que muda a cada alteração de código.<br>**C** (errada): Não controla qual versão o chamador invoca.<br>**D** (errada): É estável, mas obriga a alterar todos os chamadores a cada release. |
| 13 | **A** | 4.1.1 | A função na VPC não ganha acesso à internet sozinha.<br>**B** (errada): Serve apenas ao S3 e não à API pública.<br>**C** (errada): Colocar a função em subnet pública não lhe dá IP público.<br>**D** (errada): IAM não controla conexões a APIs públicas de terceiros. |
| 14 | **B** | 1.3.4 | 7 KB arredonda para 2 blocos de 4 KB, ou 2 RCUs por leitura forte; 2 × 60 = 120.<br>**A** (errada): Seria o valor para leituras transacionais.<br>**C** (errada): Seria o valor com consistência eventual.<br>**D** (errada): Divide 7 por 4 sem arredondar cada item para cima. |
| 15 | **C** | 1.1.9 | Código gerado precisa passar pelos mesmos controles de qualidade.<br>**A** (errada): Compilar não prova correção nem segurança.<br>**B** (errada): A autoavaliação não substitui testes e revisão.<br>**D** (errada): Remove justamente uma proteção necessária. |
| 16 | **D** | 1.3.3 | Cache em memória compatível com a API do DynamoDB.<br>**A** (errada): Custam mais e não reduzem a latência a microssegundos.<br>**B** (errada): Funciona, mas exige reescrever a lógica de acesso.<br>**C** (errada): Muda o padrão de acesso, não leva a latência a microssegundos. |
| 17 | **A** | 2.1.6 | É a regra central da avaliação de políticas.<br>**B** (errada): A ordem não é considerada.<br>**C** (errada): Não existe essa prioridade sobre um deny.<br>**D** (errada): A abrangência não supera um deny. |
| 18 | **C** | 4.1.2 | Registra a identidade, o horário e a origem da chamada.<br>**A** (errada): A mudança pode ter ocorrido fora dela.<br>**B** (errada): Rastreiam requisições de aplicações.<br>**D** (errada): Mostram números, não o autor. |
| 19 | **D, E** | 2.3.4 | Coloca um controle antes de uma ação sensível. A decisão de acesso não depende do texto gerado pelo modelo.<br>**A** (errada): Expõe a credencial ao modelo.<br>**B** (errada): Amplia o dano possível.<br>**C** (errada): Não é um controle de segurança. |
| 20 | **B** | 1.1.5 | Cada chamada devolve no máximo 1.000 chaves.<br>**A** (errada): Só acelera transferências.<br>**C** (errada): Essa ação lista buckets, não objetos.<br>**D** (errada): Versionamento não afeta o limite por página. |
| 21 | **A** | 2.2.5 | Parâmetros standard não têm custo adicional de armazenamento e suportam criptografia com KMS.<br>**B** (errada): Expõe dados sensíveis.<br>**C** (errada): Não protege os valores sensíveis por si só.<br>**D** (errada): Há cobrança por segredo. |
| 22 | **B** | 1.1.8 | O EC2 já publica esses eventos no barramento padrão.<br>**A** (errada): Não observa o ciclo de vida da instância.<br>**C** (errada): É *polling*.<br>**D** (errada): Não têm relação com o estado do EC2. |
| 23 | **C** | 2.2.6 | Evita a exposição na origem e adiciona uma camada de mascaramento.<br>**A** (errada): Aumenta a exposição.<br>**B** (errada): Mantém o dado exposto por mais tempo.<br>**D** (errada): Codificação é reversível e não protege. |
| 24 | **D** | 3.3.3 | O recurso permanece após a exclusão da stack.<br>**A** (errada): Só define ordem de criação.<br>**B** (errada): Não altera o ciclo de vida.<br>**C** (errada): Solicita justamente a exclusão. |
| 25 | **C** | 3.1.5 | Alterações em REST API só valem depois de um novo deployment.<br>**A** (errada): Não afeta a publicação da configuração.<br>**B** (errada): Não manteria o comportamento antigo.<br>**D** (errada): É auditoria e não influencia a publicação. |
| 26 | **A** | 4.3.1 | Concorrência = 200 requisições/s × 0,5 s.<br>**B** (errada): Ignora a duração.<br>**C** (errada): Divide pela duração em vez de multiplicar.<br>**D** (errada): Não decorre dos dados. |
| 27 | **B** | 2.2.7 | Tem integração de rotação para credenciais do RDS.<br>**A** (errada): Não há rotação.<br>**C** (errada): A rotação teria de ser construída.<br>**D** (errada): Criptografa, mas não tem rotação nativa. |
| 28 | **D, E** | 4.2.4 | Mostra o tempo de cada chamada downstream. Gera traces ponta a ponta.<br>**A** (errada): Não tem relação com rastreamento.<br>**B** (errada): Registra chamadas de API para auditoria, não a latência ponta a ponta.<br>**C** (errada): Não cria correlação nem medições. |
| 29 | **D** | 3.3.7 | É um recurso nativo e pode notificar via SNS.<br>**A** (errada): Complica o fluxo e não é uma aprovação.<br>**B** (errada): Tem limite de duração e exige código.<br>**C** (errada): Frágil e sem registro formal de aprovação. |
| 30 | **C** | 3.3.3 | Provisiona os recursos que o CDK usa para implantar naquele ambiente.<br>**A** (errada): Apenas compara mudanças.<br>**B** (errada): Apenas gera o template.<br>**D** (errada): Remove stacks. |
| 31 | **B, E** | 3.3.4 | Um alarme acionado durante o deploy provoca rollback. O SAM cria a implantação gradual com CodeDeploy.<br>**A** (errada): Desloca todo o tráfego de uma vez.<br>**C** (errada): Bloqueia todas as invocações.<br>**D** (errada): Não permite deslocamento controlado de tráfego. |
| 32 | **A** | 2.2.1 | Aplica a chave escolhida e registra o uso no CloudTrail.<br>**B** (errada): Usa chaves gerenciadas pelo S3, sem a chave do cliente.<br>**C** (errada): Protege apenas o trânsito.<br>**D** (errada): Não criptografa. |
| 33 | **C** | 2.1.1 | O User Pool emite tokens; o Identity Pool os troca por credenciais.<br>**A** (errada): Não escala e distribui chaves de longo prazo.<br>**B** (errada): Os JWTs não são credenciais AWS para chamar o S3 diretamente.<br>**D** (errada): Pode ser extraída do aplicativo. |
| 34 | **B** | 4.2.2 | O CloudWatch extrai as métricas de logs estruturados.<br>**A** (errada): É voltado à auditoria de chamadas de API.<br>**C** (errada): Acrescenta latência e chamadas.<br>**D** (errada): Avalia configurações de recursos. |
| 35 | **A** | 1.1.4 | A integração proxy exige esse formato; qualquer outro gera 502.<br>**B** (errada): Não corrige uma resposta malformada.<br>**C** (errada): Timeout resultaria em 504.<br>**D** (errada): *Throttling* retorna 429. |
| 36 | **D** | 3.3.5 | Declara os arquivos de saída do build.<br>**A** (errada): Define variáveis de ambiente.<br>**B** (errada): Guarda arquivos para acelerar builds futuros.<br>**C** (errada): Executa comandos de instalação, sem declarar a saída. |
| 37 | **B** | 1.1.5 | O SDK obtém automaticamente credenciais temporárias e rotacionadas.<br>**A** (errada): Ela serve ao agente (baixar imagem, enviar logs), não à aplicação.<br>**C** (errada): Qualquer um com a imagem obtém as chaves.<br>**D** (errada): Chaves de longo prazo ficam expostas. |
| 38 | **A** | 1.2.1 | A CPU alocada cresce proporcionalmente à memória, mesmo que a memória extra não seja usada.<br>**B** (errada): Dá mais disco, não mais CPU.<br>**C** (errada): A Lambda não tem um ajuste separado de vCPU.<br>**D** (errada): Permite executar por mais tempo, sem acelerar nada. |
| 39 | **C** | 4.3.2 | Executa a função em várias configurações e compara custo e tempo.<br>**A** (errada): Pode alongar a duração e não ser o mais barato.<br>**B** (errada): O timeout não altera os recursos alocados.<br>**D** (errada): Pode pagar por recursos sem ganho. |
| 40 | **D** | 1.2.3 | A fila Standard é *at-least-once*; a escrita condicional garante que só a primeira execução prossiga.<br>**A** (errada): A retenção não influencia a quantidade de entregas.<br>**B** (errada): Isola falhas, mas não evita que a mensagem seja entregue duas vezes.<br>**C** (errada): Reduz respostas vazias, mas não impede reentrega. |
| 41 | **D** | 1.3.1 | Automatiza as transições e usa a classe mais barata para o acesso previsto.<br>**A** (errada): Código desnecessário diante do lifecycle nativo.<br>**B** (errada): Custa mais sem necessidade.<br>**C** (errada): O acesso frequente nos primeiros 30 dias ficaria inviável. |
| 42 | **B** | 4.3.1 | Mantém ambientes já inicializados no período necessário.<br>**A** (errada): Torna o fluxo assíncrono, o que não atende uma API síncrona.<br>**C** (errada): Reserva capacidade, mas não pré-inicializa ambientes.<br>**D** (errada): Não reduz a inicialização. |
| 43 | **C** | 1.1.1 | *Fan-out* com um buffer durável e independente por consumidor.<br>**A** (errada): Sem fila, uma indisponibilidade longa pode esgotar as tentativas de entrega.<br>**B** (errada): Cada mensagem seria processada por apenas um consumidor.<br>**D** (errada): Acopla fortemente e falha se qualquer um cair. |
| 44 | **A, E** | 2.1.7 | O chamador também precisa da permissão. Define o que pode ser feito e quem pode assumir.<br>**B** (errada): Tabelas não devem ser expostas assim.<br>**C** (errada): Viola o requisito de não usar chaves de longo prazo.<br>**D** (errada): Conectividade de rede não concede permissão IAM. |
| 45 | **D** | 4.2.3 | Só dispara quando ambas as condições estão em alarme.<br>**A** (errada): Não envia alerta.<br>**B** (errada): Cada um notificaria isoladamente.<br>**C** (errada): Não combina erro e latência da API. |
| 46 | **C** | 1.1.6 | Entrega gerenciada, com buffer, conversão para Parquet e escala automática.<br>**A** (errada): SNS não tem o S3 como protocolo de assinatura.<br>**B** (errada): Exige gerenciar consumidores.<br>**D** (errada): Gera muitos objetos pequenos e exige código de conversão. |
| 47 | **B** | 3.3.1 | Imagens podem ter até 10 GB.<br>**A** (errada): O limite de 250 MB inclui as layers.<br>**C** (errada): O limite descompactado de pacotes zip é de 250 MB.<br>**D** (errada): O limite total é de 4 KB. |
| 48 | **A** | 4.3.3 | A chamada aguarda mensagens e reduz respostas vazias.<br>**B** (errada): Arrisca perder mensagens.<br>**C** (errada): Não resolve o *polling* vazio.<br>**D** (errada): Provoca processamento duplicado. |
| 49 | **A, E** | 1.2.3 | O registro deixa de ser repetido indefinidamente e a referência a ele é enviada ao destino. O lote com erro é dividido até isolar o registro problemático.<br>**B** (errada): Streams não têm *visibility timeout*; isso é do SQS.<br>**C** (errada): Não trata o erro.<br>**D** (errada): Mais registros ficariam presos ao mesmo erro. |
| 50 | **D** | 3.1.4 | Oferece estratégias graduais, validação e rollback por alarme.<br>**A** (errada): É um repositório de pacotes.<br>**B** (errada): Mudar exige atualizar a configuração da função e não há rollout gradual nativo.<br>**C** (errada): Armazena valores, sem estratégia de liberação e rollback. |
| 51 | **B** | 2.1.2 | Permite lógica de validação personalizada e retorna uma política de acesso.<br>**A** (errada): Só valida tokens do Cognito.<br>**C** (errada): Servem para identificar clientes e controlar cotas, não para autenticar.<br>**D** (errada): Exige requisições assinadas com SigV4. |
| 52 | **C** | 2.1.2 | O API Gateway compara os scopes do access token com os exigidos no método.<br>**A** (errada): Não controla autorização.<br>**B** (errada): Não avalia scopes do token.<br>**D** (errada): Funciona, mas exige código repetido. |
| 53 | **A** | 2.2.4 | O ID permanece e o material antigo é mantido para descriptografar dados anteriores.<br>**B** (errada): Não troca o material da chave KMS.<br>**C** (errada): Muda o ID e exige gerenciamento manual.<br>**D** (errada): Os dados cifrados com a chave excluída ficam irrecuperáveis. |
| 54 | **C** | 4.1.1 | O padrão de 3 segundos interrompe a execução.<br>**A** (errada): Não corresponde à mensagem.<br>**B** (errada): Uma falta de permissão geraria erro de acesso.<br>**D** (errada): Isso causaria *throttling*. |
| 55 | **B** | 1.3.4 | `Query` com `ScanIndexForward=false` retorna as maiores pontuações.<br>**A** (errada): O LSI usa a mesma chave de partição da tabela.<br>**C** (errada): Não busca todos os jogadores de um jogo.<br>**D** (errada): Lê a tabela inteira a cada consulta. |
| 56 | **D** | 3.3.9 | Cria um lote extra primeiro e preserva a capacidade.<br>**A** (errada): Reduz a capacidade enquanto cada lote é atualizado.<br>**B** (errada): Mantém a capacidade, mas cria um grupo completo, com custo adicional maior.<br>**C** (errada): Causa indisponibilidade. |
| 57 | **D** | 2.3.3 | Aplica políticas sobre entradas e saídas.<br>**A** (errada): Procura vulnerabilidades em cargas de trabalho.<br>**B** (errada): Ajudam, mas não são um controle confiável.<br>**C** (errada): Não entende temas nem mascara a resposta do modelo. |
| 58 | **A, E** | 3.2.3 | Executa a função localmente com o evento. Gera o JSON de um evento de exemplo.<br>**B** (errada): Publica a aplicação no repositório de aplicações serverless.<br>**C** (errada): Remove a stack.<br>**D** (errada): Implanta na AWS. |
| 59 | **C** | 3.3.2 | Permite validar o ambiente novo antes de deslocar o tráfego.<br>**A** (errada): Não é suportada para ECS.<br>**B** (errada): Causa indisponibilidade e não testa antes.<br>**D** (errada): Não controla tráfego nem teste. |
| 60 | **B** | 2.2.2 | O CloudFront exige que certificados do ACM estejam nessa região.<br>**A** (errada): Certificados de outras regiões não podem ser associados à distribuição.<br>**C** (errada): O CloudFront é global e exige `us-east-1`.<br>**D** (errada): A região da origem não determina o certificado do CloudFront. |
| 61 | **C** | 3.3.4 | É o hook de verificação, executado após `ApplicationStart`.<br>**A** (errada): Serve para parar a versão anterior.<br>**B** (errada): Roda antes de a aplicação ser iniciada.<br>**D** (errada): Roda antes de instalar os novos arquivos. |
| 62 | **B** | 3.2.4 | Um único template se adapta ao ambiente na criação da stack.<br>**A** (errada): Expõe valores, não configura recursos.<br>**C** (errada): Aumenta a duplicação e o risco de divergência.<br>**D** (errada): Cria *drift*. |
| 63 | **D** | 4.2.5 | Enquanto falha, o pod sai dos endpoints do Service sem reiniciar o contêiner.<br>**A** (errada): Não controla o roteamento.<br>**B** (errada): Pods não prontos ainda podem receber tráfego.<br>**C** (errada): Pode reiniciar o contêiner durante o carregamento. |
| 64 | **A** | 1.3.4 | Garante atomicidade entre vários itens.<br>**B** (errada): Não é atômica; parte do lote pode falhar.<br>**C** (errada): A segunda pode falhar depois de a primeira ter sido aplicada.<br>**D** (errada): Consistência de leitura não fornece atomicidade. |
| 65 | **C** | 4.1.3 | Filtra e agrega campos de logs estruturados.<br>**A** (errada): Não conta erros em logs.<br>**B** (errada): Lento e desnecessário.<br>**D** (errada): Controlam a amostragem de traces. |

## Contagem
59 questões de escolha única e 6 de múltipla resposta (Q19, Q28, Q31, Q44, Q49, Q58).
