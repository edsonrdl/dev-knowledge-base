---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 5
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 5 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 5".

---

**Q1.** Uma empresa tem um site dinâmico em instâncias EC2 atrás de um ALB. Nos últimos meses sofreu ataques de HTTP flood. Ela quer absorver o tráfego o mais perto possível da origem do ataque e filtrar requisições abusivas, com serviços gerenciados. Qual arquitetura atende?
- [ ] A. Um NLB na frente das instâncias, com security groups que limitem o número de conexões aceitas de cada endereço de origem.
- [ ] B. Auto Scaling com capacidade máxima muito alta para que as instâncias absorvam todas as requisições durante o ataque.
- [ ] C. NACLs nas subnets públicas com regras de deny adicionadas manualmente para cada endereço identificado nos logs.
- [ ] D. CloudFront na frente do ALB, com AWS WAF usando regras baseadas em taxa associadas à distribuição.

**Q2.** Uma empresa tem centenas de volumes EBS sem anexo, deixados por instâncias encerradas, e quer eliminar o desperdício com segurança. Qual procedimento é o MAIS adequado?
- [ ] A. Excluir imediatamente todos os volumes não anexados sem verificar o conteúdo nem criar cópias.
- [ ] B. Manter os volumes e apenas aplicar uma tag indicando que estão sem uso no momento.
- [ ] C. Identificar os volumes não anexados, criar snapshots dos que possam ser necessários e então excluí-los.
- [ ] D. Converter todos os volumes não anexados para o tipo io2 para que fiquem preservados.

**Q3.** Uma API de leitura intensa consulta um RDS MySQL. As consultas são variadas, e a equipe pretende distribuí-las sem alterar o esquema. A primária está no limite de CPU por leituras. Qual ação melhora a escalabilidade de leitura?
- [ ] A. Criar read replicas e direcionar consultas de leitura para elas.
- [ ] B. Habilitar Multi-AZ de instância e usar a standby para as consultas.
- [ ] C. Aumentar a retenção de backups da instância primária.
- [ ] D. Mover o armazenamento para magnético.

**Q4.** Uma aplicação multi-tenant usa Amazon Cognito. Cada usuário autenticado deve acessar diretamente, com credenciais temporárias, apenas os itens do DynamoDB cuja chave de partição corresponda à sua própria identidade. Qual solução atende com privilégio mínimo?
- [ ] A. Usar um identity pool com uma role cuja política limite dynamodb:LeadingKeys ao identificador da identidade.
- [ ] B. Criar uma tabela DynamoDB e uma role IAM para cada usuário no momento do cadastro, com permissão somente na própria tabela.
- [ ] C. Usar um user pool e enviar o token JWT diretamente à API do DynamoDB, com uma política de recurso que leia o nome do usuário.
- [ ] D. Usar um identity pool com uma role que permita acesso à tabela inteira e filtrar no aplicativo os itens que pertencem a cada usuário.

**Q5.** Uma aplicação multirregional lê frequentemente grandes objetos de um bucket em outra região, gerando custo de transferência entre regiões em cada leitura. Os objetos mudam raramente. Qual solução tende a reduzir o custo?
- [ ] A. Habilitar o Transfer Acceleration nas leituras entre regiões para acelerar a entrega dos objetos.
- [ ] B. Replicar os objetos para um bucket na região consumidora e ler localmente.
- [ ] C. Aumentar o tamanho das instâncias consumidoras.
- [ ] D. Ler os objetos por um NAT gateway na região consumidora.

**Q6.** Uma empresa planeja a VPC de uma aplicação que terá milhares de IPs de pods e instâncias, além de conexão futura com o data center. Qual decisão de endereçamento é a MAIS importante?
- [ ] A. Reutilizar o mesmo CIDR do data center para simplificar as regras de firewall nas duas redes.
- [ ] B. Escolher um bloco CIDR amplo e sem sobreposição com o data center, dividido em subnets por zona.
- [ ] C. Colocar todas as cargas em uma única subnet em uma zona para evitar a divisão de endereços.
- [ ] D. Escolher o menor CIDR possível para reduzir custos e ampliar o bloco primário quando necessário.

**Q7.** Uma empresa quer testar se a sua arquitetura suporta a perda de instâncias e a degradação de rede de uma zona, com experimentos controlados e condições de parada. Qual serviço atende?
- [ ] A. AWS Fault Injection Service.
- [ ] B. AWS X-Ray.
- [ ] C. Amazon Inspector.
- [ ] D. AWS Trusted Advisor.

**Q8.** Uma empresa executa instâncias de uma aplicação que precisa de capacidade garantida em uma zona específica durante um evento de três dias, que não pode falhar por falta de capacidade. Depois do evento a capacidade não será necessária. Qual opção atende sem compromisso de longo prazo?
- [ ] A. Spot Instances com um preço máximo elevado.
- [ ] B. Reserved Instances regionais de 3 anos.
- [ ] C. Compute Savings Plans de 1 ano dimensionado para o evento para obter desconto nas horas utilizadas.
- [ ] D. On-Demand Capacity Reservation criada para o período do evento e cancelada depois.

**Q9.** Uma carga de transcodificação de vídeo usa CPU de forma intensa e constante e hoje roda em instâncias da família T, que ficam sem créditos e perdem desempenho. Qual mudança é a MAIS adequada?
- [ ] A. Adicionar mais memória escolhendo instâncias da família R.
- [ ] B. Trocar para instâncias otimizadas para armazenamento.
- [ ] C. Migrar para instâncias otimizadas para computação.
- [ ] D. Manter a família T e reiniciar as instâncias para recuperar créditos.

**Q10.** Uma aplicação de análise lê repetidamente os mesmos objetos de um bucket com latência que precisa ser de milissegundos de um dígito, a partir de computação em uma única zona. Os dados podem ser recriados. Qual classe do S3 é a MAIS adequada?
- [ ] A. S3 Express One Zone.
- [ ] B. S3 Glacier Instant Retrieval.
- [ ] C. S3 Standard-IA.
- [ ] D. S3 Intelligent-Tiering.

**Q11.** Uma empresa precisa integrar eventos de um provedor SaaS de atendimento ao cliente com várias aplicações internas na AWS, sem construir nem hospedar um receptor de webhooks. O provedor é um parceiro suportado. Qual solução atende com o MENOR esforço?
- [ ] A. Criar uma API no API Gateway com uma Lambda que receba os webhooks e os distribua para cada aplicação.
- [ ] B. Usar um partner event source do Amazon EventBridge e criar regras para as aplicações.
- [ ] C. Executar em EC2 um serviço que consulte a API do provedor a cada minuto e envie os dados às aplicações.
- [ ] D. Criar uma fila SQS e entregar suas credenciais de acesso ao provedor para que grave diretamente nela.

**Q12.** Um banco RDS tem várias read replicas criadas para um pico sazonal que já passou. As métricas mostram uso quase nulo nelas. Qual ação reduz custo com o MENOR risco?
- [ ] A. Converter a instância primária em uma classe maior para compensar as réplicas.
- [ ] B. Manter as réplicas e reduzir a retenção de logs da aplicação.
- [ ] C. Excluir a instância primária e promover uma das réplicas ociosas.
- [ ] D. Confirmar que nenhuma aplicação usa os endpoints e remover as réplicas ociosas.

