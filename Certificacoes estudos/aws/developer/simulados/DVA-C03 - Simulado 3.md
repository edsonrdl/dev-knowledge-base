---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 3
data: 2026-11-04
questoes: 65
---

# 📝 Simulado 3 — AWS Certified Developer – Associate (DVA-C03)

**Data de elaboração:** 04/11/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta:** ~47 acertos (≈72%)

> **Instruções:** questões originais no estilo da prova. "Selecione DUAS" indica múltipla resposta. Como na prova real, os domínios vêm **misturados**. Abra o **Gabarito** só no final.
> Base: [[DVA-C03 - Glossario]] · Prompts: [[DVA-C03 - Prompts de Questoes]] · Anteriores: [[DVA-C03 - Simulado 1]], [[DVA-C03 - Simulado 2]].
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado 3".

---

**Q1.** Usuários recebem `504 Gateway Timeout` do ALB, e os logs indicam que o backend demora mais que o *idle timeout* do balanceador. Qual solução é adequada?
- [ ] A. Otimizar o backend e/ou ajustar o *idle timeout* do ALB para acomodar o tempo de resposta.
- [ ] B. Trocar o certificado.
- [ ] C. Reduzir o número de alvos para concentrar as conexões e fazer o balanceador reutilizar as que já estão abertas com o backend.
- [ ] D. Remover o ALB.

**Q2.** Um pipeline cria funções Lambda associando uma role de execução existente e recebe `AccessDenied` em `iam:PassRole`. O que corrigir?
- [ ] A. Adicionar `lambda:InvokeFunction` e `lambda:CreateFunction` na execution role que será associada à função.
- [ ] B. Aumentar o timeout.
- [ ] C. Habilitar MFA.
- [ ] D. Conceder `iam:PassRole` sobre a role específica ao principal que cria a função.

**Q3.** Qual valor de `Transform` identifica um template AWS SAM?
- [ ] A. `AWS::Serverless-2016-10-31`
- [ ] B. `AWS::LanguageExtensions`
- [ ] C. `AWS::Include`
- [ ] D. `AWS::SecretsManager`

**Q4.** Um catálogo de produtos precisa de busca *full-text* com relevância e filtros. Qual serviço usar?
- [ ] A. Amazon Athena.
- [ ] B. DynamoDB `Scan`.
- [ ] C. Amazon OpenSearch Service.
- [ ] D. Amazon S3 Select.

**Q5.** Uma Lambda precisa de 5 GB de espaço temporário em disco durante o processamento. O que configurar?
- [ ] A. Aumentar o timeout.
- [ ] B. Aumentar o armazenamento efêmero (`/tmp`) até 10 GB.
- [ ] C. Criar uma layer de 5 GB.
- [ ] D. Usar variáveis de ambiente.

**Q6.** Um registro inválido ("poison pill") em um shard Kinesis faz a Lambda falhar repetidamente e bloqueia o processamento do shard. Selecione DUAS configurações do event source mapping que mitigam isso.
- [ ] A. `BisectBatchOnFunctionError` habilitado.
- [ ] B. Aumentar o timeout para 15 minutos.
- [ ] C. Um *destination* de falha (on-failure) e limites de `MaximumRetryAttempts`/`MaximumRecordAgeInSeconds`.
- [ ] D. Aumentar a retenção do stream para 365 dias.
- [ ] E. Trocar o stream por uma fila FIFO.

**Q7.** Em um serviço ECS com *rolling update*, como manter 100% da capacidade saudável durante o deploy?
- [ ] A. Parar o serviço antes do deploy e iniciá-lo somente com a nova definição de tarefa.
- [ ] B. `minimumHealthyPercent` = 100 e `maximumPercent` = 200.
- [ ] C. `minimumHealthyPercent` = 50 e `maximumPercent` = 100, para trocar metade das tarefas por vez sem tarefas extras.
- [ ] D. Definir `desiredCount` = 0 durante o deploy e restaurar o valor quando ele terminar.

**Q8.** Uma tabela DynamoDB apresenta `ThrottledRequests` apesar de capacidade total sobrando. A chave de partição é a data do dia. Selecione DUAS correções.
- [ ] A. Aumentar apenas as RCUs.
- [ ] B. Habilitar o DynamoDB Streams.
- [ ] C. Usar uma chave de partição de alta cardinalidade.
- [ ] D. Trocar para `Scan` paralelo.
- [ ] E. Aplicar *write sharding* (sufixo aleatório/calculado na chave) para distribuir a carga.

