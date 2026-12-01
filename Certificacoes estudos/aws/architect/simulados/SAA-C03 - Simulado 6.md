---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 6
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 6 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 6".

---

**Q1.** Uma empresa precisa proteger um servidor de jogos baseado em UDP, exposto por um Network Load Balancer, contra ataques DDoS sofisticados, com visibilidade e apoio especializado. Qual serviço atende?
- [ ] A. AWS WAF associado diretamente ao Network Load Balancer.
- [ ] B. AWS Shield Advanced protegendo os recursos do load balancer.
- [ ] C. Amazon Inspector em todas as instâncias do jogo.
- [ ] D. Amazon Cognito para autenticar os pacotes dos jogadores.

**Q2.** Um banco usa o AWS Organizations com OUs de produção e desenvolvimento. Um administrador de uma conta de desenvolvimento anexou a si mesmo a política AdministratorAccess, mas continua sem conseguir criar recursos do Amazon Redshift. A OU de desenvolvimento tem uma SCP que não permite esse serviço. O que explica o comportamento?
- [ ] A. A política AdministratorAccess leva até 24 horas para se propagar nas contas que pertencem a uma OU.
- [ ] B. Políticas gerenciadas pela AWS não valem em contas membro, sendo necessária uma política criada pelo cliente.
- [ ] C. A SCP só se aplica ao usuário root, e o erro vem de um security group que bloqueia a API do Redshift.
- [ ] D. A SCP define o limite máximo de permissões da conta, então a política IAM não pode conceder o que ela não permite.

**Q3.** Um bucket recebe downloads de objetos de vários GB, e uma aplicação em EC2 na mesma região precisa baixá-los o mais rápido possível. Qual técnica melhora o desempenho?
- [ ] A. Habilitar o S3 Transfer Acceleration na mesma região.
- [ ] B. Baixar cada objeto em uma única requisição sequencial com um timeout maior configurado no cliente.
- [ ] C. Fazer requisições paralelas por intervalos de bytes usando o AWS SDK.
- [ ] D. Mover os objetos para S3 Standard-IA.

**Q4.** Uma empresa opera ativa-passiva em duas regiões. O failover atual depende de alterar registros DNS manualmente, e a diretoria quer um mecanismo com controle explícito de quando alternar, com verificações de segurança que evitem ativar as duas regiões por engano. Qual serviço atende?
- [ ] A. Amazon Application Recovery Controller com routing controls e regras de segurança.
- [ ] B. Roteamento por latência no Route 53 com health checks na página inicial de cada região.
- [ ] C. AWS Systems Manager Parameter Store guardando o nome da região ativa para os operadores.
- [ ] D. Registros ponderados no Route 53 editados manualmente pela equipe durante o incidente.

**Q5.** Uma empresa mantém logs de aplicação no CloudWatch Logs com retenção infinita, e o custo de armazenamento cresce sem parar. A norma exige 90 dias consultáveis e 5 anos arquivados. Qual solução tem o MENOR custo?
- [ ] A. Definir retenção de 90 dias sem nenhuma cópia, para eliminar o custo de armazenamento antigo.
- [ ] B. Enviar todos os logs para uma tabela DynamoDB com TTL de 5 anos em vez do CloudWatch.
- [ ] C. Definir retenção de 90 dias nos log groups e exportar ou entregar uma cópia ao S3 com lifecycle para arquivamento.
- [ ] D. Manter a retenção infinita no CloudWatch Logs e apagar manualmente os registros a cada 5 anos, usando consultas do Logs Insights quando necessário.

**Q6.** Uma empresa quer conectar duas VPCs apenas para consumir um serviço específico de baixo volume, e os CIDRs se sobrepõem. Ela quer evitar o custo e a complexidade de um Transit Gateway com NAT. Qual opção é adequada?
- [ ] A. Uma VPN entre as VPCs com roteamento direto.
- [ ] B. Mover uma das VPCs para outra região sem alterar o CIDR.
- [ ] C. VPC peering com rotas para os CIDRs sobrepostos.
- [ ] D. AWS PrivateLink expondo somente o serviço.

**Q7.** Uma empresa precisa migrar 200 TB de um sistema de arquivos on-premises para o S3. O link de internet é de 1 Gbps compartilhado e o prazo é de 3 meses. A equipe quer saber se a transferência pela rede é viável usando metade da banda. O que o cálculo indica e qual ação tomar?
- [ ] A. Levaria cerca de 37 dias a 500 Mbps, então usar o AWS DataSync com limite de banda atende ao prazo.
- [ ] B. Levaria cerca de 400 dias a 500 Mbps, então a transferência pela rede é inviável e deve ser descartada.
- [ ] C. Levaria cerca de 150 dias a 500 Mbps, então é preciso contratar um link dedicado antes de começar.
- [ ] D. Levaria cerca de 5 dias a 500 Mbps, então um script com a AWS CLI sem controle de banda atende com folga.

**Q8.** Uma aplicação orientada a eventos recebe rajadas de milhares de mensagens, processadas por Lambda a partir do SQS. As funções gastam a maior parte do tempo esperando respostas de rede. A empresa quer aumentar a vazão. Quais ações ajudam? (Selecione DUAS.)
- [ ] A. Aumentar o timeout para o máximo.
- [ ] B. Diminuir a concorrência reservada para 1.
- [ ] C. Ajustar a concorrência máxima do event source mapping conforme o que o destino suporta.
- [ ] D. Reduzir o tamanho do lote para 1 e processar sequencialmente.
- [ ] E. Processar em lote e fazer as chamadas de rede do lote em paralelo, relatando falhas parciais.

**Q9.** Uma aplicação de três camadas será implantada em uma VPC. Os usuários vêm da internet, e a auditoria exige que servidores de aplicação e banco de dados não sejam alcançáveis diretamente. Qual desenho de subnets atende com a menor exposição?
- [ ] A. ALB em subnets privadas e aplicação e banco em subnets públicas com NAT gateway para a saída.
- [ ] B. ALB em subnets públicas, aplicação em subnets privadas e banco em subnets privadas sem rota para a internet.
- [ ] C. ALB e aplicação em subnets públicas, com o banco em subnets privadas protegidas por um security group.
- [ ] D. Todas as camadas em subnets públicas, usando security groups restritivos para bloquear acessos diretos.

**Q10.** Uma empresa quer que um administrador possa gerenciar uma chave KMS, mas não consiga usá-la para descriptografar dados. Uma role de aplicação pode usá-la, mas não administrá-la. Como atender?
- [ ] A. Definir na key policy declarações separadas de administração e de uso, para principals distintos.
- [ ] B. Conceder kms:* às duas roles e confiar no procedimento interno para que cada uma use só o que deve.
- [ ] C. Usar uma chave gerenciada pela AWS e restringir o acesso por políticas de identidade das roles.
- [ ] D. Criar duas chaves, uma de administração e outra de uso, com o mesmo alias na conta.

