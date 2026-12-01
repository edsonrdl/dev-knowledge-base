---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 1
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 1 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 1".

---

**Q1.** Uma tabela DynamoDB de uma aplicação nova tem tráfego imprevisível, com longos períodos sem requisições e picos súbitos. Qual modo de capacidade equilibra custo e disponibilidade com o MENOR esforço?
- [ ] A. Modo provisionado com capacidade reservada de 3 anos no pico.
- [ ] B. Modo provisionado fixo na média de uso, com retries na aplicação.
- [ ] C. Modo provisionado fixo no valor do maior pico esperado.
- [ ] D. Modo on-demand.

**Q2.** Uma empresa delega aos desenvolvedores a criação de roles IAM para funções Lambda. A segurança precisa garantir que nenhuma role criada por eles tenha mais permissões do que um conjunto aprovado, sem revisar cada role manualmente. Qual solução atende?
- [ ] A. Habilitar o IAM Access Analyzer para bloquear automaticamente roles com permissões acima do conjunto aprovado.
- [ ] B. Permitir a criação de roles somente quando um permissions boundary aprovado for anexado, usando uma condição na política IAM.
- [ ] C. Anexar uma política gerenciada somente leitura ao grupo dos desenvolvedores para limitar as roles que eles criam.
- [ ] D. Conceder aos desenvolvedores apenas leitura no IAM e exigir que peçam cada role por chamado à equipe de segurança.

**Q3.** Um aplicativo móvel precisa permitir que usuários se cadastrem com e-mail ou com login social e depois chamem uma API no Amazon API Gateway. A equipe não quer desenvolver nem operar um serviço de autenticação. Qual solução atende?
- [ ] A. Armazenar usuários e senhas em uma tabela DynamoDB e validar o login em um Lambda authorizer.
- [ ] B. Criar um usuário IAM para cada usuário do aplicativo e assinar as chamadas com Signature Version 4.
- [ ] C. Usar um Amazon Cognito user pool com federação social e um Cognito authorizer na API.
- [ ] D. Usar o IAM Identity Center para cadastrar os usuários finais do aplicativo e atribuir permission sets.

**Q4.** Uma empresa precisa criptografar objetos no S3 com chaves cujo uso fique registrado para auditoria, com controle sobre quem pode usá-las e rotação automática. A equipe quer o MENOR esforço operacional. Qual opção atende?
- [ ] A. Criptografia no cliente com chaves armazenadas em um cluster AWS CloudHSM.
- [ ] B. SSE-S3 com as chaves gerenciadas pelo Amazon S3.
- [ ] C. SSE-KMS com uma chave gerenciada pelo cliente, com rotação automática habilitada.
- [ ] D. SSE-C com chaves geradas e enviadas pela aplicação a cada requisição.

**Q5.** Instâncias em subnets privadas transferem vários terabytes por dia de e para o Amazon S3 na mesma região através de um NAT gateway, e a fatura de processamento de dados está alta. Qual mudança reduz o custo com o MENOR esforço?
- [ ] A. Criar um interface endpoint para o S3 em todas as Availability Zones.
- [ ] B. Criar um gateway endpoint para o S3 e associá-lo às route tables privadas.
- [ ] C. Substituir o NAT gateway por vários NAT gateways na mesma Availability Zone.
- [ ] D. Mover as instâncias para subnets públicas com Elastic IPs.

**Q6.** Um banco de dados autogerenciado em EC2 precisa de 80.000 IOPS consistentes, latência baixa e armazenamento persistente de alta durabilidade. Qual tipo de volume EBS é o MAIS adequado?
- [ ] A. st1.
- [ ] B. sc1.
- [ ] C. io2 Block Express.
- [ ] D. Instance store NVMe.

**Q7.** Uma empresa tem uso de computação estável há meses, distribuído entre EC2, Fargate e Lambda, e pretende mudar de famílias de instância e de região no próximo ano. Ela quer desconto com a MAIOR flexibilidade. O que contratar?
- [ ] A. Standard Reserved Instances.
- [ ] B. EC2 Instance Savings Plans.
- [ ] C. Capacity Reservations sob demanda.
- [ ] D. Compute Savings Plans.

**Q8.** Instâncias EC2 em subnets privadas gravam e leem dados no Amazon S3 e no DynamoDB. A política de segurança proíbe que esse tráfego passe pela internet, e a empresa não quer custos adicionais de processamento de dados. O que o arquiteto deve fazer?
- [ ] A. Criar gateway endpoints para S3 e DynamoDB e associá-los às route tables das subnets privadas.
- [ ] B. Criar um NAT gateway em cada Availability Zone e restringir a saída com security groups.
- [ ] C. Anexar um internet gateway à VPC e atribuir Elastic IPs às instâncias das subnets privadas.
- [ ] D. Criar interface endpoints para S3 e DynamoDB em cada Availability Zone e apontar a aplicação para eles.

**Q9.** Um processo de aprovação de crédito tem várias etapas com chamadas a serviços AWS, ramificações condicionais, novas tentativas e uma espera de até 5 dias por uma decisão humana. A empresa quer visualizar o estado de cada execução. Qual solução atende?
- [ ] A. Várias filas SQS encadeadas com o estado do processo mantido apenas nas mensagens.
- [ ] B. Uma única função Lambda que coordene as etapas e aguarde a decisão antes de terminar.
- [ ] C. Um workflow Standard do AWS Step Functions com callback por task token para a etapa humana.
- [ ] D. Um workflow Express do AWS Step Functions com um estado de espera de 5 dias.

**Q10.** Uma aplicação em EC2 usa a senha de um banco Amazon RDS gravada em um arquivo de configuração. A auditoria exige rotação automática a cada 30 dias e nenhuma credencial armazenada na instância. Qual solução tem o MENOR esforço operacional?
- [ ] A. Colocar a senha no user data de um launch template e substituir as instâncias a cada 30 dias.
- [ ] B. Guardar a credencial no AWS Secrets Manager com rotação automática e lê-la em tempo de execução usando a role da instância.
- [ ] C. Criptografar o arquivo de configuração com uma chave do AWS KMS e distribuí-lo novamente a cada troca de senha.
- [ ] D. Guardar a senha como SecureString no Parameter Store e escrever uma rotina própria em cron para trocá-la a cada 30 dias.

**Q11.** Uma empresa tem um banco Amazon RDS for PostgreSQL em produção sem criptografia. Uma nova norma exige criptografia em repouso. Uma janela curta de manutenção está disponível. Qual procedimento o arquiteto deve seguir?
- [ ] A. Criar uma read replica criptografada da instância sem criptografia e depois promovê-la a primária.
- [ ] B. Criar um snapshot, copiá-lo com criptografia habilitada, restaurar uma nova instância a partir da cópia e redirecionar a aplicação.
- [ ] C. Habilitar a criptografia padrão do Amazon EBS na região e reiniciar a instância do banco.
- [ ] D. Modificar a instância atual, marcando a opção de criptografia e aplicando a mudança imediatamente, sem aguardar a próxima janela de manutenção definida.

**Q12.** Uma empresa precisa transferir periodicamente milhões de arquivos de um servidor NFS on-premises para o Amazon S3 pela rede, com verificação de integridade, agendamento e MENOR esforço operacional. Qual serviço atende?
- [ ] A. Script próprio com a AWS CLI executado por cron em um servidor local.
- [ ] B. AWS Database Migration Service.
- [ ] C. Amazon Kinesis Video Streams.
- [ ] D. AWS DataSync.