**Q9.** Como ser avisado antes de atingir cotas de serviço (por exemplo, de concorrência) em produção?
- [ ] A. Aumentar o timeout.
- [ ] B. Usar o Service Quotas com alarmes do CloudWatch sobre o uso das cotas.
- [ ] C. Excluir recursos antigos.
- [ ] D. Criar um alarme na métrica `Throttles` e pedir o aumento da cota quando ocorrer o primeiro erro de limite.

**Q10.** Um alarme do CloudWatch está no estado `INSUFFICIENT_DATA`. O que isso significa?
- [ ] A. A métrica permaneceu dentro do limite durante todos os períodos avaliados, e por isso o alarme não precisou mudar para o estado de ação.
- [ ] B. Não há dados suficientes para avaliar o alarme (por exemplo, métrica ainda sem pontos).
- [ ] C. O alarme foi excluído.
- [ ] D. A métrica ultrapassou o limite.

**Q11.** Uma aplicação multi-Região precisa decriptar na Região B dados criptografados na Região A, sem chamar a Região A. O que usar?
- [ ] A. Chaves KMS *multi-Region*.
- [ ] B. Chaves AWS managed.
- [ ] C. Replicar o texto claro.
- [ ] D. SSE-C.

**Q12.** Como liberar uma nova versão de uma API REST para 10% do tráfego em um stage?
- [ ] A. Criar outro stage obrigatoriamente.
- [ ] B. Usar variáveis de ambiente.
- [ ] C. Habilitar cache.
- [ ] D. Configurar um *canary release* no stage.

**Q13.** Uma aplicação precisa ler apenas os primeiros 1 MB de um objeto grande no S3. Como reduzir a transferência?
- [ ] A. Usar *byte-range fetch* com o header `Range`.
- [ ] B. Usar S3 Transfer Acceleration para baixar o objeto inteiro mais rápido.
- [ ] C. Usar versionamento.
- [ ] D. Baixar o objeto inteiro para `/tmp` e ler localmente somente o primeiro 1 MB.

**Q14.** O mesmo template CloudFormation deve criar um recurso extra apenas em produção. Que seção usar?
- [ ] A. `Metadata`.
- [ ] B. `Conditions` (com `Condition` no recurso).
- [ ] C. `Outputs`.
- [ ] D. `Mappings` sozinha.

**Q15.** Entregas de uma assinatura SNS para um endpoint HTTP às vezes falham. Como preservar as mensagens que não puderam ser entregues?
- [ ] A. Configurar uma DLQ (SQS) na assinatura.
- [ ] B. Criar mais tópicos.
- [ ] C. Trocar o protocolo para e-mail.
- [ ] D. Aumentar a retenção do tópico.

**Q16.** Como proteger uma API do API Gateway contra injeção de SQL e *cross-site scripting*?
- [ ] A. Usar security groups com regras que bloqueiem conteúdo malicioso.
- [ ] B. Usar NACLs.
- [ ] C. Associar um AWS WAF *web ACL* com regras gerenciadas.
- [ ] D. Habilitar CloudTrail.

**Q17.** Usuários globais acessam uma API REST com endpoint *regional* em uma única Região e relatam alta latência. Muitas respostas de `GET` são iguais para todos e têm payloads JSON grandes. Selecione DUAS ações para reduzir a latência.
- [ ] A. Converter a API para o tipo de endpoint *private* e publicar o mesmo domínio para os usuários.
- [ ] B. Colocar o Amazon CloudFront na frente da API, com política de cache adequada às respostas cacheáveis.
- [ ] C. Habilitar a compressão de payload na API, para clientes que enviam `Accept-Encoding`.
- [ ] D. Aumentar o timeout da integração, para que as respostas grandes sejam transmitidas mais depressa.
- [ ] E. Associar um *usage plan* com limites maiores de taxa e de *burst* a todos os usuários.

**Q18.** Qual afirmação está correta sobre os dados enviados ao Amazon Bedrock?
- [ ] A. Entradas e saídas são usadas para treinar os modelos base de outros clientes.
- [ ] B. Os dados sempre trafegam pela internet pública, mesmo quando a chamada parte de uma VPC privada.
- [ ] C. Não é possível usar VPC endpoints.
- [ ] D. Entradas e saídas não são usadas para treinar os modelos base.

**Q19.** Um desenvolvedor quer usar a AWS CLI com credenciais de curta duração obtidas pelo login SSO da empresa. Qual comando inicia a autenticação?
- [ ] A. `aws sso login --profile <perfil>`
- [ ] B. `aws configure set`
- [ ] C. `aws sts get-caller-identity`
- [ ] D. `aws iam create-access-key`