**Q11.** Uma empresa executa um job de lote de 6 horas em uma instância que não pode ser interrompida, uma vez por dia. Ela quer o menor custo sem pagar por ociosidade. Qual opção é a MAIS adequada?
- [ ] A. Instância On-Demand iniciada antes do job e encerrada ao terminar.
- [ ] B. Reserved Instance de 3 anos com a instância ligada o dia todo.
- [ ] C. Spot Instance sem tratamento de interrupção.
- [ ] D. Dedicated Host com reserva de 1 ano.

**Q12.** Um processo precisa aplicar a mesma transformação a milhões de arquivos já existentes em um bucket S3, em paralelo, com controle de falhas e relatório de resultados, sem servidores. Qual opção é a MAIS adequada?
- [ ] A. Uma única função Lambda que liste e processe sequencialmente todos os objetos do bucket.
- [ ] B. Notificações de eventos do S3, que disparam uma função para cada objeto já existente no bucket.
- [ ] C. Step Functions com Distributed Map lendo a lista de objetos e invocando o processamento em paralelo.
- [ ] D. Um script em uma instância EC2 que copie os arquivos para o disco e os processe um a um.

**Q13.** Uma aplicação usa RDS for MySQL e precisa de uma cópia legível em outra região que possa ser promovida em um desastre, com custo menor que migrar de motor. Qual solução atende?
- [ ] A. Um RDS Proxy na outra região.
- [ ] B. Snapshots automáticos mantidos na região atual.
- [ ] C. Uma implantação Multi-AZ na região atual.
- [ ] D. Uma cross-region read replica do RDS for MySQL.

**Q14.** Uma empresa quer proteger um bucket com dados críticos contra exclusão por credenciais comprometidas. Quais medidas aumentam a proteção? (Selecione DUAS.)
- [ ] A. Mudar os objetos para S3 Standard-IA.
- [ ] B. Habilitar versionamento com MFA Delete.
- [ ] C. Habilitar o S3 static website hosting.
- [ ] D. Replicar os objetos para um bucket em outra conta com permissões isoladas.
- [ ] E. Habilitar o S3 Transfer Acceleration no bucket.

**Q15.** Um provedor quer que o DNS responda com base na localização do usuário, para cumprir uma exigência de que usuários da União Europeia sejam atendidos apenas por infraestrutura europeia. Qual política usar no Route 53?
- [ ] A. Ponderada, com pesos maiores para a região europeia.
- [ ] B. Geolocalização, com um registro para a Europa e um padrão para os demais.
- [ ] C. Latência, com registros nas regiões europeias e americanas e health checks em cada uma delas.
- [ ] D. Resposta de múltiplos valores com health checks.

**Q16.** Uma empresa precisa catalogar quais recursos têm backup e comprovar a auditores que os planos de backup atendem a controles definidos, como frequência e retenção. Qual recurso atende?
- [ ] A. AWS Artifact com os relatórios SOC da AWS.
- [ ] B. AWS CloudTrail Lake com consultas manuais.
- [ ] C. Amazon CloudWatch com um dashboard de métricas dos volumes.
- [ ] D. AWS Backup Audit Manager com frameworks e relatórios.

**Q17.** Uma empresa serve uma API em várias Availability Zones, e cada requisição passa por um serviço interno que escolhe aleatoriamente um destino em qualquer zona. A fatura mostra alto custo entre zonas. Qual abordagem reduz o custo preservando a redundância?
- [ ] A. Preferir roteamento para destinos saudáveis na mesma zona, mantendo capacidade em várias zonas para failover.
- [ ] B. Fazer as chamadas internas passarem pelo endereço público do load balancer.
- [ ] C. Encaminhar o tráfego interno por um NAT gateway central.
- [ ] D. Concentrar todos os serviços em uma única zona para eliminar o tráfego entre zonas, usando instâncias maiores para compensar a perda de capacidade nas demais.

**Q18.** Uma empresa hospeda uma API em uma região e usuários em outro continente reclamam de latência no estabelecimento de conexões TLS. As respostas não podem ser armazenadas em cache. O CloudFront ainda pode ajudar?
- [ ] A. Não, porque o CloudFront só traz benefícios quando todas as respostas são armazenadas em cache na borda, de modo que respostas dinâmicas seguem o mesmo caminho de antes.
- [ ] B. Não, porque o CloudFront não aceita métodos HTTP diferentes de GET e HEAD para as origens.
- [ ] C. Sim, pois o TLS é terminado na borda próxima ao usuário e o tráfego segue à origem pela rede da AWS com conexões reaproveitadas.
- [ ] D. Sim, mas somente se a API for convertida para um site estático hospedado em um bucket S3.

**Q19.** Uma aplicação precisa suportar picos de milhares de leituras por segundo de um perfil de usuário armazenado em um banco relacional. A camada web deve escalar horizontalmente sem estado. Qual combinação é a MAIS adequada?
- [ ] A. Um NLB na frente do banco de dados para distribuir as leituras entre as conexões abertas.
- [ ] B. Auto Scaling de servidores com cópia local do banco sincronizada a cada hora em cada um.
- [ ] C. Auto Scaling de servidores sem estado atrás de um ALB, com cache em ElastiCache na frente do banco.
- [ ] D. Um servidor web de grande porte com o banco instalado no mesmo host para reduzir a latência.

**Q20.** Um ambiente RDS acumula snapshots manuais antigos de bancos já excluídos. Qual afirmação orienta a redução de custo?
- [ ] A. Snapshots manuais não geram cobrança depois que o banco é excluído.
- [ ] B. Reduzir a retenção dos backups automáticos também remove os snapshots manuais.
- [ ] C. Snapshots manuais são excluídos automaticamente junto com a instância que os originou, portanto não exigem nenhuma ação de limpeza por parte da equipe.
- [ ] D. Snapshots manuais permanecem até serem excluídos, então é preciso revisá-los e removê-los quando não forem necessários.

**Q21.** Uma aplicação crítica tem dependência de um único NAT gateway e de um banco Single-AZ, embora os servidores estejam em duas zonas. Quais mudanças removem os pontos únicos de falha? (Selecione DUAS.)
- [ ] A. Aumentar o tamanho dos servidores da aplicação.
- [ ] B. Criar um NAT gateway em cada zona com rotas locais.
- [ ] C. Habilitar monitoramento detalhado do EC2.
- [ ] D. Converter o banco para Multi-AZ.
- [ ] E. Adicionar um segundo internet gateway à VPC.

**Q22.** Uma empresa quer que desenvolvedores obtenham credenciais para a AWS CLI sem access keys de longo prazo nos notebooks, usando o mesmo login corporativo do console. Qual solução atende?
- [ ] A. Gravar as access keys do root em um cofre de senhas acessível aos desenvolvedores autorizados.
- [ ] B. Configurar a AWS CLI com o IAM Identity Center e fazer login por SSO para obter credenciais temporárias.
- [ ] C. Compartilhar um perfil da CLI com as credenciais de uma role de desenvolvimento copiadas do console.
- [ ] D. Criar um usuário IAM por desenvolvedor com access keys e uma política que exija sua rotação mensal.