**Q13.** Uma empresa exige que sua infraestrutura possa ser recriada em outra região de forma consistente e repetível durante um desastre, evitando configurações manuais e diferenças entre ambientes. Qual abordagem o arquiteto deve adotar?
- [ ] A. Definir a infraestrutura em templates do AWS CloudFormation parametrizados por região e testá-los periodicamente.
- [ ] B. Criar AMIs das instâncias da região principal e mantê-las armazenadas apenas nessa região.
- [ ] C. Documentar em um runbook os cliques do console necessários e atualizá-lo a cada trimestre.
- [ ] D. Habilitar o AWS Config na região principal para reaplicar os recursos na outra região.

**Q14.** Uma empresa precisa copiar backups de volumes EBS, bancos RDS e tabelas DynamoDB para uma conta isolada, com cópias que não possam ser apagadas antes de 1 ano, mesmo se a conta de origem for comprometida. Qual solução atende com o MENOR esforço operacional?
- [ ] A. Usar AWS Backup com cópia entre contas para um cofre com Vault Lock em modo compliance e retenção mínima de 1 ano.
- [ ] B. Escrever funções Lambda agendadas que criem snapshots e os compartilhem com a conta isolada todos os dias.
- [ ] C. Usar o Amazon Data Lifecycle Manager para reter os snapshots de todos os três serviços por 1 ano.
- [ ] D. Habilitar versionamento em um bucket S3 da conta de origem e exportar para ele todos os snapshots.

**Q15.** Uma empresa armazena documentos no S3. O padrão de acesso é imprevisível e muda ao longo do tempo. Os documentos precisam estar disponíveis em milissegundos, e a empresa não quer pagar taxas de recuperação. Qual classe é a MAIS econômica considerando esses requisitos?
- [ ] A. S3 Standard-Infrequent Access.
- [ ] B. S3 Standard para todos os objetos durante todo o período.
- [ ] C. S3 Intelligent-Tiering.
- [ ] D. S3 Glacier Flexible Retrieval.

**Q16.** Uma distribuição CloudFront atende usuários somente da América do Norte e da Europa. A empresa quer reduzir o custo de entrega, aceitando maior latência para eventuais acessos de outras regiões. O que fazer?
- [ ] A. Alterar a price class da distribuição para incluir apenas os pontos de presença da América do Norte e da Europa.
- [ ] B. Replicar a origem para uma terceira região e usar um origin group.
- [ ] C. Remover o CloudFront e servir os arquivos diretamente de um bucket S3 público com URLs pré-assinadas geradas pela aplicação para cada usuário.
- [ ] D. Reduzir o TTL do cache para zero em todos os behaviors.

**Q17.** Uma empresa precisa rotear eventos gerados por vários serviços AWS e por aplicações próprias para destinos diferentes, com base no conteúdo de cada evento, e adicionar novos consumidores sem alterar os produtores. Qual serviço é o MAIS adequado?
- [ ] A. Amazon EventBridge, com um event bus e regras com event patterns para cada destino.
- [ ] B. Amazon API Gateway, com um método para cada consumidor chamado diretamente pelos produtores.
- [ ] C. Amazon SQS FIFO, com um consumidor central que leia o conteúdo e repasse a cada destino.
- [ ] D. Amazon Data Firehose, com um delivery stream para cada tipo de evento produzido.

**Q18.** Uma aplicação roda em instâncias EC2 em uma única Availability Zone, atrás de um ALB. A empresa quer que ela sobreviva à falha de uma zona e substitua instâncias com problema automaticamente. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Habilitar no Auto Scaling group os health checks do load balancer.
- [ ] B. Aumentar o tamanho das instâncias na zona atual.
- [ ] C. Criar AMIs diárias das instâncias para restaurá-las manualmente quando necessário.
- [ ] D. Configurar o Auto Scaling group em pelo menos duas Availability Zones.
- [ ] E. Criar um segundo ALB na mesma Availability Zone apontando para as mesmas instâncias.

**Q19.** Uma empresa vai migrar para a AWS uma aplicação que usa um broker de mensagens on-premises com os protocolos JMS e AMQP. A diretoria exige mudança mínima no código e serviço gerenciado. Qual opção atende?
- [ ] A. Amazon Kinesis Data Streams.
- [ ] B. Amazon SNS.
- [ ] C. Amazon MQ.
- [ ] D. Amazon SQS.

**Q20.** Um processamento em lote noturno pode ser interrompido e retomado de pontos de checkpoint. Ele roda em instâncias EC2 e a empresa quer o MENOR custo de computação. Qual opção é a MAIS adequada?
- [ ] A. Reserved Instances de 3 anos para a capacidade de pico.
- [ ] B. Dedicated Hosts com pagamento antecipado.
- [ ] C. Spot Instances com vários tipos de instância em um Auto Scaling group.
- [ ] D. On-Demand Instances iniciadas somente no horário do processamento.

**Q21.** Uma empresa abriu uma conta AWS e quer proteger o usuário root seguindo as boas práticas. Quais ações o arquiteto deve recomendar? (Selecione DUAS.)
- [ ] A. Anexar ao usuário root uma política IAM que negue ações em produção.
- [ ] B. Criar access keys do root e armazená-las criptografadas em um bucket S3 privado para emergências.
- [ ] C. Compartilhar a senha do root com os líderes de equipe para evitar um ponto único de falha.
- [ ] D. Não criar access keys para o root e usar identidades com privilégio mínimo no dia a dia.
- [ ] E. Habilitar MFA no usuário root.

**Q22.** Uma equipe detectou um ataque vindo de um único bloco CIDR contra servidores web em uma subnet pública. É preciso bloquear esse bloco rapidamente, na camada da subnet, mantendo o restante do tráfego liberado. Qual ação atende?
- [ ] A. Adicionar à NACL uma regra de deny para o CIDR com número maior que o da regra que libera todo o tráfego.
- [ ] B. Adicionar à NACL da subnet uma regra de entrada de deny para o CIDR, com número menor que o das regras de allow.
- [ ] C. Remover da route table da subnet a rota padrão para o internet gateway.
- [ ] D. Adicionar ao security group dos servidores uma regra de deny para o CIDR do atacante.

**Q23.** Uma função Lambda que faz transformação intensiva em CPU está demorando demais. O código já está otimizado e usa pouca memória. Qual mudança melhora o desempenho com o MENOR esforço?
- [ ] A. Aumentar a memória configurada na função.
- [ ] B. Mover o código para um Lambda layer separado.
- [ ] C. Aumentar a concorrência reservada da função.
- [ ] D. Aumentar o timeout da função para o valor máximo.

**Q24.** Um banco Amazon RDS for MySQL de produção precisa continuar disponível se uma Availability Zone falhar, com failover automático e sem perda de transações confirmadas. A aplicação não pode precisar trocar de endpoint. O que configurar?
- [ ] A. Snapshots automáticos a cada 5 minutos copiados para outra região.
- [ ] B. Uma read replica em outra Availability Zone com promoção manual em caso de falha.
- [ ] C. Uma segunda instância independente com sincronização feita pela própria aplicação.
- [ ] D. Uma implantação Multi-AZ do RDS.

**Q25.** Um catálogo de produtos em DynamoDB recebe leituras muito intensas dos mesmos itens. A empresa precisa reduzir a latência de leitura para microssegundos, aceita consistência eventual e quer mudar pouco o código. Qual solução atende?
- [ ] A. Adicionar o DynamoDB Accelerator (DAX).
- [ ] B. Criar um índice secundário global com os mesmos atributos da tabela.
- [ ] C. Adicionar o Amazon ElastiCache e implementar na aplicação a lógica de cache-aside.
- [ ] D. Aumentar as RCUs provisionadas da tabela.

**Q26.** Analistas precisam executar consultas SQL ocasionais sobre grandes volumes de logs CSV armazenados no S3, sem provisionar servidores. A empresa quer reduzir o tempo e o custo por consulta. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Mover os logs para S3 Glacier Deep Archive antes das consultas.
- [ ] B. Compactar todos os logs em um único arquivo ZIP muito grande.
- [ ] C. Usar o Amazon Athena para consultar os dados diretamente no S3.
- [ ] D. Converter os logs para Parquet particionado por data.
- [ ] E. Carregar todos os logs em um cluster Amazon RDS dimensionado para o pico.

