---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 3
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 3 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 3".

---

**Q1.** Um banco Aurora tem cargas muito intensas de leitura e gravação, e as cobranças de I/O representam grande parte da fatura. Qual mudança deve ser avaliada?
- [ ] A. Habilitar Aurora Global Database.
- [ ] B. Aumentar o período de retenção de backups.
- [ ] C. Adicionar mais Aurora Replicas ao cluster.
- [ ] D. Mudar o cluster para Aurora I/O-Optimized.

**Q2.** Um grupo de aplicações precisa de um balanceador para inserir appliances de firewall de terceiros no caminho do tráfego, de forma transparente e escalável. Qual opção atende?
- [ ] A. Gateway Load Balancer.
- [ ] B. Classic Load Balancer.
- [ ] C. Application Load Balancer.
- [ ] D. Network Load Balancer com TLS.

**Q3.** Uma empresa precisa transferir 80 TB para a AWS uma única vez. A conexão disponível é de 10 Gbps via Direct Connect, ociosa em boa parte do dia, e o prazo é de duas semanas. Qual solução é a MAIS adequada?
- [ ] A. Usar o AWS DMS para copiar os arquivos como tabelas.
- [ ] B. Copiar os arquivos um a um pelo console do S3.
- [ ] C. Enviar os dados por uma VPN sobre um link de internet de 100 Mbps.
- [ ] D. AWS DataSync pela conexão Direct Connect.

**Q4.** Imagens de arquivo raramente são acessadas, cerca de uma vez por trimestre, mas quando solicitadas precisam abrir em milissegundos. Qual classe do S3 é a MAIS econômica para esse padrão?
- [ ] A. S3 Glacier Deep Archive.
- [ ] B. S3 Glacier Flexible Retrieval.
- [ ] C. S3 Standard.
- [ ] D. S3 Glacier Instant Retrieval.

**Q5.** Uma empresa tem uma conta central de logs. Várias contas do AWS Organizations precisam gravar objetos em um bucket dessa conta. A empresa quer que apenas principals da própria organização tenham essa permissão, sem listar cada conta na política. Qual solução atende?
- [ ] A. Usar na bucket policy um allow de s3:PutObject com a condição aws:PrincipalOrgID igual ao ID da organização.
- [ ] B. Anexar uma SCP na raiz da organização concedendo s3:PutObject no bucket central a todas as contas membro.
- [ ] C. Listar na bucket policy o ARN do root de cada conta e atualizar a lista quando uma conta for criada.
- [ ] D. Permitir Principal "*" na bucket policy e confiar no nome secreto do bucket para impedir acessos externos.

**Q6.** Um placar de jogo precisa manter rankings atualizados em tempo real com latência de submilissegundo, consultando as primeiras posições milhares de vezes por segundo. Qual solução é a MAIS adequada?
- [ ] A. Amazon RDS com ORDER BY executado a cada consulta.
- [ ] B. Amazon Athena sobre os resultados gravados no S3.
- [ ] C. Amazon ElastiCache com Redis OSS ou Valkey usando sorted sets.
- [ ] D. Amazon ElastiCache for Memcached guardando a lista inteira em uma chave.

**Q7.** Aplicações on-premises precisam gravar arquivos por NFS que sejam armazenados como objetos no Amazon S3, mantendo cache local dos arquivos recentes. Qual serviço atende?
- [ ] A. AWS Storage Gateway do tipo Tape Gateway.
- [ ] B. AWS Storage Gateway Volume Gateway.
- [ ] C. AWS Storage Gateway do tipo S3 File Gateway.
- [ ] D. AWS DataSync agendado diariamente.

**Q8.** Uma empresa com 50 VPCs implantou um NAT gateway em cada uma, e o custo fixo ficou alto. O tráfego de saída por VPC é pequeno e as VPCs já estão ligadas a um Transit Gateway. Qual arquitetura reduz o custo?
- [ ] A. Centralizar a saída em uma VPC de egress com NAT gateways redundantes, acessada pelo Transit Gateway.
- [ ] B. Criar VPC peering de todas as VPCs com uma única VPC que tenha o NAT.
- [ ] C. Manter um NAT por VPC e acrescentar um internet gateway extra em cada uma para dividir o tráfego de saída entre os dois com rotas mais específicas.
- [ ] D. Substituir cada NAT gateway por um interface endpoint para a internet.

**Q9.** Uma tabela DynamoDB tem tráfego estável e previsível, com variações diárias suaves. Hoje usa o modo on-demand e o custo é alto. Qual mudança é a MAIS adequada?
- [ ] A. Migrar para capacidade provisionada com auto scaling e avaliar capacidade reservada para a base.
- [ ] B. Migrar para um cluster RDS dimensionado para o pico diário.
- [ ] C. Manter on-demand e adicionar DAX para eliminar o custo das gravações ao reduzir a quantidade de requisições que chegam até a tabela principal.
- [ ] D. Criar índices secundários globais para dividir a carga da tabela.

**Q10.** Parceiros enviam arquivos diariamente por SFTP para um servidor on-premises. A empresa quer migrar o recebimento para a AWS, gravando no S3, sem que os parceiros mudem de protocolo nem a equipe gerencie servidores. Qual solução atende?
- [ ] A. AWS DataSync instalado na infraestrutura de cada parceiro comercial.
- [ ] B. AWS Transfer Family com endpoint SFTP e armazenamento no Amazon S3.
- [ ] C. Amazon API Gateway com upload via HTTPS para uma função Lambda.
- [ ] D. Uma instância EC2 com servidor SFTP e um script que copie os arquivos ao S3.

**Q11.** Uma aplicação envia registros a um Kinesis Data Stream provisionado e recebe erros de throughput excedido porque o volume cresceu e varia de forma imprevisível. Qual ação tem o MENOR esforço operacional?
- [ ] A. Usar uma única partition key para todos os registros.
- [ ] B. Mudar o stream para o modo de capacidade on-demand.
- [ ] C. Reduzir o período de retenção dos registros do stream.
- [ ] D. Adicionar shards manualmente após cada alarme de erro.

**Q12.** Uma empresa precisa impedir a exclusão acidental de uma chave KMS usada para criptografar anos de dados e ser alertada caso alguém tente agendar sua exclusão. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Copiar o material da chave para um bucket S3 criptografado.
- [ ] B. Habilitar a rotação automática para impedir a exclusão da chave.
- [ ] C. Criar uma regra no EventBridge sobre o evento ScheduleKeyDeletion do CloudTrail que notifique por SNS.
- [ ] D. Configurar o período de espera de exclusão como zero dia.
- [ ] E. Restringir na key policy e nas SCPs quem pode executar kms:ScheduleKeyDeletion.