**Q20.** Um arquivo de 8 GB precisa ser enviado ao S3. Qual abordagem é necessária?
- [ ] A. Um único `PutObject`.
- [ ] B. `PutObject` com `Content-Length` de 8 GB.
- [ ] C. Upload *multipart* (partes enviadas e depois concluídas).
- [ ] D. Compactar o arquivo para menos de 5 GB e enviá-lo em um único `PutObject` com Transfer Acceleration.

**Q21.** Como detectar automaticamente comportamento anormal de uma métrica sem definir limites fixos?
- [ ] A. Metric filter.
- [ ] B. Alarme com limite estático.
- [ ] C. CloudWatch *anomaly detection*.
- [ ] D. Dashboard simples.

**Q22.** Uma solução de ingestão recebe centenas de milhares de eventos curtos por segundo (cada fluxo dura segundos) e aceita processamento *at-least-once* com o menor custo. Qual tipo de máquina de estados usar?
- [ ] A. Standard
- [ ] B. Standard com *callback*
- [ ] C. Express
- [ ] D. Standard com `Map` distribuído

**Q23.** Uma interface de chat precisa exibir a resposta do modelo à medida que é gerada, reduzindo a latência percebida. Qual API do Bedrock usar?
- [ ] A. `GetFoundationModel`
- [ ] B. `ListFoundationModels`
- [ ] C. `ApplyGuardrail`
- [ ] D. `ConverseStream`

**Q24.** Uma aplicação de ranking precisa de estruturas como *sorted sets*, persistência e replicação. Qual engine do Amazon ElastiCache escolher?
- [ ] A. Nenhum; use DynamoDB
- [ ] B. Memcached
- [ ] C. Redis (ou Valkey)
- [ ] D. Memcached com múltiplos nós

**Q25.** Chamadas assinadas com SigV4 falham com `RequestTimeTooSkewed`. Qual é a causa?
- [ ] A. Bucket inexistente.
- [ ] B. A role não tem permissão para chamar a API no horário da requisição, por causa de uma condição `aws:CurrentTime`.
- [ ] C. Relógio do cliente muito diferente do da AWS; sincronizar com NTP.
- [ ] D. Chave KMS desabilitada.

**Q26.** Uma função precisa de dependências de 3 GB (bibliotecas de ML). Qual formato de empacotamento usar?
- [ ] A. Imagem de contêiner (até 10 GB) publicada no ECR.
- [ ] B. Variáveis de ambiente apontando para as bibliotecas, baixadas na primeira invocação.
- [ ] C. .zip com layers.
- [ ] D. Um pacote .zip de 3 GB enviado ao S3 e referenciado na criação ou atualização da função.

**Q27.** Qual afirmação sobre versões e aliases de Lambda está correta?
- [ ] A. Um alias aponta somente para `$LATEST` e não permite distribuir tráfego entre duas versões.
- [ ] B. Cada alias cria uma cópia independente da função, com código e configuração que podem ser editados.
- [ ] C. `$LATEST` é imutável.
- [ ] D. Versões publicadas são imutáveis, e um alias aponta para uma versão.

**Q28.** No AWS CDK, o que são *constructs* de nível L2?
- [ ] A. Mapeamentos 1:1 dos recursos do CloudFormation (como `CfnBucket`), em que cada propriedade é declarada manualmente.
- [ ] B. Arquivos de bootstrap.
- [ ] C. Abstrações de recurso com padrões e métodos auxiliares (por exemplo, `s3.Bucket`).
- [ ] D. Apenas comandos da CLI.

**Q29.** No mapa de serviços do X-Ray, um nó downstream aparece em vermelho com muitos erros 5xx. O que isso indica?
- [ ] A. O serviço downstream representado está retornando falhas, ajudando a localizar a origem.
- [ ] B. Problema no DNS do cliente.
- [ ] C. A sampling rule está desligada.
- [ ] D. O mapa está indicando que o nó ultrapassou o limite de amostragem configurado, e os traces excedentes foram descartados pelo daemon.

**Q30.** Os builds do CodeBuild baixam as mesmas dependências a cada execução. Como acelerar?
- [ ] A. Usar tag `latest`.
- [ ] B. Habilitar cache (S3 ou local) para diretórios de dependências.
- [ ] C. Aumentar o *compute type* e o timeout do projeto, para que o download termine mais rápido em cada build.
- [ ] D. Remover a fase `install` e gravar as dependências baixadas no próprio repositório de código.