**Q27.** Uma aplicação global usa um banco relacional e precisa de leituras com baixa latência em outras regiões, além de recuperar-se da perda de uma região com RPO de segundos e RTO de cerca de um minuto. Qual solução atende?
- [ ] A. Amazon Aurora com réplicas em três Availability Zones de uma única região.
- [ ] B. Amazon RDS com replicação feita por exportações periódicas para o S3 em outra região.
- [ ] C. Amazon RDS Multi-AZ com cópia automática de snapshots para outra região a cada hora.
- [ ] D. Amazon Aurora Global Database com um cluster secundário em outra região.

**Q28.** Relatórios analíticos pesados executados contra um banco Amazon RDS for PostgreSQL deixam lentas as transações da aplicação. Os relatórios aceitam dados com alguns segundos de atraso. Qual solução atende com o MENOR esforço?
- [ ] A. Executar os relatórios durante a janela de backup automático.
- [ ] B. Criar uma read replica e direcionar os relatórios para o endpoint dela.
- [ ] C. Habilitar Multi-AZ e direcionar os relatórios para a instância standby.
- [ ] D. Aumentar o armazenamento alocado da instância primária.

**Q29.** Uma empresa armazena milhares de arquivos enviados por clientes em buckets S3 e precisa descobrir quais contêm dados pessoais, como números de documentos e de cartões, e gerar achados para a equipe de segurança. Qual serviço atende com o MENOR esforço?
- [ ] A. AWS Config com regras gerenciadas para configurações de buckets.
- [ ] B. Amazon Inspector com varredura contínua habilitada na conta.
- [ ] C. Amazon Macie com jobs de descoberta de dados sensíveis nos buckets.
- [ ] D. Amazon GuardDuty com a proteção para S3 habilitada.

**Q30.** Várias instâncias Linux em diferentes Availability Zones precisam ler e gravar ao mesmo tempo os mesmos arquivos, usando um sistema de arquivos POSIX que cresça automaticamente. Qual opção atende?
- [ ] A. Instance store replicado entre as instâncias com um script agendado.
- [ ] B. Amazon EFS com mount targets em cada Availability Zone.
- [ ] C. Amazon S3 montado como disco local com semântica POSIX completa.
- [ ] D. Um volume Amazon EBS gp3 anexado a todas as instâncias das diferentes zonas.

**Q31.** Uma empresa tem 40 contas no AWS Organizations. A equipe de segurança precisa garantir que ninguém, nem mesmo administradores das contas-membro, consiga desativar o AWS CloudTrail. A solução deve valer automaticamente para contas novas adicionadas às OUs. Qual solução atende com o MENOR esforço operacional?
- [ ] A. Aplicar nas OUs uma SCP que negue as ações de parar, excluir e alterar trilhas do CloudTrail.
- [ ] B. Criar uma regra do AWS Config em cada conta para detectar a desativação e notificar a equipe por SNS.
- [ ] C. Aplicar em cada role de administrador um permissions boundary mantido pela equipe da própria conta.
- [ ] D. Criar em cada conta uma política IAM de deny e anexá-la a todos os usuários e roles existentes.

**Q32.** Uma aplicação web em um Auto Scaling group guarda a sessão do usuário na memória de cada instância. Os usuários são desconectados quando instâncias são encerradas. O que o arquiteto deve fazer para a camada web ficar sem estado?
- [ ] A. Desativar o scale-in do Auto Scaling group para que nenhuma instância seja encerrada.
- [ ] B. Armazenar as sessões em um cluster Amazon ElastiCache replicado, acessível a todas as instâncias.
- [ ] C. Salvar as sessões no instance store de cada instância do grupo.
- [ ] D. Habilitar sticky sessions no Application Load Balancer com duração de 7 dias.

**Q33.** Uma empresa quer acessar instâncias EC2 em subnets privadas para administração, sem abrir portas de entrada, sem bastion host e sem gerenciar chaves SSH, registrando as sessões para auditoria. Qual solução atende?
- [ ] A. Atribuir IPs públicos às instâncias e usar o EC2 Instance Connect a partir de qualquer endereço.
- [ ] B. Criar uma conexão AWS Site-to-Site VPN e distribuir as chaves SSH pelo AWS Secrets Manager.
- [ ] C. Usar o AWS Systems Manager Session Manager, com a role adequada nas instâncias e logs de sessão habilitados.
- [ ] D. Criar um bastion host em uma subnet pública e permitir SSH somente a partir do IP do escritório.

**Q34.** Um ambiente de desenvolvimento em EC2 é usado apenas em horário comercial. A aplicação leva muito tempo para carregar dados na memória na inicialização. A empresa quer parar de pagar computação à noite e retomar rapidamente. O que fazer?
- [ ] A. Manter as instâncias ligadas e trocar para um tipo menor durante a noite.
- [ ] B. Encerrar as instâncias toda noite e recriá-las de uma AMI pela manhã.
- [ ] C. Comprar Reserved Instances de 1 ano para o ambiente.
- [ ] D. Configurar a hibernação das instâncias e agendar a parada e o início.

**Q35.** Uma empresa usa muitos volumes EBS gp2 superdimensionados apenas para obter mais IOPS. Ela quer reduzir custos mantendo o desempenho e sem interromper as aplicações. O que fazer?
- [ ] A. Modificar os volumes para gp3 e provisionar separadamente as IOPS e o throughput necessários.
- [ ] B. Converter os volumes para sc1 e usar RAID 0 para recuperar o desempenho, distribuindo as operações de leitura e gravação entre todos eles.
- [ ] C. Reduzir o tamanho dos volumes gp2 existentes pelo console.
- [ ] D. Converter os volumes para io2 com o mesmo tamanho e as mesmas IOPS.

**Q36.** Uma aplicação serverless baseada em Lambda abre muitas conexões a um banco Amazon Aurora e, durante failovers e picos, ocorrem erros de conexão. O arquiteto quer melhorar a resiliência com o MENOR número de mudanças no código. O que fazer?
- [ ] A. Aumentar a concorrência reservada das funções para abrir conexões mais rapidamente, repetindo em um laço no handler cada conexão que falhar.
- [ ] B. Substituir o Aurora por DynamoDB e reescrever o acesso a dados.
- [ ] C. Colocar o Amazon RDS Proxy entre as funções e o banco e apontar a aplicação para o endpoint do proxy.
- [ ] D. Mover o banco para uma única instância maior sem réplicas.

**Q37.** Uma empresa precisa expor um serviço interno, executado atrás de um Network Load Balancer, para dezenas de VPCs de clientes em outras contas. Algumas VPCs têm CIDRs sobrepostos, e os clientes não podem acessar nenhum outro recurso da VPC do provedor. Qual solução atende?
- [ ] A. Tornar o load balancer público e restringir o acesso por uma lista de IPs dos clientes no security group.
- [ ] B. Conectar todas as VPCs a um AWS Transit Gateway com uma única route table compartilhada.
- [ ] C. Criar VPC peering entre a VPC do provedor e cada VPC de cliente e restringir o acesso com security groups.
- [ ] D. Publicar o serviço com AWS PrivateLink e pedir que cada cliente crie um interface endpoint em sua VPC.

**Q38.** Um Auto Scaling group processa mensagens de uma fila SQS. A CPU fica baixa mesmo quando há grande acúmulo, e o atraso no processamento cresce. Qual política de escalabilidade é a MAIS adequada?
- [ ] A. Step scaling baseado no número de bytes de rede recebidos pelas instâncias.
- [ ] B. Target tracking com uma métrica personalizada de backlog por instância.
- [ ] C. Escalabilidade agendada que dobre a capacidade todos os dias ao meio-dia.
- [ ] D. Target tracking pela utilização média de CPU com alvo de 80%.