**Q13.** Uma empresa precisa que recursos em VPCs resolvam nomes de um domínio DNS hospedado on-premises, por meio da conexão VPN existente. Qual solução atende?
- [ ] A. Um gateway VPC endpoint para o Route 53 nas route tables.
- [ ] B. Uma public hosted zone no Route 53 com o mesmo nome do domínio interno, com registros copiados periodicamente do servidor DNS on-premises.
- [ ] C. Route 53 Resolver inbound endpoint sem regras adicionais nas VPCs.
- [ ] D. Route 53 Resolver outbound endpoint com regra de encaminhamento para o DNS on-premises.

**Q14.** Uma empresa precisa bloquear requisições vindas de determinados países a uma aplicação servida pelo CloudFront e também limitar bots abusivos. Qual combinação atende melhor?
- [ ] A. Configurar o Route 53 com roteamento por geolocalização sem registro padrão para esses países.
- [ ] B. Usar NACLs com listas de blocos IP de cada país nas subnets onde a origem está implantada.
- [ ] C. Habilitar o Amazon GuardDuty para negar as conexões dos países indicados na distribuição.
- [ ] D. Usar a restrição geográfica ou uma regra geo do AWS WAF e adicionar regras de controle de bots no web ACL.

**Q15.** Um workload de análise de vídeo precisa que centenas de instâncias Linux leiam e gravem no mesmo sistema de arquivos, com throughput que cresça automaticamente conforme a demanda, sem provisionar capacidade. Qual solução atende?
- [ ] A. Instance store compartilhado entre as instâncias.
- [ ] B. Amazon EFS no modo de throughput Elastic.
- [ ] C. Amazon EBS gp3 com Multi-Attach em todas as instâncias.
- [ ] D. Amazon FSx for Windows File Server.

**Q16.** Uma empresa precisa processar grandes volumes de dados com jobs Apache Spark já existentes, com controle sobre configurações do framework e possibilidade de usar Spot. Qual serviço atende com a MENOR reescrita?
- [ ] A. AWS Lambda.
- [ ] B. Amazon Athena SQL.
- [ ] C. Amazon Data Firehose.
- [ ] D. Amazon EMR.

**Q17.** Uma empresa precisa que os usuários continuem recebendo conteúdo estático pelo CloudFront mesmo que o bucket S3 de origem em uma região fique indisponível. Qual configuração atende?
- [ ] A. TTL zero no behavior para forçar a consulta à origem em cada requisição, garantindo que o conteúdo mais recente seja sempre servido aos usuários.
- [ ] B. Origin group com failover para um segundo bucket em outra região, mantido por replicação.
- [ ] C. Segunda distribuição CloudFront apontando para o mesmo bucket de origem.
- [ ] D. S3 Transfer Acceleration habilitado no bucket de origem principal.

**Q18.** Uma aplicação de relatórios faz leituras repetidas que sobrecarregam um Amazon RDS, e a equipe cogita mudar para uma instância muito maior. As mesmas consultas se repetem e os dados mudam uma vez por dia. Qual alternativa tende a ser MAIS econômica?
- [ ] A. Armazenar os resultados em um cache ElastiCache com TTL alinhado à atualização diária.
- [ ] B. Migrar o armazenamento do banco para Provisioned IOPS com o valor máximo.
- [ ] C. Converter o banco para Multi-AZ para distribuir as consultas entre as duas instâncias.
- [ ] D. Criar cinco read replicas permanentes dimensionadas como a instância primária.

**Q19.** Auditores externos precisam de acesso temporário e somente leitura à conta de uma empresa. Eles já têm a própria conta AWS. Qual é a forma MAIS segura de conceder o acesso?
- [ ] A. Criar um usuário IAM para cada auditor com senha temporária e política de acesso somente leitura.
- [ ] B. Criar uma role somente leitura que confie na conta dos auditores, exigindo MFA na trust policy.
- [ ] C. Adicionar a conta dos auditores à organização da empresa e liberar o acesso por uma SCP.
- [ ] D. Enviar aos auditores as access keys de uma role de leitura existente por um canal criptografado.

**Q20.** Uma aplicação em microsserviços apresenta lentidão intermitente e a equipe não sabe em qual serviço o tempo é gasto. Qual serviço ajuda a rastrear as requisições de ponta a ponta?
- [ ] A. AWS CloudTrail.
- [ ] B. AWS Config.
- [ ] C. VPC Flow Logs.
- [ ] D. AWS X-Ray.

**Q21.** Uma empresa executa Kubernetes on-premises e quer migrar para a AWS mantendo as mesmas ferramentas e manifestos, sem gerenciar o control plane nem os nós. Qual opção atende?
- [ ] A. Amazon ECS com AWS Fargate.
- [ ] B. Kubernetes autogerenciado em EC2.
- [ ] C. Amazon EKS com AWS Fargate.
- [ ] D. AWS Lambda com imagens de contêiner.

**Q22.** Uma empresa usa Amazon Route 53 e quer enviar 10% do tráfego a uma nova versão da aplicação em outra pilha, aumentando gradualmente e podendo reverter. Qual política de roteamento usar?
- [ ] A. Roteamento por geolocalização.
- [ ] B. Roteamento ponderado.
- [ ] C. Roteamento de failover.
- [ ] D. Roteamento por latência.

**Q23.** Uma empresa quer analisar continuamente vulnerabilidades de software conhecidas em instâncias EC2, imagens no Amazon ECR e funções Lambda. Qual serviço atende?
- [ ] A. Amazon GuardDuty.
- [ ] B. Amazon Inspector.
- [ ] C. Amazon Macie.
- [ ] D. Amazon Detective.

**Q24.** Uma aplicação em contêineres no Amazon ECS com Fargate precisa publicar em uma fila SQS. Cada serviço do cluster deve ter somente as próprias permissões. Qual configuração atende?
- [ ] A. Anexar as permissões ao security group das tarefas para limitar o acesso à fila SQS.
- [ ] B. Adicionar as permissões de SQS à task execution role compartilhada por todos os serviços.
- [ ] C. Definir uma task role distinta em cada task definition, com as permissões mínimas do serviço.
- [ ] D. Armazenar em variáveis de ambiente as access keys de um usuário IAM criado para cada serviço.

**Q25.** Um tópico SNS distribui eventos de pedidos. Uma das filas assinantes só deve receber pedidos internacionais. A empresa quer a solução com o MENOR código. O que fazer?
- [ ] A. Definir uma filter policy na assinatura dessa fila.
- [ ] B. Configurar um visibility timeout maior na fila filtrada.
- [ ] C. Criar uma Lambda que leia o tópico e reencaminhe os pedidos.
- [ ] D. Fazer o consumidor ler tudo e descartar os pedidos nacionais.

