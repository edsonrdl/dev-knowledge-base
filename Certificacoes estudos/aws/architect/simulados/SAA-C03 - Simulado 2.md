---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 2
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 2 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 2".

---

**Q1.** Uma empresa guarda cópias secundárias de dados que podem ser recriadas facilmente. Elas são acessadas raramente, mas precisam estar disponíveis em milissegundos. Qual classe do S3 tem o MENOR custo adequado?
- [ ] A. S3 Glacier Deep Archive.
- [ ] B. S3 Standard.
- [ ] C. S3 One Zone-IA.
- [ ] D. S3 Standard-IA.

**Q2.** Uma empresa usa o AWS Organizations e quer aplicar automaticamente as mesmas regras do AWS WAF a todos os Application Load Balancers existentes e futuros de todas as contas. Qual serviço atende com o MENOR esforço operacional?
- [ ] A. AWS Firewall Manager com uma política de WAF aplicada à organização.
- [ ] B. Um web ACL criado na conta de gerenciamento e compartilhado por e-mail com as demais.
- [ ] C. AWS Security Hub com um padrão de conformidade habilitado em todas as contas.
- [ ] D. AWS CloudFormation StackSets executado manualmente a cada novo load balancer.

**Q3.** Um sistema financeiro precisa processar as transações de cada conta na ordem exata de envio e sem duplicidade de entrega na fila. Contas diferentes podem ser processadas em paralelo. Qual solução atende?
- [ ] A. Fila SQS Standard com o ID da conta como atributo e um consumidor que ordene as mensagens.
- [ ] B. Tópico SNS Standard com uma assinatura Lambda para cada conta.
- [ ] C. Fila SQS FIFO usando o ID da conta como message group ID e deduplicação habilitada.
- [ ] D. Fila SQS FIFO com um único message group ID para todas as contas.

**Q4.** Uma empresa quer garantir que todo novo volume EBS e as cópias de snapshots criadas em uma conta sejam criptografados, sem depender de os desenvolvedores marcarem uma opção. O que o arquiteto deve fazer?
- [ ] A. Habilitar a criptografia por padrão do EBS em cada região usada.
- [ ] B. Instalar nas instâncias um agente que criptografe o sistema de arquivos após o boot.
- [ ] C. Habilitar a criptografia padrão em um bucket S3 que armazene os snapshots.
- [ ] D. Criar uma regra do AWS Config que envie um e-mail quando surgir um volume sem criptografia.

**Q5.** Uma empresa está migrando um ambiente que usa NetApp ONTAP e precisa manter acesso por NFS, SMB e iSCSI, com snapshots e SnapMirror, em um serviço gerenciado. Qual opção escolher?
- [ ] A. Amazon FSx for OpenZFS.
- [ ] B. Amazon FSx for Windows File Server.
- [ ] C. Amazon FSx for NetApp ONTAP.
- [ ] D. Amazon EFS.

**Q6.** Uma empresa tem uma aplicação em uma região com banco Aurora e quer proteção contra exclusão acidental de dados, podendo voltar o banco a um instante anterior ao erro, dentro da retenção. Qual recurso atende?
- [ ] A. Uma Aurora Replica em outra Availability Zone.
- [ ] B. Aurora Global Database sem backups adicionais.
- [ ] C. Implantação Multi-AZ com failover automático.
- [ ] D. Point-in-time recovery a partir dos backups contínuos do Aurora.

**Q7.** Uma aplicação usa uma única instância Amazon ElastiCache para guardar sessões. A falha do nó desconecta todos os usuários. O que aumenta a disponibilidade com o MENOR esforço?
- [ ] A. Migrar para um cluster Memcached com um único nó de maior capacidade.
- [ ] B. Criar snapshots diários do cluster e restaurá-los quando o nó falhar.
- [ ] C. Aumentar o tamanho do nó atual.
- [ ] D. Usar um replication group com réplica em outra zona, Multi-AZ e failover automático.

**Q8.** Uma empresa precisa de uma conexão entre o datacenter e a AWS com latência consistente e alta largura de banda para transferências diárias de vários terabytes. O prazo de implantação de algumas semanas é aceitável. Qual opção atende?
- [ ] A. AWS Direct Connect.
- [ ] B. VPC peering com o datacenter.
- [ ] C. AWS Client VPN.
- [ ] D. AWS Site-to-Site VPN sobre a internet.

**Q9.** Um sistema distribuído como Cassandra precisa rodar em EC2 com os nós agrupados em conjuntos que não compartilhem o mesmo hardware, com centenas de instâncias. Qual estratégia de posicionamento usar?
- [ ] A. Dedicated Hosts em uma única zona.
- [ ] B. Cluster placement group.
- [ ] C. Partition placement group.
- [ ] D. Spread placement group.

**Q10.** Uma empresa vai migrar um banco Oracle on-premises para Amazon Aurora PostgreSQL com o MENOR tempo de indisponibilidade. O que o arquiteto deve usar?
- [ ] A. Exportar o banco com a ferramenta nativa do Oracle e importar o arquivo diretamente no Aurora PostgreSQL durante uma janela de manutenção planejada no fim de semana.
- [ ] B. Converter o esquema com as ferramentas de conversão do AWS DMS ou o SCT e migrar os dados com replicação contínua pelo AWS DMS.
- [ ] C. Usar o AWS DataSync para copiar os arquivos de dados do Oracle para o Aurora.
- [ ] D. Criar uma read replica Aurora do banco Oracle on-premises e promovê-la.

**Q11.** A aplicação de IoT grava bilhões de medições com data e hora e consulta principalmente por dispositivo e intervalo de tempo, precisando de escala de gravação massiva e latência de milissegundos, sem servidores. Qual modelo é o MAIS adequado?
- [ ] A. DynamoDB com o ID do dispositivo como chave de partição e o timestamp como chave de ordenação.
- [ ] B. DynamoDB com a data do dia como chave de partição e o ID do dispositivo como chave de ordenação.
- [ ] C. RDS for MySQL em uma instância grande com índice por timestamp.
- [ ] D. Amazon Redshift recebendo um INSERT por medição.

**Q12.** Um serviço precisa de balanceamento de carga para conexões TCP, com altíssimo volume, baixa latência e um endereço IP estático por Availability Zone para ser liberado no firewall dos clientes. Qual opção atende?
- [ ] A. Application Load Balancer com sticky sessions.
- [ ] B. Gateway Load Balancer com um appliance virtual.
- [ ] C. Route 53 com resposta de múltiplos valores apontando para instâncias.
- [ ] D. Network Load Balancer com Elastic IPs.

**Q13.** Uma equipe recebe diariamente arquivos CSV no S3 e precisa catalogá-los e convertê-los para Parquet por um ETL serverless. Quais componentes atendem com o MENOR esforço? (Selecione DUAS.)
- [ ] A. Um job do AWS Glue para converter os dados para Parquet.
- [ ] B. Um AWS Glue crawler para popular o Data Catalog.
- [ ] C. Um cluster Amazon EMR permanente dimensionado para o pico diário.
- [ ] D. Uma instância EC2 com scripts agendados por cron.
- [ ] E. Uma tarefa do AWS DMS para converter os arquivos no próprio bucket.