**Q13.** Uma empresa precisa consultar, em várias contas, quais instâncias EC2 não estão em conformidade com a regra de não ter IP público, manter histórico das mudanças de configuração e corrigir automaticamente os desvios. Qual solução atende?
- [ ] A. Amazon Inspector com varreduras contínuas que removem automaticamente os endereços públicos das instâncias.
- [ ] B. AWS Trusted Advisor com exportação mensal dos resultados para um bucket compartilhado pelas contas.
- [ ] C. AWS CloudTrail com trilha da organização e consultas semanais manuais sobre as chamadas de criação de instâncias.
- [ ] D. AWS Config com regras, agregador multi-conta e ações de remediação por documentos do Systems Manager.

**Q14.** Um grande volume de dados em um data lake precisa passar por transformações Spark executadas poucas vezes por dia, com duração variável. A equipe não quer dimensionar nem manter clusters. Qual opção é a MAIS adequada?
- [ ] A. Um cluster EMR permanente dimensionado para o maior job.
- [ ] B. Amazon EMR Serverless ou jobs Spark do AWS Glue.
- [ ] C. Funções Lambda processando todo o conjunto em uma única invocação.
- [ ] D. Uma instância EC2 única executando Spark em modo local.

**Q15.** Uma empresa usa uma VPC com subnets IPv6. Instâncias privadas precisam iniciar conexões para a internet por IPv6, mas não podem aceitar conexões iniciadas de fora. Qual componente atende?
- [ ] A. Internet gateway com rota ::/0.
- [ ] B. NAT gateway público em subnet IPv4.
- [ ] C. Egress-only internet gateway.
- [ ] D. Gateway VPC endpoint.

**Q16.** Uma empresa precisa receber eventos de aplicações, transformá-los levemente e carregá-los no Amazon OpenSearch para busca em quase tempo real, sem gerenciar consumidores. Qual solução atende?
- [ ] A. AWS DataSync com uma tarefa agendada para o OpenSearch, exportando os eventos como arquivos.
- [ ] B. AWS Snowball Edge enviando os eventos em lotes.
- [ ] C. Amazon Athena com consultas que gravem no OpenSearch.
- [ ] D. Amazon Data Firehose com transformação por Lambda e destino OpenSearch.

**Q17.** Uma aplicação usa Auto Scaling e as novas instâncias demoram 15 minutos para ficar prontas porque baixam e instalam muitos pacotes no boot. Os picos são imprevisíveis. Quais ações reduzem o tempo de resposta à demanda? (Selecione DUAS.)
- [ ] A. Aumentar o health check grace period para 30 minutos.
- [ ] B. Configurar um warm pool no Auto Scaling group.
- [ ] C. Elevar o limiar de CPU que dispara o scale-out.
- [ ] D. Criar uma AMI com os pacotes já instalados e usá-la no launch template.
- [ ] E. Aumentar o cooldown entre as ações de escala.

**Q18.** Um serviço crítico usa um NLB com instâncias em duas zonas. Uma zona recebe muito menos instâncias que a outra, e as da menor ficam sobrecarregadas. Qual configuração distribui o tráfego igualmente entre todas as instâncias?
- [ ] A. Habilitar cross-zone load balancing no NLB, considerando o custo entre zonas.
- [ ] B. Habilitar sticky sessions no target group do NLB para que cada cliente permaneça ligado à mesma instância durante a sessão.
- [ ] C. Trocar o health check de TCP para HTTP.
- [ ] D. Reduzir o TTL do registro DNS do NLB.

**Q19.** Uma empresa guarda 500 TB de dados que são lidos cerca de uma vez por ano, quando uma auditoria exige. A recuperação pode levar 12 horas. A retenção é de 7 anos. Qual classe tem o MENOR custo de armazenamento?
- [ ] A. S3 Glacier Deep Archive.
- [ ] B. S3 Standard-IA.
- [ ] C. S3 Glacier Instant Retrieval.
- [ ] D. S3 One Zone-IA.

**Q20.** Uma empresa quer que todos os objetos enviados a um bucket sejam criptografados com uma chave KMS específica. Uploads que especifiquem outra chave ou outro tipo de criptografia devem ser rejeitados. Qual configuração atende?
- [ ] A. Definir apenas a criptografia padrão do bucket com a chave, sem nenhuma declaração adicional na bucket policy.
- [ ] B. Criar uma regra do AWS Config que mova para outro bucket os objetos enviados com uma chave diferente da exigida.
- [ ] C. Desabilitar na conta todas as outras chaves KMS para que os usuários não consigam escolher uma diferente no envio.
- [ ] D. Definir a criptografia padrão com a chave e usar a bucket policy para negar uploads que informem outra chave ou outro algoritmo.

**Q21.** Um sistema de cotação consulta cinco seguradoras em paralelo, aguarda todas as respostas ou o limite de 30 segundos e então combina os resultados. A equipe quer pouco código de orquestração e visibilidade das falhas. Qual solução atende?
- [ ] A. Cinco regras do EventBridge sem componente que acompanhe quando todas as respostas tiverem chegado.
- [ ] B. AWS Step Functions com um estado Parallel, timeouts e tratamento de erros em cada ramo.
- [ ] C. Uma instância EC2 que dispare scripts em paralelo e grave o estado em arquivos no disco local.
- [ ] D. Uma fila SQS FIFO em que as cinco consultas sejam processadas em sequência por um único consumidor Lambda.

**Q22.** Uma empresa tem uma aplicação em instâncias EC2 que chama intensamente um serviço interno em outra equipe, na mesma VPC, por HTTP. Ela quer roteamento por caminho e cabeçalho, sem expor o serviço à internet. Qual componente atende?
- [ ] A. Um Network Load Balancer interno com listener TCP.
- [ ] B. Um Application Load Balancer voltado à internet com security group restrito.
- [ ] C. Um Application Load Balancer interno.
- [ ] D. Um internet gateway com registros no Route 53.

**Q23.** Uma empresa quer entregar conteúdo premium pelo CloudFront apenas a assinantes. Cada assinante deve acessar muitos arquivos de um curso por algumas horas, sem que as URLs dos arquivos mudem. Qual solução atende?
- [ ] A. Gerar URLs pré-assinadas do S3 para cada arquivo e permitir que os assinantes baixem direto do bucket de origem.
- [ ] B. Usar restrição geográfica na distribuição para liberar somente os países onde existam assinantes cadastrados.
- [ ] C. Usar signed cookies do CloudFront emitidos pela aplicação após validar a assinatura.
- [ ] D. Gerar uma signed URL do CloudFront diferente para cada arquivo e reescrever todas as páginas do curso a cada acesso.

**Q24.** Uma empresa precisa que clientes consumam uma API que chama um processamento de até 10 minutos. O cliente deve ser notificado quando terminar, e não pode haver servidores para administrar. Qual desenho é o MAIS adequado?
- [ ] A. A API inicia um workflow do Step Functions, devolve um identificador e ao final publica a notificação por SNS ou EventBridge.
- [ ] B. A API grava o pedido em uma instância EC2 que processa e envia o resultado por um script agendado.
- [ ] C. A API invoca uma Lambda de forma síncrona e mantém a conexão aberta pelos 10 minutos de processamento.
- [ ] D. O cliente chama a API repetidamente, e cada chamada reinicia o processamento até que um termine a tempo dentro do limite.