**Q26.** Uma aplicação com leituras intensas usa Amazon Aurora e precisa escalar a capacidade de leitura automaticamente, distribuindo as conexões entre as réplicas. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Direcionar as leituras ao reader endpoint do cluster.
- [ ] B. Aumentar a retenção dos backups.
- [ ] C. Habilitar o backtrack no cluster.
- [ ] D. Direcionar as leituras ao writer endpoint do cluster.
- [ ] E. Configurar Aurora Auto Scaling para adicionar Aurora Replicas conforme a métrica.

**Q27.** Uma função Lambda processa uploads do S3. Em picos, ela atinge o limite de concorrência e a empresa quer controlar o fluxo e não perder nenhum evento, podendo reprocessar falhas. Qual arquitetura é a MAIS resiliente?
- [ ] A. Enviar as notificações a uma instância EC2 que chame a Lambda de forma síncrona.
- [ ] B. Enviar as notificações do S3 a uma fila SQS com DLQ e consumi-la com a Lambda.
- [ ] C. Invocar a Lambda diretamente do S3 e aumentar seu timeout para o máximo.
- [ ] D. Fazer a Lambda consultar o bucket a cada minuto para encontrar arquivos novos.

**Q28.** Uma empresa percebeu que várias roles têm permissões amplas que nunca são usadas. Ela quer aplicar privilégio mínimo com base na atividade real. Qual abordagem é a MAIS adequada?
- [ ] A. Aplicar a política gerenciada PowerUserAccess a todas as roles para padronizar o acesso.
- [ ] B. Usar o IAM Access Analyzer para gerar políticas a partir da atividade do CloudTrail e revisar os dados de último acesso.
- [ ] C. Usar o AWS Trusted Advisor para reescrever automaticamente as políticas das roles.
- [ ] D. Remover todas as permissões e adicioná-las de volta à medida que os usuários reclamarem, repetindo o ciclo a cada trimestre até estabilizar as permissões necessárias.

**Q29.** Uma aplicação web precisa que os usuários façam login antes de chegar ao backend atrás de um Application Load Balancer. A equipe quer que a autenticação seja feita sem alterar o código do backend. Qual solução atende?
- [ ] A. Associar ao ALB um web ACL do AWS WAF contendo os nomes de usuário autorizados.
- [ ] B. Configurar um security group no ALB que permita apenas os usuários cadastrados no sistema.
- [ ] C. Configurar no listener HTTPS do ALB uma regra de autenticação integrada ao Amazon Cognito.
- [ ] D. Criar um usuário IAM por cliente e exigir assinatura das requisições enviadas ao ALB.

**Q30.** Uma empresa precisa expor uma API GraphQL que agregue dados de DynamoDB e Lambda e envie atualizações em tempo real aos clientes conectados, sem gerenciar servidores. Qual serviço atende?
- [ ] A. AWS AppSync com data sources para DynamoDB e Lambda e subscriptions.
- [ ] B. Application Load Balancer com um servidor GraphQL em instâncias EC2.
- [ ] C. API Gateway HTTP API com uma rota para cada tipo de consulta GraphQL.
- [ ] D. Amazon SNS com assinaturas HTTP para cada cliente conectado à aplicação.

**Q31.** Um serviço de processamento tolerante a interrupções roda em contêineres no ECS com Fargate. A empresa quer reduzir o custo com o MENOR esforço. O que fazer?
- [ ] A. Migrar para Dedicated Hosts com ECS.
- [ ] B. Comprar Reserved Instances do EC2 para o Fargate.
- [ ] C. Aumentar o tamanho das tarefas Fargate.
- [ ] D. Usar o capacity provider Fargate Spot.

**Q32.** Uma empresa quer identificar, em toda a organização, buckets sem regras de lifecycle e padrões de uso que indiquem oportunidades de economia no S3. Qual ferramenta atende com o MENOR esforço?
- [ ] A. Amazon S3 Storage Lens.
- [ ] B. AWS CloudTrail Insights.
- [ ] C. AWS X-Ray.
- [ ] D. Amazon Inspector.

**Q33.** Uma aplicação que usa SSE-KMS grava um volume muito alto de objetos no S3 e os custos de requisições ao KMS cresceram. É preciso manter a criptografia com a chave KMS e reduzir o custo. O que fazer?
- [ ] A. Desabilitar a criptografia dos objetos temporários.
- [ ] B. Habilitar o S3 Bucket Key no bucket.
- [ ] C. Criar várias chaves KMS e alternar entre elas.
- [ ] D. Trocar para SSE-C com uma chave única.

**Q34.** Um serviço em contêineres no ECS com Fargate sofre lentidão quando o número de requisições aumenta. A empresa quer escalar automaticamente conforme a carga. Qual configuração atende?
- [ ] A. Aumentar o intervalo de health check do target group do ALB.
- [ ] B. Service Auto Scaling com target tracking de requisições por target do ALB.
- [ ] C. Auto Scaling group de instâncias EC2 associado ao serviço Fargate.
- [ ] D. Aumentar manualmente o número desejado de tarefas quando houver alerta.

**Q35.** Uma empresa precisa guardar arquivos no S3 e impedir temporariamente sua exclusão por causa de uma investigação judicial sem data para terminar. Qual recurso do S3 Object Lock atende?
- [ ] A. Legal hold nas versões dos objetos.
- [ ] B. Retenção em modo governance de 30 dias.
- [ ] C. Retenção em modo compliance de 100 anos.
- [ ] D. Regra de lifecycle sem ação de expiração.

**Q36.** Uma empresa precisa executar consultas analíticas complexas sobre dezenas de terabytes de dados estruturados, com muitos analistas simultâneos e junções frequentes. Qual serviço é o MAIS adequado?
- [ ] A. Amazon ElastiCache.
- [ ] B. Amazon DynamoDB.
- [ ] C. Amazon RDS for MySQL.
- [ ] D. Amazon Redshift.

**Q37.** Um datacenter se conecta à AWS por uma única conexão Direct Connect. A empresa precisa de redundância com o MENOR custo, aceitando desempenho reduzido durante a falha. O que o arquiteto deve fazer?
- [ ] A. Contratar uma segunda Direct Connect em outra localidade.
- [ ] B. Criar um NAT gateway adicional para a rede local.
- [ ] C. Configurar uma Site-to-Site VPN como caminho de backup.
- [ ] D. Configurar VPC peering com o datacenter como rota alternativa.

**Q38.** Uma empresa quer reter backups de um banco RDS por 90 dias, além do limite de retenção dos backups automáticos, de forma centralizada e com política única para vários serviços. Qual solução atende com o MENOR esforço?
- [ ] A. Criar um plano no AWS Backup com retenção de 90 dias para os recursos selecionados por tag.
- [ ] B. Aumentar a retenção dos backups automáticos do RDS para 90 dias no console do banco.
- [ ] C. Manter uma read replica atrasada por 90 dias como cópia de segurança do banco principal.
- [ ] D. Escrever uma Lambda que exporte o banco para um arquivo no S3 diariamente e apague os antigos.