**Q31.** Uma operação `list-objects-v2` em um bucket com milhões de objetos retorna apenas parte dos resultados. Como obter todos?
- [ ] A. Usar um bucket diferente.
- [ ] B. Usar paginação com o token de continuação (ou o *paginator* do SDK).
- [ ] C. Aumentar o timeout do cliente para que uma única chamada consiga retornar todos os objetos.
- [ ] D. Fazer uma única chamada com o parâmetro `--max-keys` definido com o número total de objetos do bucket.

**Q32.** Para registrar no CloudTrail as chamadas `GetObject` em um bucket S3, qual tipo de evento deve ser habilitado?
- [ ] A. Eventos de dados (*data events*) para o S3.
- [ ] B. Eventos de gerenciamento (*management events*).
- [ ] C. Eventos de configuração do AWS Config para o bucket e seus objetos.
- [ ] D. CloudTrail Insights apenas.

**Q33.** Em uma integração **Lambda proxy** no API Gateway REST, selecione DUAS afirmações verdadeiras.
- [ ] A. A função deve retornar um objeto com `statusCode` e `body` (e `headers` quando necessário).
- [ ] B. A função não recebe o corpo da requisição.
- [ ] C. A resposta pode ser uma string simples.
- [ ] D. O API Gateway aplica *mapping templates* VTL ao corpo por padrão.
- [ ] E. Os headers CORS da resposta real devem ser retornados pela própria função.

**Q34.** Visitantes não autenticados precisam ler arquivos públicos de um bucket S3 com credenciais temporárias. O que configurar?
- [ ] A. Uma bucket policy pública de leitura e escrita, restrita ao prefixo dos arquivos públicos, com credenciais anônimas geradas pelo aplicativo.
- [ ] B. Um usuário IAM compartilhado.
- [ ] C. Chaves de longo prazo no app.
- [ ] D. Acesso de convidado (*unauthenticated identities*) no Cognito Identity Pool com role de permissões restritas.

**Q35.** Um desenvolvedor definiu `AWS_ACCESS_KEY_ID`/`AWS_SECRET_ACCESS_KEY` no ambiente e também tem um perfil configurado. Qual credencial o SDK/CLI usa primeiro?
- [ ] A. O perfil `default`.
- [ ] B. As variáveis de ambiente.
- [ ] C. O arquivo `config` sempre.
- [ ] D. A role da instância (IMDS).

**Q36.** Qual estratégia de cache evita dados desatualizados gravando no cache e no banco a cada escrita?
- [ ] A. Cache-aside sem expiração
- [ ] B. *Lazy loading*
- [ ] C. TTL somente
- [ ] D. *Write-through*

**Q37.** Uma função Lambda em Python roda na arquitetura x86_64 e suas dependências também têm builds para arm64. A equipe quer reduzir o custo mantendo ou melhorando o desempenho. Qual mudança deve testar e medir?
- [ ] A. Mover as dependências do pacote para layers.
- [ ] B. Migrar a função para a arquitetura arm64 (Graviton).
- [ ] C. Aumentar o timeout para reduzir o número de repetições.
- [ ] D. Aumentar o tamanho do armazenamento efêmero em `/tmp`.

**Q38.** Como o CodePipeline pode obter o código-fonte de um repositório GitHub?
- [ ] A. Via VPN.
- [ ] B. Copiando arquivos manualmente para o S3 a cada commit.
- [ ] C. Via AWS CodeConnections (conexão com o provedor).
- [ ] D. Pelo Parameter Store, que clona o repositório e entrega os arquivos ao pipeline.

**Q39.** Quando imagens são enviadas ao S3, uma Lambda as processa. A equipe quer evitar perda de eventos se a Lambda ficar indisponível e controlar a taxa de processamento. O que fazer?
- [ ] A. Habilitar versionamento no bucket.
- [ ] B. Notificações do S3 direto para a Lambda, sem outras configurações.
- [ ] C. Polling do bucket a cada segundo.
- [ ] D. Notificações do S3 para uma fila SQS e a Lambda consumindo a fila.

**Q40.** Uma tarefa ECS está com falha de *health check* do contêiner. O que o ECS faz?
- [ ] A. Ignora a falha.
- [ ] B. Exclui o cluster.
- [ ] C. Marca o contêiner como não saudável e o serviço substitui a tarefa.
- [ ] D. Aumenta o `desiredCount` do serviço e mantém a tarefa com falha recebendo tráfego junto com a nova até ela se recuperar.