**Q25.** Um banco de dados em EC2 usa um volume gp3 configurado com as IOPS máximas de que precisa, mas o desempenho real fica abaixo disso. As métricas mostram que a instância atingiu o limite de throughput para EBS. O que fazer?
- [ ] A. Aumentar ainda mais as IOPS provisionadas no volume gp3.
- [ ] B. Trocar o volume por st1 de grande tamanho.
- [ ] C. Habilitar o Multi-Attach no volume atual.
- [ ] D. Usar um tipo de instância com maior desempenho dedicado para EBS.

**Q26.** Uma empresa transfere dezenas de terabytes por mês da AWS para o data center. Hoje usa VPN pela internet e o custo de saída é relevante. O volume é estável e de longo prazo. Qual alternativa deve ser avaliada?
- [ ] A. AWS Direct Connect, que tem tarifa de saída de dados menor para volumes altos e estáveis.
- [ ] B. Um NAT gateway entre a VPC e a conexão VPN existente.
- [ ] C. O S3 Transfer Acceleration para todas as transferências ao data center.
- [ ] D. Uma segunda conexão VPN para dividir o volume e reduzir o preço por gigabyte.

**Q27.** Uma empresa precisa que backups armazenados no AWS Backup de uma conta fiquem protegidos contra um administrador malicioso que tente reduzir a retenção. Qual recurso atende?
- [ ] A. Uma política IAM que negue alterações no cofre.
- [ ] B. AWS Backup Vault Lock em modo governance.
- [ ] C. AWS Backup Vault Lock em modo compliance.
- [ ] D. Criptografia do cofre com uma chave KMS dedicada.

**Q28.** Uma equipe quer saber quem excluiu um security group na semana passada e a partir de qual endereço IP. Onde o arquiteto deve procurar?
- [ ] A. No relatório do AWS Trusted Advisor.
- [ ] B. Nos VPC Flow Logs da VPC.
- [ ] C. Nas métricas do Amazon CloudWatch.
- [ ] D. No histórico de eventos do AWS CloudTrail.

**Q29.** Uma empresa descobriu que seus backups nunca foram testados e, em um incidente, a restauração falhou. Ela quer validar periodicamente, de forma automatizada, que os backups do AWS Backup podem ser restaurados. Qual recurso atende?
- [ ] A. AWS Backup restore testing, com planos que restauram e permitem validar os recursos.
- [ ] B. Regras do AWS Config que verifiquem se cada recurso está incluído em um plano de backup.
- [ ] C. Replicação dos cofres de backup para uma segunda região com a mesma retenção configurada.
- [ ] D. Relatórios mensais que confirmem que todos os jobs de backup terminaram com o status concluído.

**Q30.** Um banco Aurora precisa continuar atendendo gravações o mais rápido possível se a instância escritora falhar. Atualmente o cluster tem apenas a escritora. Qual ação reduz o tempo de recuperação?
- [ ] A. Aumentar o tamanho da instância escritora atual do cluster.
- [ ] B. Adicionar ao menos uma Aurora Replica em outra zona como alvo de failover.
- [ ] C. Agendar snapshots manuais a cada hora para restauração rápida.
- [ ] D. Aumentar o período de retenção dos backups automáticos.

**Q31.** Um sistema de saúde usa uma região e precisa de DR em outra. Os dados ficam em DynamoDB e S3, e a aplicação é serverless. A empresa quer RTO de minutos, com o MENOR custo ocioso. Qual estratégia atende?
- [ ] A. Fazer backups diários do DynamoDB e do S3 para a outra região e implantar a aplicação somente quando houver um desastre, usando infraestrutura como código.
- [ ] B. Implantar a pilha serverless nas duas regiões, usar DynamoDB global tables e replicação do S3 e alternar com health checks do Route 53.
- [ ] C. Manter na região secundária uma frota EC2 de tamanho igual ao pico esperado aguardando o failover.
- [ ] D. Usar apenas backups point-in-time na própria região e restaurar quando a região voltar a funcionar.

**Q32.** Uma aplicação web usa um ALB com HTTPS. A segurança agora exige que o tráfego também seja criptografado entre o ALB e as instâncias. Qual configuração atende?
- [ ] A. Usar target group com protocolo HTTPS e instalar certificados nas instâncias.
- [ ] B. Manter o target group em HTTP, pois o listener HTTPS já criptografa todo o caminho até as instâncias.
- [ ] C. Associar o certificado do ACM público diretamente a cada instância pelo console do ACM.
- [ ] D. Habilitar sticky sessions no target group para manter a conexão segura entre ALB e instância.

**Q33.** Uma aplicação depende de um serviço externo lento. Quando ele degrada, as threads da aplicação ficam todas presas e ela para de atender inclusive funcionalidades que não dependem dele. Qual padrão o arquiteto deve recomendar?
- [ ] A. Escala vertical das instâncias para aumentar o número total de threads disponíveis.
- [ ] B. Timeout muito longo para que as chamadas consigam terminar mesmo com o serviço degradado.
- [ ] C. Retries imediatos e ilimitados para cada chamada que não responder dentro do tempo.
- [ ] D. Timeouts curtos com circuit breaker e isolamento dos recursos usados nessa dependência.

**Q34.** Uma empresa adquiriu outra que já possui três contas AWS independentes. Ela quer consolidar o faturamento e aplicar os mesmos limites de permissão a essas contas, preservando os recursos existentes sem migrá-los. Qual abordagem atende?
- [ ] A. Compartilhar os recursos das três contas com a conta principal usando o AWS Resource Access Manager e aplicar políticas nela.
- [ ] B. Recriar os recursos das três contas em contas novas criadas dentro da organização e encerrar as contas antigas ao final.
- [ ] C. Convidar as três contas para a organização, movê-las para uma OU e aplicar as SCPs depois de testá-las.
- [ ] D. Criar na conta principal roles de administrador para as três contas e replicar nelas manualmente as políticas de restrição.

**Q35.** Uma tabela DynamoDB provisionada tem um índice secundário global que nenhuma consulta usa mais, mas a aplicação grava intensamente na tabela. Qual ação reduz o custo?
- [ ] A. Criar um segundo índice com projeção de todos os atributos.
- [ ] B. Aumentar a capacidade de leitura do índice para melhorar o aproveitamento.
- [ ] C. Mudar o índice para leituras fortemente consistentes.
- [ ] D. Remover o índice secundário global após confirmar pelas métricas que não é usado.

**Q36.** Um Auto Scaling group precisa aplicar uma nova versão do launch template em instâncias existentes, mantendo um percentual mínimo saudável durante a troca, sem criar scripts. Qual recurso usar?
- [ ] A. Reiniciar todas as instâncias ao mesmo tempo.
- [ ] B. Instance refresh do Auto Scaling group.
- [ ] C. Excluir o grupo e recriá-lo com o novo template.
- [ ] D. Aguardar o scale-in remover instâncias antigas.

**Q37.** Uma empresa executa funções Lambda em volume alto e constante, além de tarefas Fargate estáveis. Ela quer desconto sem mudar a arquitetura. Qual opção atende?
- [ ] A. EC2 Reserved Instances.
- [ ] B. Spot Instances para as funções.
- [ ] C. Compute Savings Plans.
- [ ] D. EC2 Instance Savings Plans.