**Q39.** Sensores enviam milhares de eventos por segundo. A empresa precisa entregá-los ao S3 quase em tempo real, converter para Parquet e não quer escrever consumidores nem gerenciar capacidade. Qual solução atende com o MENOR esforço?
- [ ] A. Amazon Kinesis Data Streams com um consumidor próprio em EC2 que grave os arquivos no S3.
- [ ] B. Amazon Data Firehose com conversão de formato para Parquet e destino S3.
- [ ] C. AWS DataSync com uma tarefa agendada para cada sensor.
- [ ] D. Amazon SQS com funções Lambda gravando um objeto no S3 para cada mensagem.

**Q40.** Um site é servido pelo Amazon CloudFront a partir de um bucket S3. A auditoria exige HTTPS com domínio próprio e que o bucket só possa ser lido por meio da distribuição. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Habilitar o static website hosting do S3 e usar esse endpoint como origem privada.
- [ ] B. Configurar Origin Access Control e uma bucket policy que permita a leitura somente pela distribuição.
- [ ] C. Liberar no security group do bucket somente os endereços IP do CloudFront.
- [ ] D. Emitir o certificado no ACM na região do bucket e instalá-lo diretamente no bucket S3.
- [ ] E. Emitir o certificado no AWS Certificate Manager na região us-east-1 e associá-lo à distribuição.

**Q41.** Um jogo multiplayer usa um protocolo UDP próprio, com servidores em duas regiões. Os jogadores precisam de baixa latência, dois endereços IP estáticos de entrada e failover rápido entre regiões. Qual solução atende?
- [ ] A. Amazon Route 53 com roteamento por latência apontando para Application Load Balancers.
- [ ] B. Amazon CloudFront com as duas regiões configuradas em um origin group.
- [ ] C. Um Application Load Balancer em cada região com Elastic IPs associados.
- [ ] D. AWS Global Accelerator com Network Load Balancers nas duas regiões.

**Q42.** Uma instituição financeira precisa guardar relatórios no Amazon S3 por 7 anos. Durante esse período, nenhum usuário, incluindo o root da conta, pode excluir ou sobrescrever as versões dos objetos. Qual configuração atende?
- [ ] A. S3 Object Lock em modo compliance com retenção de 7 anos.
- [ ] B. Regra de lifecycle que mova os objetos para S3 Glacier Deep Archive no primeiro dia.
- [ ] C. S3 Object Lock em modo governance com retenção de 7 anos.
- [ ] D. Versionamento com MFA Delete e uma bucket policy que negue exclusão aos usuários IAM.

**Q43.** Uma aplicação de jogos usa DynamoDB e passará a atender usuários na América, Europa e Ásia. Os usuários precisam ler e gravar na região mais próxima, e a aplicação deve continuar funcionando se uma região falhar. Qual solução atende com o MENOR esforço?
- [ ] A. DynamoDB Streams com funções Lambda próprias copiando as gravações entre três tabelas.
- [ ] B. DynamoDB global tables com réplicas nas três regiões.
- [ ] C. DynamoDB Accelerator (DAX) em três regiões apontando para uma tabela central.
- [ ] D. Uma tabela em uma região com backups point-in-time restaurados nas demais quando necessário.

**Q44.** Um aplicativo de simulação científica precisa da MENOR latência de rede e do maior throughput possível entre um grupo de instâncias EC2 que se comunicam intensamente. A tolerância a falha de zona não é um requisito. O que o arquiteto deve usar?
- [ ] A. Um cluster placement group com instâncias que suportem enhanced networking.
- [ ] B. Instâncias em várias regiões conectadas por inter-region VPC peering.
- [ ] C. Um partition placement group com uma partição por instância em várias zonas.
- [ ] D. Um spread placement group distribuído em três Availability Zones.

**Q45.** Um workload de HPC precisa de um sistema de arquivos paralelo com throughput muito alto para processar um grande conjunto de dados que está no Amazon S3. Os resultados devem voltar para o S3. Qual serviço o arquiteto deve escolher?
- [ ] A. Amazon EFS na classe Infrequent Access.
- [ ] B. AWS Storage Gateway no modo Tape Gateway.
- [ ] C. Amazon FSx for Lustre vinculado ao bucket S3.
- [ ] D. Amazon FSx for Windows File Server integrado ao Active Directory.

**Q46.** Um site com imagens e vídeos hospedados no S3 em uma região é acessado no mundo todo e usuários distantes relatam carregamento lento. A empresa quer reduzir a latência e a carga na origem. O que fazer?
- [ ] A. Replicar o bucket para todas as regiões e deixar o usuário escolher a URL.
- [ ] B. Habilitar o S3 Transfer Acceleration para as requisições de download do site.
- [ ] C. Colocar um Network Load Balancer na frente do bucket S3.
- [ ] D. Criar uma distribuição Amazon CloudFront com o bucket como origem.

**Q47.** Um banco relacional de um sistema interno fica ocioso na maior parte do tempo e tem picos imprevisíveis de poucas horas. A empresa quer pagar conforme o uso e evitar dimensionamento manual. Qual opção é a MAIS adequada?
- [ ] A. Amazon Aurora Serverless v2.
- [ ] B. Amazon RDS Multi-AZ em uma instância dimensionada para o pico.
- [ ] C. MySQL em instâncias EC2 com Reserved Instances.
- [ ] D. Amazon Redshift com um cluster provisionado.

**Q48.** Um serviço de processamento de imagens roda em contêineres. Cada imagem é processada em até 10 minutos, a demanda varia muito e a equipe não quer gerenciar servidores. Qual arquitetura é a MAIS adequada?
- [ ] A. Uma única tarefa Fargate de grande porte que processe todas as imagens em sequência.
- [ ] B. Um cluster Amazon EKS com nós EC2 gerenciados pela equipe e réplicas fixas no pico.
- [ ] C. Um Auto Scaling group de instâncias EC2 com Docker instalado por user data.
- [ ] D. Tarefas do Amazon ECS com AWS Fargate consumindo de uma fila SQS, escalando pelo número de mensagens.

**Q49.** Uma empresa tem mais de 60 VPCs e várias conexões VPN. Todas precisam se comunicar entre si de forma centralizada, com possibilidade de segmentar o roteamento entre ambientes. A malha atual de VPC peering ficou difícil de administrar. Qual solução é a MAIS adequada?
- [ ] A. AWS PrivateLink entre todos os pares de VPCs que precisem se comunicar.
- [ ] B. Um virtual private gateway compartilhado por todas as VPCs.
- [ ] C. AWS Transit Gateway com route tables separadas por ambiente.
- [ ] D. Manter o VPC peering e adicionar as rotas transitivas nas route tables de cada VPC.

**Q50.** Logs são consultados com frequência por 30 dias, raramente entre 30 e 90 dias (ainda com acesso imediato) e depois precisam ser guardados por 7 anos, aceitando recuperação em até 12 horas. Qual regra de lifecycle tem o MENOR custo e atende aos requisitos?
- [ ] A. S3 Standard-IA aos 30 dias, S3 Glacier Instant Retrieval aos 90 dias e manutenção nessa classe.
- [ ] B. S3 Standard durante os 7 anos com expiração ao final.
- [ ] C. S3 Standard-IA aos 30 dias, S3 Glacier Deep Archive aos 90 dias e expiração ao fim da retenção.
- [ ] D. S3 Glacier Deep Archive no primeiro dia e expiração ao fim da retenção.