**Q23.** Uma empresa quer detectar e registrar quem lê objetos de um bucket com documentos sigilosos. As trilhas atuais do CloudTrail registram apenas eventos de gerenciamento. O que configurar?
- [ ] A. Habilitar métricas de requisição do S3 no CloudWatch para o bucket.
- [ ] B. Habilitar o Amazon Macie no bucket para registrar cada leitura de objeto.
- [ ] C. Habilitar VPC Flow Logs nas VPCs que acessam o bucket sigiloso.
- [ ] D. Habilitar eventos de dados do S3 no CloudTrail para o bucket sigiloso.

**Q24.** Um laboratório precisa de um sistema de arquivos compartilhado acessível por Linux via NFS, com suporte a clones e snapshots instantâneos, para migrar um servidor ZFS on-premises mantendo esses recursos. Qual serviço atende?
- [ ] A. Amazon EFS.
- [ ] B. Amazon FSx for OpenZFS.
- [ ] C. Amazon S3 com versionamento.
- [ ] D. Amazon FSx for Windows File Server.

**Q25.** Uma empresa quer bloquear consultas DNS feitas por instâncias da VPC para domínios maliciosos conhecidos, inclusive quando usadas para exfiltrar dados. Qual recurso atende de forma gerenciada?
- [ ] A. AWS WAF associado à VPC com regras contra os nomes de domínio maliciosos.
- [ ] B. Uma hosted zone privada vazia criada para cada domínio malicioso conhecido usado pela equipe.
- [ ] C. Route 53 Resolver DNS Firewall com listas de domínios bloqueados associado às VPCs.
- [ ] D. NACLs bloqueando a porta 53 de saída para todos os destinos das subnets.

**Q26.** Uma equipe quer que um crawler e jobs de ETL rodem em sequência com dependências sempre que novos dados chegarem, sem servidores. Qual opção atende com o MENOR esforço dentro do ecossistema de ETL?
- [ ] A. Amazon Athena com consultas salvas.
- [ ] B. AWS Glue workflows com triggers.
- [ ] C. AWS Transfer Family com um workflow de usuários.
- [ ] D. Um cron em EC2 chamando a AWS CLI.

**Q27.** Uma frota atrás de um ALB sofre quando uma versão nova falha logo após iniciar: instâncias são lançadas e encerradas repetidamente e o serviço degrada. A empresa quer que a atualização via instance refresh volte automaticamente se algo der errado. O que configurar?
- [ ] A. Instance refresh com auto rollback e alarmes do CloudWatch como critério de falha.
- [ ] B. Aumentar o health check grace period para que as instâncias defeituosas continuem em serviço.
- [ ] C. Definir o percentual mínimo saudável como zero para acelerar a troca das instâncias.
- [ ] D. Desabilitar os health checks do ELB durante todas as atualizações do grupo.

**Q28.** Uma empresa tem um RDS Oracle com licença incluída e quer reduzir custos de licenciamento a longo prazo, aceitando refatorar o banco. Qual caminho o arquiteto deve avaliar?
- [ ] A. Mover o Oracle para EC2 com a mesma licença paga por hora.
- [ ] B. Migrar para Aurora PostgreSQL com apoio da conversão de esquema e do AWS DMS.
- [ ] C. Aumentar a classe da instância para reduzir o número de licenças contratadas junto ao fornecedor.
- [ ] D. Adicionar read replicas do Oracle para dividir as licenças.

**Q29.** Uma empresa de logística recebe atualizações de rastreamento que precisam ser processadas por pacote na ordem de chegada. O volume é de 20 mil mensagens por segundo em picos, e consumidores precisam reler dados das últimas 24 horas. Qual solução atende?
- [ ] A. Fila SQS FIFO com um único message group para manter todos os pacotes em ordem global.
- [ ] B. Fila SQS Standard com o código do pacote como atributo e ordenação feita pelo consumidor.
- [ ] C. Tópico SNS Standard com assinaturas HTTP para cada consumidor do rastreamento.
- [ ] D. Amazon Kinesis Data Streams usando o código do pacote como partition key.

**Q30.** Uma empresa precisa que um endpoint de API em uma região continue atendendo caso a região falhe, usando um domínio próprio e implantações em duas regiões com API Gateway regional. Qual configuração atende?
- [ ] A. Cache habilitado no stage com TTL longo para atender enquanto a região estiver fora.
- [ ] B. Um segundo stage na mesma API e região, com o domínio apontando para o stage principal.
- [ ] C. Domínio personalizado nas duas regiões com registros de failover no Route 53 e health checks.
- [ ] D. Uma API otimizada para borda em uma única região, que replica o backend automaticamente.

**Q31.** Um sistema de pedidos precisa executar uma sequência de reservar estoque, cobrar o cliente e agendar a entrega em serviços independentes. Se a entrega falhar, a cobrança e a reserva devem ser desfeitas. Qual padrão e serviço atendem?
- [ ] A. Um tópico SNS que dispare as três operações em paralelo sem acompanhar os resultados.
- [ ] B. Uma transação distribuída com bloqueio nos bancos dos três serviços até o fim de todas as etapas.
- [ ] C. Saga orquestrada no Step Functions, com tratamento de erro que executa as ações compensatórias.
- [ ] D. Três filas SQS encadeadas que repetem a etapa com falha indefinidamente até ela funcionar.

**Q32.** Uma aplicação web precisa se proteger contra as vulnerabilidades web mais comuns com o MENOR esforço, sem que a equipe escreva regras próprias. A aplicação é publicada pelo CloudFront. O que fazer?
- [ ] A. Associar à distribuição um web ACL do AWS WAF com grupos de regras gerenciadas pela AWS.
- [ ] B. Habilitar o Amazon GuardDuty para inspecionar o conteúdo de cada requisição recebida.
- [ ] C. Restringir o security group da origem para aceitar apenas as portas 80 e 443.
- [ ] D. Escrever uma CloudFront Function que analise cada requisição e rejeite padrões considerados suspeitos.

**Q33.** Uma aplicação sofre latência alta porque cada requisição abre uma nova conexão com o banco. São milhares de clientes de curta duração. Qual serviço melhora o desempenho sem alterar o banco?
- [ ] A. Amazon DynamoDB Accelerator.
- [ ] B. Amazon RDS Proxy.
- [ ] C. AWS Database Migration Service.
- [ ] D. Amazon CloudFront.

**Q34.** Uma função Lambda precisa apenas ler itens de uma tabela DynamoDB específica e gravar os próprios logs. Hoje usa uma role com dynamodb:* em todos os recursos. Qual alteração aplica privilégio mínimo?
- [ ] A. Permitir somente as ações de leitura necessárias no ARN da tabela e de seus índices usados, além da escrita no log group.
- [ ] B. Permitir ações de leitura do DynamoDB em todos os recursos e manter os logs como estão hoje.
- [ ] C. Manter a role atual e adicionar uma resource policy na função que limite quem pode invocá-la.
- [ ] D. Permitir dynamodb:* apenas no ARN da tabela e manter a política de acesso total ao CloudWatch para permitir o diagnóstico de problemas.