**Q38.** Uma empresa quer impedir que instâncias EC2 usem a versão 1 do Instance Metadata Service, para reduzir o risco de roubo de credenciais por falhas de SSRF. Quais ações atendem para instâncias existentes e novas? (Selecione DUAS.)
- [ ] A. Remover todas as instance profiles das instâncias.
- [ ] B. Alterar as instâncias existentes e os launch templates para exigir tokens do IMDSv2.
- [ ] C. Bloquear no security group a saída das instâncias para o endereço de metadados.
- [ ] D. Aplicar uma SCP que negue lançar instâncias sem exigir IMDSv2.
- [ ] E. Criar uma NACL que negue o endereço de metadados nas subnets.

**Q39.** Uma empresa tem usuários no mundo todo acessando uma aplicação TCP proprietária hospedada em uma única região. A aplicação não é HTTP e não pode ser replicada agora. Qual serviço melhora a latência e a consistência da conexão com o MENOR esforço?
- [ ] A. VPC peering com regiões vazias próximas dos usuários.
- [ ] B. AWS Global Accelerator com um NLB como endpoint.
- [ ] C. Route 53 com roteamento por geolocalização para o mesmo endpoint.
- [ ] D. Amazon CloudFront com a aplicação TCP como origem personalizada.

**Q40.** Uma empresa quer executar um conjunto de microsserviços em contêineres com a MENOR curva de aprendizado e integração nativa com IAM e ALB. Não há exigência de Kubernetes. Os serviços precisam de escala automática sem gerenciar nós. Qual opção atende?
- [ ] A. AWS Batch com jobs permanentes para cada microsserviço.
- [ ] B. Amazon ECS com AWS Fargate e Service Auto Scaling.
- [ ] C. Amazon EKS com nós EC2 autogerenciados e Cluster Autoscaler.
- [ ] D. Docker Swarm instalado em um Auto Scaling group.

**Q41.** Uma empresa roda uma frota web sem estado em um Auto Scaling group. Ela quer reduzir o custo mantendo a disponibilidade, com uma base garantida e o restante em capacidade mais barata. Qual configuração atende?
- [ ] A. Todo o grupo em On-Demand com o maior tipo de instância disponível.
- [ ] B. Dois grupos idênticos em On-Demand, mantendo um desligado como reserva.
- [ ] C. Todo o grupo em Spot com um único tipo de instância e uma única zona para obter o menor preço.
- [ ] D. Mixed instances policy com uma base On-Demand e o excedente majoritariamente em Spot com vários tipos.

**Q42.** Uma empresa vai migrar um cluster Apache Cassandra para um serviço gerenciado, mantendo a linguagem CQL e sem administrar servidores. Qual serviço atende?
- [ ] A. Amazon DocumentDB.
- [ ] B. Amazon Keyspaces.
- [ ] C. Amazon Aurora PostgreSQL.
- [ ] D. Amazon MemoryDB.

**Q43.** Uma empresa tem uma role usada por um serviço de CI em outra conta. Após um incidente, ela precisa invalidar imediatamente as sessões já emitidas para essa role, sem excluí-la. O que o arquiteto deve fazer?
- [ ] A. Rotacionar as access keys dos usuários IAM da conta de CI que costumam assumir a role.
- [ ] B. Aplicar a opção de revogar sessões ativas, que nega ações a sessões emitidas antes do momento atual.
- [ ] C. Alterar a trust policy para remover a conta de CI e aguardar que as sessões atuais deixem de funcionar.
- [ ] D. Reduzir a duração máxima de sessão da role para o mínimo permitido no momento do incidente.

**Q44.** Um sistema de HPC temporário processa um conjunto de dados por algumas horas e depois é descartado. Precisa do sistema de arquivos Lustre de maior desempenho pelo menor custo, e os dados originais estão no S3. Qual implantação é a MAIS adequada?
- [ ] A. FSx for Lustre do tipo scratch vinculado ao S3.
- [ ] B. FSx for Lustre do tipo persistent com backups diários.
- [ ] C. Amazon EFS com classe Standard.
- [ ] D. Volumes EBS io2 em cada nó com cópia dos dados.

**Q45.** Um banco de dados Amazon RDS usa uma chave KMS da conta. A empresa precisa compartilhar um snapshot criptografado com outra conta para criar um ambiente de testes. Qual passo é necessário?
- [ ] A. Usar uma chave gerenciada pelo cliente, permitir seu uso à outra conta e então compartilhar o snapshot.
- [ ] B. Exportar o material da chave do KMS e enviá-lo à conta de destino junto com o identificador do snapshot.
- [ ] C. Tornar o snapshot público para que a outra conta possa copiá-lo sem precisar de permissões na chave.
- [ ] D. Compartilhar o snapshot criptografado com a chave padrão aws/rds, que já permite uso entre contas.

**Q46.** Uma aplicação usa Amazon SQS e Lambda em uma região. Em uma falha parcial, um serviço dependente retorna erros por várias horas e as mensagens acabam na DLQ. Após a correção, a equipe precisa reprocessá-las com o MENOR esforço. O que fazer?
- [ ] A. Escrever um programa que leia a DLQ, exclua cada mensagem e a recrie manualmente em outra fila nova.
- [ ] B. Usar o redrive da DLQ para mover as mensagens de volta à fila de origem.
- [ ] C. Excluir a DLQ para que o SQS devolva as mensagens pendentes à fila original.
- [ ] D. Aumentar a retenção da DLQ para que a fila de origem busque as mensagens automaticamente.

**Q47.** Um pipeline consome do Kinesis Data Streams com Lambda. Um registro inválido faz o lote falhar repetidamente e bloqueia o shard. Qual configuração do event source mapping resolve sem perder o registro para análise?
- [ ] A. Remover o tratamento de erros da função para que o lote sempre seja considerado bem-sucedido.
- [ ] B. Aumentar a retenção do stream para um ano para que o registro seja reprocessado depois.
- [ ] C. Aumentar o timeout da função e permitir tentativas ilimitadas até o registro ser processado.
- [ ] D. Habilitar bisect no erro, limitar as tentativas e enviar os metadados das falhas a um destino de erro.

**Q48.** Um aplicativo precisa de um armazenamento compatível com Redis OSS ou Valkey que sirva como banco primário, com latência de leitura em microssegundos e durabilidade em várias zonas. Qual serviço é o MAIS adequado?
- [ ] A. Amazon RDS for MySQL.
- [ ] B. Amazon DynamoDB com DAX.
- [ ] C. Amazon ElastiCache for Memcached.
- [ ] D. Amazon MemoryDB.

**Q49.** Uma empresa precisa proteger os dados em repouso de um Amazon DynamoDB com chave sob seu controle, com possibilidade de desativá-la e auditar o uso. O que configurar?
- [ ] A. Manter a chave padrão de propriedade da AWS.
- [ ] B. Criptografia da tabela com uma chave KMS gerenciada pelo cliente.
- [ ] C. Habilitar apenas TLS nas chamadas à API.
- [ ] D. Criptografar a tabela com um certificado do ACM importado para a conta.