**Q39.** Uma empresa quer detectar automaticamente aumentos incomuns de gastos, sem definir limites fixos para cada serviço, e receber alertas. Qual recurso atende?
- [ ] A. AWS Pricing Calculator.
- [ ] B. AWS Service Quotas.
- [ ] C. AWS Cost Anomaly Detection.
- [ ] D. AWS Cost and Usage Report.

**Q40.** Uma aplicação em subnets privadas precisa ler segredos do AWS Secrets Manager. A política da empresa proíbe tráfego pela internet. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Criar um gateway VPC endpoint para o Secrets Manager nas route tables.
- [ ] B. Permitir no security group do endpoint a porta 443 a partir da aplicação.
- [ ] C. Criar um NAT gateway e uma rota padrão nas subnets privadas.
- [ ] D. Criar VPC peering com a VPC do Secrets Manager.
- [ ] E. Criar um interface VPC endpoint para o Secrets Manager com DNS privado habilitado.

**Q41.** Um bucket S3 contém relatórios que só podem ser acessados de dentro de uma VPC específica, por meio de um VPC endpoint. Qual controle impede o acesso por qualquer outro caminho?
- [ ] A. Uma NACL nas subnets da VPC que bloqueie o tráfego de saída para fora da região.
- [ ] B. Uma bucket policy com Deny quando aws:SourceVpce for diferente do ID do endpoint autorizado.
- [ ] C. Uma route table sem rota para a internet nas subnets que usam o endpoint do S3.
- [ ] D. Um security group associado ao bucket permitindo somente o CIDR da VPC autorizada.

**Q42.** Uma equipe de negócios quer criar dashboards interativos sobre dados consultados pelo Athena e armazenados no S3, sem gerenciar servidores de BI. Qual serviço atende?
- [ ] A. Amazon OpenSearch Ingestion.
- [ ] B. Amazon CloudWatch dashboards.
- [ ] C. Amazon Quick Sight (QuickSight).
- [ ] D. AWS Glue DataBrew.

**Q43.** Uma aplicação personaliza cabeçalhos e redireciona usuários na borda com lógica muito simples, executada em milhões de requisições, com a MENOR latência e custo. Qual recurso usar?
- [ ] A. Lambda@Edge em eventos de origem.
- [ ] B. Uma função Lambda regional atrás do API Gateway.
- [ ] C. Um proxy em instâncias EC2 em cada região.
- [ ] D. CloudFront Functions.

**Q44.** Uma empresa quer compartilhar subnets de uma VPC central com outras contas da mesma organização, para que cada equipe lance recursos nelas sem criar VPCs próprias. Qual serviço atende?
- [ ] A. IAM Identity Center com um permission set de rede atribuído a todas as contas.
- [ ] B. VPC peering entre a VPC central e uma VPC vazia criada em cada conta participante.
- [ ] C. AWS Resource Access Manager, compartilhando as subnets com as contas ou OUs.
- [ ] D. AWS CloudFormation StackSets replicando a mesma VPC e subnets em cada conta.

**Q45.** A equipe de segurança quer reunir em um só lugar os achados de GuardDuty, Inspector e Macie de várias contas e verificar a conformidade com padrões de boas práticas. Qual serviço atende?
- [ ] A. Amazon Detective.
- [ ] B. AWS Security Hub.
- [ ] C. AWS Audit Manager.
- [ ] D. AWS CloudTrail.

**Q46.** Uma API em Lambda tem requisito de latência consistente, mas sofre com cold starts nos picos previsíveis do início do dia. Qual solução é a MAIS adequada?
- [ ] A. Configurar provisioned concurrency com ajuste agendado antes dos picos.
- [ ] B. Aumentar o timeout da função para o valor máximo permitido.
- [ ] C. Configurar reserved concurrency igual ao pico esperado de requisições.
- [ ] D. Colocar a função em várias subnets privadas de uma VPC.

**Q47.** Uma empresa permite que parceiros baixem arquivos grandes específicos de um bucket privado por um período de uma hora, sem criar identidades para eles. Qual solução atende?
- [ ] A. Enviar aos parceiros as credenciais de uma role com leitura em todo o bucket.
- [ ] B. Criar um usuário IAM por parceiro e excluí-lo depois do download.
- [ ] C. Gerar URLs pré-assinadas com expiração de uma hora para cada arquivo.
- [ ] D. Tornar os objetos públicos por uma hora e depois revertê-los por script.

**Q48.** Uma empresa quer melhorar a relação preço-desempenho de um serviço web em Java, executado em EC2, que não depende de binários específicos de x86. O que o arquiteto deve avaliar?
- [ ] A. Migrar para instâncias antigas da geração anterior com mais vCPUs.
- [ ] B. Migrar para instâncias com GPU para acelerar as requisições web.
- [ ] C. Migrar para Dedicated Hosts para reduzir a latência da aplicação.
- [ ] D. Migrar para instâncias baseadas em AWS Graviton, após testar a compatibilidade.

**Q49.** Um certificado TLS público é usado em um Application Load Balancer e a empresa já sofreu interrupção por certificado vencido. Qual solução reduz o risco com o MENOR esforço?
- [ ] A. Emitir o certificado público no AWS Certificate Manager com validação por DNS e associá-lo ao ALB.
- [ ] B. Gerar um certificado autoassinado de longa duração e instalá-lo no load balancer de produção.
- [ ] C. Comprar um certificado de terceiros, importá-lo no ACM e agendar um lembrete anual para a equipe.
- [ ] D. Instalar o certificado em cada instância EC2 e renovar com um script mantido pela equipe.

**Q50.** Um banco Amazon RDS for MySQL precisa de failover mais rápido que o Multi-AZ de instância e também quer que as standbys atendam leituras, mantendo o motor RDS for MySQL. Qual opção atende?
- [ ] A. Implantação Multi-AZ de instância com a aplicação lendo na standby.
- [ ] B. Uma read replica na mesma zona com promoção manual por runbook.
- [ ] C. Snapshots frequentes com restauração automatizada em outra zona.
- [ ] D. Implantação Multi-AZ DB cluster, com uma escritora e duas standbys legíveis.

**Q51.** Um departamento quer cobrar dos parceiros os custos de requisições e transferência quando eles baixam grandes conjuntos de dados de um bucket. Os parceiros têm contas AWS. O que fazer?
- [ ] A. Habilitar Requester Pays no bucket.
- [ ] B. Aplicar tags de alocação de custo ao bucket.
- [ ] C. Habilitar S3 Storage Lens no bucket.
- [ ] D. Habilitar o logging de acesso do servidor.