**Q35.** Um banco de dados NoSQL distribuído replica os dados entre nós e precisa de armazenamento local de altíssimas IOPS. A aplicação tolera perder um nó inteiro. Qual escolha é a MAIS adequada?
- [ ] A. Instâncias com volumes EBS sc1 em RAID 1.
- [ ] B. Instâncias otimizadas para armazenamento com instance store NVMe.
- [ ] C. Instâncias de uso geral com volumes EBS st1.
- [ ] D. Instâncias com um EFS compartilhado entre os nós para centralizar o armazenamento dos dados.

**Q36.** Uma carga científica roda continuamente com instâncias que precisam de milhares de GB de memória para manter um banco em memória. Qual categoria de instância deve ser considerada?
- [ ] A. Instâncias com aceleradores de inferência dimensionadas pela quantidade de vCPUs necessária para a carga.
- [ ] B. Instâncias otimizadas para memória de alta capacidade, como as famílias X ou High Memory.
- [ ] C. Instâncias otimizadas para computação.
- [ ] D. Instâncias expansíveis da família T.

**Q37.** Uma empresa guarda no S3 arquivos temporários de processamento que só são úteis por 3 dias. Eles se acumulam há meses. Qual solução tem o MENOR esforço e custo?
- [ ] A. Habilitar versionamento para controlar a idade dos arquivos temporários.
- [ ] B. Mover os arquivos temporários para S3 Standard-IA após 3 dias.
- [ ] C. Criar uma regra de lifecycle que expire os objetos do prefixo temporário após 3 dias.
- [ ] D. Executar diariamente uma instância EC2 que liste e apague os arquivos antigos.

**Q38.** Uma empresa tem uma norma que exige rotação anual da chave KMS gerenciada pelo cliente usada no S3, sem recriptografar os objetos existentes nem alterar a aplicação. O que ocorre ao habilitar a rotação automática?
- [ ] A. O KMS cria uma nova chave com outro ID e a aplicação precisa ser atualizada para usar o novo ARN.
- [ ] B. O KMS cria novo material de chave e mantém o anterior para descriptografar dados antigos, com o mesmo ID de chave.
- [ ] C. O KMS recriptografa automaticamente todos os objetos do S3 com o novo material de chave criado.
- [ ] D. O material anterior é destruído e os objetos antigos precisam ser restaurados a partir de um backup mantido antes da rotação.

**Q39.** Um serviço de envio de notificações precisa processar cada mensagem em um horário específico definido pelo usuário, de minutos a meses no futuro, com milhões de agendamentos. Qual serviço atende com o MENOR esforço?
- [ ] A. Uma função Lambda que aguarde dentro da execução até o horário definido.
- [ ] B. Uma instância EC2 com um crontab contendo uma linha para cada notificação.
- [ ] C. Amazon EventBridge Scheduler com um agendamento único por notificação.
- [ ] D. Filas SQS com delay configurado para o horário escolhido pelo usuário.

**Q40.** Uma empresa quer consultar com SQL, no mesmo comando, dados do data warehouse Redshift e arquivos Parquet históricos no S3, sem carregá-los. Qual recurso atende?
- [ ] A. Amazon RDS read replica.
- [ ] B. Amazon Redshift Spectrum.
- [ ] C. AWS Glue DataBrew.
- [ ] D. AWS DataSync.

**Q41.** Uma empresa roda contêineres no ECS sobre EC2 e as instâncias ficam em média 20% utilizadas. A equipe quer pagar apenas pelos recursos que as tarefas pedem, sem gerenciar instâncias. Qual opção avaliar?
- [ ] A. Mover o cluster para Dedicated Hosts.
- [ ] B. Dobrar o número de tarefas para elevar a utilização das instâncias.
- [ ] C. Migrar as tarefas para AWS Fargate com CPU e memória ajustadas à necessidade.
- [ ] D. Aumentar o tamanho das instâncias para acomodar mais tarefas em cada uma.

**Q42.** Uma empresa quer que um aplicativo móvel funcione offline e sincronize os dados com a nuvem quando a conexão voltar, notificando outros usuários em tempo real por GraphQL. Qual serviço é o MAIS adequado no backend?
- [ ] A. AWS AppSync.
- [ ] B. Amazon SQS.
- [ ] C. Amazon MQ.
- [ ] D. AWS Transfer Family.

**Q43.** Um aplicativo expõe uma API pelo API Gateway e a autorização depende de um token emitido por um sistema proprietário legado, que precisa ser validado por regras personalizadas. Qual mecanismo usar?
- [ ] A. Um Cognito user pool authorizer.
- [ ] B. Um Lambda authorizer.
- [ ] C. Autorização AWS_IAM.
- [ ] D. Uma API key com usage plan.

**Q44.** Um sistema global precisa de um banco SQL distribuído, compatível com PostgreSQL, serverless, com gravações ativas em mais de uma região e consistência forte. Qual serviço deve ser avaliado?
- [ ] A. RDS for PostgreSQL com read replicas entre regiões.
- [ ] B. Aurora Global Database com gravações na região secundária.
- [ ] C. Amazon Aurora DSQL em configuração multi-região.
- [ ] D. Amazon Redshift com compartilhamento de dados.

**Q45.** Uma empresa permite acesso de funcionários remotos a aplicações internas e quer deixar de usar VPN, concedendo acesso por aplicação com base na identidade e na postura do dispositivo. Qual serviço atende?
- [ ] A. AWS Site-to-Site VPN.
- [ ] B. AWS Direct Connect.
- [ ] C. AWS Client VPN.
- [ ] D. AWS Verified Access.

**Q46.** Uma empresa tem um cluster Apache Kafka on-premises e quer migrar para um serviço gerenciado mantendo as APIs, os clientes e o ecossistema Kafka. Qual serviço atende?
- [ ] A. Amazon SQS FIFO.
- [ ] B. Amazon Kinesis Data Streams com um stream em modo de capacidade on-demand.
- [ ] C. Amazon Data Firehose.
- [ ] D. Amazon Managed Streaming for Apache Kafka (MSK).

**Q47.** Uma empresa de software permite que clientes enviem arquivos a um bucket central. Cada requisição autenticada de um cliente deve receber credenciais temporárias que permitam acesso apenas ao prefixo daquele cliente. Há milhares de clientes e a empresa quer manter uma única role. Qual abordagem atende?
- [ ] A. Criar uma role IAM para cada cliente com permissão no respectivo prefixo e escolhê-la em tempo de execução.
- [ ] B. Atualizar a bucket policy a cada requisição para permitir somente o prefixo do cliente que está ativo.
- [ ] C. Assumir a role com uma session policy que restrinja o acesso ao prefixo do cliente autenticado.
- [ ] D. Assumir a role com acesso a todo o bucket e confiar que o cliente use somente o próprio prefixo.

**Q48.** Uma empresa precisa garantir que conexões a um banco RDS for PostgreSQL sejam sempre criptografadas, rejeitando clientes sem TLS. Qual configuração atende?
- [ ] A. Instalar um certificado do ACM na instância do banco por meio do console do RDS.
- [ ] B. Colocar o banco em subnets privadas e permitir conexões somente do security group da aplicação.
- [ ] C. Habilitar a criptografia em repouso do banco com uma chave KMS gerenciada pelo cliente.
- [ ] D. Definir o parâmetro rds.force_ssl no parameter group e configurar os clientes para validar o certificado.