**Q50.** Uma empresa quer permitir que parceiros enviem arquivos que, ao chegarem, sejam validados e convertidos para Parquet em um data lake, sem servidores e com reprocessamento de falhas. Qual arquitetura atende?
- [ ] A. Upload no S3 e conversão manual por consultas no Athena executadas por um analista quando avisado.
- [ ] B. Upload em um volume EBS compartilhado que um cluster EMR permanente examina continuamente.
- [ ] C. Upload no S3, evento no EventBridge e workflow do Step Functions que aciona a validação e um job do Glue com retries.
- [ ] D. Upload em um servidor EC2 que valida e converte os arquivos por um cron executado a cada madrugada e grava o resultado no data lake.

**Q51.** Uma empresa percebeu cobranças por endereços IPv4 públicos associados a muitos recursos que só se comunicam internamente. Qual ação reduz o custo?
- [ ] A. Associar um Elastic IP a cada recurso, pois Elastic IPs associados não são cobrados enquanto estiverem em uso por um recurso.
- [ ] B. Colocar um Network Load Balancer público na frente de cada recurso interno.
- [ ] C. Remover os IPv4 públicos desnecessários, usando endereços privados e liberando Elastic IPs sem uso.
- [ ] D. Mover os recursos para outra Availability Zone da mesma região.

**Q52.** Uma empresa quer que operadores só consigam encerrar instâncias de produção depois de se autenticarem com MFA. Para as demais ações, o MFA não é obrigatório. Qual configuração atende?
- [ ] A. Uma política com Deny para ec2:TerminateInstances em produção quando a condição aws:MultiFactorAuthPresent não for verdadeira.
- [ ] B. Uma política de senha da conta que exija MFA no momento em que qualquer operador tentar encerrar uma instância de produção.
- [ ] C. Habilitar a proteção contra encerramento nas instâncias e entregar aos operadores a permissão para desativá-la quando precisarem.
- [ ] D. Um security group que permita chamadas de encerramento somente a partir de estações onde o MFA tenha sido configurado.

**Q53.** Uma empresa tem contas separadas sob o mesmo AWS Organizations. Uma conta comprou Savings Plans e usa menos do que o contratado, enquanto outras pagam On-Demand. Como aproveitar o desconto?
- [ ] A. Criar VPC peering entre as contas para que o desconto seja aplicado ao tráfego.
- [ ] B. Comprar em cada conta um plano adicional do mesmo valor para equilibrar os descontos.
- [ ] C. Manter o compartilhamento de descontos habilitado no faturamento consolidado.
- [ ] D. Transferir manualmente as instâncias das outras contas para a conta que comprou o plano.

**Q54.** Uma empresa precisa analisar rapidamente a causa raiz de um achado do GuardDuty, relacionando atividades de usuários, IPs e recursos ao longo do tempo. Qual serviço facilita essa investigação?
- [ ] A. Amazon Detective.
- [ ] B. AWS Artifact.
- [ ] C. Amazon Macie.
- [ ] D. AWS Shield.

**Q55.** Uma aplicação de catálogo precisa armazenar documentos JSON com estruturas variadas e usar a API e os drivers do MongoDB que já existem, com um serviço gerenciado. Qual banco o arquiteto deve escolher?
- [ ] A. Amazon Redshift.
- [ ] B. Amazon Neptune.
- [ ] C. Amazon DocumentDB com compatibilidade com MongoDB.
- [ ] D. Amazon DynamoDB com o mesmo driver do MongoDB.

**Q56.** Uma empresa quer implantar uma aplicação web em contêiner a partir de uma imagem, com HTTPS, balanceamento e escala automática, usando o MENOR número de configurações e sem gerenciar servidores. A aplicação precisa permanecer em Amazon ECS. Qual opção atende?
- [ ] A. Amazon ECS Express Mode.
- [ ] B. AWS Batch com um job de longa duração.
- [ ] C. Um cluster Amazon EKS com ingress controller.
- [ ] D. Um cluster ECS em EC2 com ALB e Auto Scaling configurados manualmente.

**Q57.** Um jogo precisa enviar atualizações do servidor para navegadores conectados e receber ações dos jogadores pela mesma conexão persistente, em arquitetura serverless. Qual serviço é o MAIS adequado?
- [ ] A. Amazon SNS com cada navegador assinando um tópico por HTTP.
- [ ] B. API Gateway HTTP API com polling dos navegadores a cada segundo.
- [ ] C. API Gateway WebSocket API com funções Lambda e um registro das conexões no DynamoDB.
- [ ] D. Amazon SQS acessada diretamente por cada navegador com long polling para receber as atualizações do servidor.

**Q58.** Uma empresa consulta no Athena um conjunto de dados de logs em CSV sem partições e paga muito por consulta, embora quase sempre filtre por dia e use poucas colunas. Qual mudança reduz mais o custo?
- [ ] A. Carregar os logs em um cluster Redshift permanente de grande porte.
- [ ] B. Converter para um formato colunar comprimido e particionar por data.
- [ ] C. Mover os arquivos para uma classe de armazenamento mais barata sem mudar o formato.
- [ ] D. Aumentar o número de consultas pequenas executadas em paralelo.

**Q59.** Uma empresa precisa que uma função Lambda de uma conta seja invocada somente por um bucket S3 específico da própria conta. O que protege contra a invocação por um bucket de mesmo nome recriado em outra conta?
- [ ] A. Uma resource policy da função que permita o principal do S3 sem condições, confiando no nome único do bucket.
- [ ] B. Uma resource policy da função que permita o principal do S3 com condições de aws:SourceArn e aws:SourceAccount.
- [ ] C. Uma execution role da função que permita ações de leitura somente no bucket específico da própria conta.
- [ ] D. Um security group associado à função que aceite conexões somente do endereço do bucket da empresa.

**Q60.** Duas VPCs de unidades diferentes já estão conectadas por peering. Instâncias da VPC A não conseguem acessar um serviço na VPC B. Os security groups e as NACLs permitem o tráfego. Qual é a causa mais provável a verificar?
- [ ] A. Falta criar um NAT gateway em cada VPC para traduzir os endereços privados trocados entre elas.
- [ ] B. Falta anexar um internet gateway às duas VPCs para que o tráfego do peering possa ser encaminhado.
- [ ] C. Falta habilitar a source/destination check nas instâncias que se comunicam pelas duas VPCs.
- [ ] D. Faltam, nas route tables das subnets das duas VPCs, rotas para o CIDR da outra apontando para o peering.

**Q61.** Um cluster Amazon EKS executa uma aplicação crítica. Durante a falha de uma zona, quase todas as réplicas caíram, pois estavam concentradas nela. Quais ações melhoram a resiliência? (Selecione DUAS.)
- [ ] A. Distribuir os nós entre várias zonas com node groups ou capacidade que cubra cada uma.
- [ ] B. Usar topology spread constraints para espalhar os pods entre zonas.
- [ ] C. Habilitar um cluster placement group para os nós.
- [ ] D. Executar todas as réplicas em um único nó maior.
- [ ] E. Aumentar a memória solicitada por cada pod da aplicação.