**Q41.** Como ser alertado quando mensagens chegam a uma DLQ do SQS?
- [ ] A. Alarme de custo.
- [ ] B. Uma regra do AWS Config que avalia periodicamente se a fila tem uma *redrive policy* configurada.
- [ ] C. Habilitar X-Ray.
- [ ] D. Alarme do CloudWatch na métrica `ApproximateNumberOfMessagesVisible` da DLQ.

**Q42.** Consultas do Amazon Athena sobre grandes arquivos CSV no S3 são lentas e caras. Qual mudança reduz mais o custo (dados varridos)?
- [ ] A. Converter para Parquet e particionar por data.
- [ ] B. Usar versões de objetos.
- [ ] C. Aumentar a capacidade de memória das consultas do Athena sobre os arquivos CSV.
- [ ] D. Compactar cada arquivo CSV em um único ZIP por dia, mantendo a mesma estrutura de pastas no bucket.

**Q43.** Uma chamada de `Decrypt` do KMS falha com `InvalidCiphertextException` mesmo com a chave correta, e o dado foi criptografado com *encryption context*. Qual a causa provável?
- [ ] A. O dado tem mais de 4 KB, e o contexto de criptografia só é aceito em payloads menores que isso.
- [ ] B. O usuário não tem MFA.
- [ ] C. A chave passou por rotação, e o material usado na criptografia não está mais disponível para descriptografar.
- [ ] D. O contexto de criptografia na decriptação difere do usado na criptografia.

**Q44.** Uma função Lambda deve rodar todos os dias às 02:00 UTC. Qual é a solução com o MENOR esforço?
- [ ] A. Um tópico SNS com assinatura diária.
- [ ] B. Um loop com `sleep` dentro da função.
- [ ] C. Uma regra (ou schedule) do Amazon EventBridge com expressão `cron` apontando para a Lambda.
- [ ] D. Uma instância EC2 pequena com `cron`, em um Auto Scaling group de uma instância, que invoca a função diariamente pela CLI.

**Q45.** Uma equipe quer auditar cada uso da chave que protege uma tabela DynamoDB e controlar sua política. O que usar?
- [ ] A. Chave AWS managed do DynamoDB, editando a key policy dela para restringir quem pode descriptografar a tabela.
- [ ] B. Chave gerenciada pelo cliente (CMK) no KMS, com eventos no CloudTrail.
- [ ] C. Chave *AWS owned*.
- [ ] D. SSE-C.

**Q46.** Mensagens de uma fila SQS devem ser enriquecidas com dados de uma API e então iniciar uma execução do Step Functions, sem código de "cola". O que usar?
- [ ] A. Amazon EventBridge Pipes (origem SQS, enriquecimento e destino Step Functions).
- [ ] B. Uma função Lambda com event source mapping na fila, que chama a API, enriquece a mensagem e inicia a execução.
- [ ] C. Amazon SNS com filtro.
- [ ] D. Kinesis Data Firehose.

**Q47.** Qual prática é adequada ao usar uma ferramenta de IA para analisar um erro de produção?
- [ ] A. Enviar dumps completos com PII.
- [ ] B. Aceitar a correção sugerida e aplicá-la diretamente em produção, acompanhando as métricas depois para reverter se algo der errado.
- [ ] C. Remover segredos/PII do contexto e validar a sugestão em um ambiente de teste antes de aplicar.
- [ ] D. Incluir no prompt as variáveis de ambiente completas, com os segredos, para que a análise considere a configuração real.

**Q48.** O serviço Lambda não consegue assumir a role de execução. Onde está o problema mais provável?
- [ ] A. Na política do bucket.
- [ ] B. Na *trust policy* da role, que deve permitir o principal `lambda.amazonaws.com`.
- [ ] C. Na *permissions policy* da role, que precisa permitir a ação `sts:AssumeRole` para a própria função.
- [ ] D. Nas variáveis de ambiente da função, que precisam informar o ARN do serviço que assumirá a role.

**Q49.** Como reduzir a latência de invocações "quentes" de uma Lambda que cria um cliente do SDK a cada chamada?
- [ ] A. Reduzir a memória da função, para que o ambiente de execução seja reciclado com mais frequência.
- [ ] B. Inicializar o cliente fora do handler para reutilizar entre invocações.
- [ ] C. Criar um novo cliente a cada requisição e fechá-lo no final, para não reutilizar conexões antigas.
- [ ] D. Criar o cliente do SDK dentro do handler e destruí-lo ao final, liberando memória a cada chamada.