**Q14.** Uma empresa quer replicar continuamente servidores físicos e máquinas virtuais on-premises para a AWS para recuperação de desastres, mantendo um baixo custo de staging e permitindo recuperar em minutos. Qual serviço atende?
- [ ] A. AWS Application Discovery Service.
- [ ] B. AWS DataSync.
- [ ] C. AWS Elastic Disaster Recovery.
- [ ] D. Amazon Data Lifecycle Manager.

**Q15.** O tráfego de uma aplicação sobe todos os dias úteis às 8h, e as instâncias demoram 10 minutos para ficar prontas. Os usuários sofrem lentidão no começo do expediente. Qual configuração resolve de forma proativa?
- [ ] A. Reduzir a capacidade mínima para uma instância fora do horário e remover o scaling dinâmico.
- [ ] B. Um alarme de CPU com limiar de 95% para adicionar uma instância por vez.
- [ ] C. Aumentar o cooldown do grupo para 30 minutos.
- [ ] D. Uma ação de scaling agendada que aumente a capacidade antes das 8h, mantendo target tracking para variações.

**Q16.** Uma aplicação envia ao S3 milhares de requisições por segundo e começou a receber respostas 503 Slow Down em um único prefixo. Qual mudança melhora o throughput?
- [ ] A. Distribuir os objetos em vários prefixos e usar retries com backoff exponencial.
- [ ] B. Criar um segundo usuário IAM para dividir as requisições do S3 entre diferentes credenciais usadas pela mesma aplicação.
- [ ] C. Habilitar o versionamento no bucket.
- [ ] D. Mover os objetos para a classe S3 Standard-IA.

**Q17.** Uma empresa quer que um volume de dados de uma instância EC2 possa ser recuperado caso a Availability Zone fique indisponível, aceitando RPO de algumas horas, com o MENOR esforço operacional. Qual solução atende?
- [ ] A. Habilitar o Multi-Attach do volume para instâncias em outra zona.
- [ ] B. Copiar os dados periodicamente para o instance store de uma segunda instância por meio de um script agendado no cron da instância de origem.
- [ ] C. Agendar snapshots com o Amazon Data Lifecycle Manager e criar o volume em outra zona quando necessário.
- [ ] D. Configurar RAID 0 com dois volumes na mesma zona.

**Q18.** Um fornecedor de SaaS precisa acessar recursos da conta de uma empresa para monitoramento. O fornecedor atende muitos clientes a partir da mesma conta AWS. A empresa quer evitar o problema do confused deputy. Como o acesso deve ser concedido?
- [ ] A. Criar um usuário IAM para o fornecedor com access keys rotacionadas a cada 90 dias e permissões mínimas.
- [ ] B. Criar uma role com trust policy para qualquer principal AWS e restringir o acesso pelo nome da sessão.
- [ ] C. Criar uma role com trust policy para a conta do fornecedor, exigindo um ExternalId exclusivo, e com permissões mínimas.
- [ ] D. Compartilhar com o fornecedor uma role de administrador protegida por uma senha forte.

**Q19.** Uma empresa quer criar um ambiente com várias contas, já com guardrails, contas centrais de logs e auditoria e um processo padronizado para criar novas contas. Qual serviço atende com o MENOR esforço?
- [ ] A. AWS Systems Manager.
- [ ] B. AWS Control Tower.
- [ ] C. AWS Trusted Advisor.
- [ ] D. AWS Resource Access Manager.

**Q20.** Uma empresa precisa usar licenças de software vinculadas a sockets e núcleos físicos (BYOL) em instâncias EC2. Qual opção atende ao licenciamento?
- [ ] A. Spot Instances em várias famílias.
- [ ] B. EC2 Dedicated Hosts.
- [ ] C. Dedicated Instances.
- [ ] D. Compute Savings Plans.

**Q21.** Uma aplicação crítica precisa de DR em outra região. O banco deve ser replicado continuamente, e os servidores de aplicação podem permanecer desligados ou não provisionados até um desastre. O RTO aceitável é de algumas dezenas de minutos. Qual estratégia descreve esse requisito com o MENOR custo?
- [ ] A. Backup and restore.
- [ ] B. Warm standby.
- [ ] C. Pilot light.
- [ ] D. Multi-site ativo-ativo.

**Q22.** Vários consumidores precisam ler o mesmo fluxo de cliques de forma independente, em tempo real, e poder reprocessar os eventos dos últimos 3 dias. Qual serviço atende?
- [ ] A. Fila SQS Standard com retenção de 4 dias.
- [ ] B. Amazon Kinesis Data Streams com retenção ampliada para pelo menos 72 horas.
- [ ] C. Amazon Data Firehose entregando diretamente no S3, com conversão para Parquet e particionamento por data e hora.
- [ ] D. Tópico SNS com várias assinaturas Lambda.

**Q23.** Uma API REST pública tem usuários no mundo todo, e muitas respostas GET são idênticas durante alguns minutos. A empresa quer reduzir a latência global e a carga no backend. Qual solução é a MAIS adequada?
- [ ] A. Usar o Route 53 com roteamento simples e TTL longo.
- [ ] B. Aumentar a concorrência do backend na região atual.
- [ ] C. Implantar a API em um segundo conjunto de subnets na mesma região, distribuindo as requisições entre os dois conjuntos pelo mesmo load balancer.
- [ ] D. Colocar o CloudFront na frente da API com uma cache policy e TTL para as respostas GET.

**Q24.** Os funcionários de uma empresa usam um provedor de identidade corporativo compatível com SAML 2.0. Eles precisam acessar o console de várias contas AWS com permissões conforme o cargo, com administração centralizada. Qual solução é a MAIS adequada?
- [ ] A. Criar em cada conta usuários IAM com os mesmos nomes do provedor e grupos por cargo.
- [ ] B. Guardar access keys de uma role compartilhada no provedor de identidade.
- [ ] C. Integrar o provedor ao IAM Identity Center e atribuir permission sets aos grupos em cada conta.
- [ ] D. Configurar um Cognito identity pool em cada conta e distribuir os IDs aos funcionários.

**Q25.** Uma aplicação usa um banco Amazon Aurora. A segurança exige que a aplicação em EC2 se conecte sem senha armazenada, usando credenciais de curta duração e conexão criptografada. Qual solução atende?
- [ ] A. Habilitar a autenticação IAM do banco e gerar tokens com a role da instância.
- [ ] B. Usar access keys de um usuário IAM embutidas na aplicação para abrir a conexão.
- [ ] C. Gravar a senha do banco em uma variável de ambiente criptografada no disco da instância.
- [ ] D. Liberar o acesso sem senha para o CIDR da VPC na configuração do banco.

