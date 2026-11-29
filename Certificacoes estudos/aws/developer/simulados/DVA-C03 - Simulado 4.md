---
tags: [aws, certificacao, developer-associate, dva-c03, simulado]
exame: DVA-C03
simulado: 4
data: 2026-11-27
questoes: 65
---

# 📝 Simulado 4 — AWS Certified Developer – Associate (DVA-C03)

**Data de elaboração:** 27/11/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72%

> **Estilo prova:** questões originais, domínios **misturados**, escolha única ou múltipla resposta quando indicado.
> Conteúdo baseado em [[DVA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado 4".

---

**Q1.** Uma empresa distribui vídeos privados via CloudFront. Um assinante deve acessar vários segmentos de um curso por um período limitado, sem mudar as URLs. O que usar?
- [ ] A. Uma API key do API Gateway.
- [ ] B. Uma presigned URL do S3 por segmento.
- [ ] C. CloudFront *signed cookies*.
- [ ] D. Tornar o bucket público e usar nomes difíceis de adivinhar.

**Q2.** Uma função Lambda deve poder invocar **somente um** modelo específico no Amazon Bedrock. Como aplicar o menor privilégio?
- [ ] A. Permitir a ação de invocação na execution role, com o ARN desse modelo em `Resource`.
- [ ] B. Anexar a política de acesso total ao Bedrock e registrar as chamadas no CloudTrail para auditar os modelos usados.
- [ ] C. Validar o ID do modelo apenas no código.
- [ ] D. Guardar no Secrets Manager uma access key com acesso ao Bedrock e permitir que somente essa função leia o segredo antes de invocar o modelo.

**Q3.** Um desenvolvedor recebe `AccessDenied` ao chamar uma API e quer saber qual identidade o SDK está realmente usando. Qual comando responde isso?
- [ ] A. `aws iam list-users`
- [ ] B. `aws cloudtrail describe-trails`
- [ ] C. `aws sts get-caller-identity`
- [ ] D. `aws configure list-profiles`

**Q4.** Uma aplicação Lambda abre muitas conexões com um Amazon Aurora e o banco recusa novas conexões nos picos. Qual é a solução com a MENOR mudança de código?
- [ ] A. Aumentar a concorrência da Lambda.
- [ ] B. Abrir uma nova conexão a cada consulta.
- [ ] C. Usar o Amazon RDS Proxy.
- [ ] D. Migrar os dados para o S3.

**Q5.** Uma aplicação precisa criptografar arquivos de 500 MB no cliente usando uma chave do AWS KMS. Qual é a abordagem correta?
- [ ] A. Enviar o arquivo inteiro para a operação `Encrypt`.
- [ ] B. Chamar `GenerateDataKey`, cifrar o arquivo localmente com a chave em texto claro, descartá-la e guardar a cópia cifrada da chave com o arquivo.
- [ ] C. Guardar a data key em texto claro junto do arquivo.
- [ ] D. Dividir o arquivo em blocos de 4 KB, chamar `Encrypt` para cada bloco em paralelo e concatenar os textos cifrados, guardando a ordem dos blocos junto do arquivo.

**Q6.** Uma distribuição CloudFront encaminha todos os headers e cookies à origem e tem taxa de acerto muito baixa. As respostas dependem apenas do parâmetro `lang`. O que fazer?
- [ ] A. Incluir na *cache key* somente o parâmetro `lang`.
- [ ] B. Invalidar o cache a cada minuto.
- [ ] C. Incluir também o header `User-Agent` na chave.
- [ ] D. Definir o TTL como zero.

**Q7.** Um desenvolvedor vai atualizar uma stack do CloudFormation de produção e precisa saber antes se algum recurso será substituído. O que fazer?
- [ ] A. Validar o template atualizado com `validate-template`, que lista os recursos que serão substituídos.
- [ ] B. Executar a detecção de *drift*.
- [ ] C. Criar um *change set* e revisar as mudanças antes de executá-lo.
- [ ] D. Executar a atualização com rollback automático habilitado e acompanhar os eventos de cada recurso.

**Q8.** Uma função Lambda é invocada quando objetos são criados em um bucket e grava a versão processada **no mesmo bucket**. A conta passou a registrar milhões de invocações. Qual é a correção?
- [ ] A. Gravar a saída em outro bucket, ou restringir o gatilho a um prefixo que a saída não use.
- [ ] B. Aumentar o timeout.
- [ ] C. Habilitar o versionamento no bucket, para que a saída seja gravada como nova versão do mesmo objeto sem gerar um novo evento.
- [ ] D. Aumentar a concorrência reservada.

**Q9.** Uma API REST precisa rejeitar requisições sem o campo obrigatório `email` no corpo, antes de invocar o backend, com a MENOR quantidade de código. O que fazer?
- [ ] A. Usar um Lambda authorizer que inspecione o corpo da requisição e negue o acesso quando o campo `email` estiver ausente.
- [ ] B. Criar um *model* em JSON Schema e habilitar a validação de requisição no método.
- [ ] C. Criar uma regra de cache no stage usando o campo `email` como parte obrigatória da chave de cache.
- [ ] D. Validar o campo no início da função Lambda e retornar 400 antes de executar a lógica de negócio.

**Q10.** Uma aplicação de chat usa o Amazon Bedrock e os usuários reclamam de esperar muito até ver qualquer texto. Qual mudança melhora a latência percebida?
- [ ] A. Enviar a mesma requisição em paralelo para dois modelos e exibir a resposta que terminar primeiro.
- [ ] B. Armazenar o prompt no S3 antes da chamada, para o modelo ler o texto mais depressa.
- [ ] C. Usar uma API de resposta em streaming, como `ConverseStream`.
- [ ] D. Aumentar o timeout do cliente e exibir um indicador de carregamento até o fim.

**Q11.** Um serviço chama uma API externa que fica instável por alguns minutos. O desenvolvedor quer evitar que as chamadas repetidas esgotem recursos e piorem a instabilidade. Qual padrão deve aplicar?
- [ ] A. Chamar a API externa em paralelo várias vezes, com conexões separadas, usar a primeira resposta bem-sucedida e descartar as demais.
- [ ] B. Aumentar o timeout das chamadas para o máximo possível, aguardando o serviço externo voltar a responder.
- [ ] C. *Circuit breaker*, combinado com retries limitados com backoff e jitter.
- [ ] D. Fazer retry imediato e sem limite de tentativas, até que a API externa volte a responder com sucesso.

**Q12.** Um desenvolvedor precisa que a função Lambda de produção continue apontando para uma versão estável enquanto a equipe publica novas versões, sem alterar a configuração dos chamadores. O que deve usar?
- [ ] A. Uma variável de ambiente com o número da versão.
- [ ] B. O ARN não qualificado da função.
- [ ] C. Um alias `prod` apontando para uma versão publicada, invocado pelos chamadores.
- [ ] D. O ARN de uma versão específica configurado em cada chamador, atualizado por um script da equipe a cada nova publicação.

**Q13.** Uma função Lambda em uma subnet privada de uma VPC passou a dar timeout ao chamar uma API pública. Antes de ser colocada na VPC, funcionava. Qual é a causa MAIS provável?
- [ ] A. Falta um gateway endpoint do S3 nas route tables das subnets privadas da função.
- [ ] B. A função precisa estar associada a uma subnet pública para receber um IP público pelo Internet Gateway.
- [ ] C. A execution role da função não tem uma permissão que autorize tráfego HTTPS de saída.
- [ ] D. Não há rota de saída para a internet por um NAT gateway.

**Q14.** Uma tabela DynamoDB provisionada recebe 60 leituras **fortemente consistentes** por segundo de itens com 7 KB. Quantas RCUs são necessárias?
- [ ] A. 60
- [ ] B. 105
- [ ] C. 240
- [ ] D. 120

**Q15.** Um desenvolvedor usa um assistente de IA para gerar o código de uma função que processa entrada de usuários. Antes do merge, qual prática é a MAIS adequada?
- [ ] A. Desabilitar o scanning para o código gerado, evitando falsos positivos.
- [ ] B. Aceitar o código se ele compilar.
- [ ] C. Revisar o código, executar testes e análise de segurança no pipeline, como em qualquer outro código.
- [ ] D. Pedir ao próprio assistente que revise o código, gere os testes e confirme que não há vulnerabilidades e, se todos passarem, fazer o merge sem revisão humana.

**Q16.** Um catálogo de produtos tem leituras muito intensas no DynamoDB e a equipe precisa de latência de microssegundos, com a MENOR mudança no código. Qual solução usar?
- [ ] A. Leituras fortemente consistentes.
- [ ] B. Um GSI adicional.
- [ ] C. ElastiCache com lazy loading implementado na aplicação.
- [ ] D. DynamoDB Accelerator (DAX).

**Q17.** Uma política IAM do usuário permite `s3:*` em um bucket. A bucket policy contém um `Deny` para `s3:DeleteObject` aplicado a todos os principals. O que acontece quando o usuário tenta excluir um objeto?
- [ ] A. A exclusão é permitida, porque a política de identidade do usuário é avaliada primeiro e o allow encerra a avaliação antes da bucket policy.
- [ ] B. A ação é negada, porque um deny explícito prevalece sobre qualquer allow.
- [ ] C. O resultado depende de qual das duas políticas foi criada ou alterada por último pelo administrador.
- [ ] D. A ação é permitida, porque `s3:*` é mais abrangente.

**Q18.** Um bucket teve a política alterada durante a noite. A equipe precisa descobrir quem fez a mudança. Onde procurar?
- [ ] A. Logs da aplicação.
- [ ] B. Nas métricas de requisições e nos logs de métricas do CloudWatch para o bucket.
- [ ] C. Traces do AWS X-Ray.
- [ ] D. AWS CloudTrail, no evento `PutBucketPolicy`.

**Q19.** Um agente de IA pode consultar pedidos e emitir reembolsos por meio de ferramentas. Selecione DUAS medidas que reduzem o risco de uma *prompt injection* causar um reembolso indevido.
- [ ] A. Verificar a autorização do usuário na própria ferramenta, com permissões mínimas.
- [ ] B. Aumentar a temperatura do modelo.
- [ ] C. Dar ao agente uma role administrativa para evitar erros de permissão.
- [ ] D. Registrar no prompt a senha de administrador.
- [ ] E. Exigir aprovação humana para reembolsos.

**Q20.** Uma aplicação usa o AWS SDK para ler todos os objetos de um bucket com 25.000 objetos com `ListObjectsV2`, mas só processa 1.000. Qual é a causa e a correção?
- [ ] A. A role precisa de `s3:ListAllMyBuckets` para receber a lista completa de objetos em uma única chamada.
- [ ] B. O bucket precisa de versionamento.
- [ ] C. É preciso habilitar o S3 Transfer Acceleration para que a API retorne mais objetos em cada resposta.
- [ ] D. A resposta é paginada; usar o paginador do SDK ou o token de continuação.

**Q21.** Uma equipe armazena 40 parâmetros de configuração, alguns sensíveis, sem necessidade de rotação, e quer o MENOR custo. Qual solução atende?
- [ ] A. Parameter Store com parâmetros *standard*, usando `SecureString` para os sensíveis.
- [ ] B. Gravar tudo no código-fonte.
- [ ] C. Uma tabela DynamoDB em texto claro.
- [ ] D. Um segredo separado no Secrets Manager para cada um dos 40 parâmetros, com a rotação desabilitada em todos eles.

**Q22.** Uma equipe quer executar uma lógica sempre que uma instância EC2 mudar para o estado `stopped`, sem fazer *polling*. Qual solução tem o MENOR esforço?
- [ ] A. Um *metric filter* nos logs da aplicação.
- [ ] B. Regra do EventBridge no barramento padrão para a mudança de estado do EC2, com a Lambda como alvo.
- [ ] C. Notificações de eventos do S3.
- [ ] D. Uma regra agendada do EventBridge que invoca a cada minuto uma Lambda, que chama `DescribeInstances` e compara com o estado anterior.

**Q23.** Os logs de uma aplicação exibem, por engano, números de documentos de clientes. Qual é a abordagem MAIS adequada?
- [ ] A. Converter os valores para Base64.
- [ ] B. Mascarar ou omitir os dados no código antes de registrar e aplicar uma política de proteção de dados no CloudWatch Logs.
- [ ] C. Manter o registro como está e restringir o acesso ao log group por IAM, aumentando a retenção para fins de auditoria.
- [ ] D. Enviar os logs para um bucket público de auditoria.

**Q24.** Ao excluir uma stack do CloudFormation, um bucket com dados de auditoria deve ser preservado. O que configurar no recurso?
- [ ] A. `DeletionPolicy: Delete`
- [ ] B. `DependsOn` apontando para outro bucket.
- [ ] C. Um `Output` com o nome do bucket.
- [ ] D. `DeletionPolicy: Retain`

**Q25.** Um desenvolvedor usa um assistente de IA da AWS (por exemplo, o Kiro) para gerar testes unitários de uma função que calcula descontos. Todos os testes gerados passam. Qual é o próximo passo MAIS adequado?
- [ ] A. Revisar as asserções com base nos requisitos, incluir casos de borda e de erro que faltem e só então adotar os testes no pipeline.
- [ ] B. Pedir ao assistente que ajuste as asserções até a cobertura de linhas chegar a 100% e usar esse número como critério de aceite.
- [ ] C. Fazer o merge, pois testes que passam comprovam que as regras de desconto estão implementadas corretamente.
- [ ] D. Executar os testes gerados diretamente contra os recursos de produção, para validar o cálculo com dados reais.

**Q26.** Uma função Lambda recebe 200 invocações por segundo e cada uma dura 500 ms em média. Qual é a concorrência aproximada necessária?
- [ ] A. 200
- [ ] B. 400
- [ ] C. 100
- [ ] D. 1.000

**Q27.** Uma aplicação precisa armazenar a senha de um banco RDS com rotação automática e a MENOR quantidade de código próprio. Qual serviço usar?
- [ ] A. Parameter Store `SecureString`.
- [ ] B. Um objeto criptografado no S3.
- [ ] C. Variáveis de ambiente criptografadas da Lambda.
- [ ] D. AWS Secrets Manager.

**Q28.** Um desenvolvedor quer descobrir qual chamada downstream causa a maior latência em uma requisição que passa por API Gateway, Lambda e DynamoDB. Selecione DUAS ações.
- [ ] A. Instrumentar o AWS SDK para registrar as chamadas ao DynamoDB como subsegmentos.
- [ ] B. Habilitar o tracing ativo do AWS X-Ray no API Gateway e na Lambda.
- [ ] C. Habilitar o versionamento da função.
- [ ] D. Consultar o histórico de eventos do CloudTrail.
- [ ] E. Aumentar a retenção dos logs.

**Q29.** Um pipeline implanta em produção automaticamente. A empresa passou a exigir que uma pessoa autorize a promoção depois dos testes em homologação. Qual é a solução com o MENOR esforço?
- [ ] A. Desabilitar a transição para o estágio de produção e pedir que uma pessoa a reabilite manualmente a cada execução aprovada nos testes.
- [ ] B. Criar um segundo repositório para produção.
- [ ] C. Adicionar uma ação de aprovação manual no CodePipeline antes do estágio de produção.
- [ ] D. Uma Lambda que dorme até alguém responder.

**Q30.** Um desenvolvedor define a infraestrutura com AWS CDK e implanta pela primeira vez em uma conta e região. O deploy falha porque faltam recursos de apoio do CDK. Qual comando resolve?
- [ ] A. `cdk destroy`
- [ ] B. `cdk bootstrap`
- [ ] C. `cdk synth`
- [ ] D. `cdk diff`

**Q31.** Uma equipe implanta uma função Lambda com SAM e quer enviar 10% do tráfego à nova versão, aguardar alguns minutos e depois enviar o restante, com rollback automático se os erros aumentarem. Selecione DUAS configurações.
- [ ] A. Invocar sempre `$LATEST`.
- [ ] B. `AutoPublishAlias` com `DeploymentPreference` do tipo canary.
- [ ] C. `DeploymentPreference` do tipo `AllAtOnce`.
- [ ] D. Definir *reserved concurrency* igual a zero.
- [ ] E. Alarmes do CloudWatch listados em `DeploymentPreference`.

**Q32.** Uma empresa exige que todo objeto enviado a um bucket seja criptografado com uma chave KMS específica gerenciada pelo cliente, com auditoria de uso da chave. Qual configuração padrão usar no bucket?
- [ ] A. Versionamento do bucket.
- [ ] B. Criptografia padrão SSE-KMS com a chave do cliente.
- [ ] C. SSE-S3.
- [ ] D. Somente HTTPS no upload.

**Q33.** Um aplicativo móvel precisa permitir cadastro e login de usuários com e-mail e senha e, depois do login, enviar fotos diretamente ao S3 com credenciais temporárias. Qual combinação atende?
- [ ] A. Criar um usuário IAM para cada cadastro no aplicativo e entregar ao dispositivo as access keys correspondentes depois que a pessoa informar e-mail e senha.
- [ ] B. Cognito User Pool para autenticação e Cognito Identity Pool para obter credenciais AWS temporárias.
- [ ] C. Uma única access key embutida no app.
- [ ] D. Somente um Cognito User Pool.

**Q34.** Uma aplicação precisa publicar métricas de negócio a partir de uma função Lambda com alto volume, sem fazer uma chamada de API de métricas a cada invocação. O que usar?
- [ ] A. CloudWatch Embedded Metric Format (EMF) nos logs.
- [ ] B. AWS CloudTrail.
- [ ] C. AWS Config.
- [ ] D. `PutMetricData` de forma síncrona em cada invocação.

**Q35.** Uma API REST do API Gateway usa integração Lambda proxy. A função executa sem erros, mas retorna um objeto simples como `{"id": 10}`, e os clientes recebem 502. Qual é a correção?
- [ ] A. Retornar um objeto com `statusCode` e `body` do tipo string.
- [ ] B. Aumentar o timeout de integração para que o API Gateway consiga converter o objeto retornado.
- [ ] C. Aumentar o limite de *throttling* e o timeout da integração, para que a resposta não seja descartada.
- [ ] D. Habilitar o cache do stage.

**Q36.** Um `buildspec.yml` precisa baixar dependências, executar testes e gerar o pacote. Os testes devem rodar na fase destinada à compilação, e o pacote precisa ficar disponível para o próximo estágio do CodePipeline. Qual seção define os arquivos entregues?
- [ ] A. `phases.install`
- [ ] B. `artifacts`
- [ ] C. `cache`
- [ ] D. `env`

**Q37.** Um desenvolvedor executa a aplicação em uma tarefa do Amazon ECS no Fargate. O código precisa acessar o DynamoDB com o AWS SDK. Qual é a forma MAIS segura de fornecer credenciais?
- [ ] A. Associar uma *task role* à definição da tarefa e usar a cadeia padrão de credenciais do SDK.
- [ ] B. Usar a *task execution role* para as chamadas do código, concedendo a ela acesso de leitura e escrita à tabela.
- [ ] C. Incluir um arquivo de credenciais na imagem.
- [ ] D. Guardar as access keys no Secrets Manager e injetá-las como variáveis de ambiente por meio da task definition, rotacionando-as manualmente.

**Q38.** Uma função Lambda transforma imagens e está limitada por CPU. Ela usa 256 MB de memória, mas o consumo máximo observado é de 120 MB. A equipe precisa reduzir a duração. O que o desenvolvedor deve fazer?
- [ ] A. Aumentar a memória configurada da função.
- [ ] B. Configurar um número maior de vCPUs na função.
- [ ] C. Aumentar o timeout da função.
- [ ] D. Aumentar o armazenamento efêmero em `/tmp`.

**Q39.** Um desenvolvedor quer escolher a configuração de memória que oferece o melhor equilíbrio entre custo e duração de uma função Lambda, com base em medições. O que usar?
- [ ] A. Escolher sempre a menor memória.
- [ ] B. AWS Lambda Power Tuning.
- [ ] C. Aumentar o timeout até o custo cair.
- [ ] D. Escolher sempre a maior memória.

**Q40.** Uma empresa processa pagamentos com uma função Lambda acionada por uma fila SQS Standard. Em raras ocasiões a mesma mensagem é entregue duas vezes e o cliente é cobrado em duplicidade. Qual solução torna o processamento seguro contra duplicidade?
- [ ] A. Habilitar *long polling* na fila.
- [ ] B. Aumentar o período de retenção da fila para 14 dias.
- [ ] C. Configurar uma *dead-letter queue* com `maxReceiveCount` igual a 1, para que qualquer segunda entrega da mensagem seja desviada antes de chegar à função de pagamentos.
- [ ] D. Tornar a função idempotente, registrando o ID do pagamento no DynamoDB com uma escrita condicional antes de cobrar.

**Q41.** Documentos no S3 são acessados com frequência nos primeiros 30 dias, raramente depois, e precisam ser guardados por 7 anos. Após 1 ano, uma recuperação em até 12 horas é aceitável. Qual solução é a MAIS econômica com o MENOR esforço?
- [ ] A. Regra de lifecycle: Standard-IA após 30 dias, Glacier Deep Archive após 365 dias e expiração após 7 anos.
- [ ] B. Manter tudo em S3 Standard.
- [ ] C. Uma função Lambda agendada diariamente que verifica a idade de cada objeto, copia para um bucket da classe adequada e apaga o original depois de 7 anos.
- [ ] D. Enviar tudo para Glacier Deep Archive no upload.

**Q42.** Uma API síncrona em Lambda sofre com latência de inicialização em um pico previsível, todos os dias às 9h, e precisa de resposta consistente. Qual solução é a MAIS adequada?
- [ ] A. Aumentar o timeout.
- [ ] B. Colocar a função atrás de uma fila SQS.
- [ ] C. Configurar *reserved concurrency* igual ao volume do pico, para manter esse número de ambientes inicializados.
- [ ] D. Provisioned concurrency em um alias, agendada com Application Auto Scaling antes do pico.

**Q43.** Um e-commerce publica um evento `OrderPlaced`. Três serviços independentes (faturamento, estoque e e-mail) devem receber cada evento, e nenhum pode perdê-lo caso fique indisponível por algumas horas. Qual arquitetura atende?
- [ ] A. Tópico SNS com três assinaturas HTTP apontando direto para os serviços.
- [ ] B. Uma única fila SQS lida pelos três serviços.
- [ ] C. O serviço de pedidos chamar os três de forma síncrona, com retries e backoff em cada chamada.
- [ ] D. Tópico SNS com uma fila SQS assinante para cada serviço.

**Q44.** Uma aplicação na conta A precisa ler itens de uma tabela DynamoDB na conta B, sem chaves de longo prazo. Selecione DUAS ações.
- [ ] A. Na conta A, permitir que a role da aplicação chame `sts:AssumeRole` na role da conta B.
- [ ] B. Tornar a tabela pública.
- [ ] C. Na conta B, criar uma role com permissão de leitura na tabela e trust policy que confie na role da aplicação.
- [ ] D. Criar um usuário IAM na conta B e armazenar a chave na aplicação.
- [ ] E. Criar um VPC peering entre as contas.

**Q45.** Uma equipe quer ser avisada somente quando a taxa de erros **e** a latência de uma API estiverem altas ao mesmo tempo, para reduzir ruído. O que criar?
- [ ] A. Um *composite alarm* que combine os dois alarmes com `AND` e notifique via SNS.
- [ ] B. Dois alarmes independentes, um para erros e outro para latência, cada um publicando no mesmo tópico SNS quando entrar em alarme.
- [ ] C. Um dashboard com os dois gráficos.
- [ ] D. Um *metric filter* no CloudTrail.

**Q46.** Um pipeline de dados precisa entregar eventos de cliques no Amazon S3 em quase tempo real, convertidos para Parquet, sem gerenciar consumidores nem capacidade. Qual serviço é o MAIS adequado?
- [ ] A. Amazon SNS com assinatura direta no S3.
- [ ] B. Amazon SQS com Lambda gravando um objeto por mensagem.
- [ ] C. Kinesis Data Streams com consumidores em EC2 que gravam no S3.
- [ ] D. Amazon Data Firehose com conversão de formato.

**Q47.** Uma função Lambda depende de bibliotecas nativas e de um modelo que somam 3 GB descompactados. Qual formato de implantação atende?
- [ ] A. Cinco Lambda layers.
- [ ] B. Variáveis de ambiente com o conteúdo.
- [ ] C. Arquivo `.zip` enviado pelo console.
- [ ] D. Imagem de contêiner armazenada no Amazon ECR.

**Q48.** Consumidores de uma fila SQS fazem muitas chamadas `ReceiveMessage` que retornam vazias, aumentando o custo. O que fazer?
- [ ] A. Reduzir o *visibility timeout* para zero, para que cada chamada encontre mensagens disponíveis na fila.
- [ ] B. Habilitar *long polling* com `WaitTimeSeconds` de até 20 segundos.
- [ ] C. Trocar para fila FIFO.
- [ ] D. Reduzir a retenção das mensagens para 1 minuto, para que a fila acumule menos itens.

**Q49.** Uma função Lambda consome um DynamoDB Stream. Um único registro malformado causa erro e bloqueia o processamento do shard até o registro expirar. Selecione DUAS configurações do *event source mapping* que reduzem o impacto desse registro.
- [ ] A. Aumentar o tamanho do lote.
- [ ] B. Configurar *visibility timeout* no stream.
- [ ] C. Reduzir a memória da função.
- [ ] D. Habilitar `BisectBatchOnFunctionError`.
- [ ] E. Definir limite de tentativas ou idade máxima do registro, com destino *on-failure*.

**Q50.** Uma equipe quer ativar um recurso novo gradualmente por *feature flag*, sem reimplantar o código, e reverter automaticamente se um alarme disparar. Qual serviço usar?
- [ ] A. Variáveis de ambiente da Lambda.
- [ ] B. AWS AppConfig.
- [ ] C. AWS CodeArtifact.
- [ ] D. Parameter Store sozinho.

**Q51.** Uma API usa tokens emitidos por um provedor próprio, com um formato proprietário que exige consultar um banco para validar. Qual mecanismo de autorização do API Gateway usar?
- [ ] A. Autorização IAM.
- [ ] B. API keys com *usage plan*.
- [ ] C. Cognito User Pool authorizer.
- [ ] D. Lambda authorizer.

**Q52.** Uma API do API Gateway usa um Cognito User Pool authorizer. A equipe quer que apenas tokens com um determinado *scope* acessem um método. Qual é a solução com o MENOR código?
- [ ] A. Ler o token em cada função Lambda de backend, validar o claim `scope` com uma biblioteca de JWT e retornar 403 quando faltar.
- [ ] B. Configurar o *OAuth scope* exigido no método e enviar o access token na requisição.
- [ ] C. Habilitar CORS no método.
- [ ] D. Exigir uma API key no método.

**Q53.** Uma empresa precisa que o material de uma chave KMS simétrica gerenciada pelo cliente seja trocado periodicamente, sem alterar o ID da chave e sem recriptografar os dados existentes. O que fazer?
- [ ] A. Excluir a chave e recriá-la periodicamente usando o mesmo alias.
- [ ] B. Habilitar a rotação automática de chave no KMS.
- [ ] C. Criar uma chave nova todo ano e atualizar a aplicação.
- [ ] D. Rotacionar as access keys dos usuários.

**Q54.** Uma equipe pede a um assistente de IA da AWS que sugira como reduzir o custo e a duração de uma função Lambda. O assistente recomenda reduzir a memória pela metade. Como o desenvolvedor deve proceder?
- [ ] A. Aplicar a mudança em produção, pois menos memória sempre reduz o custo por invocação.
- [ ] B. Fornecer métricas e traces como contexto e comparar custo e duração das configurações em testes antes de adotar a sugestão.
- [ ] C. Pedir ao assistente uma segunda resposta e aplicar a recomendação se ela for igual à primeira.
- [ ] D. Descartar a sugestão, pois ferramentas de IA não devem ser usadas para analisar o desempenho de aplicações.

**Q55.** Um jogo grava pontuações em uma tabela DynamoDB com chave de partição `playerId`. É preciso exibir o ranking das maiores pontuações **por jogo** (`gameId`) com consultas eficientes. O que o desenvolvedor deve criar?
- [ ] A. Um GSI com `gameId` como chave de partição e `score` como chave de ordenação, consultado em ordem decrescente.
- [ ] B. Uma `Query` pela chave `playerId` com `FilterExpression` por `gameId`, repetida para cada jogador e ordenada por `score` no código da aplicação.
- [ ] C. Um LSI com `gameId` como chave de partição.
- [ ] D. Um `Scan` da tabela com ordenação na aplicação.

**Q56.** Um serviço no Elastic Beanstalk precisa de uma implantação que mantenha a capacidade total durante todo o processo, com o MENOR custo adicional possível e sem criar um ambiente novo. Qual política usar?
- [ ] A. *Rolling with additional batch*
- [ ] B. *All at once*
- [ ] C. *Immutable*
- [ ] D. *Rolling*

**Q57.** Um assistente baseado em modelo de linguagem responde a clientes. A empresa quer bloquear conselhos sobre investimentos e mascarar dados pessoais nas respostas. Qual recurso usar?
- [ ] A. Amazon Bedrock Guardrails com *denied topics* e filtros de informações sensíveis.
- [ ] B. Instruções detalhadas no prompt de sistema, proibindo conselhos de investimento e a repetição de dados pessoais.
- [ ] C. Amazon Inspector.
- [ ] D. AWS WAF com regra de limite de taxa.

**Q58.** Um desenvolvedor quer testar localmente uma função Lambda acionada por S3, usando um evento de exemplo, antes de implantar. Selecione DOIS comandos do AWS SAM CLI.
- [ ] A. `sam publish`
- [ ] B. `sam local invoke`
- [ ] C. `sam delete`
- [ ] D. `sam local generate-event`
- [ ] E. `sam deploy`

**Q59.** Um serviço ECS no Fargate precisa de implantação blue/green, com teste da nova versão antes de receber o tráfego de produção. O que usar?
- [ ] A. Publicar a nova imagem com a mesma tag `latest` e forçar um novo deployment com *rolling update*, acompanhando os health checks.
- [ ] B. Parar todas as tarefas em execução, iniciar as novas e validar a versão antes de reabrir o tráfego.
- [ ] C. CodeDeploy blue/green com dois *target groups* e um *test listener* no load balancer.
- [ ] D. Executar uma implantação in-place com CodeDeploy nas tarefas, validando cada uma depois de atualizada.

**Q60.** Uma distribuição CloudFront usará um domínio próprio com HTTPS e certificado público do ACM, renovado automaticamente. Em qual região o certificado deve ser solicitado?
- [ ] A. US East (N. Virginia), `us-east-1`.
- [ ] B. Na região mais próxima dos usuários.
- [ ] C. Em qualquer região habilitada.
- [ ] D. Na mesma região do bucket que serve de origem.

**Q61.** Em uma implantação in-place com CodeDeploy em EC2, a equipe precisa executar um script que verifica se a aplicação está saudável depois de iniciada. Em qual hook do `appspec.yml` o script deve ficar?
- [ ] A. `BeforeInstall`
- [ ] B. `AfterInstall`
- [ ] C. `ValidateService`
- [ ] D. `ApplicationStop`

**Q62.** Uma equipe quer usar o mesmo template do CloudFormation em desenvolvimento e produção, alterando o tamanho de recursos conforme o ambiente. Qual abordagem é a MAIS adequada?
- [ ] A. Editar manualmente no console o tamanho dos recursos depois de cada deploy.
- [ ] B. Usar apenas a seção `Outputs`.
- [ ] C. Manter cópias separadas do template para cada ambiente.
- [ ] D. Usar `Parameters` combinados com `Mappings` ou `Conditions`.

**Q63.** Em um cluster Amazon EKS, um contêiner demora para carregar dados na inicialização e não deve receber tráfego até estar pronto, sem ser reiniciado por isso. O que configurar?
- [ ] A. Um limite menor de memória.
- [ ] B. Mais réplicas sem nenhuma probe.
- [ ] C. Uma *readiness probe*.
- [ ] D. Uma *liveness probe* agressiva.

**Q64.** Uma aplicação precisa debitar uma conta e creditar outra em itens diferentes do DynamoDB, e as duas operações devem ter sucesso ou falhar juntas. Qual operação usar?
- [ ] A. Duas chamadas `UpdateItem` em sequência.
- [ ] B. `BatchWriteItem`
- [ ] C. `TransactWriteItems`
- [ ] D. `PutItem` com leitura fortemente consistente depois.

**Q65.** Os logs de uma aplicação são JSON e têm os campos `level` e `service`. O desenvolvedor quer contar erros por serviço na última hora, de forma interativa. Qual ferramenta usar?
- [ ] A. AWS X-Ray sampling rules.
- [ ] B. Um alarme em `CPUUtilization`.
- [ ] C. CloudWatch Logs Insights com `filter level = "ERROR" | stats count(*) by service`.
- [ ] D. Exportar o log group para o S3 e processar os arquivos com um script local que filtra por `level` e agrupa por `service`.

---
---

# ✅ GABARITO — Simulado 4

| Q | Resp. | Skill | Explicação |
|---|---|---|---|
| 1 | **C** | 2.1.4 | Autorizam vários arquivos mantendo as URLs originais.<br>**A** (errada): Não protege conteúdo servido pelo CloudFront.<br>**B** (errada): Muda as URLs e contorna a distribuição.<br>**D** (errada): Não há controle de acesso. |
| 2 | **A** | 2.3.1 | Restringe a ação e o recurso.<br>**B** (errada): Libera muito mais que o necessário.<br>**C** (errada): Não impede outras chamadas com as mesmas permissões.<br>**D** (errada): Privilégio excessivo e credencial de longo prazo. |
| 3 | **C** | 2.1.5 | Retorna a conta, o ARN e o ID do principal das credenciais em uso.<br>**A** (errada): Lista usuários, não identifica o chamador atual.<br>**B** (errada): Descreve trilhas, não as credenciais.<br>**D** (errada): Mostra perfis configurados, não a identidade efetiva. |
| 4 | **C** | 4.3.1 | Faz *pooling* e compartilha conexões.<br>**A** (errada): Cria ainda mais conexões.<br>**B** (errada): Piora o problema.<br>**D** (errada): É uma reescrita que não preserva o modelo relacional. |
| 5 | **B** | 2.2.4 | É o padrão de *envelope encryption*.<br>**A** (errada): `Encrypt` aceita no máximo 4 KB.<br>**C** (errada): Anula a proteção.<br>**D** (errada): Gera um número enorme de chamadas, com custo e risco de *throttling*. |
| 6 | **A** | 4.3.4 | Menos variações na chave aumentam a taxa de acerto.<br>**B** (errada): Reduz ainda mais o aproveitamento.<br>**C** (errada): Multiplica as variações.<br>**D** (errada): Impede o reaproveitamento do cache. |
| 7 | **C** | 3.3.3 | Mostra o que será adicionado, modificado, removido e se haverá substituição.<br>**A** (errada): Verifica a sintaxe, não o efeito nos recursos.<br>**B** (errada): Compara o estado real com o template atual, não prevê a atualização.<br>**D** (errada): A mudança já estaria em andamento. |
| 8 | **A** | 1.2.4 | Elimina a invocação recursiva.<br>**B** (errada): Não interrompe a recursão.<br>**C** (errada): Cada gravação continuaria disparando o evento.<br>**D** (errada): Permitiria que o loop crescesse mais. |
| 9 | **B** | 1.1.4 | O API Gateway devolve 400 sem invocar a integração.<br>**A** (errada): Authorizers decidem acesso e não recebem o corpo da requisição.<br>**C** (errada): Funciona, mas exige código e invoca o backend.<br>**D** (errada): Cache não valida entrada. |
| 10 | **C** | 1.1.10 | Os trechos são exibidos à medida que são gerados.<br>**A** (errada): Dobra o custo e não antecipa a exibição incremental.<br>**B** (errada): Adiciona uma etapa.<br>**D** (errada): Os usuários continuariam esperando a resposta completa. |
| 11 | **C** | 1.1.2 | O circuito aberto interrompe temporariamente as chamadas que provavelmente falhariam.<br>**A** (errada): Multiplica a carga.<br>**B** (errada): Prende recursos por mais tempo.<br>**D** (errada): Amplifica a carga no serviço instável. |
| 12 | **C** | 1.2.2 | O ARN do alias é estável; para promover basta repontar o alias.<br>**A** (errada): Não controla qual versão o chamador invoca.<br>**B** (errada): Executa `$LATEST`, que muda a cada alteração de código.<br>**D** (errada): É estável, mas obriga a alterar todos os chamadores a cada release. |
| 13 | **D** | 4.1.1 | A função na VPC não ganha acesso à internet sozinha.<br>**A** (errada): Serve apenas ao S3 e não à API pública.<br>**B** (errada): Colocar a função em subnet pública não lhe dá IP público.<br>**C** (errada): IAM não controla conexões a APIs públicas de terceiros. |
| 14 | **D** | 1.3.4 | 7 KB arredonda para 2 blocos de 4 KB, ou 2 RCUs por leitura forte; 2 × 60 = 120.<br>**A** (errada): Seria o valor com consistência eventual.<br>**B** (errada): Divide 7 por 4 sem arredondar cada item para cima.<br>**C** (errada): Seria o valor para leituras transacionais. |
| 15 | **C** | 1.1.9 | Código gerado precisa passar pelos mesmos controles de qualidade.<br>**A** (errada): Remove justamente uma proteção necessária.<br>**B** (errada): Compilar não prova correção nem segurança.<br>**D** (errada): A autoavaliação não substitui testes e revisão. |
| 16 | **D** | 1.3.3 | Cache em memória compatível com a API do DynamoDB.<br>**A** (errada): Custam mais e não reduzem a latência a microssegundos.<br>**B** (errada): Muda o padrão de acesso, não leva a latência a microssegundos.<br>**C** (errada): Funciona, mas exige reescrever a lógica de acesso. |
| 17 | **B** | 2.1.6 | É a regra central da avaliação de políticas.<br>**A** (errada): Não existe essa prioridade sobre um deny.<br>**C** (errada): A ordem não é considerada.<br>**D** (errada): A abrangência não supera um deny. |
| 18 | **D** | 4.1.2 | Registra a identidade, o horário e a origem da chamada.<br>**A** (errada): A mudança pode ter ocorrido fora dela.<br>**B** (errada): Mostram números, não o autor.<br>**C** (errada): Rastreiam requisições de aplicações. |
| 19 | **A, E** | 2.3.4 | Coloca um controle antes de uma ação sensível. A decisão de acesso não depende do texto gerado pelo modelo.<br>**B** (errada): Não é um controle de segurança.<br>**C** (errada): Amplia o dano possível.<br>**D** (errada): Expõe a credencial ao modelo. |
| 20 | **D** | 1.1.5 | Cada chamada devolve no máximo 1.000 chaves.<br>**A** (errada): Essa ação lista buckets, não objetos.<br>**B** (errada): Versionamento não afeta o limite por página.<br>**C** (errada): Só acelera transferências. |
| 21 | **A** | 2.2.7 | Parâmetros standard não têm custo adicional de armazenamento e suportam criptografia com KMS.<br>**B** (errada): Expõe dados sensíveis.<br>**C** (errada): Não protege os valores sensíveis por si só.<br>**D** (errada): Há cobrança por segredo. |
| 22 | **B** | 1.1.8 | O EC2 já publica esses eventos no barramento padrão.<br>**A** (errada): Não observa o ciclo de vida da instância.<br>**C** (errada): Não têm relação com o estado do EC2.<br>**D** (errada): É *polling*. |
| 23 | **B** | 2.2.6 | Evita a exposição na origem e adiciona uma camada de mascaramento.<br>**A** (errada): Codificação é reversível e não protege.<br>**C** (errada): Mantém o dado exposto por mais tempo.<br>**D** (errada): Aumenta a exposição. |
| 24 | **D** | 3.3.3 | O recurso permanece após a exclusão da stack.<br>**A** (errada): Solicita justamente a exclusão.<br>**B** (errada): Só define ordem de criação.<br>**C** (errada): Não altera o ciclo de vida. |
| 25 | **A** | 3.2.5 | Testes gerados podem apenas confirmar o comportamento atual, inclusive um defeito; as asserções precisam refletir o requisito.<br>**B** (errada): Cobertura alta não garante que as regras foram verificadas.<br>**C** (errada): Passar não prova que a asserção está certa.<br>**D** (errada): Teste unitário não deve depender de produção. |
| 26 | **C** | 4.3.1 | Concorrência = 200 requisições/s × 0,5 s.<br>**A** (errada): Ignora a duração.<br>**B** (errada): Divide pela duração em vez de multiplicar.<br>**D** (errada): Não decorre dos dados. |
| 27 | **D** | 2.2.7 | Tem integração de rotação para credenciais do RDS.<br>**A** (errada): Criptografa, mas não tem rotação nativa.<br>**B** (errada): A rotação teria de ser construída.<br>**C** (errada): Não há rotação. |
| 28 | **A, B** | 4.2.4 | Mostra o tempo de cada chamada downstream. Gera traces ponta a ponta.<br>**C** (errada): Não tem relação com rastreamento.<br>**D** (errada): Registra chamadas de API para auditoria, não a latência ponta a ponta.<br>**E** (errada): Não cria correlação nem medições. |
| 29 | **C** | 3.3.7 | É um recurso nativo e pode notificar via SNS.<br>**A** (errada): Frágil e sem registro formal de aprovação.<br>**B** (errada): Complica o fluxo e não é uma aprovação.<br>**D** (errada): Tem limite de duração e exige código. |
| 30 | **B** | 3.3.3 | Provisiona os recursos que o CDK usa para implantar naquele ambiente.<br>**A** (errada): Remove stacks.<br>**C** (errada): Apenas gera o template.<br>**D** (errada): Apenas compara mudanças. |
| 31 | **B, E** | 3.3.4 | Um alarme acionado durante o deploy provoca rollback. O SAM cria a implantação gradual com CodeDeploy.<br>**A** (errada): Não permite deslocamento controlado de tráfego.<br>**C** (errada): Desloca todo o tráfego de uma vez.<br>**D** (errada): Bloqueia todas as invocações. |
| 32 | **B** | 2.2.1 | Aplica a chave escolhida e registra o uso no CloudTrail.<br>**A** (errada): Não criptografa.<br>**C** (errada): Usa chaves gerenciadas pelo S3, sem a chave do cliente.<br>**D** (errada): Protege apenas o trânsito. |
| 33 | **B** | 2.1.1 | O User Pool emite tokens; o Identity Pool os troca por credenciais.<br>**A** (errada): Não escala e distribui chaves de longo prazo.<br>**C** (errada): Pode ser extraída do aplicativo.<br>**D** (errada): Os JWTs não são credenciais AWS para chamar o S3 diretamente. |
| 34 | **A** | 4.2.2 | O CloudWatch extrai as métricas de logs estruturados.<br>**B** (errada): É voltado à auditoria de chamadas de API.<br>**C** (errada): Avalia configurações de recursos.<br>**D** (errada): Acrescenta latência e chamadas. |
| 35 | **A** | 1.1.4 | A integração proxy exige esse formato; qualquer outro gera 502.<br>**B** (errada): Timeout resultaria em 504.<br>**C** (errada): *Throttling* retorna 429.<br>**D** (errada): Não corrige uma resposta malformada. |
| 36 | **B** | 3.3.5 | Declara os arquivos de saída do build.<br>**A** (errada): Executa comandos de instalação, sem declarar a saída.<br>**C** (errada): Guarda arquivos para acelerar builds futuros.<br>**D** (errada): Define variáveis de ambiente. |
| 37 | **A** | 1.1.5 | O SDK obtém automaticamente credenciais temporárias e rotacionadas.<br>**B** (errada): Ela serve ao agente (baixar imagem, enviar logs), não à aplicação.<br>**C** (errada): Qualquer um com a imagem obtém as chaves.<br>**D** (errada): Chaves de longo prazo ficam expostas. |
| 38 | **A** | 1.2.2 | A CPU alocada cresce proporcionalmente à memória, mesmo que a memória extra não seja usada.<br>**B** (errada): A Lambda não tem um ajuste separado de vCPU.<br>**C** (errada): Permite executar por mais tempo, sem acelerar nada.<br>**D** (errada): Dá mais disco, não mais CPU. |
| 39 | **B** | 4.3.2 | Executa a função em várias configurações e compara custo e tempo.<br>**A** (errada): Pode alongar a duração e não ser o mais barato.<br>**C** (errada): O timeout não altera os recursos alocados.<br>**D** (errada): Pode pagar por recursos sem ganho. |
| 40 | **D** | 1.2.3 | A fila Standard é *at-least-once*; a escrita condicional garante que só a primeira execução prossiga.<br>**A** (errada): Reduz respostas vazias, mas não impede reentrega.<br>**B** (errada): A retenção não influencia a quantidade de entregas.<br>**C** (errada): Isola falhas, mas não evita que a mensagem seja entregue duas vezes. |
| 41 | **A** | 1.3.1 | Automatiza as transições e usa a classe mais barata para o acesso previsto.<br>**B** (errada): Custa mais sem necessidade.<br>**C** (errada): Código desnecessário diante do lifecycle nativo.<br>**D** (errada): O acesso frequente nos primeiros 30 dias ficaria inviável. |
| 42 | **D** | 4.3.1 | Mantém ambientes já inicializados no período necessário.<br>**A** (errada): Não reduz a inicialização.<br>**B** (errada): Torna o fluxo assíncrono, o que não atende uma API síncrona.<br>**C** (errada): Reserva capacidade, mas não pré-inicializa ambientes. |
| 43 | **D** | 1.1.1 | *Fan-out* com um buffer durável e independente por consumidor.<br>**A** (errada): Sem fila, uma indisponibilidade longa pode esgotar as tentativas de entrega.<br>**B** (errada): Cada mensagem seria processada por apenas um consumidor.<br>**C** (errada): Acopla fortemente e falha se qualquer um cair. |
| 44 | **A, C** | 2.1.7 | O chamador também precisa da permissão. Define o que pode ser feito e quem pode assumir.<br>**B** (errada): Tabelas não devem ser expostas assim.<br>**D** (errada): Viola o requisito de não usar chaves de longo prazo.<br>**E** (errada): Conectividade de rede não concede permissão IAM. |
| 45 | **A** | 4.2.3 | Só dispara quando ambas as condições estão em alarme.<br>**B** (errada): Cada um notificaria isoladamente.<br>**C** (errada): Não envia alerta.<br>**D** (errada): Não combina erro e latência da API. |
| 46 | **D** | 1.1.6 | Entrega gerenciada, com buffer, conversão para Parquet e escala automática.<br>**A** (errada): SNS não tem o S3 como protocolo de assinatura.<br>**B** (errada): Gera muitos objetos pequenos e exige código de conversão.<br>**C** (errada): Exige gerenciar consumidores. |
| 47 | **D** | 3.3.1 | Imagens podem ter até 10 GB.<br>**A** (errada): O limite de 250 MB inclui as layers.<br>**B** (errada): O limite total é de 4 KB.<br>**C** (errada): O limite descompactado de pacotes zip é de 250 MB. |
| 48 | **B** | 4.3.3 | A chamada aguarda mensagens e reduz respostas vazias.<br>**A** (errada): Provoca processamento duplicado.<br>**C** (errada): Não resolve o *polling* vazio.<br>**D** (errada): Arrisca perder mensagens. |
| 49 | **D, E** | 1.2.3 | O registro deixa de ser repetido indefinidamente e a referência a ele é enviada ao destino. O lote com erro é dividido até isolar o registro problemático.<br>**A** (errada): Mais registros ficariam presos ao mesmo erro.<br>**B** (errada): Streams não têm *visibility timeout*; isso é do SQS.<br>**C** (errada): Não trata o erro. |
| 50 | **B** | 3.1.4 | Oferece estratégias graduais, validação e rollback por alarme.<br>**A** (errada): Mudar exige atualizar a configuração da função e não há rollout gradual nativo.<br>**C** (errada): É um repositório de pacotes.<br>**D** (errada): Armazena valores, sem estratégia de liberação e rollback. |
| 51 | **D** | 2.1.2 | Permite lógica de validação personalizada e retorna uma política de acesso.<br>**A** (errada): Exige requisições assinadas com SigV4.<br>**B** (errada): Servem para identificar clientes e controlar cotas, não para autenticar.<br>**C** (errada): Só valida tokens do Cognito. |
| 52 | **B** | 2.1.2 | O API Gateway compara os scopes do access token com os exigidos no método.<br>**A** (errada): Funciona, mas exige código repetido.<br>**C** (errada): Não controla autorização.<br>**D** (errada): Não avalia scopes do token. |
| 53 | **B** | 2.2.4 | O ID permanece e o material antigo é mantido para descriptografar dados anteriores.<br>**A** (errada): Os dados cifrados com a chave excluída ficam irrecuperáveis.<br>**C** (errada): Muda o ID e exige gerenciamento manual.<br>**D** (errada): Não troca o material da chave KMS. |
| 54 | **B** | 4.3.6 | A sugestão é uma hipótese: menos memória também reduz a CPU e pode aumentar a duração e o custo.<br>**A** (errada): A duração pode crescer e anular a economia.<br>**C** (errada): Respostas repetidas não são uma medição.<br>**D** (errada): A ferramenta é útil quando a sugestão é validada. |
| 55 | **A** | 1.3.4 | `Query` com `ScanIndexForward=false` retorna as maiores pontuações.<br>**B** (errada): Não busca todos os jogadores de um jogo.<br>**C** (errada): O LSI usa a mesma chave de partição da tabela.<br>**D** (errada): Lê a tabela inteira a cada consulta. |
| 56 | **A** | 3.3.6 | Cria um lote extra primeiro e preserva a capacidade.<br>**B** (errada): Causa indisponibilidade.<br>**C** (errada): Mantém a capacidade, mas cria um grupo completo, com custo adicional maior.<br>**D** (errada): Reduz a capacidade enquanto cada lote é atualizado. |
| 57 | **A** | 2.3.3 | Aplica políticas sobre entradas e saídas.<br>**B** (errada): Ajudam, mas não são um controle confiável.<br>**C** (errada): Procura vulnerabilidades em cargas de trabalho.<br>**D** (errada): Não entende temas nem mascara a resposta do modelo. |
| 58 | **B, D** | 3.2.3 | Executa a função localmente com o evento. Gera o JSON de um evento de exemplo.<br>**A** (errada): Publica a aplicação no repositório de aplicações serverless.<br>**C** (errada): Remove a stack.<br>**E** (errada): Implanta na AWS. |
| 59 | **C** | 3.3.2 | Permite validar o ambiente novo antes de deslocar o tráfego.<br>**A** (errada): Não controla tráfego nem teste.<br>**B** (errada): Causa indisponibilidade e não testa antes.<br>**D** (errada): Não é suportada para ECS. |
| 60 | **A** | 2.2.2 | O CloudFront exige que certificados do ACM estejam nessa região.<br>**B** (errada): O CloudFront é global e exige `us-east-1`.<br>**C** (errada): Certificados de outras regiões não podem ser associados à distribuição.<br>**D** (errada): A região da origem não determina o certificado do CloudFront. |
| 61 | **C** | 3.3.4 | É o hook de verificação, executado após `ApplicationStart`.<br>**A** (errada): Roda antes de instalar os novos arquivos.<br>**B** (errada): Roda antes de a aplicação ser iniciada.<br>**D** (errada): Serve para parar a versão anterior. |
| 62 | **D** | 3.2.4 | Um único template se adapta ao ambiente na criação da stack.<br>**A** (errada): Cria *drift*.<br>**B** (errada): Expõe valores, não configura recursos.<br>**C** (errada): Aumenta a duplicação e o risco de divergência. |
| 63 | **C** | 4.2.5 | Enquanto falha, o pod sai dos endpoints do Service sem reiniciar o contêiner.<br>**A** (errada): Não controla o roteamento.<br>**B** (errada): Pods não prontos ainda podem receber tráfego.<br>**D** (errada): Pode reiniciar o contêiner durante o carregamento. |
| 64 | **C** | 1.3.4 | Garante atomicidade entre vários itens.<br>**A** (errada): A segunda pode falhar depois de a primeira ter sido aplicada.<br>**B** (errada): Não é atômica; parte do lote pode falhar.<br>**D** (errada): Consistência de leitura não fornece atomicidade. |
| 65 | **C** | 4.1.3 | Filtra e agrega campos de logs estruturados.<br>**A** (errada): Controlam a amostragem de traces.<br>**B** (errada): Não conta erros em logs.<br>**D** (errada): Lento e desnecessário. |

## Contagem
59 questões de escolha única e 6 de múltipla resposta (Q19, Q28, Q31, Q44, Q49, Q58).