**Q51.** Uma empresa precisa de um plano de DR em outra região para uma aplicação crítica. O RTO é de poucos minutos e o RPO de segundos. O orçamento não permite capacidade total duplicada. A região secundária precisa estar sempre funcional para receber tráfego. Qual estratégia é a MAIS adequada?
- [ ] A. Multi-site ativo-ativo, com capacidade total em produção nas duas regiões.
- [ ] B. Warm standby, com a pilha completa em escala reduzida na região secundária e replicação contínua dos dados.
- [ ] C. Pilot light, mantendo na região secundária apenas os dados replicados e os servidores de aplicação desligados.
- [ ] D. Backup and restore, com cópias diárias dos dados e infraestrutura criada somente no desastre.

**Q52.** Uma empresa suspeita que muitas instâncias EC2 estão superdimensionadas e quer recomendações de tipo e tamanho baseadas nas métricas de uso dos últimos dias. Qual serviço usar?
- [ ] A. AWS Artifact.
- [ ] B. AWS Compute Optimizer.
- [ ] C. AWS Budgets.
- [ ] D. Amazon Inspector.

**Q53.** Uma empresa tem uma aplicação legada que roda em um único servidor e não pode ser alterada para múltiplas instâncias. Ela deve se recuperar automaticamente de falha de uma Availability Zone, aceitando alguns minutos de indisponibilidade, e seus arquivos precisam continuar disponíveis. Qual solução atende com o MENOR custo?
- [ ] A. Alarme do CloudWatch com ação de recover na instância, mantendo os arquivos em um volume EBS anexado, restaurado a partir do snapshot mais recente disponível.
- [ ] B. Duas instâncias ativas em zonas diferentes atrás de um ALB, ambas gravando nos arquivos.
- [ ] C. Auto Scaling group com mínimo, máximo e desejado iguais a 1 em várias zonas, com os arquivos no Amazon EFS.
- [ ] D. Uma instância em um cluster placement group com os arquivos no instance store.

**Q54.** Uma aplicação web atrás de um Application Load Balancer sofre tentativas de SQL injection e picos de requisições vindas de poucos endereços IP. A empresa quer bloquear ambos sem alterar o código da aplicação. Qual solução atende?
- [ ] A. Criar regras de NACL nas subnets do ALB para negar as cadeias de SQL injection presentes no tráfego.
- [ ] B. Habilitar o Amazon GuardDuty para interceptar e descartar as requisições maliciosas antes do ALB.
- [ ] C. Habilitar o AWS Shield Advanced no ALB, sem outras configurações, para filtrar o conteúdo das requisições.
- [ ] D. Associar ao ALB um web ACL do AWS WAF com o grupo de regras gerenciadas de SQL injection e uma regra baseada em taxa.

**Q55.** Uma empresa tem um volume pequeno e intermitente de tráfego entre o escritório e uma VPC. A conexão precisa ser criptografada, ficar pronta em poucas horas e ter o MENOR custo. Qual opção atende?
- [ ] A. AWS Direct Connect hosted connection combinada com MACsec.
- [ ] B. Um NAT gateway acessado pelo escritório por meio da internet.
- [ ] C. AWS Direct Connect com uma conexão dedicada de 10 Gbps.
- [ ] D. AWS Site-to-Site VPN pela internet.

**Q56.** Uma aplicação de rede social precisa consultar relacionamentos complexos, como "amigos de amigos que compraram o mesmo produto", em vários níveis e com baixa latência. Qual banco de dados é o MAIS adequado?
- [ ] A. Amazon Neptune.
- [ ] B. Amazon Timestream.
- [ ] C. Amazon DynamoDB.
- [ ] D. Amazon Redshift.

**Q57.** Uma aplicação em instâncias EC2 na conta A precisa ler objetos e itens de uma tabela DynamoDB na conta B. A empresa proíbe credenciais de longo prazo. Qual abordagem o arquiteto deve adotar?
- [ ] A. Criar um usuário IAM na conta B e guardar suas access keys no AWS Secrets Manager da conta A com rotação mensal.
- [ ] B. Criar na conta B uma role que confie na role da instância da conta A e fazer a aplicação assumi-la com AWS STS.
- [ ] C. Estabelecer VPC peering entre as contas e liberar a porta 443 no security group das instâncias da conta A.
- [ ] D. Anexar à role da instância na conta A uma política que permita acesso à tabela, sem alterar nada na conta B.

**Q58.** Usuários em vários continentes enviam arquivos de vídeo de vários GB para um bucket S3 em uma única região, e os uploads são lentos e falham com frequência. Quais ações melhoram o desempenho e a confiabilidade? (Selecione DUAS.)
- [ ] A. Habilitar o versionamento no bucket de destino.
- [ ] B. Criar um VPC gateway endpoint para o S3 na região do bucket.
- [ ] C. Habilitar o S3 Transfer Acceleration e usar seu endpoint.
- [ ] D. Mover os objetos para a classe S3 One Zone-IA.
- [ ] E. Usar multipart upload.

**Q59.** Uma empresa usa o Microsoft Active Directory on-premises e quer que os funcionários acessem várias contas AWS com as credenciais corporativas atuais, em um portal único. Não é permitido criar usuários IAM nem replicar o diretório para a AWS. Qual solução atende?
- [ ] A. Usar o IAM Identity Center com um AD Connector apontando para o diretório on-premises e atribuir permission sets às contas.
- [ ] B. Criar um Amazon Cognito user pool em cada conta e importar os usuários do Active Directory por arquivo CSV enviado periodicamente pela equipe de recursos humanos.
- [ ] C. Criar um AWS Managed Microsoft AD, migrar os usuários para ele e desativar o diretório on-premises.
- [ ] D. Criar um Simple AD na conta de gerenciamento e configurar nele as mesmas contas e senhas dos funcionários.

**Q60.** Quando um pedido é criado, três sistemas independentes (faturamento, estoque e análise) precisam receber uma cópia do evento. Cada um processa em ritmo próprio e não pode perder mensagens se ficar indisponível. Qual arquitetura atende?
- [ ] A. Fazer o serviço de pedidos chamar as três APIs de forma síncrona com tentativas repetidas.
- [ ] B. Publicar em um tópico SNS com três endpoints HTTP assinados diretamente.
- [ ] C. Publicar em uma única fila SQS Standard consumida pelos três sistemas.
- [ ] D. Publicar em um tópico SNS que entregue a três filas SQS, uma para cada sistema.

**Q61.** Um site de ingressos recebe picos repentinos de pedidos. O backend que grava no banco não acompanha o volume e pedidos são perdidos. Cada pedido pode ser processado alguns segundos depois. Qual mudança resolve com o MENOR esforço?
- [ ] A. Aumentar o tamanho das instâncias do backend para o maior tipo disponível antes de cada venda.
- [ ] B. Adicionar um Amazon CloudFront na frente da API para armazenar em cache as requisições de pedido.
- [ ] C. Enviar os pedidos para uma fila Amazon SQS e escalar os workers pelo acúmulo de mensagens.
- [ ] D. Publicar os pedidos em um tópico Amazon SNS com o backend assinado por HTTP.

**Q62.** Servidores Windows de uma empresa serão migrados para a AWS e precisam de um compartilhamento de arquivos SMB gerenciado, integrado ao Active Directory, com permissões NTFS. Qual serviço atende?
- [ ] A. Amazon FSx for Windows File Server.
- [ ] B. Amazon EFS.
- [ ] C. Amazon FSx for Lustre.
- [ ] D. Amazon S3 com acesso por URLs pré-assinadas.

**Q63.** Um site é executado em uma região principal. A empresa quer que, se o site ficar indisponível, os usuários vejam automaticamente uma página estática de manutenção hospedada no S3 e distribuída pelo CloudFront. Qual configuração de DNS atende?
- [ ] A. Registro CNAME simples com TTL de 24 horas, alterado manualmente durante a falha.
- [ ] B. Registros do Amazon Route 53 com política de failover e health check no endpoint principal.
- [ ] C. Registros do Route 53 com política ponderada, enviando 50% do tráfego a cada destino.
- [ ] D. Registros do Route 53 com política de geolocalização para o endpoint principal e a página estática.