**Q62.** Uma empresa precisa excluir definitivamente os dados de um cliente encerrado, inclusive cópias em backups que não podem ser editados. Os dados de cada cliente podem ser cifrados separadamente. Qual estratégia ajuda a atender o requisito?
- [ ] A. Mover os dados do cliente encerrado para uma classe de arquivamento com acesso restrito.
- [ ] B. Cifrar todos os clientes com uma única chave e destruí-la quando o primeiro contrato for encerrado.
- [ ] C. Cifrar os dados de cada cliente com chaves próprias e destruir a chave correspondente ao encerrar o contrato.
- [ ] D. Habilitar versionamento nos buckets e excluir somente a versão mais recente dos objetos do cliente.

**Q63.** Uma aplicação grava relatórios no S3 que são muito acessados na primeira semana e depois quase nunca, mas precisam abrir imediatamente quando solicitados. Os relatórios têm 20 MB e são mantidos por 2 anos. Qual regra é a MAIS econômica?
- [ ] A. Transicionar para S3 Glacier Deep Archive no primeiro dia e restaurar quando alguém solicitar.
- [ ] B. Manter em S3 Standard durante os 2 anos e expirar os relatórios no final do período.
- [ ] C. Transicionar para S3 Glacier Flexible Retrieval após a primeira semana e expirar aos 2 anos.
- [ ] D. Transicionar para S3 Glacier Instant Retrieval após o período inicial e expirar aos 2 anos.

**Q64.** Uma plataforma de reservas precisa confirmar pedidos imediatamente ao cliente, mas o envio de e-mails, a emissão de nota e a atualização de relatórios podem ocorrer depois. Hoje uma falha no envio de e-mail faz o pedido inteiro falhar. Qual mudança melhora a resiliência?
- [ ] A. Confirmar o pedido após gravá-lo e publicar um evento que alimente uma fila para cada tarefa secundária.
- [ ] B. Aumentar o timeout da API para que o serviço de e-mail tenha mais tempo para responder em cada pedido.
- [ ] C. Executar as tarefas secundárias em threads na mesma instância e descartar os erros que ocorrerem.
- [ ] D. Executar as tarefas secundárias de forma síncrona com três tentativas antes de confirmar o pedido ao cliente.

**Q65.** Um serviço publica eventos que vários consumidores recebem. Uma equipe nova precisa reprocessar os eventos dos últimos 7 dias para reconstruir seu banco depois de corrigir um erro. A solução atual com SNS e SQS não permite isso. Qual opção atende?
- [ ] A. Habilitar uma DLQ em cada assinatura SNS e reprocessar a partir dela todos os eventos dos últimos dias.
- [ ] B. Aumentar a retenção das filas SQS existentes para 14 dias e pedir que os consumidores releiam as mensagens já excluídas.
- [ ] C. Publicar em um event bus do EventBridge com archive habilitado e usar replay para o consumidor.
- [ ] D. Configurar long polling nas filas para que mensagens antigas sejam retornadas novamente aos consumidores.

---