**Q26.** Um cluster de análise processa sequencialmente grandes arquivos de log em volumes EBS. O importante é alto throughput com o menor custo, e os volumes não são de boot. Qual tipo usar?
- [ ] A. gp3.
- [ ] B. sc1 (Cold HDD).
- [ ] C. io2.
- [ ] D. st1 (Throughput Optimized HDD).

**Q27.** Uma empresa precisa de chaves criptográficas em um HSM dedicado, de locatário único, no qual somente a própria empresa controle as chaves, usando interfaces padrão como PKCS#11. Qual serviço atende?
- [ ] A. AWS Secrets Manager com rotação automática.
- [ ] B. AWS Certificate Manager com certificados privados.
- [ ] C. AWS CloudHSM.
- [ ] D. AWS KMS com chaves gerenciadas pela AWS.

**Q28.** Uma empresa usa um bucket S3 compartilhado por várias equipes, e cada equipe só pode acessar seus próprios prefixos. A bucket policy ficou enorme e difícil de manter. Qual solução simplifica o gerenciamento?
- [ ] A. Usar ACLs de objeto para conceder acesso individual a cada arquivo enviado.
- [ ] B. Habilitar o acesso público e controlar os prefixos pela aplicação de cada equipe.
- [ ] C. Criar S3 Access Points, um por equipe, cada um com sua própria política.
- [ ] D. Criar URLs pré-assinadas de longa duração para cada objeto de cada equipe.

**Q29.** Uma aplicação em memória faz análise em tempo real de um grande conjunto de dados e precisa de muita RAM em relação à CPU. Qual família de instâncias EC2 é a MAIS adequada?
- [ ] A. Otimizada para computação, como a família C.
- [ ] B. Computação acelerada, como a família P.
- [ ] C. Uso geral com créditos de CPU, como a família T.
- [ ] D. Otimizada para memória, como a família R.

**Q30.** Uma empresa replica objetos criptografados entre duas regiões e quer que a aplicação possa descriptografar dados do lado do cliente em qualquer uma delas com o mesmo material de chave, sem chamadas entre regiões. Qual recurso usar?
- [ ] A. Chaves gerenciadas pela AWS para o S3 em cada região.
- [ ] B. Chaves multi-região do AWS KMS.
- [ ] C. Uma chave regional do KMS copiada manualmente por exportação para a outra região.
- [ ] D. Uma chave regional do KMS com o mesmo alias criado nas duas regiões.

**Q31.** Uma empresa serve grandes volumes de arquivos para a internet diretamente de um bucket S3 e quer reduzir o custo de transferência de saída e as requisições ao bucket. O que o arquiteto deve fazer?
- [ ] A. Servir os arquivos por um servidor proxy em EC2 com Elastic IP.
- [ ] B. Distribuir o conteúdo com o Amazon CloudFront usando o bucket como origem.
- [ ] C. Habilitar o S3 Transfer Acceleration para os downloads.
- [ ] D. Replicar o bucket para várias regiões.

**Q32.** Uma aplicação é implantada em três regiões e os usuários devem ser direcionados para a região que ofereça a menor latência, com remoção automática de regiões não saudáveis. Qual configuração de DNS atende?
- [ ] A. Registros com roteamento por geolocalização sem health checks.
- [ ] B. Registro simples com os três endereços no mesmo valor.
- [ ] C. Registros ponderados com peso igual e sem health checks.
- [ ] D. Registros do Route 53 com roteamento por latência e health checks.

**Q33.** Uma rotina executa por 20 segundos, algumas centenas de vezes por dia, em uma instância EC2 ligada o tempo todo. Qual mudança reduz o custo com o MENOR esforço operacional?
- [ ] A. Mover a rotina para um cluster EKS dedicado.
- [ ] B. Comprar uma Reserved Instance para o mesmo servidor.
- [ ] C. Trocar a instância por um tipo maior para terminar mais rápido.
- [ ] D. Migrar a rotina para AWS Lambda acionada por eventos.

**Q34.** Uma empresa quer visualizar a evolução dos gastos por serviço e por tag nos últimos meses e obter uma previsão, com o MENOR esforço. Qual ferramenta usar?
- [ ] A. AWS Service Quotas.
- [ ] B. AWS Cost Explorer.
- [ ] C. Amazon CloudWatch Logs Insights.
- [ ] D. AWS Pricing Calculator.

**Q35.** Uma aplicação grava itens no DynamoDB que perdem a utilidade após 30 dias. A tabela cresce sem parar. Qual solução remove os itens antigos com o MENOR custo e esforço?
- [ ] A. Executar diariamente uma Lambda que faça Scan e DeleteItem nos itens antigos.
- [ ] B. Habilitar o TTL do DynamoDB com um atributo de data de expiração.
- [ ] C. Criar um índice secundário global ordenado por data de criação.
- [ ] D. Exportar a tabela ao S3 todos os dias.

**Q36.** Uma empresa quer construir um data lake no S3 e controlar centralmente, no nível de tabela e coluna, quem pode consultar os dados pelo Athena e pelo Redshift Spectrum. Qual serviço atende?
- [ ] A. AWS Resource Access Manager.
- [ ] B. Apenas bucket policies do S3 separadas por prefixo.
- [ ] C. Amazon Macie.
- [ ] D. AWS Lake Formation.

**Q37.** Documentos confidenciais ficam em um bucket S3. A empresa quer impedir que o bucket ou os objetos se tornem públicos por engano e rejeitar acessos sem TLS. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Habilitar o S3 Transfer Acceleration.
- [ ] B. Adicionar à bucket policy um Deny quando aws:SecureTransport for false.
- [ ] C. Habilitar a replicação entre regiões.
- [ ] D. Habilitar o S3 Block Public Access.
- [ ] E. Habilitar o versionamento do bucket.

**Q38.** Uma aplicação consulta repetidamente os mesmos resultados de consultas complexas em um Amazon RDS, o que eleva a latência e a carga. Os dados mudam poucas vezes por hora. Qual solução melhora o desempenho de leitura?
- [ ] A. Adicionar DynamoDB Accelerator na frente do RDS.
- [ ] B. Adicionar Amazon ElastiCache com estratégia cache-aside e TTL.
- [ ] C. Reduzir a janela de retenção de backups.
- [ ] D. Habilitar o Multi-AZ na instância RDS.

**Q39.** Uma empresa quer detectar continuamente atividade maliciosa, como instâncias comunicando-se com endereços de mineração de criptomoedas e uso anômalo de credenciais, sem instalar agentes nem gerenciar infraestrutura. Qual serviço atende?
- [ ] A. Amazon GuardDuty.
- [ ] B. AWS Config.
- [ ] C. Amazon Macie.
- [ ] D. Amazon Inspector.

**Q40.** Um banco Amazon RDS tem uso constante 24 horas por dia e deverá permanecer no mesmo motor e família pelos próximos 3 anos. Qual opção reduz o custo com o MENOR esforço?
- [ ] A. Comprar Reserved DB Instances para o uso estável.
- [ ] B. Contratar Compute Savings Plans para cobrir o banco RDS.
- [ ] C. Executar o banco em Spot Instances do RDS.
- [ ] D. Parar o banco várias vezes ao dia durante o horário de uso.