**Q52.** Uma aplicação web global precisa continuar operando se uma região inteira falhar, com RTO próximo de zero. Os usuários gravam dados em ambas as regiões. O custo não é a principal restrição. Quais componentes atendem? (Selecione DUAS.)
- [ ] A. Manter a segunda região desligada até o desastre.
- [ ] B. Usar RDS Multi-AZ em uma única região.
- [ ] C. Copiar AMIs e snapshots diariamente para a segunda região.
- [ ] D. Usar DynamoDB global tables para os dados.
- [ ] E. Executar a pilha completa em duas regiões, com roteamento do Route 53 ou Global Accelerator baseado em saúde.

**Q53.** Uma aplicação interna roda em instâncias EC2 Windows e é usada apenas de segunda a sexta, das 8h às 18h. A empresa quer reduzir o custo com o MENOR esforço operacional. O que fazer?
- [ ] A. Agendar a parada e o início das instâncias com uma solução gerenciada, como o EventBridge Scheduler.
- [ ] B. Comprar Reserved Instances de 3 anos para todas as instâncias da aplicação.
- [ ] C. Migrar as instâncias para Dedicated Hosts com pagamento antecipado parcial.
- [ ] D. Manter as instâncias ligadas e reduzir o tamanho dos volumes EBS existentes, excluindo também os snapshots antigos que não são mais utilizados.

**Q54.** Um Auto Scaling group fica atrás de um ALB. Instâncias que travam a aplicação continuam sendo consideradas saudáveis pelo grupo porque a máquina responde. Qual configuração corrige isso?
- [ ] A. Habilitar monitoramento detalhado do CloudWatch nas instâncias do grupo.
- [ ] B. Reduzir o intervalo do health check de status do EC2 no Auto Scaling group atual para que as falhas das instâncias sejam percebidas com maior rapidez.
- [ ] C. Habilitar o health check do ELB no Auto Scaling group, com um caminho que valide a aplicação.
- [ ] D. Aumentar o período de carência do health check para várias horas.

**Q55.** Uma empresa quer que o próprio S3 aplique uma segunda camada independente de criptografia do lado do servidor com chaves no KMS, para atender uma exigência regulatória de duas camadas. Qual opção atende?
- [ ] A. SSE-KMS com S3 Bucket Key.
- [ ] B. SSE-S3 combinada com TLS.
- [ ] C. SSE-C com rotação mensal.
- [ ] D. DSSE-KMS.

**Q56.** Uma aplicação publica tarefas em uma fila SQS. Cada tarefa leva cerca de 5 minutos, mas o visibility timeout é de 30 segundos, e várias tarefas estão sendo executadas mais de uma vez. O que o arquiteto deve fazer?
- [ ] A. Habilitar long polling de 20 segundos em todos os consumidores da fila de tarefas.
- [ ] B. Reduzir o visibility timeout para 5 segundos para que a fila detecte falhas rapidamente e entregue logo as mensagens a outro consumidor disponível.
- [ ] C. Aumentar o visibility timeout para um valor acima do tempo de processamento e manter o consumidor idempotente.
- [ ] D. Aumentar o período de retenção das mensagens para o máximo permitido pela fila.

**Q57.** Uma equipe precisa identificar quais buckets S3, roles IAM e chaves KMS da organização estão acessíveis por entidades externas. Qual solução atende com o MENOR esforço?
- [ ] A. Habilitar o Amazon Inspector em todas as contas para varrer as políticas de acesso dos recursos.
- [ ] B. Habilitar o IAM Access Analyzer com a organização como zona de confiança e revisar os achados de acesso externo.
- [ ] C. Consultar o AWS CloudTrail em busca de chamadas AssumeRole feitas nos últimos noventa dias.
- [ ] D. Revisar manualmente, a cada mês, todas as políticas de recurso exportadas pela AWS CLI em cada conta, registrando em planilha os acessos externos encontrados em cada uma.

**Q58.** Uma empresa quer atualizar a frota de instâncias de forma imutável, podendo reverter rapidamente e sem modificar servidores em execução. Qual abordagem atende?
- [ ] A. Conectar-se por SSH a cada instância e aplicar os pacotes um servidor por vez.
- [ ] B. Usar o Systems Manager para instalar a versão nova nas instâncias em execução.
- [ ] C. Publicar uma nova AMI, criar um ambiente novo e deslocar o tráfego em estratégia blue/green.
- [ ] D. Parar todas as instâncias, atualizar os volumes e iniciá-las novamente.

**Q59.** Uma aplicação grava arquivos em um compartilhamento Windows e precisa que o armazenamento continue disponível se uma Availability Zone falhar, com failover automático. Qual opção atende?
- [ ] A. Amazon FSx for Windows File Server em implantação Single-AZ com backups.
- [ ] B. Um servidor de arquivos em EC2 com um volume EBS e snapshots diários.
- [ ] C. Um volume EBS compartilhado entre instâncias Windows em zonas diferentes.
- [ ] D. Amazon FSx for Windows File Server em implantação Multi-AZ.

**Q60.** Uma empresa mantém snapshots de EBS antigos que quase nunca restaura, mas precisa guardá-los por mais de um ano para auditoria. Qual ação reduz o custo?
- [ ] A. Mover os snapshots para o EBS Snapshots Archive.
- [ ] B. Criar volumes sc1 a partir dos snapshots e mantê-los.
- [ ] C. Copiar os snapshots para outra região.
- [ ] D. Ativar Fast Snapshot Restore nos snapshots antigos.

**Q61.** Um site de comércio eletrônico precisa de busca textual com relevância, tolerância a erros de digitação e filtros por facetas em milhões de produtos. Qual serviço atende?
- [ ] A. Amazon Redshift.
- [ ] B. Amazon Neptune.
- [ ] C. Amazon DynamoDB com Scan e filtros.
- [ ] D. Amazon OpenSearch Service.

**Q62.** Duas camadas de uma aplicação se comunicam usando os IPs públicos das instâncias na mesma região, gerando custo de transferência. Qual mudança reduz o custo e melhora a segurança?
- [ ] A. Associar Elastic IPs a todas as instâncias das duas camadas.
- [ ] B. Comunicar-se pelos endereços IP privados ou por nomes DNS privados.
- [ ] C. Colocar um CloudFront entre as duas camadas internas.
- [ ] D. Encaminhar o tráfego entre as camadas por um NAT gateway.

**Q63.** Uma frota EC2 de produção tem demanda previsível de dia e quase nula à noite, mas hoje mantém a capacidade máxima o tempo todo. Qual mudança reduz o custo preservando a disponibilidade?
- [ ] A. Usar Auto Scaling com ações agendadas e target tracking, mantendo o mínimo em várias zonas.
- [ ] B. Comprar Reserved Instances para a capacidade máxima.
- [ ] C. Reduzir o grupo para uma única instância de grande porte, com um volume EBS maior e snapshots automáticos a cada hora do dia.
- [ ] D. Mover toda a frota para uma única zona com Spot.