**Q50.** Para manter ambientes `dev`, `test` e `prod` de uma API no API Gateway, selecione DUAS práticas.
- [ ] A. Editar a API de produção diretamente para testar.
- [ ] B. Usar *stages* distintos para cada ambiente.
- [ ] C. Compartilhar a mesma chave de API entre todos.
- [ ] D. Usar *stage variables* para apontar para recursos específicos (por exemplo, aliases Lambda).
- [ ] E. Desabilitar logs.

**Q51.** Em uma máquina de estados do AWS Step Functions, um estado `Task` falha de forma intermitente com erros transitórios. Qual é a forma nativa de tentar novamente com espera crescente?
- [ ] A. Um estado `Parallel` com duas cópias da mesma tarefa, usando o resultado da que terminar primeiro.
- [ ] B. Um estado `Wait` seguido de um `Choice` que volta manualmente à tarefa até ela ter sucesso.
- [ ] C. Um alarme do CloudWatch em `ExecutionsFailed` que aciona uma função para reiniciar a execução com intervalos crescentes.
- [ ] D. O campo `Retry` com `IntervalSeconds`, `BackoffRate` e `MaxAttempts`.

**Q52.** Uma regra de negócio exige que a empresa forneça a chave em cada requisição e que o S3 não a armazene. Qual opção usar?
- [ ] A. DSSE-KMS com chave AWS managed
- [ ] B. SSE-S3
- [ ] C. SSE-KMS
- [ ] D. SSE-C

**Q53.** Funcionários devem acessar o console usando o login corporativo existente (IdP SAML 2.0). O que usar?
- [ ] A. Sincronizar o diretório corporativo para criar um usuário IAM por funcionário, com a mesma senha do IdP.
- [ ] B. Compartilhar a senha do usuário root entre os funcionários, guardada no cofre de senhas corporativo.
- [ ] C. Entregar uma chave de acesso por pessoa e usá-la para entrar no console da AWS com o e-mail corporativo.
- [ ] D. Federação SAML com roles IAM (por exemplo, via IAM Identity Center).

**Q54.** A rotação de segredos do Secrets Manager usa uma função Lambda. Quais são as etapas implementadas por essa função?
- [ ] A. `create`, `update`, `delete`, `list`
- [ ] B. `createSecret`, `setSecret`, `testSecret`, `finishSecret`
- [ ] C. `encrypt`, `decrypt`, `sign`, `verify`
- [ ] D. `start`, `run`, `stop`, `report`

**Q55.** Em um cluster EKS, como reverter um Deployment do Kubernetes à revisão anterior?
- [ ] A. `kubectl get pods`
- [ ] B. `kubectl delete cluster`
- [ ] C. `eksctl delete nodegroup`
- [ ] D. `kubectl rollout undo deployment/<nome>`

**Q56.** Uma função Lambda lê um stream do DynamoDB, mas só precisa processar eventos `INSERT`. Como evitar invocações desnecessárias?
- [ ] A. Reduzir a memória.
- [ ] B. Configurar *filter criteria* no event source mapping para `eventName = INSERT`.
- [ ] C. Usar um segundo stream.
- [ ] D. Verificar o campo `eventName` no início do handler e retornar imediatamente quando o evento for diferente de `INSERT`.

**Q57.** O CloudFormation deve aguardar o script de inicialização de uma instância EC2 sinalizar sucesso antes de marcar o recurso como criado. O que usar?
- [ ] A. `UpdatePolicy` apenas.
- [ ] B. `CreationPolicy` com `cfn-signal`.
- [ ] C. `DeletionPolicy`.
- [ ] D. `Outputs`.

**Q58.** Parâmetros de configuração seguem a hierarquia `/app/prod/...` e `/app/dev/...`. Como permitir que a role de dev leia apenas os de dev?
- [ ] A. Permissão `ssm:GetParameter*` restrita ao ARN `parameter/app/dev/*`.
- [ ] B. Usar o mesmo parâmetro para os dois ambientes e controlar o valor retornado no código.
- [ ] C. Colocar os parâmetros dos dois ambientes em variáveis de ambiente criptografadas e filtrar pelo prefixo no código.
- [ ] D. Conceder `ssm:*` em `*` e orientar os desenvolvedores a ler somente `/app/dev`.

**Q59.** Em um deploy de Lambda com CodeDeploy, onde executar um teste de validação antes de o tráfego ser deslocado para a nova versão?
- [ ] A. Hook `BeforeAllowTraffic`
- [ ] B. Hook `AfterAllowTraffic`
- [ ] C. Hook `ApplicationStart`
- [ ] D. Hook `ApplicationStop`