**Q41.** Uma API interna no Amazon API Gateway deve ser acessível somente por aplicações dentro das VPCs da empresa, sem trafegar pela internet. Qual solução atende?
- [ ] A. Usar uma API otimizada para borda com restrição geográfica no CloudFront.
- [ ] B. Usar uma API regional e um gateway VPC endpoint adicionado às route tables.
- [ ] C. Usar uma API regional com uma API key distribuída somente às aplicações internas e com o uso registrado nos logs de execução do stage para auditoria.
- [ ] D. Usar uma API privada, acessada por um interface VPC endpoint, com resource policy restringindo o acesso a esse endpoint.

**Q42.** Uma aplicação web em EC2 tem uma carga base constante 24 horas por dia e picos imprevisíveis que não toleram interrupção. Qual combinação de compra é a MAIS econômica e adequada?
- [ ] A. Spot Instances para toda a capacidade, base e picos.
- [ ] B. Savings Plans para a carga base e On-Demand para os picos.
- [ ] C. On-Demand para toda a capacidade, base e picos.
- [ ] D. Reserved Instances dimensionadas para o maior pico.

**Q43.** Uma política IAM anexada a um usuário permite s3:* em um bucket. A bucket policy contém uma declaração de Deny para s3:DeleteObject a esse usuário, e a SCP da conta permite todas as ações do S3. O que acontece quando o usuário tenta excluir um objeto?
- [ ] A. A ação é negada, porque um deny explícito prevalece sobre qualquer allow.
- [ ] B. A ação é permitida, porque a política de identidade usa um curinga mais abrangente.
- [ ] C. A ação depende da ordem em que as políticas foram criadas na conta.
- [ ] D. A ação é permitida, porque a SCP tem precedência sobre as políticas de recurso.

**Q44.** Uma empresa precisa processar um stream em tempo real calculando agregações por janelas de tempo e mantendo estado, com um serviço gerenciado. Qual opção é a MAIS adequada?
- [ ] A. Amazon Managed Service for Apache Flink consumindo do Kinesis Data Streams.
- [ ] B. AWS Transfer Family.
- [ ] C. Amazon Athena executando uma consulta a cada hora sobre o S3.
- [ ] D. Amazon S3 Batch Operations.

**Q45.** Um serviço downstream de uma empresa aceita no máximo 50 requisições por segundo, mas uma função Lambda alimentada por uma fila SQS escala e o sobrecarrega nos picos. Como limitar o processamento com o MENOR esforço?
- [ ] A. Aumentar a memória da função para que cada execução termine antes.
- [ ] B. Trocar a fila por um tópico SNS que invoque a função diretamente.
- [ ] C. Reduzir a retenção da fila para o mínimo permitido.
- [ ] D. Configurar a concorrência máxima no event source mapping da fila SQS.

**Q46.** Uma empresa precisa registrar metadados do tráfego IP aceito e rejeitado nas interfaces de rede de uma VPC para investigar problemas de conectividade e eventos de segurança. Qual recurso usar?
- [ ] A. Amazon CloudWatch Synthetics.
- [ ] B. AWS CloudTrail management events.
- [ ] C. VPC Flow Logs.
- [ ] D. Logs de acesso do Amazon S3.

**Q47.** Uma empresa precisa obter relatórios de conformidade da própria AWS, como SOC e ISO, para entregar a auditores externos. Onde o arquiteto deve buscá-los?
- [ ] A. AWS Artifact.
- [ ] B. AWS Trusted Advisor.
- [ ] C. AWS Audit Manager.
- [ ] D. AWS CloudTrail.

**Q48.** Uma empresa precisa que os objetos de um bucket S3 também existam em outra região para DR, incluindo os novos objetos, de forma automática. Quais ações são necessárias? (Selecione DUAS.)
- [ ] A. Habilitar o S3 Transfer Acceleration no bucket de origem.
- [ ] B. Configurar uma regra de S3 Cross-Region Replication com uma role IAM adequada.
- [ ] C. Criar uma regra de lifecycle que mova os objetos para a outra região.
- [ ] D. Habilitar o versionamento nos buckets de origem e de destino.
- [ ] E. Habilitar o MFA Delete no bucket de destino.

**Q49.** Uma empresa usa o AWS Organizations e, por exigência regulatória, nenhuma conta de produção pode criar recursos fora das regiões sa-east-1 e us-east-1. Serviços globais, como IAM e Route 53, devem continuar funcionando. Qual solução atende?
- [ ] A. Aplicar na OU de produção uma SCP que negue ações quando aws:RequestedRegion estiver fora das duas regiões, com exceções para os serviços globais.
- [ ] B. Remover de cada conta as VPCs padrão das outras regiões para impedir a criação de recursos nelas.
- [ ] C. Criar regras do AWS Config que excluam por Lambda os recursos criados em outras regiões.
- [ ] D. Aplicar na OU uma SCP que permita somente as duas regiões, sem nenhuma exceção para serviços globais, confiando que os serviços globais não são afetados pela restrição de região.

**Q50.** Um banco Amazon RDS de testes fica sem uso à noite e nos fins de semana. A empresa quer reduzir custos sem perder os dados e com pouco esforço. O que fazer?
- [ ] A. Comprar uma Reserved Instance de 3 anos.
- [ ] B. Excluir o banco toda noite sem snapshot e recriar o esquema de manhã a partir de um script de implantação executado pela equipe de desenvolvimento.
- [ ] C. Agendar a parada e o início da instância fora do horário de uso, observando o limite de parada contínua do RDS.
- [ ] D. Habilitar Multi-AZ para dividir a carga entre duas instâncias.

**Q51.** Uma aplicação tem instâncias em várias zonas que trocam grande volume de dados com um NAT gateway localizado em apenas uma delas, gerando custo de transferência entre zonas. A alta disponibilidade também é desejada. Qual mudança é a MAIS adequada?
- [ ] A. Criar um NAT gateway em cada zona usada e rotear cada subnet privada para o gateway local.
- [ ] B. Substituir o NAT gateway por um Transit Gateway.
- [ ] C. Mover todas as instâncias para a zona do NAT gateway.
- [ ] D. Atribuir IPv4 públicos a todas as instâncias privadas e restringir o tráfego de saída com security groups e NACLs bem definidas.

**Q52.** Um banco de dados precisa atender a uma meta de DR com RPO de 24 horas e RTO de até 24 horas em outra região, com o MENOR custo possível. Qual estratégia escolher?
- [ ] A. Pilot light, com réplica do banco ativa continuamente na outra região.
- [ ] B. Backup and restore, com cópia dos backups para a outra região.
- [ ] C. Ativo-ativo, com as duas regiões atendendo usuários.
- [ ] D. Warm standby, com ambiente reduzido em execução na outra região.