**Q64.** Uma empresa quer desacoplar um monólito gradualmente. Novas funcionalidades devem ser microsserviços, e o restante continua no monólito atrás do mesmo endereço. Qual padrão é o MAIS adequado?
- [ ] A. Fazer os novos serviços acessarem diretamente a memória das instâncias do monólito, compartilhando com ele os mesmos objetos e estruturas de dados internas.
- [ ] B. Reescrever todo o sistema e trocar o endereço de uma só vez ao final do projeto.
- [ ] C. Strangler fig, com um ALB ou API Gateway roteando caminhos migrados aos novos serviços e o restante ao monólito.
- [ ] D. Duplicar o monólito em várias instâncias e desativar nelas as partes não usadas.

**Q65.** Uma instância EC2 única executa um componente que depende do IP privado e dos volumes EBS e precisa ser recuperada automaticamente se o hardware subjacente falhar. Qual solução atende com o MENOR esforço?
- [ ] A. Criar uma AMI diária e lançar manualmente uma nova instância quando ocorrer a falha.
- [ ] B. Habilitar a proteção contra encerramento na instância e monitorar por e-mail.
- [ ] C. Usar a recuperação automática do EC2, baseada na falha da verificação de status do sistema.
- [ ] D. Colocar a instância em um spread placement group com apenas essa instância.

---