**Q49.** Uma empresa armazena no EFS dados de desenvolvimento que podem ser recriados e não precisam sobreviver à perda de uma zona. Qual opção reduz o custo?
- [ ] A. Manter o EFS Regional com throughput provisionado ajustado ao pico de uso da equipe de desenvolvimento.
- [ ] B. Migrar para volumes io2 com Multi-Attach.
- [ ] C. Replicar o EFS para outra região.
- [ ] D. Usar um sistema de arquivos EFS One Zone com lifecycle para Infrequent Access.

**Q50.** Uma empresa copia snapshots de EBS todos os dias para auditoria, e nunca apaga os antigos. Qual ação reduz o custo com o MENOR esforço?
- [ ] A. Usar o Amazon Data Lifecycle Manager com regras de retenção que excluam os snapshots expirados.
- [ ] B. Excluir manualmente todos os snapshots uma vez por ano, incluindo os mais recentes, mantendo apenas os criados na última semana.
- [ ] C. Converter os snapshots em volumes st1 para armazená-los a um custo menor.
- [ ] D. Copiar cada snapshot para uma segunda região para dividir o custo de armazenamento.

**Q51.** Uma aplicação web tem tráfego quase nulo fora do horário comercial e usa Fargate com 10 tarefas fixas. Qual mudança reduz o custo mantendo a disponibilidade?
- [ ] A. Configurar Service Auto Scaling com mínimo menor, distribuído entre zonas, e escala conforme a demanda.
- [ ] B. Aumentar o tamanho de cada tarefa e manter as 10.
- [ ] C. Reduzir permanentemente o serviço para uma única tarefa em uma zona para pagar o mínimo possível durante todo o dia.
- [ ] D. Trocar as tarefas por instâncias EC2 grandes sempre ligadas.

**Q52.** Uma organização quer impedir que principals de fora dela acessem os buckets S3 de qualquer conta membro, mesmo que alguém escreva uma bucket policy permissiva. Os acessos legítimos feitos por serviços AWS precisam continuar. Qual controle central atende?
- [ ] A. Uma SCP que negue acessos ao S3 quando o principal não pertencer à organização da empresa.
- [ ] B. Um permissions boundary em todas as roles das contas membro limitando o acesso ao próprio S3.
- [ ] C. O IAM Access Analyzer configurado com a organização como zona de confiança em todas as regiões para revisão semanal dos achados.
- [ ] D. Uma resource control policy que negue acesso a principals fora da organização, com exceção para serviços AWS.

**Q53.** Uma API precisa processar requisições que levam cerca de 200 ms, com tráfego que vai de zero a milhares de requisições simultâneas em segundos. A equipe quer o MENOR esforço operacional e nenhum servidor para dimensionar. Qual opção de computação é a MAIS adequada?
- [ ] A. Um cluster EKS com nós fixos no pico.
- [ ] B. Um Auto Scaling group de EC2 com escala por CPU, com instâncias pré-aquecidas.
- [ ] C. Uma instância EC2 de grande porte.
- [ ] D. AWS Lambda, com atenção às cotas de concorrência da conta.

**Q54.** Uma empresa precisa liberar para um parceiro uma lista de IPs fixos de saída das suas aplicações, que rodam em subnets privadas de duas zonas. Qual solução fornece endereços previsíveis?
- [ ] A. Um internet gateway com Elastic IP associado diretamente a ele.
- [ ] B. NAT gateways em cada zona, cada um com um Elastic IP informado ao parceiro.
- [ ] C. IPs públicos automáticos atribuídos a cada instância da aplicação.
- [ ] D. Um Application Load Balancer com os IPs atuais informados ao parceiro.

**Q55.** Uma aplicação de e-commerce precisa de um banco relacional compatível com PostgreSQL, com armazenamento que cresça automaticamente e até 15 réplicas de leitura com baixo atraso. Qual opção atende?
- [ ] A. Amazon Aurora PostgreSQL.
- [ ] B. Amazon DynamoDB.
- [ ] C. Amazon Redshift.
- [ ] D. PostgreSQL em EC2 com volumes EBS.

**Q56.** Uma empresa quer que uma aplicação implantada em várias contas e regiões tenha a mesma infraestrutura de base, incluindo o ambiente de DR, aplicada e atualizada de forma centralizada. Qual recurso atende?
- [ ] A. Um template do CloudFormation executado manualmente em cada conta.
- [ ] B. AMIs compartilhadas entre as contas.
- [ ] C. AWS CloudFormation StackSets.
- [ ] D. AWS Config com um agregador multi-conta.

**Q57.** Um serviço usa DynamoDB e a empresa quer poder recuperar a tabela para qualquer segundo dos últimos dias após corrupção causada por uma aplicação. O que habilitar?
- [ ] A. Global tables em uma segunda região.
- [ ] B. DAX com várias réplicas.
- [ ] C. DynamoDB Streams com retenção padrão apenas.
- [ ] D. Point-in-time recovery na tabela.

**Q58.** Uma empresa tem várias VPCs que acessam intensamente o mesmo conjunto de serviços da AWS por interface endpoints, criados em cada VPC, e o custo por hora dos endpoints cresceu muito. As VPCs já estão ligadas por um Transit Gateway. Qual arquitetura pode reduzir o custo?
- [ ] A. Centralizar os interface endpoints em uma VPC compartilhada, com resolução DNS privada para as demais pelo Transit Gateway.
- [ ] B. Substituir os interface endpoints por um internet gateway e IPs públicos em todas as VPCs para que o tráfego saia diretamente de cada uma delas.
- [ ] C. Criar um gateway endpoint para cada um desses serviços em todas as VPCs.
- [ ] D. Duplicar os endpoints em mais zonas para dividir o volume de cada um.

**Q59.** Uma empresa tem um backend em EC2 atrás de um ALB e quer migrar gradualmente rotas específicas para funções Lambda, mantendo o mesmo domínio. Qual solução atende com o MENOR esforço?
- [ ] A. Fazer o backend em EC2 receber as rotas migradas e invocar as funções como intermediário.
- [ ] B. Registrar as funções Lambda como targets em target groups e criar regras por caminho no ALB.
- [ ] C. Criar um novo domínio para as funções e alterar todos os clientes para escolherem o endereço certo.
- [ ] D. Substituir o ALB por um NLB e usar as funções como targets de listeners TCP separados.

**Q60.** Uma carga com instâncias EC2 críticas precisa de baixa probabilidade de que duas delas falhem juntas por problema de hardware. São 6 instâncias em uma região com 3 zonas. Qual estratégia atende?
- [ ] A. Spread placement group distribuído entre as três zonas.
- [ ] B. Todas as instâncias em um único Dedicated Host.
- [ ] C. Instâncias de maior porte em uma única subnet.
- [ ] D. Cluster placement group em uma única zona.

**Q61.** Uma empresa precisa de resiliência e alta largura de banda no AWS Direct Connect, agregando várias conexões do mesmo tipo na mesma localidade como um único link lógico. Qual recurso atende ao requisito de agregação?
- [ ] A. Direct Connect gateway.
- [ ] B. Transit Gateway peering.
- [ ] C. VPN CloudHub.
- [ ] D. Link Aggregation Group (LAG).