**Q53.** Uma empresa precisa saber, antes de um failover regional, se a região de DR conseguirá escalar para a mesma capacidade de produção. Qual cuidado o arquiteto deve incluir no plano?
- [ ] A. Comprar EC2 Instance Savings Plans na região de DR para garantir a capacidade.
- [ ] B. Aumentar o TTL dos registros DNS para estabilizar o tráfego durante o failover.
- [ ] C. Confiar que as quotas aprovadas na região principal são aplicadas automaticamente nas demais.
- [ ] D. Verificar e solicitar com antecedência as service quotas necessárias na região de DR e testar o failover.

**Q54.** Um workload precisa de armazenamento temporário com a MAIOR taxa de IOPS e a menor latência para arquivos de scratch, que podem ser recriados se perdidos. Qual opção é a MAIS adequada?
- [ ] A. Volume EBS sc1.
- [ ] B. Amazon EFS com throughput provisionado.
- [ ] C. Instance store NVMe.
- [ ] D. Amazon S3 Express One Zone montado como disco de boot.

**Q55.** Um sistema de arquivos Amazon EFS tem muitos arquivos que deixam de ser acessados após um mês, mas ainda precisam estar no mesmo sistema de arquivos. Qual ação reduz o custo com o MENOR esforço?
- [ ] A. Habilitar throughput provisionado no sistema de arquivos.
- [ ] B. Configurar lifecycle management do EFS para mover arquivos frios para a classe Infrequent Access.
- [ ] C. Trocar o EFS por volumes EBS io2 anexados a cada instância.
- [ ] D. Copiar manualmente os arquivos antigos para o S3 e apagar os originais por meio de um script agendado que registra em log cada arquivo movido.

**Q56.** Um bucket com versionamento habilitado cresceu muito por causa de versões antigas e de uploads multipart incompletos. Quais regras de lifecycle reduzem o custo? (Selecione DUAS.)
- [ ] A. Habilitar a replicação entre regiões.
- [ ] B. Abortar uploads multipart incompletos após alguns dias.
- [ ] C. Suspender o versionamento para apagar automaticamente as versões antigas.
- [ ] D. Expirar versões não atuais após o período de retenção necessário.
- [ ] E. Habilitar o Transfer Acceleration.

**Q57.** Mensagens malformadas fazem os consumidores de uma fila SQS falharem repetidamente, e elas voltam à fila indefinidamente, atrasando o restante. O que o arquiteto deve configurar?
- [ ] A. Uma dead-letter queue com política de redrive e um maxReceiveCount adequado.
- [ ] B. Uma retenção de mensagens de 60 segundos na fila principal.
- [ ] C. Um visibility timeout de zero segundo para que sejam reprocessadas imediatamente.
- [ ] D. Long polling de 20 segundos nos consumidores.

**Q58.** Uma aplicação envia relatórios gerados sob demanda. A geração leva até 3 minutos e hoje o usuário espera a resposta HTTP, que frequentemente expira. O arquiteto quer desacoplar a geração sem gerenciar servidores. Qual desenho é o MAIS adequado?
- [ ] A. A API grava o pedido em uma fila SQS, uma Lambda gera o relatório no S3 e o usuário consulta o status até receber o link.
- [ ] B. Gerar todos os relatórios possíveis a cada hora e guardá-los antecipadamente no S3.
- [ ] C. Aumentar o timeout do cliente e manter a geração síncrona em uma única função Lambda, habilitando provisioned concurrency para reduzir o tempo de resposta.
- [ ] D. Manter a conexão HTTP aberta em uma instância EC2 dedicada a cada usuário.

**Q59.** Instâncias em subnets privadas precisam baixar atualizações da internet por IPv4, sem poder receber conexões iniciadas de fora. A solução deve ser gerenciada e continuar funcionando se uma Availability Zone falhar. O que o arquiteto deve fazer?
- [ ] A. Anexar um egress-only internet gateway e criar rotas IPv4 nas subnets privadas para ele em cada Availability Zone utilizada pelas instâncias da aplicação.
- [ ] B. Lançar uma NAT instance em uma zona, com um script que a recrie quando necessário.
- [ ] C. Criar um NAT gateway em uma subnet pública de cada zona e apontar cada subnet privada para o da própria zona.
- [ ] D. Criar um único NAT gateway e apontar para ele as subnets privadas de todas as zonas.

**Q60.** Uma aplicação web global distribuída pelo CloudFront é um alvo frequente de ataques DDoS. A empresa quer proteção avançada, acesso a uma equipe de resposta da AWS e proteção contra custos gerados pelo ataque. Qual opção atende?
- [ ] A. AWS Network Firewall.
- [ ] B. AWS Shield Standard.
- [ ] C. Amazon GuardDuty.
- [ ] D. AWS Shield Advanced.

**Q61.** Uma aplicação em três camadas tem ALB, servidores de aplicação e banco de dados. O arquiteto precisa garantir que somente a camada de aplicação acesse o banco na porta 5432, mesmo quando instâncias forem substituídas e mudarem de IP. Qual configuração atende?
- [ ] A. No security group do banco, permitir a porta 5432 tendo como origem o security group da camada de aplicação.
- [ ] B. No security group do banco, permitir a porta 5432 para todo o CIDR da VPC.
- [ ] C. No security group do banco, permitir a porta 5432 para os IPs privados atuais das instâncias de aplicação.
- [ ] D. Na NACL da subnet do banco, permitir a porta 5432 com origem no ID do security group da aplicação.

**Q62.** Um site estático com formulário de contato precisa escalar para qualquer volume, com o MENOR esforço operacional. O formulário deve gravar os dados em um banco. Qual arquitetura atende?
- [ ] A. Duas instâncias EC2 com servidor web e MySQL local, atrás de um load balancer.
- [ ] B. S3 com CloudFront para o conteúdo e API Gateway, Lambda e DynamoDB para o formulário.
- [ ] C. Elastic Beanstalk com uma única instância e dados gravados no disco local.
- [ ] D. S3 para o conteúdo e o formulário gravando diretamente no RDS pelo navegador.

**Q63.** Uma empresa precisa executar milhares de jobs de renderização em contêineres, que duram horas, com filas, prioridades e provisionamento automático de computação. Qual serviço atende com o MENOR esforço?
- [ ] A. AWS Lambda.
- [ ] B. AWS Batch.
- [ ] C. Amazon Lightsail.
- [ ] D. AWS App Runner.

**Q64.** Dois ambientes em VPCs diferentes, na mesma região, trocam um volume muito grande de dados. Apenas essas duas VPCs precisam se comunicar. Qual opção de conectividade tem o MENOR custo?
- [ ] A. AWS PrivateLink expondo cada instância por um Network Load Balancer.
- [ ] B. AWS Transit Gateway com as duas VPCs anexadas.
- [ ] C. Tráfego pela internet usando NAT gateways nas duas VPCs.
- [ ] D. VPC peering entre as duas VPCs.