**Q60.** Uma aplicação de IA deve mascarar PII em respostas e proteger o conteúdo dos logs de invocação. Selecione DUAS ações.
- [ ] A. Desativar o IAM para o Bedrock.
- [ ] B. Criptografar com KMS e restringir o acesso ao destino dos logs de invocação.
- [ ] C. Registrar segredos em texto claro para depuração.
- [ ] D. Armazenar prompts e respostas em um bucket público.
- [ ] E. Configurar *sensitive information filters* em um Bedrock Guardrail.

**Q61.** Qual consulta do CloudWatch Logs Insights lista os 5 erros mais frequentes?
- [ ] A. `filter @message like /ERROR/ | sort @timestamp desc | limit 5`
- [ ] B. `stats avg(@duration)`
- [ ] C. `fields @timestamp | limit 5`
- [ ] D. `filter @message like /ERROR/ | stats count(*) as total by @message | sort total desc | limit 5`

**Q62.** Como impedir que uma tag de imagem já publicada no ECR (por exemplo, `1.4.2`) seja sobrescrita?
- [ ] A. Habilitar a imutabilidade de tags (*tag immutability*) no repositório.
- [ ] B. Habilitar *image scanning* no push, que bloqueia o envio de uma imagem com tag já existente.
- [ ] C. Criar uma lifecycle policy que preserve indefinidamente todas as imagens cuja tag siga o padrão de versão.
- [ ] D. Habilitar a replicação do repositório, para que a imagem original da tag seja restaurada.

**Q63.** Um agente precisa chamar uma API de terceiros em nome do usuário usando OAuth. Qual componente do Bedrock AgentCore trata a identidade e as credenciais?
- [ ] A. AgentCore Memory
- [ ] B. AgentCore Browser
- [ ] C. AgentCore Identity
- [ ] D. AgentCore Evaluations

**Q64.** Qual modo de retry do AWS SDK ajusta dinamicamente a taxa de requisições do cliente conforme os erros de *throttling*?
- [ ] A. `none`
- [ ] B. `standard`
- [ ] C. `adaptive`
- [ ] D. `legacy`

**Q65.** Qual é a ordem correta dos hooks de ciclo de vida do CodeDeploy em um deploy *in-place* para EC2?
- [ ] A. ApplicationStop → BeforeInstall → AfterInstall → ApplicationStart → ValidateService
- [ ] B. ApplicationStart → ApplicationStop → BeforeInstall → AfterInstall → ValidateService
- [ ] C. BeforeInstall → ApplicationStop → AfterInstall → ValidateService → ApplicationStart
- [ ] D. ValidateService → ApplicationStop → BeforeInstall → AfterInstall → ApplicationStart

---