**Q62.** Um portal de notícias recebe picos súbitos quando publica matérias de grande repercussão. As páginas são geradas dinamicamente, mas são iguais para todos os leitores anônimos por pelo menos um minuto. Os servidores não escalam rápido o suficiente. Qual mudança absorve melhor os picos?
- [ ] A. Colocar o CloudFront na frente e armazenar em cache as páginas anônimas com TTL curto.
- [ ] B. Aumentar o tamanho das instâncias e manter todas as requisições indo diretamente para elas.
- [ ] C. Enfileirar as requisições de leitura dos leitores no SQS para processá-las quando houver capacidade.
- [ ] D. Habilitar sticky sessions no load balancer para concentrar cada leitor em um servidor.

**Q63.** Uma empresa quer receber recomendações de compra de Savings Plans baseadas no uso histórico antes de assumir um compromisso. Onde obtê-las?
- [ ] A. Nas recomendações de Savings Plans do AWS Cost Explorer.
- [ ] B. No AWS Artifact, na seção de acordos.
- [ ] C. No Amazon CloudWatch, em Contributor Insights, analisando os principais consumidores.
- [ ] D. No AWS Health Dashboard.

**Q64.** Uma empresa precisa que a aplicação em ECS receba a senha do banco sem que ela apareça na task definition nem na imagem do contêiner. Qual configuração atende?
- [ ] A. Declarar a senha no campo environment da task definition e restringir quem pode descrever as tarefas por meio de políticas IAM.
- [ ] B. Referenciar o segredo do Secrets Manager no campo secrets da task definition e dar permissão à task execution role.
- [ ] C. Incluir a senha em um arquivo dentro da imagem armazenada em um repositório privado do ECR.
- [ ] D. Passar a senha como argumento de comando do contêiner no momento em que o serviço é criado.

**Q65.** Um sistema usa EC2 com dados em volumes EBS. A empresa quer recuperar um servidor inteiro em outra região em caso de desastre, com RPO de 24 horas e MENOR esforço operacional. Qual solução atende?
- [ ] A. Manter na região de DR um servidor idêntico ligado e sincronizado por scripts de cópia.
- [ ] B. Habilitar o Multi-Attach nos volumes para um servidor na outra região.
- [ ] C. Usar o AWS Backup para criar backups diários das instâncias com cópia para a região de DR.
- [ ] D. Criar snapshots diários mantidos somente na região de origem dos volumes.

---