**Q65.** Uma empresa tem uma API monolítica em contêineres e quer dividi-la em microsserviços, roteando /pedidos e /usuarios para serviços diferentes por um único ponto de entrada HTTP. Qual solução atende?
- [ ] A. Registros ponderados do Route 53 apontando o mesmo nome para os serviços.
- [ ] B. Application Load Balancer com regras de roteamento por caminho para target groups distintos.
- [ ] C. Network Load Balancer com um listener TCP e um único target group.
- [ ] D. Gateway Load Balancer distribuindo as requisições entre os microsserviços.

---

# ✅ GABARITO — Simulado 2

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **C** | 4.1 | Mais barata que Standard-IA, com acesso imediato, para dados recriáveis.<br>**A** (errada): Não oferece acesso em milissegundos.<br>**B** (errada): Mais cara para acesso raro.<br>**D** (errada): Mais cara por manter os dados em várias zonas. |
| 2 | **A** | 1.2 | Gerencia centralmente e cobre recursos novos.<br>**B** (errada): Um web ACL não se aplica entre contas dessa forma.<br>**C** (errada): Agrega achados, não aplica regras de WAF.<br>**D** (errada): Exige ação manual e não cobre automaticamente recursos novos. |
| 3 | **C** | 2.1 | Mantém ordem por grupo, paralelismo entre grupos e deduplicação.<br>**A** (errada): Standard não garante ordem nem entrega única.<br>**B** (errada): Não garante ordem e não escala em gestão.<br>**D** (errada): Serializa tudo e elimina o paralelismo. |
| 4 | **A** | 1.3 | A configuração força a criptografia de volumes novos e cópias.<br>**B** (errada): Operacionalmente pesado e não criptografa o volume pelo EBS.<br>**C** (errada): Não controla volumes EBS.<br>**D** (errada): Apenas detecta. |
| 5 | **C** | 3.1 | Oferece os recursos e protocolos do ONTAP como serviço gerenciado.<br>**A** (errada): Não oferece iSCSI nem SnapMirror.<br>**B** (errada): Focado em SMB para Windows.<br>**D** (errada): Apenas NFS. |
| 6 | **D** | 2.2 | Restaura o cluster para um instante específico anterior ao erro.<br>**A** (errada): A exclusão também é refletida na réplica.<br>**B** (errada): A exclusão é replicada para a região secundária.<br>**C** (errada): Protege contra falhas de infraestrutura, não contra erros lógicos. |
| 7 | **D** | 2.2 | A réplica é promovida automaticamente.<br>**A** (errada): Memcached não replica dados.<br>**B** (errada): Há indisponibilidade e perda de sessões.<br>**C** (errada): Mantém o ponto único de falha. |
| 8 | **A** | 3.4 | Link privado dedicado com desempenho previsível.<br>**B** (errada): Peering só conecta VPCs.<br>**C** (errada): Voltada a usuários remotos.<br>**D** (errada): Desempenho depende da internet. |
| 9 | **C** | 2.2 | Isola falhas de hardware entre partições e suporta grandes quantidades de instâncias.<br>**A** (errada): Não organiza isolamento por partição.<br>**B** (errada): Aproxima as instâncias, concentrando o risco.<br>**D** (errada): Limita-se a poucas instâncias por zona em cada grupo. |
| 10 | **B** | 3.3 | Trata a conversão heterogênea e mantém a origem ativa durante a migração.<br>**A** (errada): Os formatos são incompatíveis e há longa parada.<br>**C** (errada): DataSync não migra bancos.<br>**D** (errada): Aurora não replica nativamente a partir do Oracle. |
| 11 | **A** | 3.3 | Distribui a carga e suporta consultas por intervalo.<br>**B** (errada): Concentra todas as gravações do dia em uma partição quente.<br>**C** (errada): Escala de gravação limitada e há servidor a dimensionar.<br>**D** (errada): Não é adequado a gravações unitárias massivas. |
| 12 | **D** | 2.2 | Atende TCP em alta escala e permite IP estático por zona.<br>**A** (errada): Não atende TCP genérico nem oferece IP estático.<br>**B** (errada): Destinado a inserir appliances no caminho do tráfego.<br>**C** (errada): Não é um balanceador de conexões. |
| 13 | **A, B** | 3.5 | Executa o ETL sem gerenciar servidores. Descobre o esquema e registra as tabelas.<br>**C** (errada): Exige gerenciar e pagar um cluster.<br>**D** (errada): Há servidor e catálogo para manter.<br>**E** (errada): DMS não é a ferramenta de ETL e catálogo desse cenário. |
| 14 | **C** | 2.2 | Replica em nível de bloco para uma área de staging econômica e lança na recuperação.<br>**A** (errada): Apenas descobre e mapeia servidores.<br>**B** (errada): Copia arquivos, não replica servidores inteiros.<br>**D** (errada): Automatiza snapshots e AMIs de recursos já na AWS. |
| 15 | **D** | 3.2 | A capacidade fica pronta antes do pico conhecido.<br>**A** (errada): Agrava o problema.<br>**B** (errada): Reage tarde demais.<br>**C** (errada): Torna a reação ainda mais lenta. |
| 16 | **A** | 3.1 | Os limites de requisição do S3 escalam por prefixo.<br>**B** (errada): Os limites não são por usuário.<br>**C** (errada): Não altera o desempenho.<br>**D** (errada): A classe não aumenta a taxa de requisições. |
| 17 | **C** | 2.2 | Snapshots são regionais e podem originar volumes em qualquer zona da região.<br>**A** (errada): Multi-Attach funciona apenas dentro da mesma zona.<br>**B** (errada): O instance store é efêmero e a cópia exige scripts.<br>**D** (errada): Não protege contra falha da zona e reduz a tolerância a falhas. |
| 18 | **C** | 1.1 | O ExternalId impede que o fornecedor seja induzido a usar a role em nome de outro cliente.<br>**A** (errada): Usa credenciais de longo prazo.<br>**B** (errada): Confiança ampla e nome de sessão escolhido por quem assume.<br>**D** (errada): Privilégio excessivo e roles não têm senha. |
| 19 | **B** | 1.1 | Monta e governa uma landing zone multi-conta com controles e provisionamento de contas.<br>**A** (errada): Opera recursos, não governa a criação de contas.<br>**C** (errada): Faz recomendações, sem estruturar contas.<br>**D** (errada): Compartilha recursos entre contas, não cria uma landing zone. |
| 20 | **B** | 4.2 | Dão visibilidade de sockets e núcleos físicos.<br>**A** (errada): Não oferecem controle do hardware.<br>**C** (errada): Isolam o hardware, mas não dão a mesma visibilidade e controle do host.<br>**D** (errada): São apenas um modelo de desconto. |
| 21 | **C** | 2.2 | Mantém o núcleo de dados ativo e provisiona o restante no desastre.<br>**A** (errada): Sem replicação contínua, o RPO e o RTO são maiores.<br>**B** (errada): Exige aplicação em execução continuamente.<br>**D** (errada): Muito mais caro que o necessário. |
| 22 | **B** | 2.1 | Permite múltiplos consumidores e releitura dentro da retenção.<br>**A** (errada): A mensagem é removida após ser consumida; não há releitura independente.<br>**C** (errada): É entrega a destinos, não um stream com consumidores relendo.<br>**D** (errada): Não oferece replay para os consumidores. |
| 23 | **D** | 3.4 | Serve respostas pela borda e reduz chamadas à origem.<br>**A** (errada): DNS não armazena respostas da API.<br>**B** (errada): Não reduz latência de rede.<br>**C** (errada): Não reduz a distância até os usuários. |
| 24 | **C** | 1.1 | Gestão central de acesso multi-conta com identidades federadas.<br>**A** (errada): Duplica identidades e multiplica a administração.<br>**B** (errada): Roles não têm access keys fixas e o compartilhamento elimina a individualização.<br>**D** (errada): Voltado a usuários de aplicações. |
| 25 | **A** | 1.3 | Tokens temporários substituem a senha e a conexão usa TLS.<br>**B** (errada): Credenciais de longo prazo no código.<br>**C** (errada): Continua armazenando senha de longa duração.<br>**D** (errada): Remove a autenticação. |
| 26 | **D** | 3.1 | HDD otimizado para leitura sequencial de grandes volumes.<br>**A** (errada): Atende, porém com custo por GB maior para esse perfil.<br>**B** (errada): Voltado a dados raramente acessados, com throughput menor.<br>**C** (errada): SSD caro, voltado a IOPS. |
| 27 | **C** | 1.3 | HSM dedicado com controle exclusivo das chaves e APIs padrão.<br>**A** (errada): Armazena segredos, não é um HSM dedicado.<br>**B** (errada): Gerencia certificados.<br>**D** (errada): Serviço multilocatário com chaves administradas pela AWS. |
| 28 | **C** | 1.3 | Divide o controle de acesso em políticas menores e dedicadas.<br>**A** (errada): ACLs são legadas e muito difíceis de administrar.<br>**B** (errada): Expõe os dados.<br>**D** (errada): Não escala e URLs têm validade limitada. |
| 29 | **D** | 3.2 | Maior proporção de memória por vCPU.<br>**A** (errada): Prioriza CPU.<br>**B** (errada): Voltada a GPUs.<br>**C** (errada): Voltada a cargas leves e variáveis. |
| 30 | **B** | 1.3 | Réplicas compartilham o material de chave e funcionam localmente em cada região.<br>**A** (errada): São distintas e não podem ser usadas pela aplicação dessa forma.<br>**C** (errada): O material de chaves do KMS não pode ser exportado assim.<br>**D** (errada): Chaves distintas têm material diferente, mesmo com o mesmo alias. |
| 31 | **B** | 4.4 | O cache reduz requisições à origem, e a saída pelo CloudFront costuma ser mais econômica.<br>**A** (errada): Adiciona computação sem reduzir a saída.<br>**C** (errada): Adiciona cobrança.<br>**D** (errada): Aumenta armazenamento e transferência. |
| 32 | **D** | 3.4 | Responde com a região de menor latência entre as saudáveis.<br>**A** (errada): Usa localização, não latência, e não remove falhas.<br>**B** (errada): Não considera latência nem saúde.<br>**C** (errada): Distribui aleatoriamente. |
| 33 | **D** | 4.2 | Cobra só pela execução e elimina o servidor ocioso.<br>**A** (errada): Mais caro e complexo.<br>**B** (errada): Continua pagando por ociosidade.<br>**C** (errada): Aumenta o custo fixo. |
| 34 | **B** | 4.2 | Visualiza, filtra, agrupa por tags ativadas e faz previsão.<br>**A** (errada): Gerencia limites.<br>**C** (errada): Consulta logs.<br>**D** (errada): Estima arquiteturas, não analisa gastos realizados. |
| 35 | **B** | 4.3 | A exclusão é automática e não consome capacidade de escrita na tabela regional.<br>**A** (errada): Consome capacidade de leitura e escrita.<br>**C** (errada): Não remove itens e aumenta o custo.<br>**D** (errada): Não apaga os itens. |
| 36 | **D** | 3.5 | Governa permissões finas sobre o catálogo do data lake.<br>**A** (errada): Compartilha recursos, sem controle por coluna isoladamente.<br>**B** (errada): Não oferecem controle por coluna.<br>**C** (errada): Classifica dados, não governa consultas. |
| 37 | **B, D** | 1.3 | Rejeita requisições sem HTTPS. Bloqueia ACLs e políticas que concedam acesso público.<br>**A** (errada): Não restringe acesso.<br>**C** (errada): Não controla acesso público nem TLS.<br>**E** (errada): Protege contra sobrescrita, não contra exposição. |
| 38 | **B** | 3.3 | Atende leituras repetidas da memória e limita dados desatualizados.<br>**A** (errada): DAX funciona apenas com DynamoDB.<br>**C** (errada): Não afeta a latência de leitura.<br>**D** (errada): Aumenta disponibilidade, não o desempenho de consultas repetidas. |
| 39 | **A** | 1.2 | Detecta ameaças analisando CloudTrail, Flow Logs e DNS, entre outras fontes.<br>**B** (errada): Avalia configurações, não comportamento malicioso.<br>**C** (errada): Foca em dados sensíveis no S3.<br>**D** (errada): Foca em vulnerabilidades e exposição de software. |
| 40 | **A** | 4.3 | Dão desconto em troca de compromisso, sem mudar a aplicação.<br>**B** (errada): Compute Savings Plans cobrem EC2, Fargate e Lambda, não o RDS.<br>**C** (errada): O RDS não oferece instâncias Spot.<br>**D** (errada): Interrompe a aplicação. |
| 41 | **D** | 1.2 | A API fica inacessível pela internet.<br>**A** (errada): Continua exposta à internet.<br>**B** (errada): Gateway endpoints servem apenas a S3 e DynamoDB.<br>**C** (errada): Continua pública, e API key não é controle de rede. |
| 42 | **B** | 4.2 | Desconto no uso previsível sem arriscar interrupções no restante.<br>**A** (errada): Pode haver interrupção.<br>**C** (errada): Não aproveita desconto no uso constante.<br>**D** (errada): Paga por capacidade ociosa. |
| 43 | **A** | 1.1 | Na avaliação de políticas, o deny explícito sempre vence.<br>**B** (errada): Abrangência não supera deny.<br>**C** (errada): A ordem não influencia a avaliação.<br>**D** (errada): SCP só limita o máximo; não anula um deny. |
| 44 | **A** | 3.5 | Processamento de streams com janelas e estado, gerenciado.<br>**B** (errada): Transfere arquivos por protocolos como SFTP.<br>**C** (errada): É processamento em lote, não em tempo real.<br>**D** (errada): Opera sobre objetos existentes em lote. |
| 45 | **D** | 2.1 | Limita quantas execuções consomem a fila, e as mensagens aguardam sem se perder.<br>**A** (errada): Pode aumentar a taxa de chamadas ao serviço.<br>**B** (errada): Perde o buffer e aumenta a rajada.<br>**C** (errada): Descarta mensagens em vez de controlar o ritmo. |
| 46 | **C** | 1.2 | Registra metadados dos fluxos aceitos e rejeitados.<br>**A** (errada): Executa testes sintéticos.<br>**B** (errada): Registra chamadas de API, não fluxos de rede.<br>**D** (errada): Cobrem apenas requisições ao S3. |
| 47 | **A** | 1.3 | Portal de relatórios e acordos de conformidade da AWS.<br>**B** (errada): Recomenda boas práticas.<br>**C** (errada): Coleta evidências sobre o uso que o cliente faz da AWS.<br>**D** (errada): Registra chamadas de API da conta. |
| 48 | **B, D** | 2.2 | A regra replica automaticamente os novos objetos. A replicação exige versionamento nos dois lados.<br>**A** (errada): Não replica dados.<br>**C** (errada): Lifecycle não move objetos entre regiões.<br>**E** (errada): Não é requisito para replicação. |
| 49 | **A** | 1.1 | Restringe todas as contas da OU de forma preventiva, preservando os serviços globais.<br>**B** (errada): Muitos recursos não dependem de VPC e as VPCs podem ser recriadas.<br>**C** (errada): É reativo: o recurso chega a ser criado.<br>**D** (errada): Bloquearia chamadas de serviços globais. |
| 50 | **C** | 4.3 | Instância parada não cobra computação; o armazenamento continua cobrado.<br>**A** (errada): Cobra o tempo todo.<br>**B** (errada): Perde os dados.<br>**D** (errada): Aumenta o custo. |
| 51 | **A** | 4.4 | Evita o tráfego entre zonas e remove a dependência de uma única zona.<br>**B** (errada): Não substitui a função de NAT e adiciona custo.<br>**C** (errada): Reduz o custo, mas elimina a alta disponibilidade.<br>**D** (errada): Muda o desenho de segurança e não é a solução gerenciada. |
| 52 | **B** | 2.2 | Atende às metas folgadas com o menor custo.<br>**A** (errada): Atende, mas custa mais que o necessário.<br>**C** (errada): É a opção mais cara.<br>**D** (errada): Custo maior sem necessidade. |
| 53 | **D** | 2.2 | Quotas são regionais e podem impedir a escala no desastre.<br>**A** (errada): Savings Plans dão desconto, não reservam capacidade nem aumentam quotas.<br>**B** (errada): TTL alto atrasa o failover.<br>**C** (errada): Aumentos de quota geralmente são por região. |
| 54 | **C** | 3.1 | Armazenamento local de altíssimo desempenho, adequado a dados efêmeros.<br>**A** (errada): Muito lento.<br>**B** (errada): Latência de rede maior.<br>**D** (errada): Armazenamento de objetos não serve de disco de boot. |
| 55 | **B** | 4.1 | Movimentação automática e transparente para a aplicação.<br>**A** (errada): Aumenta o custo.<br>**C** (errada): Mais caro e sem compartilhamento equivalente.<br>**D** (errada): Muda o acesso da aplicação e exige trabalho. |
| 56 | **B, D** | 4.1 | As partes incompletas são cobradas até serem removidas. Remove versões que só geram custo.<br>**A** (errada): Aumenta o armazenamento.<br>**C** (errada): Suspender não remove versões existentes.<br>**E** (errada): Adiciona custo de transferência. |
| 57 | **A** | 2.1 | Isola mensagens que falham repetidamente para análise.<br>**B** (errada): Apagaria também mensagens válidas.<br>**C** (errada): Agrava o reprocessamento.<br>**D** (errada): Reduz respostas vazias, não trata mensagens defeituosas. |
| 58 | **A** | 2.1 | Resposta imediata e processamento assíncrono durável.<br>**B** (errada): Desperdiça recursos e pode entregar dados antigos.<br>**C** (errada): Mantém o acoplamento e o API Gateway tem limite de integração menor.<br>**D** (errada): Não escala e exige servidores. |
| 59 | **C** | 1.2 | Saída gerenciada e sem dependência entre zonas.<br>**A** (errada): O egress-only internet gateway é apenas para IPv6.<br>**B** (errada): Não é gerenciada e há ponto único de falha.<br>**D** (errada): A falha da zona do NAT derruba a saída das demais. |
| 60 | **D** | 1.2 | Inclui proteção ampliada, suporte da equipe de resposta e proteção de custos.<br>**A** (errada): Filtra tráfego de VPC e não oferece esses benefícios.<br>**B** (errada): É automático, mas não inclui equipe de resposta nem proteção de custos.<br>**C** (errada): Detecta ameaças, sem mitigação DDoS dedicada. |
| 61 | **A** | 1.2 | A regra acompanha qualquer instância que use aquele security group.<br>**B** (errada): Libera o acesso a outras camadas.<br>**C** (errada): Os IPs mudam quando as instâncias são substituídas.<br>**D** (errada): NACLs não referenciam security groups. |
| 62 | **B** | 2.1 | Arquitetura totalmente serverless e elástica.<br>**A** (errada): Exige gestão e os bancos locais divergem.<br>**C** (errada): Não escala e não é durável.<br>**D** (errada): Expõe o banco e as credenciais. |
| 63 | **B** | 3.2 | Gerencia filas, prioridades e capacidade para jobs em contêineres.<br>**A** (errada): Limitada a 15 minutos por execução.<br>**C** (errada): Não oferece orquestração de jobs em lote.<br>**D** (errada): Voltado a aplicações web e APIs. |
| 64 | **D** | 4.4 | Não há cobrança por hora nem por processamento em um intermediário.<br>**A** (errada): Adiciona custo por hora e por GB.<br>**B** (errada): Cobra por anexo e por GB processado.<br>**C** (errada): Mais caro e menos seguro. |
| 65 | **B** | 2.1 | O ALB roteia na camada 7 por caminho.<br>**A** (errada): DNS não roteia por caminho.<br>**C** (errada): O NLB não interpreta caminhos HTTP.<br>**D** (errada): Destinado a appliances de rede. |

## Contagem
61 questões de escolha única e 4 de múltipla resposta (Q13, Q37, Q48, Q56).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 2, 4, 18, 19, 24, 25, 27, 28, 30, 37, 39, 41, 43, 46, 47, 49, 59, 60, 61 | | |
| D2 Resilient | 3, 6, 7, 9, 12, 14, 17, 21, 22, 45, 48, 52, 53, 57, 58, 62, 65 | | |
| D3 High-Performing | 5, 8, 10, 11, 13, 15, 16, 23, 26, 29, 32, 36, 38, 44, 54, 63 | | |
| D4 Cost-Optimized | 1, 20, 31, 33, 34, 35, 40, 42, 50, 51, 55, 56, 64 | | |