# ✅ GABARITO — Simulado 5

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **D** | 1.2 | A borda absorve o volume e o WAF limita requisições abusivas.<br>**A** (errada): Security groups não limitam taxa.<br>**B** (errada): Paga para atender o ataque e não o filtra.<br>**C** (errada): Reativo e limitado em número de regras. |
| 2 | **C** | 4.1 | Remove o custo de volumes preservando a possibilidade de recuperação.<br>**A** (errada): Pode perder dados necessários.<br>**B** (errada): Continua pagando.<br>**D** (errada): Aumenta o custo. |
| 3 | **A** | 3.3 | Distribui a carga de leitura horizontalmente.<br>**B** (errada): A standby não atende leituras.<br>**C** (errada): Não altera a capacidade.<br>**D** (errada): Reduz o desempenho. |
| 4 | **A** | 1.1 | A condição restringe o acesso aos itens da própria chave de partição.<br>**B** (errada): Não escala e esbarra em cotas.<br>**C** (errada): O DynamoDB não aceita JWT como credencial.<br>**D** (errada): O filtro no cliente pode ser contornado. |
| 5 | **B** | 4.4 | Paga a transferência uma vez na replicação em vez de a cada leitura.<br>**A** (errada): Adiciona cobrança.<br>**C** (errada): Não afeta o custo de transferência.<br>**D** (errada): Adiciona processamento sem eliminar a transferência. |
| 6 | **B** | 3.4 | Garante capacidade e permite roteamento híbrido futuro.<br>**A** (errada): A sobreposição impede o roteamento.<br>**C** (errada): Elimina a alta disponibilidade.<br>**D** (errada): O bloco primário não pode ser redimensionado e o CIDR não tem custo. |
| 7 | **A** | 2.2 | Executa experimentos de falhas com condições de parada.<br>**B** (errada): Rastreia requisições.<br>**C** (errada): Procura vulnerabilidades.<br>**D** (errada): Faz verificações, sem injetar falhas. |
| 8 | **D** | 4.2 | Garante capacidade na zona sem compromisso de 1 ou 3 anos.<br>**A** (errada): Não há garantia de capacidade.<br>**B** (errada): Compromisso longo e sem reserva de capacidade.<br>**C** (errada): Não reserva capacidade e compromete um ano. |
| 9 | **C** | 3.2 | Oferecem CPU sustentada para o perfil.<br>**A** (errada): A memória não é o gargalo.<br>**B** (errada): O gargalo não é disco.<br>**D** (errada): Não resolve o consumo sustentado. |
| 10 | **A** | 3.1 | Latência consistente de um dígito de milissegundos, na mesma zona da computação.<br>**B** (errada): Voltada a arquivamento.<br>**C** (errada): Voltada a acesso infrequente.<br>**D** (errada): Não reduz a latência como a classe de uma zona. |
| 11 | **B** | 2.1 | Os eventos do parceiro chegam ao barramento sem receptor próprio.<br>**A** (errada): Funciona, mas a empresa teria de construir e manter o receptor.<br>**C** (errada): Exige servidor e polling.<br>**D** (errada): Exige credenciais externas e não distribui eventos. |
| 12 | **D** | 4.3 | Elimina custo sem afetar a primária.<br>**A** (errada): Aumenta o custo.<br>**B** (errada): Não reduz o custo das réplicas.<br>**C** (errada): Risco desnecessário. |
| 13 | **D** | 1.2 | Registra o histórico, avalia conformidade e remedia.<br>**A** (errada): Inspector foca em vulnerabilidades.<br>**B** (errada): Não mantém histórico detalhado nem remedia.<br>**C** (errada): Não avalia o estado atual nem remedia. |
| 14 | **B** | 3.5 | Executam Spark sem gerenciar clusters.<br>**A** (errada): Mantém capacidade ociosa e gestão.<br>**C** (errada): Os limites de duração e memória não comportam.<br>**D** (errada): Não escala e exige operação. |
| 15 | **C** | 1.2 | Permite somente conexões IPv6 de saída iniciadas pelas instâncias.<br>**A** (errada): Permitiria conexões de entrada.<br>**B** (errada): É a solução usual de saída para IPv4.<br>**D** (errada): Atende apenas S3 e DynamoDB. |
| 16 | **D** | 3.5 | Entrega gerenciada com transformação opcional.<br>**A** (errada): DataSync não tem esse destino para eventos.<br>**B** (errada): Voltado a transferência física.<br>**C** (errada): Athena não é pipeline de streaming. |
| 17 | **B, D** | 3.2 | Mantém instâncias pré-inicializadas prontas para entrar em serviço. Reduz o trabalho feito no boot.<br>**A** (errada): Não acelera a inicialização.<br>**C** (errada): Faz o grupo reagir ainda mais tarde.<br>**E** (errada): Atrasa novas reações. |
| 18 | **A** | 2.2 | Cada nó passa a distribuir entre targets de todas as zonas.<br>**B** (errada): Pode agravar o desequilíbrio.<br>**C** (errada): Afeta a saúde, não o balanceamento.<br>**D** (errada): Não muda a distribuição interna. |
| 19 | **A** | 4.1 | É a classe de menor custo para dados raramente acessados com recuperação em horas.<br>**B** (errada): Muito mais caro para arquivamento.<br>**C** (errada): Custa mais por oferecer acesso imediato desnecessário.<br>**D** (errada): Mais caro e com menor resiliência. |
| 20 | **D** | 1.3 | O padrão cobre quem não informa nada e o deny bloqueia escolhas diferentes.<br>**A** (errada): Um upload pode especificar outra criptografia, que prevalece sobre o padrão.<br>**B** (errada): É reativa e não rejeita o upload.<br>**C** (errada): Afeta outras cargas e não impede SSE-S3. |
| 21 | **B** | 2.1 | Executa os ramos em paralelo e junta os resultados de forma gerenciada.<br>**A** (errada): Não há agregação.<br>**C** (errada): Exige operar servidor e código próprio.<br>**D** (errada): Serializa e dificulta combinar resultados. |
| 22 | **C** | 3.4 | Roteia na camada 7 apenas por endereços privados.<br>**A** (errada): Não roteia por caminho ou cabeçalho.<br>**B** (errada): Expõe um endpoint público desnecessário.<br>**D** (errada): Expõe o tráfego e não roteia. |
| 23 | **C** | 1.2 | Autorizam vários arquivos sem alterar as URLs.<br>**A** (errada): Contorna o CloudFront e muda as URLs.<br>**B** (errada): Não identifica assinantes.<br>**D** (errada): Altera as URLs. |
| 24 | **A** | 2.1 | Desacopla a requisição do processamento longo e notifica o término.<br>**B** (errada): Exige servidor.<br>**C** (errada): Excede o limite de integração do API Gateway.<br>**D** (errada): Desperdiça recursos e nunca garante o término. |
| 25 | **D** | 3.1 | O limite está na instância, não no volume.<br>**A** (errada): O volume não é o gargalo.<br>**B** (errada): HDD não atende IOPS de banco.<br>**C** (errada): Não aumenta o throughput da instância. |
| 26 | **A** | 4.4 | O menor custo por GB pode compensar o custo do link.<br>**B** (errada): Adiciona custo de processamento.<br>**C** (errada): Adiciona custo por GB.<br>**D** (errada): A tarifa de saída para a internet é a mesma. |
| 27 | **C** | 1.3 | Depois do período de carência, a retenção não pode ser alterada.<br>**A** (errada): Um administrador pode alterar a política.<br>**B** (errada): Usuários com permissões adequadas podem removê-lo.<br>**D** (errada): Protege a confidencialidade, não a retenção. |
| 28 | **D** | 1.1 | Registra a identidade, o horário e a origem da chamada de API.<br>**A** (errada): Traz recomendações, não autoria.<br>**B** (errada): Registram fluxos de rede, não chamadas de API.<br>**C** (errada): Não identificam o autor. |
| 29 | **A** | 2.2 | Automatiza testes periódicos de restauração.<br>**B** (errada): Verificam cobertura, não restauração.<br>**C** (errada): Cria cópia sem testar restauração.<br>**D** (errada): Backup concluído não prova que a restauração funciona. |
| 30 | **B** | 2.2 | O Aurora promove a réplica sem precisar criar nova instância.<br>**A** (errada): Não adiciona alvo de failover.<br>**C** (errada): Restaurar leva mais tempo.<br>**D** (errada): Não acelera o failover. |
| 31 | **B** | 2.2 | Recursos serverless ociosos custam pouco e os dados já estão replicados.<br>**A** (errada): RPO de um dia e recuperação mais lenta.<br>**C** (errada): Custo ocioso alto e arquitetura diferente.<br>**D** (errada): Não há DR regional. |
| 32 | **A** | 1.2 | O ALB abre uma conexão TLS com os targets.<br>**B** (errada): O TLS do listener termina no ALB.<br>**C** (errada): Certificados públicos comuns do ACM não são instalados dessa forma neste cenário.<br>**D** (errada): Afinidade não criptografa. |
| 33 | **D** | 2.2 | Impede que a falha externa consuma toda a capacidade.<br>**A** (errada): Apenas adia o esgotamento.<br>**B** (errada): Mantém as threads presas por mais tempo.<br>**C** (errada): Aumenta a carga e o esgotamento. |
| 34 | **C** | 1.1 | As contas entram na organização sem migrar recursos e herdam faturamento e guardrails.<br>**A** (errada): RAM compartilha recursos, sem governar contas.<br>**B** (errada): Exige uma migração que o cenário quer evitar.<br>**D** (errada): Não consolida faturamento nem impõe limites centrais. |
| 35 | **D** | 4.3 | O índice consome capacidade de gravação e armazenamento.<br>**A** (errada): Duplica ainda mais as gravações.<br>**B** (errada): Aumenta o custo.<br>**C** (errada): GSIs não suportam leitura forte. |
| 36 | **B** | 2.2 | Substitui as instâncias gradualmente respeitando o mínimo saudável.<br>**A** (errada): Não aplica o template e derruba a aplicação.<br>**C** (errada): Causa indisponibilidade.<br>**D** (errada): Não garante substituição. |
| 37 | **C** | 4.2 | Cobrem uso de Lambda e Fargate.<br>**A** (errada): Valem apenas para EC2.<br>**B** (errada): Lambda não usa Spot.<br>**D** (errada): Não cobrem Lambda nem Fargate. |
| 38 | **B, D** | 1.2 | Força o uso de sessões com token. Impede que novas instâncias fora do padrão sejam criadas.<br>**A** (errada): Quebra o acesso das aplicações e não exige IMDSv2.<br>**C** (errada): Security groups não filtram o acesso ao serviço de metadados.<br>**E** (errada): NACLs não afetam esse tráfego local. |
| 39 | **B** | 3.4 | O tráfego entra na rede global da AWS perto do usuário.<br>**A** (errada): Não alcança usuários na internet.<br>**C** (errada): Não muda o caminho de rede.<br>**D** (errada): CloudFront é voltado a HTTP e HTTPS. |
| 40 | **B** | 2.1 | Orquestração nativa e simples, sem nós para gerenciar.<br>**A** (errada): Batch é voltado a jobs em lote.<br>**C** (errada): Maior complexidade sem necessidade.<br>**D** (errada): A equipe operaria o orquestrador. |
| 41 | **D** | 4.2 | Combina estabilidade mínima com desconto e diversificação.<br>**A** (errada): Mais caro.<br>**B** (errada): Não reduz o custo.<br>**C** (errada): Alto risco de interrupção simultânea. |
| 42 | **B** | 3.3 | Serviço serverless compatível com Apache Cassandra.<br>**A** (errada): Compatível com MongoDB.<br>**C** (errada): Banco relacional.<br>**D** (errada): Compatível com Redis OSS e Valkey. |
| 43 | **B** | 1.1 | Adiciona um deny baseado no horário de emissão do token.<br>**A** (errada): Não invalida credenciais temporárias já emitidas.<br>**C** (errada): Sessões já emitidas continuam válidas até expirar.<br>**D** (errada): Vale apenas para sessões novas. |
| 44 | **A** | 3.1 | Otimizado para processamento temporário com alto desempenho e menor custo.<br>**B** (errada): Paga por durabilidade desnecessária.<br>**C** (errada): Não é um sistema paralelo para HPC.<br>**D** (errada): Caro e sem sistema compartilhado. |
| 45 | **A** | 1.3 | A conta de destino precisa do snapshot e da permissão na chave.<br>**B** (errada): O material da chave não é exportado dessa forma.<br>**C** (errada): Snapshots criptografados não podem ser públicos, e isso exporia dados.<br>**D** (errada): Snapshots com a chave gerenciada pela AWS não podem ser compartilhados. |
| 46 | **B** | 2.2 | Recurso gerenciado que devolve as mensagens para reprocessamento.<br>**A** (errada): Exige código e arrisca perdas.<br>**C** (errada): As mensagens seriam perdidas.<br>**D** (errada): Filas não buscam mensagens de DLQs. |
| 47 | **D** | 2.1 | Isola o registro problemático e libera o shard, registrando a falha.<br>**A** (errada): Perde o registro silenciosamente.<br>**B** (errada): Não desbloqueia o consumo.<br>**C** (errada): O shard continuaria bloqueado. |
| 48 | **D** | 3.3 | Banco em memória durável com log transacional Multi-AZ.<br>**A** (errada): Latência maior e API diferente.<br>**B** (errada): Não é compatível com a API do Redis.<br>**C** (errada): Sem persistência. |
| 49 | **B** | 1.3 | Permite controlar a key policy, desativar e auditar.<br>**A** (errada): Não dá controle nem visibilidade sobre a chave.<br>**C** (errada): Protege somente o trânsito.<br>**D** (errada): Certificados não cifram tabelas em repouso. |
| 50 | **C** | 3.5 | Pipeline orientado a eventos, serverless e com tratamento de falhas.<br>**A** (errada): Processo manual sem retries.<br>**B** (errada): Mantém cluster e armazenamento inadequado.<br>**D** (errada): Exige servidor e tem alta latência. |
| 51 | **C** | 4.4 | Endereços IPv4 públicos são cobrados, inclusive os associados.<br>**A** (errada): IPv4 públicos associados também são cobrados.<br>**B** (errada): Adiciona IPs e custo.<br>**D** (errada): Não altera a cobrança. |
| 52 | **A** | 1.1 | O deny condicional exige MFA apenas para a ação sensível, inclusive quando a chave está ausente se usado BoolIfExists.<br>**B** (errada): Política de senha não controla ações.<br>**C** (errada): Não exige MFA.<br>**D** (errada): Security groups não controlam chamadas de API. |
| 53 | **C** | 4.2 | O desconto não usado se aplica ao uso elegível das outras contas.<br>**A** (errada): Rede não influencia descontos.<br>**B** (errada): Aumenta o compromisso.<br>**D** (errada): Desnecessário e disruptivo. |
| 54 | **A** | 1.2 | Organiza dados em grafos de comportamento para investigação.<br>**B** (errada): Fornece relatórios de conformidade.<br>**C** (errada): Descobre dados sensíveis.<br>**D** (errada): Protege contra DDoS. |
| 55 | **C** | 3.3 | Atende documentos JSON e drivers compatíveis.<br>**A** (errada): Data warehouse.<br>**B** (errada): Banco de grafos.<br>**D** (errada): DynamoDB usa API própria. |
| 56 | **A** | 3.2 | Provisiona o serviço Fargate com balanceador e escala com configuração mínima.<br>**B** (errada): Não é voltado a aplicações web.<br>**C** (errada): Não usa ECS e é mais complexo.<br>**D** (errada): Mais configuração e gestão de servidores. |
| 57 | **C** | 2.1 | Mantém conexões bidirecionais gerenciadas.<br>**A** (errada): Navegadores não servem como endpoints dessa forma.<br>**B** (errada): Não é conexão bidirecional persistente.<br>**D** (errada): Não é canal bidirecional por jogador. |
| 58 | **B** | 4.3 | Reduz os dados lidos por coluna e por partição.<br>**A** (errada): Adiciona custo fixo.<br>**C** (errada): O volume lido por consulta continua igual.<br>**D** (errada): Pode ler os mesmos dados várias vezes. |
| 59 | **B** | 1.2 | As condições limitam a origem ao bucket e à conta esperados.<br>**A** (errada): Permitiria a origem de qualquer conta.<br>**C** (errada): A execution role controla o que a função faz, não quem a invoca.<br>**D** (errada): S3 não tem endereço dedicado e a invocação não passa por security group. |
| 60 | **D** | 1.2 | O peering só encaminha tráfego quando há rotas nos dois lados.<br>**A** (errada): Não há NAT em peering.<br>**B** (errada): Peering não usa internet gateway.<br>**C** (errada): Essa verificação não é a causa nesse caso. |
| 61 | **A, B** | 2.2 | Garante capacidade fora da zona afetada. Evita concentração das réplicas.<br>**C** (errada): Concentra os nós.<br>**D** (errada): Cria ponto único de falha.<br>**E** (errada): Não influencia a distribuição entre zonas. |
| 62 | **C** | 1.3 | Sem a chave, as cópias cifradas se tornam irrecuperáveis (crypto-shredding).<br>**A** (errada): Os dados continuam existindo e legíveis.<br>**B** (errada): Tornaria ilegíveis os dados de todos.<br>**D** (errada): As versões antigas e backups permanecem. |
| 63 | **D** | 4.1 | Baixo custo com acesso em milissegundos para objetos grandes e raramente lidos.<br>**A** (errada): Não atende ao acesso imediato nem à primeira semana.<br>**B** (errada): Mais caro.<br>**C** (errada): Não abre imediatamente. |
| 64 | **A** | 2.1 | Falhas secundárias ficam isoladas e podem ser repetidas.<br>**B** (errada): Mantém o acoplamento.<br>**C** (errada): Perde trabalho se a instância falhar.<br>**D** (errada): O cliente continua dependente delas e a latência aumenta. |
| 65 | **C** | 2.1 | O archive guarda os eventos e o replay os reenvia.<br>**A** (errada): A DLQ só guarda falhas de entrega.<br>**B** (errada): Mensagens excluídas não podem ser relidas.<br>**D** (errada): Long polling não recupera mensagens excluídas. |

## Contagem
62 questões de escolha única e 3 de múltipla resposta (Q17, Q38, Q61).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 1, 4, 13, 15, 20, 23, 27, 28, 32, 34, 38, 43, 45, 49, 52, 54, 59, 60, 62 | | |
| D2 Resilient | 7, 11, 18, 21, 24, 29, 30, 31, 33, 36, 40, 46, 47, 57, 61, 64, 65 | | |
| D3 High-Performing | 3, 6, 9, 10, 14, 16, 17, 22, 25, 39, 42, 44, 48, 50, 55, 56 | | |
| D4 Cost-Optimized | 2, 5, 8, 12, 19, 26, 35, 37, 41, 51, 53, 58, 63 | | |