**Q64.** Uma empresa com muitas VPCs precisa inspecionar e filtrar o tráfego de saída para a internet, permitindo apenas uma lista de nomes de domínio. A solução deve ser gerenciada pela AWS. Qual serviço o arquiteto deve usar?
- [ ] A. Security groups nas instâncias com regras de saída que listem os nomes de domínio permitidos.
- [ ] B. AWS Shield Advanced habilitado nas VPCs com proteção sobre os Elastic IPs de saída.
- [ ] C. AWS WAF associado aos NAT gateways com uma regra de correspondência pelo nome de host.
- [ ] D. AWS Network Firewall, com regras stateful de filtragem por lista de domínios no caminho de saída.

**Q65.** Uma empresa quer ser avisada quando o gasto mensal previsto ultrapassar um valor definido, para agir antes do fechamento da fatura. Qual serviço atende com o MENOR esforço?
- [ ] A. AWS CloudTrail com um filtro sobre criação de recursos.
- [ ] B. AWS Cost and Usage Report entregue em um bucket S3.
- [ ] C. AWS Pricing Calculator com a estimativa mensal salva.
- [ ] D. AWS Budgets com um alerta sobre o custo previsto.

---

# ✅ GABARITO — Simulado 1

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **D** | 4.3 | Cobra por requisição e se adapta aos picos sem planejamento.<br>**A** (errada): Compromisso longo para tráfego desconhecido.<br>**B** (errada): Os picos causariam throttling.<br>**C** (errada): Paga por capacidade ociosa. |
| 2 | **B** | 1.1 | O boundary limita o máximo efetivo de qualquer role criada, e a condição obriga o seu uso.<br>**A** (errada): O Access Analyzer gera achados e validações, mas não bloqueia por si só.<br>**C** (errada): A permissão do desenvolvedor não limita as permissões da role criada.<br>**D** (errada): Elimina a delegação e cria revisão manual. |
| 3 | **C** | 1.2 | Serviço gerenciado de cadastro e login que emite tokens validados pelo API Gateway.<br>**A** (errada): Exige desenvolver e operar autenticação própria.<br>**B** (errada): Usuários IAM não servem para usuários finais e têm credenciais de longo prazo.<br>**D** (errada): Identity Center é voltado à força de trabalho. |
| 4 | **C** | 1.3 | A key policy controla o uso, o CloudTrail registra e o KMS rotaciona.<br>**A** (errada): Atende ao controle, mas aumenta muito a operação.<br>**B** (errada): Não oferece key policy própria nem controle separado de uso.<br>**D** (errada): A empresa teria de gerenciar, guardar e rotacionar as chaves. |
| 5 | **B** | 4.4 | O tráfego deixa de passar pelo NAT e o endpoint não tem custo adicional.<br>**A** (errada): Ele cobra por hora e por GB.<br>**C** (errada): Aumenta o custo por hora e mantém a cobrança por GB.<br>**D** (errada): Expõe as instâncias e contraria o desenho de rede. |
| 6 | **C** | 3.1 | Projetado para IOPS muito altas com latência baixa e durabilidade superior.<br>**A** (errada): HDD otimizado para throughput sequencial.<br>**B** (errada): HDD para dados frios.<br>**D** (errada): Rápido, porém efêmero. |
| 7 | **D** | 4.2 | Aplicam-se a EC2, Fargate e Lambda, em qualquer região e família.<br>**A** (errada): Menos flexíveis e não cobrem Lambda nem Fargate.<br>**B** (errada): Limitam-se a uma família em uma região e só a EC2.<br>**C** (errada): Reservam capacidade, sem desconto próprio. |
| 8 | **A** | 1.2 | Gateway endpoints mantêm o tráfego na rede AWS e não têm cobrança adicional.<br>**B** (errada): Usa endpoints públicos e cobra por GB.<br>**C** (errada): Expõe as instâncias e usa o caminho público.<br>**D** (errada): Interface endpoints cobram por hora e por volume processado. |
| 9 | **C** | 2.1 | Suporta execuções longas, retries, ramificações e histórico visual.<br>**A** (errada): Exige orquestração própria e não dá visão de cada execução.<br>**B** (errada): A Lambda tem limite de 15 minutos.<br>**D** (errada): Workflows Express duram no máximo 5 minutos. |
| 10 | **B** | 1.2 | Rotação integrada ao RDS e acesso por credenciais temporárias.<br>**A** (errada): User data é legível na instância e não faz rotação no banco.<br>**C** (errada): A credencial continua na instância e a rotação é manual.<br>**D** (errada): A rotação teria de ser construída e mantida pela equipe. |
| 11 | **B** | 1.3 | Esse é o caminho para criptografar uma instância RDS existente.<br>**A** (errada): Uma réplica de origem não criptografada não pode ser criptografada.<br>**C** (errada): O padrão do EBS não converte o armazenamento já existente do RDS.<br>**D** (errada): Não é possível ativar criptografia em uma instância existente. |
| 12 | **D** | 3.5 | Transferência gerenciada com agendamento e validação de integridade.<br>**A** (errada): Exige construir controle de erros e verificação.<br>**B** (errada): Migra dados de bancos, não sistemas de arquivos.<br>**C** (errada): Destinado a streams de vídeo. |
| 13 | **A** | 2.2 | Infraestrutura como código recria o ambiente de forma repetível.<br>**B** (errada): AMIs regionais não cobrem o restante da infraestrutura nem sobrevivem à perda da região.<br>**C** (errada): Processo manual é lento e sujeito a erros.<br>**D** (errada): O Config registra e avalia configurações, não recria o ambiente. |
| 14 | **A** | 1.3 | Centraliza os backups e torna as cópias imutáveis em conta separada.<br>**B** (errada): Exige código próprio e não garante imutabilidade.<br>**C** (errada): O DLM cobre snapshots e AMIs do EBS, não DynamoDB.<br>**D** (errada): Fica na conta comprometível e não cobre os três serviços de forma nativa. |
| 15 | **C** | 4.1 | Move objetos entre camadas conforme o uso, sem taxa de recuperação.<br>**A** (errada): Cobra por GB recuperado.<br>**B** (errada): Não aproveita a redução de custo dos objetos pouco acessados.<br>**D** (errada): A recuperação não é em milissegundos. |
| 16 | **A** | 4.4 | Evita as localidades de preço mais alto.<br>**B** (errada): Adiciona custo.<br>**C** (errada): Perde o cache e expõe o bucket.<br>**D** (errada): Aumenta as requisições à origem. |
| 17 | **A** | 2.1 | Roteamento por conteúdo, integrado a serviços AWS, com produtores desacoplados.<br>**B** (errada): Acopla os produtores aos consumidores.<br>**C** (errada): Exige construir e operar o roteador.<br>**D** (errada): Firehose entrega dados a destinos, não roteia eventos por regras. |
| 18 | **A, D** | 2.2 | Instâncias reprovadas na aplicação são substituídas. A capacidade é redistribuída se uma zona falhar.<br>**B** (errada): Mantém o ponto único de falha.<br>**C** (errada): Não há recuperação automática.<br>**E** (errada): Não protege contra falha da zona. |
| 19 | **C** | 2.1 | Broker gerenciado compatível com protocolos padrão como JMS e AMQP.<br>**A** (errada): É um serviço de streaming com API própria.<br>**B** (errada): É pub/sub com API própria, sem JMS nem AMQP nativos.<br>**D** (errada): Usa API própria e exigiria reescrever a integração. |
| 20 | **C** | 4.2 | Grande desconto para cargas que toleram interrupção, e a diversificação aumenta a disponibilidade.<br>**A** (errada): Paga por capacidade ociosa fora da janela.<br>**B** (errada): Opção cara, voltada a licenciamento e isolamento.<br>**D** (errada): Funciona, mas custa bem mais que Spot. |
| 21 | **D, E** | 1.1 | O root deve ficar reservado às poucas tarefas que o exigem. Protege a identidade mais privilegiada mesmo se a senha vazar.<br>**A** (errada): Políticas IAM de identidade não se aplicam ao root.<br>**B** (errada): Access keys de root não devem existir.<br>**C** (errada): Compartilhar credenciais elimina a rastreabilidade. |
| 22 | **B** | 1.2 | NACLs aceitam deny e avaliam as regras em ordem numérica.<br>**A** (errada): A regra de allow seria avaliada primeiro e prevaleceria.<br>**C** (errada): Derruba o acesso de todos os usuários.<br>**D** (errada): Security groups só têm regras de allow. |
| 23 | **A** | 3.2 | A CPU alocada cresce proporcionalmente à memória.<br>**B** (errada): Muda o empacotamento, não a CPU disponível.<br>**C** (errada): Permite mais execuções simultâneas, sem acelerar cada uma.<br>**D** (errada): Evita interrupção, mas não acelera. |
| 24 | **D** | 2.2 | Replicação síncrona e failover automático mantendo o mesmo endpoint DNS.<br>**A** (errada): Não há failover automático.<br>**B** (errada): Replicação assíncrona, promoção manual e endpoint diferente.<br>**C** (errada): Complexo e sem garantia de consistência. |
| 25 | **A** | 3.3 | Cache em memória compatível com a API do DynamoDB.<br>**B** (errada): Não funciona como cache em memória.<br>**C** (errada): Funciona, mas exige reescrever o acesso a dados.<br>**D** (errada): Aumenta o throughput, mas a latência segue em milissegundos. |
| 26 | **C, D** | 3.5 | É serverless e cobra pelo que é consultado. Reduz o volume lido em cada consulta.<br>**A** (errada): Os dados deixam de ficar disponíveis imediatamente.<br>**B** (errada): Dificulta o paralelismo e a poda de dados.<br>**E** (errada): Exige capacidade provisionada e carga de dados. |
| 27 | **D** | 2.2 | Replicação na camada de armazenamento com atraso tipicamente inferior a um segundo e promoção rápida.<br>**A** (errada): Não protege contra perda da região nem atende outras regiões.<br>**B** (errada): RPO e RTO muito altos.<br>**C** (errada): Multi-AZ é regional e o RPO seria de até uma hora. |
| 28 | **B** | 3.3 | Isola a carga de leitura da instância primária.<br>**A** (errada): Não resolve a contenção.<br>**C** (errada): Em Multi-AZ de instância, a standby não aceita leituras.<br>**D** (errada): Não separa a carga de leitura. |
| 29 | **C** | 1.3 | Macie classifica dados no S3 e gera achados.<br>**A** (errada): Avalia configuração, não o conteúdo dos objetos.<br>**B** (errada): Inspector procura vulnerabilidades em workloads.<br>**D** (errada): Detecta atividade suspeita, não classifica conteúdo. |
| 30 | **B** | 2.2 | Sistema de arquivos NFS regional, elástico e compartilhado.<br>**A** (errada): Dados efêmeros e sem consistência.<br>**C** (errada): S3 é armazenamento de objetos, sem POSIX completo.<br>**D** (errada): Um volume EBS pertence a uma única zona. |
| 31 | **A** | 1.1 | A SCP limita o máximo de permissões das contas-membro, inclusive de seus administradores e root, e é herdada por contas novas.<br>**B** (errada): Detecta depois do fato, mas não impede.<br>**C** (errada): Boundary é por identidade e pode ser contornado criando outra identidade.<br>**D** (errada): Um administrador da conta pode remover a política, e identidades novas ficam de fora. |
| 32 | **B** | 2.1 | As sessões sobrevivem à troca de instâncias e têm baixa latência.<br>**A** (errada): Não cobre falhas e desperdiça recursos.<br>**C** (errada): O dado é local e se perde com a instância.<br>**D** (errada): A sessão continua presa a uma instância que pode ser encerrada. |
| 33 | **C** | 1.2 | Acesso sem portas de entrada nem chaves, controlado por IAM e auditável.<br>**A** (errada): Expõe as instâncias e abre a porta 22.<br>**B** (errada): Ainda exige porta 22 e gestão de chaves.<br>**D** (errada): Mantém bastion, porta aberta e chaves. |
| 34 | **D** | 4.2 | A memória é salva no volume raiz e a computação deixa de ser cobrada.<br>**A** (errada): Continua pagando computação.<br>**B** (errada): Perde o estado da memória e reinicia o carregamento.<br>**C** (errada): Cobra 24 horas por dia. |
| 35 | **A** | 4.1 | O gp3 desacopla desempenho do tamanho, custa menos por GB e permite modificação online.<br>**B** (errada): HDD frio não substitui IOPS de SSD.<br>**C** (errada): Não é possível diminuir um volume EBS e isso reduziria as IOPS.<br>**D** (errada): io2 é mais caro. |
| 36 | **C** | 2.2 | O proxy faz pooling e reduz o impacto de failovers.<br>**A** (errada): Aumenta a pressão sobre o banco.<br>**B** (errada): Exige grande mudança de código e modelo.<br>**D** (errada): Reduz a resiliência. |
| 37 | **D** | 1.2 | Expõe apenas o serviço e funciona com CIDRs sobrepostos.<br>**A** (errada): Expõe o serviço à internet.<br>**B** (errada): Sobreposição de CIDR impede o roteamento e há acesso amplo entre redes.<br>**C** (errada): Peering não aceita CIDRs sobrepostos e conecta as redes inteiras. |
| 38 | **B** | 3.2 | Escala pela relação entre mensagens pendentes e capacidade.<br>**A** (errada): Também não mede o trabalho pendente.<br>**C** (errada): Não acompanha demanda variável.<br>**D** (errada): A CPU não reflete o acúmulo nesse workload. |
| 39 | **B** | 3.5 | Entrega gerenciada com buffering e conversão de formato.<br>**A** (errada): Exige desenvolver e operar o consumidor.<br>**C** (errada): DataSync transfere arquivos e objetos, não eventos em streaming.<br>**D** (errada): Gera muitos arquivos pequenos e exige código. |
| 40 | **B, E** | 1.3 | O bucket permanece privado e aceita apenas a distribuição. O CloudFront exige certificados do ACM em us-east-1.<br>**A** (errada): O endpoint de website exige acesso público e não suporta OAC.<br>**C** (errada): Buckets S3 não têm security groups.<br>**D** (errada): Não se instala certificado em bucket. |
| 41 | **D** | 3.4 | Fornece IPs anycast estáticos, suporta UDP e faz failover rápido.<br>**A** (errada): ALB não suporta UDP e não há IPs estáticos globais.<br>**B** (errada): CloudFront atende HTTP/HTTPS, não UDP próprio.<br>**C** (errada): ALB não suporta UDP nem Elastic IP. |
| 42 | **A** | 1.3 | No modo compliance ninguém pode remover ou encurtar a retenção.<br>**B** (errada): Mudar de classe não impede a exclusão.<br>**C** (errada): Usuários com permissão especial podem contornar o modo governance.<br>**D** (errada): O root com MFA ainda pode excluir. |
| 43 | **B** | 2.2 | Replicação multi-região gerenciada com gravações em qualquer réplica.<br>**A** (errada): Exige construir replicação e tratar conflitos.<br>**C** (errada): DAX é cache regional e não replica gravações entre regiões.<br>**D** (errada): Não há gravação local nem continuidade imediata. |
| 44 | **A** | 3.2 | Agrupa as instâncias fisicamente próximas em uma zona.<br>**B** (errada): Aumenta a latência.<br>**C** (errada): Voltado a sistemas distribuídos tolerantes a falhas de rack.<br>**D** (errada): Prioriza isolamento de falhas, não latência. |
| 45 | **C** | 3.1 | Sistema de arquivos de alto desempenho com integração a repositório no S3.<br>**A** (errada): Classe de menor custo, não pensada para HPC paralelo.<br>**B** (errada): Destina-se a backup em fitas virtuais.<br>**D** (errada): Voltado a SMB e Windows. |
| 46 | **D** | 3.4 | Armazena o conteúdo em cache nos pontos de presença próximos.<br>**A** (errada): Complexo e sem cache de borda.<br>**B** (errada): Não faz cache nem reduz a carga na origem.<br>**C** (errada): Não reduz a distância até o usuário. |
| 47 | **A** | 4.3 | Ajusta a capacidade automaticamente conforme a demanda.<br>**B** (errada): Paga pelo pico o tempo todo.<br>**C** (errada): Exige gestão e capacidade fixa.<br>**D** (errada): É um data warehouse. |
| 48 | **D** | 2.1 | Sem servidores para gerenciar e escala conforme o acúmulo.<br>**A** (errada): Não escala e é um ponto único de falha.<br>**B** (errada): Exige gerenciar capacidade e desperdiça fora do pico.<br>**C** (errada): A equipe continua gerenciando servidores. |
| 49 | **C** | 3.4 | Hub central com roteamento transitivo e segmentação.<br>**A** (errada): Expõe serviços específicos, não interliga redes.<br>**B** (errada): Um VGW se anexa a uma única VPC.<br>**D** (errada): VPC peering não permite roteamento transitivo. |
| 50 | **C** | 4.1 | Cada fase usa a classe mais barata que ainda atende ao tempo de acesso.<br>**A** (errada): Custa mais que o Deep Archive sem necessidade de acesso imediato.<br>**B** (errada): É a opção mais cara.<br>**D** (errada): Não atende ao acesso frequente e imediato. |
| 51 | **B** | 2.2 | Já atende tráfego e só precisa escalar, a custo menor que ativo-ativo.<br>**A** (errada): Atende o tempo, mas duplica a capacidade, o que o orçamento não permite.<br>**C** (errada): A região não está funcional até provisionar a computação.<br>**D** (errada): RPO e RTO ficam em horas. |
| 52 | **B** | 4.2 | Analisa métricas de utilização e recomenda o dimensionamento.<br>**A** (errada): Entrega relatórios de conformidade.<br>**C** (errada): Acompanha gastos, sem analisar utilização.<br>**D** (errada): Procura vulnerabilidades. |
| 53 | **C** | 2.2 | Uma nova instância é criada em zona saudável e acessa os mesmos arquivos.<br>**A** (errada): A recuperação ocorre na mesma zona.<br>**B** (errada): A aplicação não suporta múltiplas instâncias.<br>**D** (errada): Concentra tudo em uma zona e os dados são efêmeros. |
| 54 | **D** | 1.2 | O WAF inspeciona a camada 7 e limita requisições por IP.<br>**A** (errada): NACL filtra IP, porta e protocolo, não o conteúdo.<br>**B** (errada): GuardDuty detecta ameaças; não intercepta tráfego.<br>**C** (errada): Shield foca em DDoS; a filtragem de SQL injection exige regras do WAF. |
| 55 | **D** | 4.4 | Rápida de provisionar, criptografada com IPsec e de baixo custo.<br>**A** (errada): Também exige parceiro, prazo e custo maior.<br>**B** (errada): NAT gateway não conecta redes on-premises.<br>**C** (errada): Demora mais para provisionar e custa muito mais. |
| 56 | **A** | 3.3 | Banco de grafos otimizado para percorrer relacionamentos.<br>**B** (errada): Voltado a séries temporais.<br>**C** (errada): Chave-valor, inadequado para travessias em múltiplos níveis.<br>**D** (errada): Data warehouse para análises em lote. |
| 57 | **B** | 1.1 | Credenciais temporárias, com confiança explícita entre contas.<br>**A** (errada): Continua usando credencial de longo prazo.<br>**C** (errada): Conectividade de rede não concede permissão IAM.<br>**D** (errada): Acesso entre contas exige permissão ou confiança também no lado do recurso. |
| 58 | **C, E** | 3.1 | Os dados entram na rede da AWS pelo ponto de presença mais próximo. Envia partes em paralelo e repete apenas a parte que falhar.<br>**A** (errada): Não afeta a velocidade de envio.<br>**B** (errada): Não beneficia usuários na internet.<br>**D** (errada): A classe de armazenamento não acelera uploads. |
| 59 | **A** | 1.1 | O AD Connector faz proxy da autenticação sem replicar o diretório.<br>**B** (errada): Cognito é voltado a usuários de aplicações e a importação duplica as identidades.<br>**C** (errada): Move e replica o diretório, o que é proibido.<br>**D** (errada): Simple AD é um diretório separado, sem integração com as credenciais atuais. |
| 60 | **D** | 2.1 | Fan-out com buffer durável e independente por consumidor.<br>**A** (errada): Acopla o produtor à disponibilidade dos três.<br>**B** (errada): Sem fila, não há buffer durável durante indisponibilidades longas.<br>**C** (errada): Os consumidores disputam as mensagens; cada uma vai a um só. |
| 61 | **C** | 2.1 | A fila absorve o pico e preserva os pedidos até o processamento.<br>**A** (errada): Mantém o acoplamento e pode não suportar o pico.<br>**B** (errada): Gravações não são armazenadas em cache.<br>**D** (errada): SNS empurra as mensagens e não controla o ritmo de consumo. |
| 62 | **A** | 3.1 | Compartilhamento SMB nativo do Windows, com AD e NTFS.<br>**B** (errada): Usa NFS e não oferece SMB nativo.<br>**C** (errada): Voltado a HPC em Linux.<br>**D** (errada): Não é um compartilhamento SMB. |
| 63 | **B** | 2.2 | O Route 53 responde com o secundário quando o health check falha.<br>**A** (errada): Não é automático e o TTL atrasa a troca.<br>**C** (errada): Metade dos usuários veria a manutenção o tempo todo.<br>**D** (errada): Roteia pela localização do usuário, não pela saúde. |
| 64 | **D** | 1.2 | Firewall gerenciado que filtra por domínio no tráfego da VPC.<br>**A** (errada): Security groups não aceitam nomes de domínio.<br>**B** (errada): Shield protege contra DDoS e não filtra destinos.<br>**C** (errada): O WAF não se associa a NAT gateways. |
| 65 | **D** | 4.2 | Notifica sobre gasto real ou previsto em relação ao orçamento.<br>**A** (errada): Registra chamadas de API, não custos.<br>**B** (errada): Fornece dados detalhados, mas não alerta sozinho.<br>**C** (errada): Estima antes do uso, sem monitorar. |

## Contagem
60 questões de escolha única e 5 de múltipla resposta (Q18, Q21, Q26, Q40, Q58).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 2, 3, 4, 8, 10, 11, 14, 21, 22, 29, 31, 33, 37, 40, 42, 54, 57, 59, 64 | | |
| D2 Resilient | 9, 13, 17, 18, 19, 24, 27, 30, 32, 36, 43, 48, 51, 53, 60, 61, 63 | | |
| D3 High-Performing | 6, 12, 23, 25, 26, 28, 38, 39, 41, 44, 45, 46, 49, 56, 58, 62 | | |
| D4 Cost-Optimized | 1, 5, 7, 15, 16, 20, 34, 35, 47, 50, 52, 55, 65 | | |