# ✅ GABARITO — Simulado 3

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **A** | 4.1.1 | 504 do ALB = backend lento / idle timeout. |
| 2 | **D** | 2.1.6 | `iam:PassRole`. |
| 3 | **A** | 3.3.3 | `AWS::Serverless-2016-10-31`. |
| 4 | **C** | 1.3.2 | OpenSearch para busca full-text. |
| 5 | **B** | 1.2.2 | `/tmp` configurável até 10 GB. |
| 6 | **A, C** | 1.2.3 | Bisect + destino de falha/limites de retry. |
| 7 | **B** | 3.3.2 | 100% mínimo, 200% máximo. |
| 8 | **C, E** | 4.3.5 | Hot partition: alta cardinalidade e *write sharding*. |
| 9 | **B** | 4.2.3 | Service Quotas + alarmes de uso. |
| 10 | **B** | 4.2.3 | `INSUFFICIENT_DATA`. |
| 11 | **A** | 2.2.4 | Chaves *multi-Region*. |
| 12 | **D** | 3.1.5 | Canary release no stage. |
| 13 | **A** | 1.1.5 | Byte-range fetch. |
| 14 | **B** | 3.3.3 | `Conditions`. |
| 15 | **A** | 4.3.3 | DLQ na assinatura SNS. |
| 16 | **C** | 2.2.1 | AWS WAF. |
| 17 | **B, C** | 4.3.4 | O cache nas edge locations aproxima as respostas dos usuários, e a compressão reduz os bytes transferidos. |
| 18 | **D** | 2.3.2 | Entradas/saídas não treinam os modelos base. |
| 19 | **A** | 2.1.3 | `aws sso login`. |
| 20 | **C** | 1.1.5 | Acima de 5 GB o *multipart* é obrigatório. |
| 21 | **C** | 4.1.2 | Anomaly detection. |
| 22 | **C** | 1.1.8 | Express: alto volume, curta duração, *at-least-once*. |
| 23 | **D** | 1.1.10 | `ConverseStream`. |
| 24 | **C** | 1.3.3 | Redis/Valkey: estruturas ricas, persistência, replicação. |
| 25 | **C** | 2.1.5 | Relógio dessincronizado. |
| 26 | **A** | 1.2.2 / 3.3.1 | Imagem de contêiner (até 10 GB). |
| 27 | **D** | 3.2.4 | Versões imutáveis; alias aponta para versão. |
| 28 | **C** | 3.3.3 | L2 = abstração de alto nível. |
| 29 | **A** | 4.1.2 | Service map mostra o serviço com falhas. |
| 30 | **B** | 3.3.5 | Cache do CodeBuild. |
| 31 | **B** | 1.1.5 | Paginação. |
| 32 | **A** | 4.1.2 | S3 object-level exige *data events*. |
| 33 | **A, E** | 1.1.4 | Proxy: formato de resposta e CORS na função. |
| 34 | **D** | 2.1.1 | Identidades não autenticadas do Identity Pool. |
| 35 | **B** | 2.1.3 | Variáveis de ambiente vêm antes do perfil. |
| 36 | **D** | 1.3.3 | *Write-through*. |
| 37 | **B** | 4.3.2 | arm64 (Graviton) tem preço menor por GB-segundo; o desempenho deve ser confirmado com medições. |
| 38 | **C** | 3.1.3 | CodeConnections. |
| 39 | **D** | 1.1.8 | S3 → SQS → Lambda dá durabilidade e controle de taxa. |
| 40 | **C** | 4.2.5 | Health check falha → tarefa substituída. |
| 41 | **D** | 4.2.3 | Alarme na DLQ. |
| 42 | **A** | 1.1.7 | Parquet + partições reduzem dados varridos. |
| 43 | **D** | 2.2.4 | Contexto de criptografia deve ser idêntico. |
| 44 | **C** | 1.1.8 | EventBridge `cron`. |
| 45 | **B** | 2.2.4 | CMK permite política própria e auditoria via CloudTrail. |
| 46 | **A** | 1.1.8 | EventBridge Pipes liga origem → enriquecimento → destino. |
| 47 | **C** | 4.1.5 | Higienizar o contexto e validar antes de aplicar. |
| 48 | **B** | 2.1.6 | Trust policy precisa do principal do serviço. |
| 49 | **B** | 1.2.2 | Inicializar fora do handler. |
| 50 | **B, D** | 3.2.4 | Stages e stage variables. |
| 51 | **D** | 1.1.3 | `Retry` com backoff é nativo no Step Functions. |
| 52 | **D** | 2.2.3 | SSE-C. |
| 53 | **D** | 2.1.1 | Federação SAML/Identity Center. |
| 54 | **B** | 2.2.7 | Quatro etapas da função de rotação. |
| 55 | **D** | 3.3.2 | `kubectl rollout undo`. |
| 56 | **B** | 1.2.4 | *Filter criteria* no event source mapping. |
| 57 | **B** | 3.3.3 | `CreationPolicy` + `cfn-signal`. |
| 58 | **A** | 2.2.7 | Restrição por caminho do parâmetro. |
| 59 | **A** | 3.3.4 | `BeforeAllowTraffic`. |
| 60 | **B, E** | 2.3.3 / 2.3.5 | Guardrails para PII; logs criptografados e restritos. |
| 61 | **D** | 4.1.3 | `stats count(*) ... sort desc | limit 5`. |
| 62 | **A** | 3.1.2 | Tag immutability. |
| 63 | **C** | 2.3.4 | AgentCore Identity. |
| 64 | **C** | 1.1.3 | Modo `adaptive`. |
| 65 | **A** | 3.3.4 | ApplicationStop → BeforeInstall → AfterInstall → ApplicationStart → ValidateService. |

## Contagem
59 questões de escolha única e 6 de múltipla resposta (Q6, Q8, Q17, Q33, Q50, Q60).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Development | 4, 5, 6, 13, 20, 22, 23, 24, 26, 31, 33, 36, 39, 42, 44, 46, 49, 51, 56, 64 | | |
| D2 Security | 2, 11, 16, 18, 19, 25, 34, 35, 43, 45, 48, 52, 53, 54, 58, 60, 63 | | |
| D3 Testing and Deployment | 3, 7, 12, 14, 27, 28, 30, 38, 50, 55, 57, 59, 62, 65 | | |
| D4 Troubleshooting and Optimization | 1, 8, 9, 10, 15, 17, 21, 29, 32, 37, 40, 41, 47, 61 | | |