# ✅ GABARITO — Simulado 3

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **D** | 4.3 | Elimina a cobrança por requisição de I/O, vantajosa quando o I/O é alto.<br>**A** (errada): Adiciona custo de outra região.<br>**B** (errada): Aumenta o custo de armazenamento.<br>**C** (errada): Aumenta o custo de computação. |
| 2 | **A** | 3.4 | Projetado para distribuir tráfego a appliances virtuais de rede.<br>**B** (errada): Geração anterior sem essa função.<br>**C** (errada): Opera sobre HTTP e não insere appliances transparentemente.<br>**D** (errada): Balanceia conexões, sem o encapsulamento para inspeção transparente. |
| 3 | **D** | 3.5 | A banda comporta o volume dentro do prazo, com transferência gerenciada e verificada.<br>**A** (errada): DMS migra bancos de dados.<br>**B** (errada): Impraticável para esse volume.<br>**C** (errada): Levaria muito mais que o prazo. |
| 4 | **D** | 4.1 | Baixo custo de armazenamento com acesso em milissegundos para acesso trimestral.<br>**A** (errada): A recuperação leva horas.<br>**B** (errada): A recuperação leva minutos a horas.<br>**C** (errada): Armazenamento mais caro. |
| 5 | **A** | 1.1 | A condição abrange todas as contas atuais e futuras da organização.<br>**B** (errada): SCPs não concedem permissões.<br>**C** (errada): Funciona, mas exige manutenção a cada conta nova.<br>**D** (errada): Deixaria o bucket aberto a qualquer conta. |
| 6 | **C** | 3.3 | Estrutura nativa para rankings em memória.<br>**A** (errada): Latência e carga altas.<br>**B** (errada): Não é para tempo real.<br>**D** (errada): Sem estruturas ordenadas nativas. |
| 7 | **C** | 3.1 | Interface NFS/SMB com objetos no S3 e cache local.<br>**A** (errada): Emula fitas para software de backup.<br>**B** (errada): Expõe volumes de bloco iSCSI.<br>**D** (errada): Transfere dados, mas não expõe um compartilhamento com cache. |
| 8 | **A** | 4.4 | Reduz o número de gateways, com processamento adicional pequeno nesse volume.<br>**B** (errada): Peering não permite usar o NAT de outra VPC.<br>**C** (errada): Não reduz custo.<br>**D** (errada): Interface endpoints não dão acesso geral à internet. |
| 9 | **A** | 4.3 | Para tráfego previsível, o provisionado costuma ser mais barato.<br>**B** (errada): Muda o modelo e a aplicação.<br>**C** (errada): DAX não reduz o custo de gravação.<br>**D** (errada): Aumenta o custo. |
| 10 | **B** | 2.1 | SFTP gerenciado com gravação direta no S3.<br>**A** (errada): Muda o processo dos parceiros.<br>**C** (errada): Obriga a trocar de protocolo.<br>**D** (errada): Exige gerenciar o servidor. |
| 11 | **B** | 3.5 | A capacidade se ajusta automaticamente.<br>**A** (errada): Concentra a carga em um shard.<br>**C** (errada): Não aumenta o throughput.<br>**D** (errada): Funciona, mas exige operação contínua. |
| 12 | **C, E** | 1.3 | Alerta a equipe durante o período de espera. Reduz quem consegue iniciar a exclusão.<br>**A** (errada): O material de uma chave KMS não é exportável.<br>**B** (errada): Rotação não impede exclusão.<br>**D** (errada): O período mínimo é de 7 dias e não há exclusão imediata. |
| 13 | **D** | 3.4 | Encaminha as consultas do domínio ao servidor local.<br>**A** (errada): Esse endpoint não existe.<br>**B** (errada): Não consulta o DNS local e expõe nomes.<br>**C** (errada): Inbound serve para consultas vindas do on-premises. |
| 14 | **D** | 1.2 | Filtra por país e trata tráfego automatizado na borda.<br>**A** (errada): DNS não é um controle de segurança confiável.<br>**B** (errada): Inviável de manter, e o CloudFront esconde o IP original da camada de rede.<br>**C** (errada): GuardDuty não bloqueia requisições. |
| 15 | **B** | 3.1 | Sistema compartilhado que ajusta o throughput à carga.<br>**A** (errada): O armazenamento é local.<br>**C** (errada): Multi-Attach só funciona com Provisioned IOPS e tem limite de instâncias.<br>**D** (errada): Voltado a SMB e Windows. |
| 16 | **D** | 3.5 | Executa Spark gerenciado, com controle de configuração e suporte a Spot.<br>**A** (errada): Não executa jobs Spark distribuídos de longa duração.<br>**B** (errada): Exigiria reescrever os jobs em SQL.<br>**C** (errada): Entrega streams, não executa jobs Spark. |
| 17 | **B** | 2.2 | O CloudFront alterna para a origem secundária nos erros configurados.<br>**A** (errada): Aumenta a dependência da origem.<br>**C** (errada): A origem continua sendo ponto único de falha.<br>**D** (errada): Não oferece failover. |
| 18 | **A** | 4.3 | Reduz a carga repetida sem escalar o banco para o pico.<br>**B** (errada): Aumenta muito o custo sem evitar consultas repetidas.<br>**C** (errada): A standby não atende leituras nesse modelo e o custo dobra.<br>**D** (errada): Custo desnecessário para resultados repetidos. |
| 19 | **B** | 1.1 | Acesso temporário, auditável e com autenticação forte.<br>**A** (errada): Cria identidades extras com credenciais de longo prazo a remover.<br>**C** (errada): SCP não concede acesso, e a mudança é desproporcional.<br>**D** (errada): Compartilhamento de credenciais. |
| 20 | **D** | 2.2 | Rastreamento distribuído com mapa de serviços e latências.<br>**A** (errada): Audita chamadas de API.<br>**B** (errada): Rastreia mudanças de configuração.<br>**C** (errada): Mostra fluxos de rede, não etapas da requisição. |
| 21 | **C** | 2.1 | Control plane gerenciado e pods sem nós para administrar.<br>**A** (errada): Exigiria converter os manifestos.<br>**B** (errada): A equipe gerenciaria tudo.<br>**D** (errada): Não executa manifestos Kubernetes. |
| 22 | **B** | 2.2 | Distribui o tráfego conforme os pesos, que podem ser ajustados.<br>**A** (errada): Decide pela localização do usuário.<br>**C** (errada): Alterna conforme a saúde, sem divisão percentual.<br>**D** (errada): Escolhe a região de menor latência, sem controlar percentuais. |
| 23 | **B** | 1.2 | Varre continuamente esses três tipos de recurso.<br>**A** (errada): Detecta atividade maliciosa.<br>**C** (errada): Descobre dados sensíveis.<br>**D** (errada): Apoia a investigação de achados. |
| 24 | **C** | 1.1 | A task role entrega credenciais temporárias específicas à aplicação.<br>**A** (errada): Security groups não concedem permissões IAM.<br>**B** (errada): Essa role serve ao agente para baixar imagens e enviar logs.<br>**D** (errada): Credenciais de longo prazo expostas na configuração. |
| 25 | **A** | 2.1 | O SNS filtra antes da entrega.<br>**B** (errada): Não filtra mensagens.<br>**C** (errada): Componente desnecessário.<br>**D** (errada): Gasta processamento e exige código. |
| 26 | **A, E** | 3.3 | O endpoint distribui conexões entre as réplicas. Ajusta o número de réplicas à carga.<br>**B** (errada): Não afeta leitura.<br>**C** (errada): Serve para voltar o banco no tempo.<br>**D** (errada): Concentra tudo na instância escritora. |
| 27 | **B** | 2.1 | A fila armazena os eventos e isola falhas.<br>**A** (errada): Cria ponto único de falha.<br>**C** (errada): Não fornece buffer controlável.<br>**D** (errada): Ineficiente e propenso a perder ou repetir arquivos. |
| 28 | **B** | 1.1 | Baseia o ajuste no uso observado.<br>**A** (errada): Continua amplo.<br>**C** (errada): O Trusted Advisor não reescreve políticas.<br>**D** (errada): Causa interrupções em produção. |
| 29 | **C** | 1.2 | O ALB autentica antes de encaminhar ao target.<br>**A** (errada): O WAF não autentica usuários.<br>**B** (errada): Security groups filtram rede, não identidades.<br>**D** (errada): IAM não é para usuários finais, e o ALB não valida essa assinatura. |
| 30 | **A** | 2.1 | Serviço GraphQL gerenciado com tempo real.<br>**B** (errada): Exige gerenciar servidores.<br>**C** (errada): Não oferece GraphQL gerenciado nem subscriptions.<br>**D** (errada): Não é uma API GraphQL. |
| 31 | **D** | 4.2 | Desconto relevante para tarefas que toleram interrupção.<br>**A** (errada): Aumenta custo e operação.<br>**B** (errada): Reserved Instances não se aplicam ao Fargate.<br>**C** (errada): Aumenta o custo. |
| 32 | **A** | 4.1 | Visão organizacional de métricas e recomendações de armazenamento.<br>**B** (errada): Detecta atividade incomum de API.<br>**C** (errada): Rastreia requisições.<br>**D** (errada): Procura vulnerabilidades. |
| 33 | **B** | 1.3 | Reduz drasticamente as chamadas do S3 ao KMS.<br>**A** (errada): Viola o requisito.<br>**C** (errada): Não reduz o número de requisições.<br>**D** (errada): Abandona a chave KMS. |
| 34 | **B** | 3.2 | Ajusta o número de tarefas conforme a demanda.<br>**A** (errada): Não adiciona capacidade.<br>**C** (errada): Fargate não usa instâncias do cliente.<br>**D** (errada): Não é automático. |
| 35 | **A** | 1.3 | Protege sem prazo definido até ser removido por quem tem permissão.<br>**B** (errada): Expira independentemente da investigação.<br>**C** (errada): Não pode ser removida quando a investigação terminar.<br>**D** (errada): Não impede exclusão manual. |
| 36 | **D** | 3.3 | Data warehouse colunar e massivamente paralelo.<br>**A** (errada): Cache em memória.<br>**B** (errada): Não suporta junções complexas.<br>**C** (errada): Banco transacional, limitado para essa escala analítica. |
| 37 | **C** | 2.2 | Caminho de contingência de baixo custo.<br>**A** (errada): Mais resiliente, porém bem mais caro.<br>**B** (errada): NAT gateway não fornece conectividade híbrida.<br>**D** (errada): Peering não conecta redes on-premises. |
| 38 | **A** | 1.3 | Centraliza agendamento e retenção.<br>**B** (errada): Os backups automáticos do RDS têm limite de 35 dias.<br>**C** (errada): Réplica não é backup.<br>**D** (errada): Exige código próprio. |
| 39 | **C** | 4.2 | Usa aprendizado de máquina para identificar gastos anormais.<br>**A** (errada): Faz estimativas.<br>**B** (errada): Controla limites de serviço.<br>**D** (errada): Fornece dados brutos sem alertar. |
| 40 | **B, E** | 1.2 | Sem essa regra a conexão ao endpoint é bloqueada. A aplicação acessa o serviço por IPs privados.<br>**A** (errada): Gateway endpoints só existem para S3 e DynamoDB.<br>**C** (errada): Usa o caminho por endpoints públicos.<br>**D** (errada): O serviço não é acessado por peering. |
| 41 | **B** | 1.2 | Nega toda requisição que não venha pelo endpoint.<br>**A** (errada): Não restringe quem acessa o bucket de fora da VPC.<br>**C** (errada): Não impede acessos externos ao bucket.<br>**D** (errada): Buckets não têm security groups. |
| 42 | **C** | 3.5 | BI gerenciado com integração ao Athena.<br>**A** (errada): Pipeline de ingestão.<br>**B** (errada): Voltado a métricas e logs operacionais.<br>**D** (errada): Preparação de dados. |
| 43 | **D** | 3.4 | Funções leves na borda para manipulação simples em grande escala.<br>**A** (errada): Mais caro e indicado para lógica mais pesada.<br>**B** (errada): Adiciona latência regional.<br>**C** (errada): Alto custo e operação. |
| 44 | **C** | 1.1 | Permite o compartilhamento de VPC dentro da organização.<br>**A** (errada): Gerencia acesso de pessoas, não compartilha subnets.<br>**B** (errada): Conecta redes distintas, sem compartilhar subnets.<br>**D** (errada): Cria cópias separadas, não compartilha. |
| 45 | **B** | 1.2 | Agrega achados e avalia controles de postura.<br>**A** (errada): Investiga a causa de achados específicos.<br>**C** (errada): Coleta evidências para auditorias.<br>**D** (errada): Registra chamadas de API. |
| 46 | **A** | 3.2 | Mantém ambientes inicializados quando necessários.<br>**B** (errada): Não afeta o cold start.<br>**C** (errada): Reserva capacidade, mas não pré-inicializa ambientes.<br>**D** (errada): Não elimina cold start. |
| 47 | **C** | 1.2 | Concede acesso temporário e específico.<br>**A** (errada): Acesso amplo e compartilhamento de credenciais.<br>**B** (errada): Cria identidades, o que o requisito evita.<br>**D** (errada): Expõe a qualquer pessoa e depende do script. |
| 48 | **D** | 3.2 | Processadores Arm da AWS costumam oferecer melhor preço-desempenho.<br>**A** (errada): Pior preço-desempenho.<br>**B** (errada): GPU não beneficia esse perfil.<br>**C** (errada): Aumenta custo sem ganho esperado. |
| 49 | **A** | 1.3 | O ACM renova automaticamente enquanto a validação permanecer.<br>**B** (errada): Navegadores não confiam nele.<br>**C** (errada): Certificados importados não são renovados pelo ACM.<br>**D** (errada): Mais operação e pontos de falha. |
| 50 | **D** | 2.2 | Oferece failover mais rápido e leitura nas standbys.<br>**A** (errada): A standby desse modelo não aceita leituras.<br>**B** (errada): Promoção manual e sem proteção contra falha da zona.<br>**C** (errada): Muito mais lento. |
| 51 | **A** | 4.1 | Quem faz a requisição paga por ela e pela transferência.<br>**B** (errada): Organizam custos da própria conta.<br>**C** (errada): Fornece métricas, não muda quem paga.<br>**D** (errada): Apenas registra requisições. |
| 52 | **D, E** | 2.2 | Permite gravações nas duas regiões com replicação gerenciada. As duas regiões atendem e o tráfego sai da que falhar.<br>**A** (errada): Não atende RTO próximo de zero.<br>**B** (errada): Não sobrevive à perda da região.<br>**C** (errada): É backup and restore, com RTO alto. |
| 53 | **A** | 4.2 | Evita pagar computação fora do expediente.<br>**B** (errada): Cobra também fora do uso.<br>**C** (errada): Aumenta o custo.<br>**D** (errada): Volumes não podem ser reduzidos e a computação continua cobrada. |
| 54 | **C** | 2.2 | O grupo passa a substituir instâncias reprovadas pelo ALB.<br>**A** (errada): Aumenta a frequência das métricas, não substitui instâncias.<br>**B** (errada): O status do EC2 não testa a aplicação.<br>**D** (errada): Atrasa ainda mais a substituição. |
| 55 | **D** | 1.3 | Aplica criptografia de camada dupla no servidor com chaves do KMS.<br>**A** (errada): Reduz chamadas ao KMS, com uma única camada.<br>**B** (errada): TLS protege o trânsito, não adiciona camada em repouso.<br>**C** (errada): Uma única camada com chave do cliente. |
| 56 | **C** | 2.1 | A mensagem fica invisível enquanto é processada, e a idempotência cobre reentregas.<br>**A** (errada): Não altera o tempo de invisibilidade.<br>**B** (errada): Aumentaria as execuções duplicadas.<br>**D** (errada): Retenção não evita reentrega. |
| 57 | **B** | 1.1 | Analisa políticas baseadas em recurso e aponta acessos externos.<br>**A** (errada): Inspector procura vulnerabilidades em workloads.<br>**C** (errada): Mostra acessos ocorridos, não todos os possíveis.<br>**D** (errada): Alto esforço e sujeito a erros. |
| 58 | **C** | 2.2 | O ambiente anterior permanece disponível para rollback.<br>**A** (errada): Modifica servidores existentes.<br>**B** (errada): Atualização in-place, não imutável.<br>**D** (errada): Há indisponibilidade e rollback difícil. |
| 59 | **D** | 2.2 | Mantém um servidor standby em outra zona com failover automático.<br>**A** (errada): A falha da zona causa indisponibilidade.<br>**B** (errada): Ponto único de falha.<br>**C** (errada): Volumes EBS não atravessam zonas. |
| 60 | **A** | 4.1 | Camada de menor custo para retenção longa com restauração rara.<br>**B** (errada): Volumes custam mais que snapshots arquivados.<br>**C** (errada): Duplica o armazenamento.<br>**D** (errada): Aumenta o custo. |
| 61 | **D** | 3.3 | Motor de busca com relevância, busca aproximada e agregações.<br>**A** (errada): Data warehouse analítico.<br>**B** (errada): Banco de grafos.<br>**C** (errada): Não oferece busca textual por relevância. |
| 62 | **B** | 4.4 | Mantém o tráfego na rede privada e evita a cobrança do uso de IPs públicos.<br>**A** (errada): Mantém o uso de IPs públicos e adiciona custo.<br>**C** (errada): Expõe e encarece o tráfego interno.<br>**D** (errada): Adiciona cobrança por processamento. |
| 63 | **A** | 4.2 | A capacidade acompanha a demanda sem perder redundância.<br>**B** (errada): Continua pagando o pico.<br>**C** (errada): Cria ponto único de falha.<br>**D** (errada): Reduz disponibilidade. |
| 64 | **C** | 2.1 | Permite migração incremental sem mudar o endereço.<br>**A** (errada): Aumenta o acoplamento.<br>**B** (errada): Alto risco e não é gradual.<br>**D** (errada): Não cria microsserviços. |
| 65 | **C** | 2.2 | Recupera a instância na mesma zona preservando ID, IP privado e volumes EBS.<br>**A** (errada): É manual e muda a identidade da instância.<br>**B** (errada): Não trata falha de hardware.<br>**D** (errada): Não recupera a instância. |

## Contagem
61 questões de escolha única e 4 de múltipla resposta (Q12, Q26, Q40, Q52).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 5, 12, 14, 19, 23, 24, 28, 29, 33, 35, 38, 40, 41, 44, 45, 47, 49, 55, 57 | | |
| D2 Resilient | 10, 17, 20, 21, 22, 25, 27, 30, 37, 50, 52, 54, 56, 58, 59, 64, 65 | | |
| D3 High-Performing | 2, 3, 6, 7, 11, 13, 15, 16, 26, 34, 36, 42, 43, 46, 48, 61 | | |
| D4 Cost-Optimized | 1, 4, 8, 9, 18, 31, 32, 39, 51, 53, 60, 62, 63 | | |