# ✅ GABARITO — Simulado 6

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **B** | 1.2 | Oferece proteção ampliada de rede e transporte com suporte especializado.<br>**A** (errada): O WAF não se associa a NLB.<br>**C** (errada): Não mitiga DDoS.<br>**D** (errada): Não protege contra ataques volumétricos. |
| 2 | **D** | 1.1 | A permissão efetiva precisa ser permitida pela SCP e pela política IAM.<br>**A** (errada): Não há esse atraso.<br>**B** (errada): Políticas gerenciadas funcionam normalmente.<br>**C** (errada): SCPs se aplicam a usuários e roles das contas membro, e security groups não controlam a API. |
| 3 | **C** | 3.1 | Aumenta o throughput agregado do download.<br>**A** (errada): O ganho é para longas distâncias.<br>**B** (errada): Limita o throughput.<br>**D** (errada): Não acelera. |
| 4 | **A** | 2.2 | Permite alternar o tráfego de forma controlada com salvaguardas.<br>**B** (errada): Ativa as duas regiões e não dá controle explícito.<br>**C** (errada): Não controla tráfego.<br>**D** (errada): Sem salvaguardas contra erro. |
| 5 | **C** | 4.1 | Mantém o período consultável e arquiva o restante em armazenamento barato.<br>**A** (errada): Não atende aos 5 anos.<br>**B** (errada): Custo alto e perde a consulta de logs.<br>**D** (errada): Continua pagando o armazenamento mais caro. |
| 6 | **D** | 4.4 | Funciona com CIDRs sobrepostos e cobra apenas pelo endpoint e volume.<br>**A** (errada): Sobreposição impede o roteamento direto.<br>**B** (errada): A sobreposição permanece.<br>**C** (errada): Peering não aceita sobreposição. |
| 7 | **A** | 3.5 | 200 TB são cerca de 1.600.000 gigabits; a 0,5 Gbps são cerca de 3,2 milhões de segundos.<br>**B** (errada): O cálculo superestima o tempo.<br>**C** (errada): O cálculo superestima o tempo.<br>**D** (errada): O cálculo está errado em quase uma ordem de grandeza. |
| 8 | **C, E** | 3.2 | Permite mais execuções paralelas dentro do limite seguro. Aproveita o tempo de espera e evita reprocessar itens bem-sucedidos.<br>**A** (errada): Não aumenta a vazão.<br>**B** (errada): Serializa o processamento.<br>**D** (errada): Reduz a eficiência. |
| 9 | **B** | 1.2 | Só o load balancer é exposto.<br>**A** (errada): Inverte a arquitetura e impede o acesso dos usuários.<br>**C** (errada): Os servidores ficariam alcançáveis pela rota pública.<br>**D** (errada): Aumenta a exposição. |
| 10 | **A** | 1.1 | Separa as funções na própria política da chave.<br>**B** (errada): Não há separação técnica.<br>**C** (errada): A key policy de chaves gerenciadas não pode ser alterada.<br>**D** (errada): Não separa funções sobre a mesma chave e aliases são únicos. |
| 11 | **A** | 4.2 | Paga só pelas horas de uso sem risco de interrupção.<br>**B** (errada): Paga 24 horas para usar 6.<br>**C** (errada): O job não pode ser interrompido.<br>**D** (errada): Muito mais caro. |
| 12 | **C** | 2.1 | Processa grandes conjuntos em paralelo com tratamento de falhas e resultados.<br>**A** (errada): Estoura o limite de 15 minutos.<br>**B** (errada): Eventos não são gerados para objetos antigos.<br>**D** (errada): Servidor e processamento lento. |
| 13 | **D** | 2.2 | Atende leituras na outra região e pode ser promovida.<br>**A** (errada): Proxy não mantém dados.<br>**B** (errada): Não há cópia legível na outra região.<br>**C** (errada): É regional. |
| 14 | **B, D** | 1.3 | A exclusão definitiva de versões passa a exigir MFA. Mantém uma cópia fora do alcance das credenciais da conta de origem.<br>**A** (errada): Classe não impede exclusão.<br>**C** (errada): Não tem relação com proteção.<br>**E** (errada): Não protege dados. |
| 15 | **B** | 3.4 | Decide pela localização do usuário de forma determinística.<br>**A** (errada): Não considera a localização.<br>**C** (errada): Pode direcionar um europeu a outra região.<br>**D** (errada): Não considera a localização. |
| 16 | **D** | 1.3 | Avalia a conformidade dos backups com controles e gera relatórios.<br>**A** (errada): Trata da conformidade da AWS, não da empresa.<br>**B** (errada): Mostra chamadas, sem avaliar controles de backup.<br>**C** (errada): Não comprova conformidade. |
| 17 | **A** | 4.4 | Reduz o tráfego entre zonas sem perder redundância.<br>**B** (errada): Aumenta o custo.<br>**C** (errada): Adiciona cobrança.<br>**D** (errada): Perde redundância. |
| 18 | **C** | 3.4 | Mesmo sem cache, reduz a latência de conexão.<br>**A** (errada): Há ganhos para conteúdo dinâmico.<br>**B** (errada): Todos os métodos usuais podem ser permitidos.<br>**D** (errada): Não é necessário. |
| 19 | **C** | 2.1 | A web escala e o cache absorve as leituras.<br>**A** (errada): Não adiciona capacidade de leitura.<br>**B** (errada): Cópias defasadas e com estado.<br>**D** (errada): Não escala horizontalmente. |
| 20 | **D** | 4.3 | Eles não expiram automaticamente e geram custo de armazenamento.<br>**A** (errada): Continuam sendo cobrados.<br>**B** (errada): A retenção automática não os afeta.<br>**C** (errada): Eles persistem após a exclusão. |
| 21 | **B, D** | 2.2 | Cada zona passa a ter saída independente. Há failover automático para outra zona.<br>**A** (errada): Não remove os pontos únicos.<br>**C** (errada): Só melhora métricas.<br>**E** (errada): Uma VPC aceita um internet gateway, que já é altamente disponível. |
| 22 | **B** | 1.1 | Usa a identidade corporativa e credenciais de curta duração.<br>**A** (errada): Root nunca deve ter chaves.<br>**C** (errada): Compartilhamento sem individualização.<br>**D** (errada): Mantém chaves de longo prazo. |
| 23 | **D** | 1.3 | Registra operações em objetos como GetObject, com a identidade.<br>**A** (errada): Mostra contagens, sem a identidade.<br>**B** (errada): Macie classifica dados, não audita leituras.<br>**C** (errada): Não identificam objetos nem principals. |
| 24 | **B** | 3.1 | Serviço gerenciado com recursos do ZFS acessível por NFS.<br>**A** (errada): Não oferece clones instantâneos do ZFS.<br>**C** (errada): Não é sistema de arquivos NFS.<br>**D** (errada): Voltado a SMB. |
| 25 | **C** | 1.2 | Filtra consultas DNS feitas pelo resolver da VPC.<br>**A** (errada): O WAF não se associa a VPCs para DNS.<br>**B** (errada): Não é gerenciável nem acompanha listas.<br>**D** (errada): Quebraria a resolução legítima e não filtra por domínio. |
| 26 | **B** | 3.5 | Orquestra crawlers e jobs com dependências.<br>**A** (errada): Não orquestra jobs.<br>**C** (errada): Voltado ao recebimento de arquivos.<br>**D** (errada): Exige servidor. |
| 27 | **A** | 2.2 | Reverte para a configuração anterior quando há falha.<br>**B** (errada): Mantém o problema em produção.<br>**C** (errada): Pode derrubar o serviço inteiro.<br>**D** (errada): Remove a detecção de falhas. |
| 28 | **B** | 4.3 | Elimina a licença comercial.<br>**A** (errada): Não elimina o custo de licença e aumenta a operação.<br>**C** (errada): Pode aumentar o custo.<br>**D** (errada): Aumenta o licenciamento. |
| 29 | **D** | 2.1 | Escala com shards, preserva ordem por chave e permite releitura.<br>**A** (errada): Um único grupo limita o throughput e não há releitura.<br>**B** (errada): Não garante ordem nem permite releitura.<br>**C** (errada): Não garante ordem nem replay. |
| 30 | **C** | 2.2 | O DNS direciona para a região saudável sob o mesmo nome.<br>**A** (errada): O cache reside na mesma região.<br>**B** (errada): Mesma região.<br>**D** (errada): Não replica o backend. |
| 31 | **C** | 2.1 | Coordena as etapas e desfaz as anteriores quando há falha.<br>**A** (errada): Sem controle de sequência nem compensação.<br>**B** (errada): Acopla os serviços e não é suportado entre bancos independentes dessa forma.<br>**D** (errada): Não desfaz as etapas já concluídas. |
| 32 | **A** | 1.2 | Regras prontas e mantidas cobrem ameaças comuns.<br>**B** (errada): GuardDuty não filtra requisições.<br>**C** (errada): Não analisa o conteúdo.<br>**D** (errada): Exige criar e manter regras. |
| 33 | **B** | 3.3 | Reutiliza conexões em um pool gerenciado.<br>**A** (errada): Serve apenas ao DynamoDB.<br>**C** (errada): É para migração.<br>**D** (errada): Não faz pooling de conexões de banco. |
| 34 | **A** | 1.1 | Restringe ações e recursos ao necessário.<br>**B** (errada): Permite ler todas as tabelas.<br>**C** (errada): Não reduz as permissões da execução.<br>**D** (errada): Ainda permite escrever e excluir. |
| 35 | **B** | 3.1 | Altíssimo desempenho local, e a replicação cobre a perda do nó.<br>**A** (errada): HDD frio e lento.<br>**C** (errada): HDD não atende IOPS altas.<br>**D** (errada): Latência de rede maior. |
| 36 | **B** | 3.2 | Projetadas para grandes bancos em memória.<br>**A** (errada): Voltadas a machine learning.<br>**C** (errada): Baixa proporção de memória.<br>**D** (errada): Pouca memória e CPU por créditos. |
| 37 | **C** | 4.1 | Exclusão automática gerenciada pelo S3.<br>**A** (errada): Aumenta o armazenamento.<br>**B** (errada): Há mínimo de 30 dias e os arquivos continuariam armazenados.<br>**D** (errada): Custo e operação desnecessários. |
| 38 | **B** | 1.3 | Nada muda para a aplicação e os objetos antigos continuam legíveis.<br>**A** (errada): O ID e o ARN permanecem.<br>**C** (errada): Dados existentes não são recriptografados.<br>**D** (errada): O material antigo é preservado. |
| 39 | **C** | 2.1 | Gerencia milhões de agendamentos únicos com alvos AWS.<br>**A** (errada): Limite de 15 minutos.<br>**B** (errada): Não escala e exige operação.<br>**D** (errada): O atraso máximo é de 15 minutos. |
| 40 | **B** | 3.5 | Consulta dados no S3 a partir do Redshift.<br>**A** (errada): Não consulta S3.<br>**C** (errada): Preparação visual de dados.<br>**D** (errada): Apenas transfere dados. |
| 41 | **C** | 4.2 | Cobra pelos recursos das tarefas e elimina a capacidade ociosa de instâncias.<br>**A** (errada): Aumenta o custo.<br>**B** (errada): Cria trabalho desnecessário.<br>**D** (errada): Pode aumentar a ociosidade. |
| 42 | **A** | 2.1 | API GraphQL gerenciada com assinaturas em tempo real e suporte à sincronização.<br>**B** (errada): Fila não oferece API de dados nem tempo real ao cliente.<br>**C** (errada): Broker de mensagens, sem API GraphQL.<br>**D** (errada): Transferência de arquivos. |
| 43 | **B** | 1.2 | Executa lógica própria para validar o token e devolver uma política.<br>**A** (errada): Valida somente tokens do user pool.<br>**C** (errada): Exige assinatura SigV4 com credenciais AWS.<br>**D** (errada): Não é mecanismo de autorização. |
| 44 | **C** | 3.3 | Banco SQL distribuído serverless com ativo-ativo e consistência forte.<br>**A** (errada): Réplicas são somente leitura e assíncronas.<br>**B** (errada): Há uma única região primária de escrita.<br>**D** (errada): É para análises. |
| 45 | **D** | 1.2 | Fornece acesso sem VPN avaliando políticas por requisição.<br>**A** (errada): Conecta redes, não usuários por aplicação.<br>**B** (errada): É um link físico para redes.<br>**C** (errada): Continua sendo uma VPN. |
| 46 | **D** | 3.5 | Kafka gerenciado compatível com os clientes existentes.<br>**A** (errada): Fila com API própria.<br>**B** (errada): Usa APIs próprias.<br>**C** (errada): Serviço de entrega, não um cluster Kafka. |
| 47 | **C** | 1.1 | A permissão da sessão é a interseção entre a role e a política de sessão.<br>**A** (errada): Esbarra em cotas e contraria a role única.<br>**B** (errada): Causa conflitos entre clientes simultâneos e não escala.<br>**D** (errada): Não há isolamento. |
| 48 | **D** | 1.3 | O servidor passa a exigir TLS.<br>**A** (errada): Esse certificado não é configurado dessa forma no RDS.<br>**B** (errada): Restringe a origem sem exigir TLS.<br>**C** (errada): Não trata o trânsito. |
| 49 | **D** | 4.1 | Menor preço para dados recriáveis em uma zona.<br>**A** (errada): Custo maior.<br>**B** (errada): Muito mais caro.<br>**C** (errada): Aumenta o custo. |
| 50 | **A** | 4.1 | Automatiza a criação e a exclusão conforme a retenção.<br>**B** (errada): Manual e arrisca perder dados necessários.<br>**C** (errada): Volumes custam mais que snapshots.<br>**D** (errada): Aumenta o custo. |
| 51 | **A** | 4.2 | Paga pelas tarefas apenas quando necessárias.<br>**B** (errada): Aumenta o custo.<br>**C** (errada): Perde disponibilidade e não suporta o horário comercial.<br>**D** (errada): Custo fixo. |
| 52 | **D** | 1.1 | RCPs limitam centralmente as permissões máximas sobre os recursos.<br>**A** (errada): SCPs restringem somente os principals das próprias contas, não os externos.<br>**B** (errada): Boundaries não afetam principals externos.<br>**C** (errada): Identifica acessos externos, mas não os bloqueia. |
| 53 | **D** | 3.2 | Escala por requisição sem gerenciar servidores.<br>**A** (errada): Capacidade ociosa e operação maior.<br>**B** (errada): Escala mais lentamente e exige operação.<br>**C** (errada): Não escala e é ponto único de falha. |
| 54 | **B** | 1.2 | Toda a saída usa os IPs fixos dos NAT gateways.<br>**A** (errada): Internet gateway não recebe Elastic IP.<br>**C** (errada): Mudam quando as instâncias são substituídas.<br>**D** (errada): ALB não é caminho de saída e seus IPs mudam. |
| 55 | **A** | 3.3 | Armazenamento elástico compartilhado e até 15 Aurora Replicas.<br>**B** (errada): Não é relacional nem compatível com PostgreSQL.<br>**C** (errada): Data warehouse.<br>**D** (errada): Exige gestão do armazenamento e das réplicas. |
| 56 | **C** | 2.2 | Implanta e atualiza stacks em várias contas e regiões a partir de um ponto.<br>**A** (errada): Manual e sujeito a divergências.<br>**B** (errada): Cobrem imagens, não a infraestrutura.<br>**D** (errada): Observa a configuração, sem implantá-la. |
| 57 | **D** | 2.2 | Permite restaurar para um instante dentro da janela de recuperação.<br>**A** (errada): A corrupção seria replicada.<br>**B** (errada): É um cache.<br>**C** (errada): Exigiria reconstrução manual e tem janela curta. |
| 58 | **A** | 4.4 | Reduz o número de endpoints, devendo-se comparar com o processamento do Transit Gateway.<br>**B** (errada): Muda o requisito de acesso privado.<br>**C** (errada): Gateway endpoints só atendem S3 e DynamoDB.<br>**D** (errada): Aumenta o custo por hora. |
| 59 | **B** | 2.1 | O ALB pode encaminhar rotas diretamente para Lambda.<br>**A** (errada): Mantém o acoplamento e adiciona latência.<br>**C** (errada): Muda o domínio.<br>**D** (errada): NLB não roteia por caminho nem aceita Lambda como target. |
| 60 | **A** | 2.2 | Coloca cada instância em hardware distinto.<br>**B** (errada): Concentra tudo em um hardware.<br>**C** (errada): Não isola hardware.<br>**D** (errada): Aumenta a falha correlacionada. |
| 61 | **D** | 3.4 | Agrupa conexões em um link lógico para somar banda.<br>**A** (errada): Estende acesso a várias VPCs e regiões.<br>**B** (errada): Interliga Transit Gateways.<br>**C** (errada): Conecta filiais por VPN. |
| 62 | **A** | 2.1 | A borda atende a maior parte das requisições e protege a origem.<br>**B** (errada): Não acompanha picos súbitos.<br>**C** (errada): Leituras de páginas precisam de resposta imediata.<br>**D** (errada): Não reduz a carga e pode desequilibrar. |
| 63 | **A** | 4.2 | Calculam o compromisso sugerido a partir do uso anterior.<br>**B** (errada): Trata de conformidade.<br>**C** (errada): Não recomenda compras.<br>**D** (errada): Informa eventos de serviço. |
| 64 | **B** | 1.2 | O ECS injeta o valor na inicialização sem expô-lo na definição.<br>**A** (errada): A senha aparece na definição.<br>**C** (errada): A imagem passa a conter o segredo.<br>**D** (errada): Fica visível na configuração. |
| 65 | **C** | 2.2 | Agenda, copia e restaura de forma gerenciada.<br>**A** (errada): Custo e operação maiores que o necessário.<br>**B** (errada): Multi-Attach não atravessa zonas nem regiões.<br>**D** (errada): Não protege contra perda da região. |

## Contagem
62 questões de escolha única e 3 de múltipla resposta (Q8, Q14, Q21).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 1, 2, 9, 10, 14, 16, 22, 23, 25, 32, 34, 38, 43, 45, 47, 48, 52, 54, 64 | | |
| D2 Resilient | 4, 12, 13, 19, 21, 27, 29, 30, 31, 39, 42, 56, 57, 59, 60, 62, 65 | | |
| D3 High-Performing | 3, 7, 8, 15, 18, 24, 26, 33, 35, 36, 40, 44, 46, 53, 55, 61 | | |
| D4 Cost-Optimized | 5, 6, 11, 17, 20, 28, 37, 41, 49, 50, 51, 58, 63 | | |
