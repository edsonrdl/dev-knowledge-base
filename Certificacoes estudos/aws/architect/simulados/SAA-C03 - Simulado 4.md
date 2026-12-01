---
tags: [aws, certificacao, solutions-architect-associate, saa-c03, simulado]
exame: SAA-C03
simulado: 4
data: 2026-12-01
questoes: 65
---

# 📝 Simulado 4 — AWS Certified Solutions Architect – Associate (SAA-C03)

**Data de elaboração:** 01/12/2026 · **Tempo sugerido:** 130 min · **Questões:** 65 · **Meta de estudo:** ≥ 72% (cerca de 47 acertos; a nota real, 720/1000, é escalonada)

> **Estilo prova:** questões originais, domínios **misturados** (19 D1, 17 D2, 16 D3, 13 D4), escolha única (4 alternativas) ou múltipla resposta quando indicado (precisa acertar todas).
> Conteúdo baseado em [[SAA-C03 - Glossario]]. Questões geradas por IA: se uma justificativa parecer estranha, confira na documentação da AWS.
>
> **Como responder aqui:** marque as caixas, não abra o gabarito e peça "corrija meu simulado SAA 4".

---

**Q1.** Uma empresa precisa provar que os arquivos de log do AWS CloudTrail armazenados no S3 não foram alterados nem excluídos depois da entrega. Qual recurso do CloudTrail permite essa verificação?
- [ ] A. Eventos de dados do S3 na trilha.
- [ ] B. Replicação do bucket de logs para outra região.
- [ ] C. CloudTrail Insights.
- [ ] D. Validação de integridade dos arquivos de log.

**Q2.** Uma empresa executa um cluster de nós EC2 que trocam grandes volumes de dados em um treinamento distribuído de machine learning e usa bibliotecas MPI. A comunicação entre nós é o gargalo. Qual recurso deve ser adotado?
- [ ] A. Um spread placement group com instâncias de uso geral e enhanced networking.
- [ ] B. Elastic Fabric Adapter em instâncias compatíveis dentro de um cluster placement group.
- [ ] C. AWS Global Accelerator entre os nós do cluster de treinamento.
- [ ] D. Várias elastic network interfaces comuns em instâncias distribuídas por três zonas.

**Q3.** Uma plataforma de renderização grava e lê arquivos temporários muito grandes a partir de uma instância EC2. Ela precisa de 1.000 MB/s de throughput sustentado, os dados precisam sobreviver à parada da instância e a empresa quer SSD de uso geral sem aumentar o tamanho do volume apenas para ganhar desempenho. Qual opção atende?
- [ ] A. Um volume EBS st1 com o tamanho mínimo permitido para esse tipo.
- [ ] B. Um volume EBS gp2 dimensionado no tamanho exato dos arquivos temporários.
- [ ] C. Um volume EBS gp3 com throughput e IOPS provisionados acima dos valores base.
- [ ] D. Instance store NVMe da instância atual configurado em RAID 0.

**Q4.** Uma empresa precisa que instâncias em uma VPC acessem o S3 somente em buckets pertencentes à própria organização, para evitar que alguém copie dados para um bucket pessoal. O tráfego já passa por um gateway endpoint. Qual controle impede a exfiltração por esse caminho?
- [ ] A. Restringir a saída do security group das instâncias à prefix list do S3 na região em que a VPC está implantada.
- [ ] B. Habilitar o S3 Block Public Access em todas as contas da organização para bloquear cópias para fora da empresa.
- [ ] C. Aplicar em cada bucket da organização uma bucket policy que negue requisições que não venham do gateway endpoint autorizado da VPC.
- [ ] D. Aplicar no gateway endpoint uma política que permita acesso apenas a recursos cuja aws:ResourceOrgID seja a da organização.

**Q5.** Uma empresa quer que um arquivo enviado ao S3 dispare, ao mesmo tempo, validação, indexação e arquivamento por times diferentes, e prevê adicionar novos consumidores com filtros por prefixo e tamanho sem mexer no que já existe. Qual solução atende com o MENOR esforço?
- [ ] A. Fazer cada time consultar periodicamente a listagem do bucket para descobrir arquivos novos.
- [ ] B. Fazer a função de validação invocar de forma síncrona a de indexação, que invoca a de arquivamento.
- [ ] C. Configurar no bucket três notificações sobrepostas para o mesmo evento e prefixo, uma para cada função.
- [ ] D. Enviar os eventos do bucket ao Amazon EventBridge e criar uma regra com alvo para cada consumidor.

**Q6.** Um serviço de análise de imagens recebe trabalhos esporádicos. Cada um usa GPU por cerca de 20 minutos. A empresa quer que a capacidade com GPU exista somente quando houver trabalhos na fila, sem construir um escalonador. Qual solução é a MAIS adequada?
- [ ] A. AWS Batch com um compute environment de instâncias com GPU e mínimo de zero vCPU.
- [ ] B. AWS Lambda configurada com a memória máxima e timeout de 15 minutos.
- [ ] C. AWS Fargate com tarefas configuradas para usar GPU sob demanda.
- [ ] D. Um Auto Scaling group com uma instância GPU sempre ligada aguardando trabalhos.

**Q7.** Uma emissora grava 10 TB de vídeo bruto por semana. O material é editado intensamente por 14 dias. Depois, quase nunca é acessado, mas precisa ficar 5 anos guardado, e uma recuperação pode esperar até 2 dias. Qual estratégia tem o MENOR custo?
- [ ] A. Manter em S3 Standard por 14 dias e transicionar para S3 Glacier Deep Archive, expirando após 5 anos.
- [ ] B. Gravar diretamente em S3 Glacier Flexible Retrieval e restaurar os arquivos durante a edição sempre que um editor precisar deles.
- [ ] C. Usar S3 Intelligent-Tiering durante os 5 anos sem habilitar as camadas de arquivo.
- [ ] D. Manter em S3 Standard por 30 dias e depois em S3 Standard-IA pelos 5 anos.

**Q8.** Uma aplicação grava milhões de objetos de 20 KB no S3, acessados raramente depois de uma semana. Um colega propõe movê-los para Standard-IA para economizar. O que o arquiteto deve considerar para obter economia real?
- [ ] A. Mover os objetos para Standard-IA no primeiro dia para maximizar o tempo na classe mais barata.
- [ ] B. Habilitar versionamento para que as versões antigas sejam cobradas com desconto.
- [ ] C. Agregar os objetos pequenos em arquivos maiores antes de movê-los para classes de acesso infrequente.
- [ ] D. Mover os objetos para Standard-IA, pois a cobrança é sempre proporcional ao tamanho real.

**Q9.** Uma aplicação serverless usa API Gateway, Lambda e DynamoDB. Uma falha de código em uma nova versão causou indisponibilidade. A empresa quer que próximas implantações enviem pouco tráfego à versão nova e revertam sozinhas se a taxa de erro subir. Qual solução atende?
- [ ] A. Criar uma segunda tabela DynamoDB para a versão nova e migrar os clientes por um registro de DNS.
- [ ] B. Implantação canary com AWS CodeDeploy em aliases do Lambda e alarmes do CloudWatch como gatilho de rollback.
- [ ] C. Habilitar provisioned concurrency na versão nova antes de apontar o API Gateway diretamente para ela.
- [ ] D. Publicar sempre em $LATEST e manter o pacote anterior em um bucket para reimplantar quando houver falha.

**Q10.** Uma empresa de mídia mantém 25 contas no AWS Organizations. Os desenvolvedores têm AdministratorAccess nas contas de sandbox, mas a diretoria quer impedir que comprem Reserved Instances ou Savings Plans, sem reduzir as demais permissões deles. Contas de sandbox novas também devem receber a restrição. Qual solução atende com o MENOR esforço operacional?
- [ ] A. Anexar à OU de sandbox uma SCP que permita somente as ações usadas hoje pelos desenvolvedores.
- [ ] B. Configurar um AWS Budgets em cada conta com alerta sempre que houver compra de reservas.
- [ ] C. Anexar à OU de sandbox uma SCP que negue as ações de compra de reservas e Savings Plans.
- [ ] D. Substituir AdministratorAccess por uma política personalizada sem as ações de compra em cada conta.

**Q11.** Uma aplicação em Lambda consome uma API de um parceiro que exige uma chave secreta. A chave está em uma variável de ambiente em texto claro, visível a quem pode ver a configuração da função. É preciso restringir a leitura da chave, auditar os acessos e permitir trocá-la sem nova implantação. Qual solução atende?
- [ ] A. Guardar a chave no AWS Secrets Manager e lê-la em execução, com cache e permissão restrita à execution role.
- [ ] B. Criptografar a variável de ambiente com uma chave KMS gerenciada pela AWS e descriptografá-la no handler.
- [ ] C. Gravar a chave em um objeto S3 privado empacotado junto com o código a cada execução do pipeline.
- [ ] D. Incluir a chave em um Lambda layer privado compartilhado somente com as funções que precisam usá-la.

**Q12.** Uma empresa precisa que um serviço de autenticação continue disponível durante a perda de uma Availability Zone sem depender de lançar novas instâncias no momento da falha. A demanda de pico exige 6 instâncias e a região escolhida tem 3 zonas. Qual configuração atende com o MENOR número de instâncias?
- [ ] A. Manter 6 instâncias distribuídas entre três zonas, com 2 em cada.
- [ ] B. Manter 9 instâncias distribuídas entre três zonas, com 3 em cada.
- [ ] C. Manter 8 instâncias distribuídas entre duas zonas, com 4 em cada.
- [ ] D. Manter 12 instâncias distribuídas entre duas zonas, com 6 em cada.

**Q13.** Uma plataforma de streaming de vídeo sob demanda usa um bucket S3 como origem. Nos lançamentos, muitas localidades de borda buscam o mesmo segmento ao mesmo tempo e sobrecarregam a origem. Qual recurso do CloudFront reduz as requisições que chegam à origem?
- [ ] A. Usar a price class com o menor número de localidades de borda.
- [ ] B. Encaminhar todos os cabeçalhos e cookies do usuário para a origem.
- [ ] C. Definir o TTL mínimo como zero para manter os segmentos sempre atualizados.
- [ ] D. Habilitar o Origin Shield na região mais próxima da origem.

**Q14.** Uma aplicação em subnets privadas envia grandes volumes de mensagens ao Amazon SQS e ao Amazon Kinesis e baixa imagens do Amazon ECR, tudo na mesma região, passando por um NAT gateway. O processamento de dados do NAT tornou-se o maior item de rede. Qual abordagem tende a reduzir esse custo mantendo o tráfego privado?
- [ ] A. Criar interface endpoints para os serviços de maior volume e um gateway endpoint para o S3 usado pelo ECR.
- [ ] B. Adicionar um segundo NAT gateway na mesma zona para dividir o volume processado entre os dois.
- [ ] C. Substituir o NAT gateway por um internet gateway com rota direta nas subnets privadas da aplicação.
- [ ] D. Criar apenas um gateway endpoint para cada um dos serviços SQS, Kinesis e ECR nas route tables.

**Q15.** Uma empresa precisa copiar continuamente os dados de um sistema de arquivos Amazon EFS para outra região, para recuperação de desastres, com RPO de minutos e sem criar rotinas próprias. Qual solução atende?
- [ ] A. Habilitar a replicação do Amazon EFS para a região de DR.
- [ ] B. Executar rsync de hora em hora entre instâncias nas duas regiões pelo VPC peering.
- [ ] C. Criar mount targets do mesmo sistema de arquivos na região de DR.
- [ ] D. Agendar um backup diário do EFS no AWS Backup com cópia para a região de DR.

**Q16.** Uma empresa quer oferecer aos clientes uploads de arquivos de até 2 GB diretamente para o S3 a partir do navegador, sem expor credenciais AWS e sem que os arquivos passem pelos servidores da aplicação. Cada upload deve ser autorizado individualmente. Qual solução atende?
- [ ] A. O navegador envia o arquivo ao API Gateway, que o repassa a uma função Lambda que grava no S3.
- [ ] B. A aplicação gera URLs pré-assinadas de curta duração após autorizar o usuário, e o navegador envia direto ao S3.
- [ ] C. O navegador recebe as access keys de um usuário IAM com permissão apenas de escrita no bucket de uploads.
- [ ] D. O bucket permite escrita pública em um prefixo aleatório que a aplicação informa ao navegador.

**Q17.** Uma empresa exige que os dados em um cluster Amazon ElastiCache com Redis OSS ou Valkey sejam protegidos contra interceptação e leitura em disco, e que os clientes se autentiquem. O que o arquiteto deve habilitar?
- [ ] A. Um interface VPC endpoint para a API do ElastiCache com uma política que restrinja os principals.
- [ ] B. Criptografia em trânsito e em repouso, com autenticação por usuários do ElastiCache ou token AUTH.
- [ ] C. Apenas security groups restritos às instâncias da aplicação, sem outras configurações no cluster.
- [ ] D. Criptografia em repouso no cluster e subnets privadas, mantendo as conexões sem TLS por desempenho.

**Q18.** Uma empresa precisa conectar seu data center a VPCs em três regiões usando o AWS Direct Connect, sem contratar um link para cada região. Qual recurso permite isso?
- [ ] A. VPC peering entre as três regiões com roteamento transitivo para o data center.
- [ ] B. Um NAT gateway em cada região ligado à mesma virtual interface.
- [ ] C. Direct Connect gateway associado aos gateways das VPCs nas diferentes regiões.
- [ ] D. Um internet gateway compartilhado entre as três VPCs.

**Q19.** Uma aplicação grava no DynamoDB usando a data atual como chave de partição. Em horários de pico há throttling, embora a capacidade total da tabela esteja bem abaixo do provisionado. As consultas diárias agregam todos os registros do dia. Qual mudança resolve?
- [ ] A. Habilitar o DAX para absorver as gravações concentradas na partição do dia.
- [ ] B. Adicionar um índice secundário global com a mesma data como chave de partição.
- [ ] C. Dobrar a capacidade provisionada da tabela mantendo a data atual como chave de partição e solicitar um aumento de cota de capacidade para a conta.
- [ ] D. Adicionar um sufixo calculado à chave de partição para distribuir as gravações e consultar os sufixos em paralelo.

**Q20.** Uma fintech precisa que determinados campos, como o número do cartão, permaneçam criptografados desde o ponto de entrada na borda até um único microsserviço autorizado, de forma que os demais componentes que processam a requisição não consigam lê-los. A aplicação é servida pelo CloudFront. Qual recurso atende?
- [ ] A. HTTPS obrigatório entre o usuário e o CloudFront e entre o CloudFront e a origem, usando certificados do ACM em todos os trechos da cadeia.
- [ ] B. Uma regra do AWS WAF que inspecione e mascare o campo nos logs da distribuição.
- [ ] C. Field-level encryption do CloudFront, com a chave privada disponível apenas ao microsserviço autorizado.
- [ ] D. Criptografia SSE-KMS no banco de dados que armazena os números de cartão.

**Q21.** Uma empresa mantém 200 TB on-premises de backups em fitas virtuais gerados por um software de backup já licenciado. Ela quer eliminar a infraestrutura de fitas físicas sem trocar o software e reduzir o custo de retenção de longo prazo. Qual solução atende?
- [ ] A. Amazon FSx for Lustre como destino do software de backup.
- [ ] B. AWS Storage Gateway do tipo Tape Gateway, arquivando as fitas virtuais nas camadas de arquivo.
- [ ] C. Volumes EBS sc1 montados em instâncias EC2 que recebam os backups pela VPN, mantendo o software atual configurado para gravar em discos.
- [ ] D. AWS Storage Gateway do tipo S3 File Gateway com os backups em S3 Standard.

**Q22.** Uma empresa hospeda um site em instâncias EC2 em duas regiões, cada uma atrás de um ALB. Ela quer que os usuários sejam atendidos pela região mais próxima em latência e que, se uma região ficar sem targets saudáveis, o tráfego vá para a outra sem intervenção. Qual configuração atende com o MENOR esforço?
- [ ] A. Registros de latência do tipo CNAME no apex do domínio, sem health checks associados.
- [ ] B. Um registro simples com os endereços IP atuais dos dois ALBs, atualizados por um script.
- [ ] C. Registros ponderados com 50% para cada ALB e TTL de 24 horas nas respostas de DNS.
- [ ] D. Registros alias de latência no Route 53 para cada ALB, com Evaluate Target Health habilitado.

**Q23.** Um aplicativo de entregas recebe a posição de 50 mil motoristas a cada poucos segundos. A equipe de rotas e a de antifraude precisam consumir os mesmos dados, em ordem por motorista, cada uma no seu ritmo. Qual solução atende?
- [ ] A. Um tópico SNS Standard com duas funções Lambda assinantes, uma para cada equipe consumidora dos dados.
- [ ] B. Kinesis Data Streams com o ID do motorista como partition key e um consumidor independente para cada equipe.
- [ ] C. Kinesis Data Streams com um número aleatório como partition key e um consumidor compartilhado entre as equipes.
- [ ] D. Uma fila SQS Standard consumida pelas duas equipes, com o ID do motorista como atributo das mensagens.

**Q24.** Uma aplicação interna em subnets privadas usa um banco Amazon RDS. A auditoria determinou que o banco não pode ter nenhum caminho de entrada ou saída para a internet, e que a equipe de dados deve consultá-lo a partir de notebooks corporativos já conectados por Site-to-Site VPN. Qual desenho atende?
- [ ] A. Colocar o RDS em subnets privadas e publicar o banco por um Network Load Balancer voltado para a internet com TLS.
- [ ] B. Colocar o RDS em subnets públicas com acesso público habilitado e liberar no security group somente o IP do escritório.
- [ ] C. Colocar o RDS em subnets sem rota para internet gateway, desabilitar o acesso público e liberar o CIDR corporativo pela VPN.
- [ ] D. Colocar o RDS em subnets privadas com rota para um NAT gateway e liberar a equipe por um bastion host com IP público.

**Q25.** Uma tabela DynamoDB guarda registros de auditoria que são gravados uma vez e quase nunca lidos, mas precisam permanecer consultáveis. O custo de armazenamento é muito maior que o de leitura e gravação. Qual mudança reduz o custo com o MENOR esforço?
- [ ] A. Aumentar a capacidade provisionada para diminuir o preço por gigabyte.
- [ ] B. Criar um índice secundário global com todos os atributos da tabela.
- [ ] C. Mudar a tabela para a classe DynamoDB Standard-Infrequent Access.
- [ ] D. Adicionar DAX para reduzir o espaço ocupado pelos itens na tabela.

**Q26.** Uma equipe quer reduzir o custo de funções Lambda que processam arquivos. Os testes mostram que, ao dobrar a memória, a duração cai para menos da metade. O que o arquiteto deve recomendar?
- [ ] A. Aumentar o timeout para reduzir o preço por milissegundo.
- [ ] B. Aumentar a memória para o ponto de melhor custo medido, por exemplo com o Lambda Power Tuning.
- [ ] C. Configurar provisioned concurrency para reduzir o preço de cada execução.
- [ ] D. Reduzir a memória para o mínimo, pois menos memória sempre significa menor custo, já que a cobrança considera a memória alocada à função.

**Q27.** Uma empresa hospeda uma aplicação atrás de um ALB distribuído pelo CloudFront. Ela descobriu que atacantes acessam o DNS do ALB diretamente, contornando o AWS WAF associado à distribuição. O arquiteto precisa garantir que o ALB só aceite tráfego vindo da própria distribuição. Quais ações atendem em conjunto? (Selecione DUAS.)
- [ ] A. Associar o mesmo web ACL do CloudFront ao ALB e remover o web ACL da distribuição.
- [ ] B. Trocar o registro DNS do ALB por um alias privado no Route 53 com nome difícil de adivinhar.
- [ ] C. Configurar Origin Access Control na distribuição para que somente ela possa invocar o ALB.
- [ ] D. Restringir o security group do ALB à managed prefix list do CloudFront para tráfego de origem.
- [ ] E. Fazer o CloudFront enviar um cabeçalho personalizado secreto e o ALB rejeitar requisições sem esse valor.

**Q28.** Uma empresa quer que a equipe de segurança administre o Amazon GuardDuty de todas as contas da organização sem usar a conta de gerenciamento no dia a dia, e que contas novas sejam incluídas automaticamente. Qual configuração atende?
- [ ] A. Criar na conta de gerenciamento um usuário IAM compartilhado pela equipe de segurança para o GuardDuty com acesso restrito por MFA.
- [ ] B. Habilitar o GuardDuty manualmente em cada conta e enviar os achados por e-mail à equipe de segurança.
- [ ] C. Aplicar uma SCP na raiz da organização que conceda à conta de segurança acesso ao GuardDuty das demais.
- [ ] D. Designar a conta de segurança como administradora delegada do GuardDuty e habilitar a inclusão automática das contas.

**Q29.** Uma empresa precisa replicar continuamente as mudanças de um banco MySQL on-premises para um data lake no S3, capturando inserções, atualizações e exclusões, sem alterar a aplicação. Qual serviço atende?
- [ ] A. Amazon Data Firehose conectado diretamente à porta do banco sem agente.
- [ ] B. AWS DMS com tarefa de carga completa e captura contínua de mudanças com destino no S3.
- [ ] C. AWS DataSync copiando os arquivos de dados do MySQL para o S3 de hora em hora usando um agente instalado no datacenter.
- [ ] D. Um crawler do AWS Glue apontado para o banco on-premises.

**Q30.** Um hospital armazena exames no S3. A norma exige retenção de 10 anos sem possibilidade de exclusão, mas a equipe de conformidade quer primeiro validar a configuração por algumas semanas, podendo corrigir erros. Qual abordagem é a MAIS adequada?
- [ ] A. Usar somente o modo governance com 10 anos e retirar das equipes a permissão de contornar a retenção.
- [ ] B. Aplicar o modo compliance com 10 anos desde o início e reduzir a retenção caso algum erro seja encontrado.
- [ ] C. Testar com S3 Object Lock em modo governance e, após a validação, aplicar o modo compliance com 10 anos.
- [ ] D. Usar versionamento com uma bucket policy que negue DeleteObject e removê-la caso seja preciso corrigir algo.

**Q31.** Uma varejista recebe eventos de compra e precisa disponibilizá-los no S3 em até poucos minutos, agrupados em arquivos maiores e particionados por loja e data a partir de campos do próprio registro. A equipe não quer manter consumidores. Qual solução atende?
- [ ] A. Amazon SQS com um job do Glue iniciado manualmente ao final de cada dia.
- [ ] B. Kinesis Data Streams com consumidores em EC2 que gravem um objeto por registro no S3.
- [ ] C. AWS DataSync copiando os eventos do sistema de vendas a cada hora.
- [ ] D. Amazon Data Firehose com dynamic partitioning e buffering configurado para o destino S3.

**Q32.** Uma aplicação que usa uma única conexão ao endpoint de uma instância específica do Aurora parou de gravar após um failover, mesmo com o cluster saudável. O que o arquiteto deve recomendar?
- [ ] A. Manter o endpoint da instância e desabilitar o failover automático do cluster.
- [ ] B. Usar o cluster endpoint para gravações e garantir que a aplicação reconecte após falhas.
- [ ] C. Resolver o DNS uma única vez na inicialização e guardar o IP da escritora em cache.
- [ ] D. Usar o reader endpoint para gravações, pois ele distribui entre todas as instâncias.

**Q33.** Uma empresa tem uma API que consulta um serviço legado capaz de atender 100 requisições por segundo. Clientes externos fazem rajadas muito acima disso, derrubando o legado. A empresa quer limitar a taxa por cliente e devolver erro imediato a quem exceder. Qual solução atende?
- [ ] A. Fila SQS entre os clientes e o legado, com os clientes aguardando a resposta na mesma conexão.
- [ ] B. API Gateway REST com usage plans e API keys definindo limites de taxa e cota por cliente.
- [ ] C. CloudFront com TTL longo para todas as respostas, inclusive as personalizadas de cada cliente.
- [ ] D. Application Load Balancer na frente do legado com um Auto Scaling group de proxies sem limites.

**Q34.** Uma empresa tem centenas de projetos, cada um com suas instâncias EC2. Criar uma política IAM por projeto ficou inviável. A empresa quer que cada pessoa, autenticada pelo provedor de identidade corporativo, só inicie e pare instâncias do próprio projeto, e que projetos novos não exijam novas políticas. Qual abordagem atende?
- [ ] A. Usar ABAC, com uma política que compare a tag de sessão do projeto da pessoa com a tag de projeto da instância.
- [ ] B. Usar uma SCP por projeto que negue o acesso às instâncias marcadas com a tag dos demais projetos sempre que um novo projeto for criado pela empresa.
- [ ] C. Usar RBAC, com um grupo e uma política por projeto listando os ARNs das instâncias existentes.
- [ ] D. Usar um permissions boundary por pessoa com a lista das instâncias que ela pode iniciar e parar.

**Q35.** Uma empresa replica diariamente um grande volume de logs entre instâncias da mesma aplicação em duas Availability Zones, apesar de cada consumidor usar apenas os logs da própria zona. A redundância desses logs não é exigida. Qual mudança reduz o custo?
- [ ] A. Mover a replicação para outra região mais barata.
- [ ] B. Fazer a comunicação entre zonas usar os IPs públicos das instâncias para simplificar o roteamento entre os consumidores.
- [ ] C. Encaminhar a replicação por um NAT gateway em uma das zonas.
- [ ] D. Manter o tráfego dentro da mesma zona, fazendo cada consumidor ler somente do produtor local.

**Q36.** Um pipeline no GitHub Actions publica artefatos no S3 e atualiza funções Lambda. Hoje usa as access keys de um usuário IAM guardadas como segredos do repositório. A segurança exige eliminar credenciais de longo prazo e permitir o acesso somente a partir de um repositório específico. Qual solução atende?
- [ ] A. Criar um provedor OIDC no IAM e uma role cuja trust policy restrinja a claim sub ao repositório, assumida pelo workflow.
- [ ] B. Rotacionar automaticamente as access keys a cada 24 horas e atualizar os segredos do repositório por uma função Lambda.
- [ ] C. Mover as access keys para o AWS Secrets Manager e fazer o workflow buscá-las no início de cada execução do pipeline.
- [ ] D. Criar um provedor OIDC no IAM e uma role cuja trust policy aceite qualquer token emitido pelo GitHub, assumida pelo workflow.

**Q37.** Um sistema de processamento de vídeos tem três etapas: transcodificar, gerar miniaturas e notificar o usuário. A transcodificação leva até 2 horas e falha ocasionalmente. A equipe quer repetir somente a etapa que falhou, acompanhar cada execução e não manter servidores de orquestração. Qual solução atende?
- [ ] A. AWS Step Functions Standard executando a transcodificação como tarefa Fargate com integração síncrona e retries por etapa.
- [ ] B. AWS Step Functions Express executando as três etapas com retries configurados em cada uma delas.
- [ ] C. Uma instância EC2 com um agendador que leia o estado das etapas em um banco e dispare scripts.
- [ ] D. Uma função Lambda que execute as três etapas em sequência e recomece do início quando alguma delas falhar, registrando o erro no CloudWatch Logs para análise.

**Q38.** Uma aplicação Java em Lambda leva vários segundos para inicializar e atende requisições síncronas de usuários, com tráfego esporádico e imprevisível. A empresa quer reduzir muito o tempo de inicialização sem pagar por ambientes sempre provisionados e com poucas mudanças. Qual recurso avaliar?
- [ ] A. Reserved concurrency igual ao número médio de requisições.
- [ ] B. Lambda SnapStart em versões publicadas da função.
- [ ] C. Aumentar o timeout para que a inicialização não gere erros.
- [ ] D. Provisioned concurrency dimensionada para o maior pico do ano.

**Q39.** Uma empresa precisa gerar certificados TLS para centenas de serviços internos que se comunicam entre si. Os certificados não precisam ser reconhecidos publicamente, devem ser revogáveis e a empresa não quer operar sua própria infraestrutura de chaves. Qual serviço atende?
- [ ] A. AWS Private Certificate Authority.
- [ ] B. AWS CloudHSM com um software de autoridade certificadora instalado em EC2.
- [ ] C. Certificados autoassinados gerados por um script em cada serviço.
- [ ] D. Certificados públicos do AWS Certificate Manager com validação por e-mail.

**Q40.** Pesquisadores de vários países enviam diariamente conjuntos de dados de 50 GB para um bucket em us-east-1. Os uploads precisam ser mais rápidos e retomáveis. A equipe não quer implantar infraestrutura em outras regiões. Qual combinação atende?
- [ ] A. S3 Transfer Acceleration com multipart upload pelo AWS SDK.
- [ ] B. Upload em uma única operação PUT para o endpoint regional do bucket.
- [ ] C. AWS Global Accelerator com o bucket S3 registrado como endpoint.
- [ ] D. CloudFront com cache de TTL longo na frente do bucket para os envios.

**Q41.** Um marketplace processa pagamentos assim que um pedido é feito. O serviço de pagamentos, de um terceiro, fica indisponível por até 2 horas algumas vezes por mês, e os pedidos feitos nesse intervalo são perdidos. Nenhum pedido pode ser perdido nem cobrado duas vezes. Qual arquitetura atende?
- [ ] A. Publicar os pedidos em um tópico SNS que chame diretamente o serviço de pagamentos por um endpoint HTTP.
- [ ] B. Chamar o serviço de pagamentos de forma síncrona com retries imediatos até obter uma resposta de sucesso.
- [ ] C. Armazenar os pedidos na memória das instâncias e reenviá-los quando o serviço de pagamentos voltar a responder.
- [ ] D. Gravar os pedidos em uma fila SQS com DLQ e processá-los com um consumidor que use chave de idempotência no pagamento.

**Q42.** Uma frota de processamento de dados roda 24 horas com uso constante e outra roda cargas em lote tolerantes a interrupção. A empresa quer o menor custo total sem arriscar a carga constante, que continuará na mesma família de instância e região por 1 ano. Qual combinação atende?
- [ ] A. Compute Savings Plans cobrindo o pico somado das duas cargas.
- [ ] B. Spot Instances para a carga constante e On-Demand para o lote.
- [ ] C. On-Demand para as duas cargas com desligamento manual aos fins de semana.
- [ ] D. EC2 Instance Savings Plans para a carga constante e Spot Instances para o lote.

**Q43.** Um data lake no S3 recebe milhões de arquivos JSON pequenos. As consultas no Athena estão lentas e caras. A empresa quer melhorar desempenho e custo. Quais ações atendem? (Selecione DUAS.)
- [ ] A. Particionar os dados pelas colunas mais usadas nos filtros.
- [ ] B. Converter cada registro JSON em um arquivo CSV individual.
- [ ] C. Compactar periodicamente os arquivos pequenos em arquivos maiores em formato Parquet.
- [ ] D. Aumentar o número de buckets que recebem os arquivos.
- [ ] E. Mover os dados para a classe S3 Glacier Flexible Retrieval.

**Q44.** Um sistema de pedidos usa DynamoDB com customerId como chave de partição e orderId como chave de ordenação. Surgiu a necessidade de consultar com frequência todos os pedidos com status "PENDENTE", de qualquer cliente, ordenados por data. A tabela já está em produção. Qual solução é a MAIS eficiente?
- [ ] A. Adicionar DAX à tabela e executar o Scan filtrado por status através do cache sempre que necessário ao longo do dia.
- [ ] B. Criar um índice secundário global esparso com um atributo presente só nos pendentes como chave de partição e a data como ordenação.
- [ ] C. Criar um índice secundário local com o atributo status como chave de ordenação na tabela existente.
- [ ] D. Executar um Scan com filtro por status e ordenar os resultados por data dentro da aplicação.

**Q45.** Uma empresa distribui atualizações de software de vários GB para milhões de clientes a partir de instâncias EC2 atrás de um ALB. O custo de computação e transferência cresce a cada lançamento. Os arquivos são idênticos para todos. Qual mudança reduz o custo?
- [ ] A. Usar um NLB no lugar do ALB para diminuir o custo de processamento dos downloads.
- [ ] B. Replicar a frota de instâncias em outras três regiões atrás de novos load balancers.
- [ ] C. Armazenar os arquivos no S3 e distribuí-los pelo CloudFront, com URLs ou cookies assinados se necessário.
- [ ] D. Aumentar o tamanho das instâncias para atender mais downloads simultâneos por servidor e adicionar mais delas ao grupo antes de cada lançamento.

**Q46.** Um sistema consome mensagens de uma fila SQS com instâncias EC2 Spot. Quando uma instância é interrompida, o processamento em andamento é perdido. Cada tarefa leva até 10 minutos e pode ser repetida com segurança. A empresa quer manter o custo baixo sem perder tarefas. Qual desenho atende?
- [ ] A. Excluir a mensagem somente após concluir a tarefa, deixando que ela volte à fila se a instância for interrompida.
- [ ] B. Ampliar a retenção da fila para 14 dias e excluir a mensagem no momento em que for recebida.
- [ ] C. Substituir toda a frota por instâncias On-Demand com proteção contra encerramento habilitada.
- [ ] D. Excluir a mensagem assim que for recebida e guardar uma cópia no instance store até o fim da tarefa para que outra thread possa retomá-la caso haja falha.

**Q47.** Uma API interna tem pouquíssimo tráfego: cerca de 2 mil chamadas por dia, cada uma levando 300 ms. Hoje ela roda em duas instâncias EC2 atrás de um ALB. A empresa quer o MENOR custo mantendo alta disponibilidade e pouco esforço operacional. Qual arquitetura atende?
- [ ] A. Uma única instância EC2 pequena com Reserved Instance de 3 anos.
- [ ] B. Duas tarefas Fargate permanentes atrás do ALB já existente.
- [ ] C. AWS Lambda exposta por uma HTTP API do API Gateway.
- [ ] D. Um cluster Amazon EKS com dois nós pequenos.

**Q48.** Uma API em ECS com Fargate processa requisições limitadas por E/S: a CPU fica em 20% enquanto a latência dispara nos picos porque cada tarefa suporta um número fixo de requisições simultâneas. Qual política de escalabilidade é a MAIS adequada?
- [ ] A. Escalabilidade manual baseada em chamados dos usuários sobre lentidão.
- [ ] B. Target tracking pela utilização média de CPU do serviço com alvo de 70%, ajustando os limites mínimo e máximo de tarefas conforme o histórico.
- [ ] C. Target tracking com ALBRequestCountPerTarget, calibrado pela capacidade medida de cada tarefa.
- [ ] D. Aumento da CPU e memória de cada tarefa mantendo o número desejado fixo.

**Q49.** Uma empresa tem dezenas de bancos RDS pequenos para ambientes de teste, cada um usado poucas horas por semana. Ela quer reduzir o custo sem administrar agendamentos de parada e aceitando alguns segundos para retomar após a inatividade. Qual opção é a MAIS adequada?
- [ ] A. Um cluster Redshift compartilhado entre os ambientes de teste.
- [ ] B. Instâncias RDS Multi-AZ com Reserved Instances de 1 ano para cada ambiente dimensionadas pelo maior uso observado em cada um deles.
- [ ] C. Instâncias EC2 com o banco instalado e ligadas o tempo todo.
- [ ] D. Aurora Serverless v2 com capacidade mínima zero e pausa automática, onde o motor e a versão permitirem.

**Q50.** Uma API pública no Application Load Balancer sofre uma enxurrada de requisições HTTP legítimas na forma, vindas de milhares de endereços diferentes, concentradas na rota de login. A empresa quer reduzir tentativas automatizadas de senha sem bloquear usuários reais e sem alterar a aplicação. Qual solução é a MAIS adequada?
- [ ] A. Usar o AWS WAF com os grupos gerenciados de prevenção de tomada de conta e regras de taxa restritas à rota de login.
- [ ] B. Usar o AWS WAF com uma regra que bloqueie permanentemente cada endereço IP que acessar a rota de login mais de uma vez.
- [ ] C. Usar o AWS Shield Standard, que identifica automaticamente tentativas de senha e bloqueia os endereços envolvidos no ataque.
- [ ] D. Usar security groups que permitam no load balancer apenas os endereços IP dos clientes que já fizeram login com sucesso.

**Q51.** Uma aplicação web monolítica em uma única instância EC2 guarda arquivos enviados pelos usuários no disco local e sessões em memória. A empresa quer colocá-la em um Auto Scaling group sem que usuários percam arquivos ou sessões, com poucas mudanças no código, que já grava arquivos por caminho de sistema de arquivos. Quais mudanças atendem? (Selecione DUAS.)
- [ ] A. Mover as sessões para o Amazon ElastiCache.
- [ ] B. Habilitar sticky sessions e manter arquivos e sessões no disco de cada instância.
- [ ] C. Montar um sistema de arquivos Amazon EFS no mesmo caminho usado para os uploads.
- [ ] D. Sincronizar os discos locais entre as instâncias com um script executado por cron.
- [ ] E. Anexar o mesmo volume EBS gp3 a todas as instâncias do Auto Scaling group.

**Q52.** Uma empresa exige que o tráfego entre o data center e a AWS use o link AWS Direct Connect já contratado e que seja criptografado com IPsec. A solução deve usar serviços gerenciados no lado da AWS. O que o arquiteto deve implementar?
- [ ] A. Certificados do ACM instalados na virtual interface privada.
- [ ] B. Uma Site-to-Site VPN pela internet, desativando o Direct Connect.
- [ ] C. Apenas o Direct Connect com uma virtual interface privada.
- [ ] D. Uma conexão Site-to-Site VPN estabelecida sobre o Direct Connect.

**Q53.** Uma empresa com várias contas no AWS Organizations quer atribuir os custos de AWS a cada centro de custo, inclusive em relatórios detalhados. Os recursos já têm a tag CentroCusto, mas ela não aparece nos relatórios de cobrança. O que falta fazer?
- [ ] A. Habilitar o AWS CloudTrail em todas as contas da organização.
- [ ] B. Criar uma SCP que exija a tag CentroCusto em todas as chamadas de API.
- [ ] C. Ativar a tag como cost allocation tag no console de faturamento da conta de gerenciamento.
- [ ] D. Criar um grupo de recursos no AWS Resource Groups para cada centro de custo e revisar os custos de cada grupo no final de cada mês.

**Q54.** Uma empresa expõe uma API REST para clientes de um único país, na mesma região da implantação. As chamadas são frequentes, personalizadas e não armazenáveis em cache. A equipe quer reduzir custo e latência do API Gateway e precisa apenas de autorização por JWT e integração com Lambda. Qual opção é a MAIS adequada?
- [ ] A. Usar uma WebSocket API com uma rota para cada operação.
- [ ] B. Usar uma REST API privada acessada por um interface endpoint.
- [ ] C. Usar uma HTTP API do API Gateway com JWT authorizer.
- [ ] D. Usar uma REST API otimizada para borda com cache habilitado no stage.

**Q55.** Uma empresa de seguros recebe documentos em picos no fim do mês. Cada documento passa por uma extração que usa um serviço com limite de requisições por segundo. Hoje os picos geram erros de throttling e documentos ficam sem processamento. A empresa tolera atraso de horas. Qual solução atende?
- [ ] A. Enfileirar os documentos no SQS e consumi-los com concorrência limitada, com retries com backoff e uma DLQ.
- [ ] B. Rejeitar os uploads quando o limite for atingido e pedir que o usuário envie o documento novamente depois.
- [ ] C. Aumentar a memória da função de extração para que cada documento seja processado em menos tempo no pico.
- [ ] D. Invocar uma função Lambda por documento diretamente do upload, com concorrência ilimitada e sem fila intermediária.

**Q56.** Uma empresa descobriu que um engenheiro compartilhou publicamente um snapshot de EBS com dados de clientes. A segurança quer impedir que isso volte a ocorrer em qualquer conta, de forma preventiva. Quais controles atendem? (Selecione DUAS.)
- [ ] A. Habilitar o Amazon Macie para examinar os snapshots existentes.
- [ ] B. Habilitar o bloqueio de acesso público para snapshots do EBS em cada região.
- [ ] C. Criar um alarme do CloudWatch para a criação de snapshots nas contas.
- [ ] D. Habilitar o S3 Block Public Access em todas as contas da organização.
- [ ] E. Aplicar uma SCP que impeça desabilitar esse bloqueio de acesso público.

**Q57.** Uma equipe de dados na conta A precisa consultar objetos criptografados com SSE-KMS em um bucket da conta B. A bucket policy já permite o acesso à role da conta A, e a política da role permite ler os objetos, mas as leituras falham com AccessDenied. A chave é gerenciada pelo cliente na conta B. O que falta?
- [ ] A. Adicionar na bucket policy da conta B uma declaração que conceda kms:Decrypt à role da conta A sobre a chave.
- [ ] B. Permitir kms:Decrypt à role da conta A na key policy da chave e também na política IAM da role.
- [ ] C. Permitir kms:Decrypt somente na política IAM da role da conta A, apontando para o ARN da chave da conta B.
- [ ] D. Trocar a chave do bucket pela chave gerenciada pela AWS para o S3 e conceder acesso à conta A nessa chave.

**Q58.** Um e-commerce roda em uma região com ALB, Auto Scaling e Aurora MySQL em três zonas. A diretoria agora exige sobreviver à perda da região, com RPO de poucos segundos e RTO de até 15 minutos, pagando o mínimo de computação na região secundária enquanto não houver desastre. Qual solução atende?
- [ ] A. Uma segunda pilha completa na região secundária com a mesma capacidade da principal atendendo metade do tráfego.
- [ ] B. Aurora Replicas adicionais nas três zonas da região principal e AMIs copiadas para a região secundária.
- [ ] C. Snapshots automáticos do Aurora copiados a cada hora para a região secundária e infraestrutura criada somente no desastre.
- [ ] D. Aurora Global Database, infraestrutura da aplicação pronta na região secundária com capacidade mínima e failover pelo Route 53.

**Q59.** Um banco RDS for PostgreSQL Multi-AZ sofreu a execução de um script que apagou registros por engano às 14h07. O erro foi percebido uma hora depois. Os backups automáticos estão habilitados. A empresa quer recuperar os dados perdidos mantendo as transações legítimas feitas depois. Qual procedimento é o MAIS adequado?
- [ ] A. Promover uma nova read replica criada agora, a partir da instância primária, e usá-la como banco principal depois de interromper as gravações da aplicação.
- [ ] B. Restaurar o último snapshot diário sobre a própria instância em produção e reapontar a aplicação para ela.
- [ ] C. Restaurar para um instante anterior às 14h07 em uma nova instância e reconciliar nela e na atual apenas os registros apagados.
- [ ] D. Forçar um failover para a instância standby, que ainda contém os dados anteriores ao script.

**Q60.** Um Auto Scaling group atende pedidos atrás de um ALB. Nas reduções de capacidade, usuários recebem erros porque instâncias são encerradas enquanto processam requisições longas, de até 2 minutos, e enquanto ainda precisam enviar logs. Quais configurações resolvem? (Selecione DUAS.)
- [ ] A. Habilitar sticky sessions com duração maior no target group do load balancer.
- [ ] B. Ajustar o deregistration delay do target group para cobrir a duração das requisições.
- [ ] C. Aumentar a capacidade máxima do grupo para o dobro do valor atual.
- [ ] D. Usar um lifecycle hook de encerramento para enviar os logs antes de a instância terminar.
- [ ] E. Reduzir o health check grace period do Auto Scaling group para zero segundo.

**Q61.** Uma empresa de jogos usa Aurora MySQL. Em eventos especiais, a leitura cresce dez vezes por poucas horas, em horários imprevisíveis. Ela quer que a capacidade de leitura acompanhe a demanda sem pagar o pico o tempo todo. Qual solução é a MAIS adequada?
- [ ] A. Usar réplicas Aurora Serverless v2 com intervalo de capacidade amplo e direcionar leituras ao reader endpoint.
- [ ] B. Converter o banco para RDS for MySQL Multi-AZ de instância com uma standby.
- [ ] C. Aumentar manualmente o tamanho da instância escritora no início de cada evento e voltar ao tamanho anterior quando as métricas de uso indicarem que ele terminou.
- [ ] D. Manter cinco réplicas provisionadas do maior tamanho permanentemente ativas.

**Q62.** Uma aplicação usa Amazon Route 53 com failover entre um ALB principal e um ambiente de contingência. O health check consulta apenas a página inicial, que continua respondendo mesmo quando o banco de dados está fora. O failover não aconteceu no último incidente. O que o arquiteto deve fazer?
- [ ] A. Aumentar o número de instâncias atrás do ALB principal para que a página inicial responda mais rápido.
- [ ] B. Reduzir o TTL do registro DNS para um segundo, mantendo o health check na página inicial.
- [ ] C. Apontar o health check para um endpoint que valide as dependências essenciais da aplicação.
- [ ] D. Trocar a política de failover por roteamento simples com os dois destinos no mesmo registro.

**Q63.** Uma aplicação em um data center próprio precisa gravar dados em um bucket S3. A empresa já possui uma autoridade certificadora interna e a segurança proíbe distribuir access keys para servidores fora da AWS. Qual solução fornece credenciais temporárias a esses servidores?
- [ ] A. Usar o IAM Roles Anywhere, registrando a autoridade certificadora como trust anchor e emitindo certificados aos servidores.
- [ ] B. Criar um usuário IAM por servidor e gravar as access keys em um módulo de segurança de hardware local.
- [ ] C. Anexar uma instance profile aos servidores do data center depois de registrá-los como instâncias gerenciadas do EC2 com o Systems Manager.
- [ ] D. Criar um interface endpoint do S3 e liberar na bucket policy o intervalo de IPs privados do data center.

**Q64.** Um painel interno consulta um banco relacional com dados de vendas e leva minutos para agregar bilhões de linhas, competindo com o sistema transacional. A empresa quer análises rápidas em dados quase em tempo real com o MENOR esforço de pipeline, partindo de um Aurora. Qual solução atende?
- [ ] A. Executar as agregações em uma Aurora Replica do mesmo tamanho da escritora.
- [ ] B. Copiar as tabelas para o DynamoDB e fazer as agregações com operações Scan.
- [ ] C. Exportar diariamente o banco em CSV para o S3 e carregar no Redshift por scripts agendados em uma instância dedicada a essa carga.
- [ ] D. Usar a integração zero-ETL do Aurora com o Amazon Redshift e consultar o painel no Redshift.

**Q65.** Uma empresa tem um ambiente de testes de carga que usa centenas de instâncias por quatro horas, uma vez por mês. Os testes podem ser reiniciados se parte das instâncias for interrompida. Qual opção de compra é a MAIS econômica?
- [ ] A. Compute Savings Plans dimensionado para o consumo por hora durante os testes mantendo o compromisso por hora contratado pelo período de um ano inteiro.
- [ ] B. Spot Instances distribuídas entre vários tipos e zonas com uma estratégia de alocação otimizada por capacidade e preço.
- [ ] C. Reserved Instances de 1 ano para todas as instâncias usadas no teste mensal.
- [ ] D. On-Demand Capacity Reservations mantidas ativas durante o mês inteiro.

---

# ✅ GABARITO — Simulado 4

| Q | Resp. | Task | Explicação |
|---|---|---|---|
| 1 | **D** | 1.3 | Gera digests assinados que permitem detectar alteração ou exclusão.<br>**A** (errada): Registram operações em objetos, sem provar integridade dos logs.<br>**B** (errada): Cria cópia, mas não prova integridade.<br>**C** (errada): Detecta padrões incomuns de atividade. |
| 2 | **B** | 3.2 | O EFA oferece comunicação de baixa latência para HPC e treinamento distribuído.<br>**A** (errada): Prioriza isolamento de falhas.<br>**C** (errada): Serve ao tráfego de clientes, não à comunicação entre nós.<br>**D** (errada): Mais interfaces entre zonas não reduzem a latência. |
| 3 | **C** | 3.1 | gp3 permite ajustar desempenho independentemente do tamanho e persiste após a parada.<br>**A** (errada): É HDD, e volumes pequenos não sustentam esse throughput.<br>**B** (errada): No gp2 o desempenho depende do tamanho e o throughput máximo é menor.<br>**D** (errada): Os dados se perdem quando a instância é parada. |
| 4 | **D** | 1.2 | A política do endpoint restringe quais destinos podem ser alcançados por ele.<br>**A** (errada): A prefix list abrange todos os buckets, inclusive os de terceiros.<br>**B** (errada): Trata acesso público aos buckets próprios, não gravações em buckets alheios.<br>**C** (errada): Protege os buckets próprios, mas não impede gravar em buckets externos. |
| 5 | **D** | 2.1 | Permite vários alvos e filtros ricos, com consumidores independentes.<br>**A** (errada): Ineficiente e sem filtragem gerenciada.<br>**B** (errada): Acopla os times em cadeia.<br>**C** (errada): As notificações do S3 não permitem configurações sobrepostas para o mesmo evento. |
| 6 | **A** | 3.2 | O Batch cria e remove capacidade conforme a fila de jobs.<br>**B** (errada): Lambda não oferece GPU nem suporta 20 minutos.<br>**C** (errada): Fargate não oferece GPU.<br>**D** (errada): Paga por GPU ociosa. |
| 7 | **A** | 4.1 | Usa a classe mais barata compatível com a recuperação em até 2 dias.<br>**B** (errada): A edição intensa exigiria restaurações constantes.<br>**C** (errada): Sem camadas de arquivo, o custo fica bem acima do Deep Archive.<br>**D** (errada): Muito mais caro que arquivamento. |
| 8 | **C** | 4.1 | Standard-IA cobra no mínimo 128 KB por objeto, o que anula a economia em objetos pequenos.<br>**A** (errada): Há mínimo de 30 dias para a transição por lifecycle e a cobrança mínima por tamanho continua.<br>**B** (errada): Versões adicionais aumentam o custo.<br>**D** (errada): Há tamanho mínimo faturável de 128 KB. |
| 9 | **B** | 2.2 | Desloca o tráfego gradualmente e reverte automaticamente.<br>**A** (errada): Divide os dados e não oferece rollback automático.<br>**C** (errada): Reduz cold starts, sem controlar o risco.<br>**D** (errada): Todo o tráfego recebe o código novo e a reversão é manual. |
| 10 | **C** | 1.1 | A SCP restringe todas as contas da OU, inclusive as novas, sem mexer nas demais permissões.<br>**A** (errada): Uma lista de permissão reduziria as demais permissões e exigiria atualização constante.<br>**B** (errada): Alerta depois da compra, sem impedir.<br>**D** (errada): Exige manutenção por conta, e um administrador pode alterar a própria política. |
| 11 | **A** | 1.2 | Acesso controlado por IAM, auditado no CloudTrail e atualizável sem redeploy.<br>**B** (errada): A troca da chave ainda altera a configuração e o controle de leitura é limitado.<br>**C** (errada): Se vai no pacote, a troca exige nova implantação.<br>**D** (errada): A troca exige nova versão do layer e redeploy. |
| 12 | **B** | 2.2 | Perdendo uma zona restam 6, sem precisar criar instâncias.<br>**A** (errada): Perdendo uma zona restam 4.<br>**C** (errada): Perdendo uma zona restam 4.<br>**D** (errada): Atende, mas usa mais instâncias que o necessário. |
| 13 | **D** | 3.4 | Cria uma camada adicional de cache que concentra as requisições à origem.<br>**A** (errada): Não concentra o cache e piora a latência de alguns usuários.<br>**B** (errada): Fragmenta o cache.<br>**C** (errada): Aumenta as requisições à origem. |
| 14 | **A** | 4.4 | Para alto volume, o custo por GB dos endpoints é menor que o do NAT, e o gateway endpoint não é cobrado.<br>**B** (errada): O preço por GB é o mesmo e há mais custo por hora.<br>**C** (errada): Sem IP público não funciona e muda a natureza das subnets.<br>**D** (errada): Gateway endpoints existem somente para S3 e DynamoDB. |
| 15 | **A** | 2.2 | Replicação gerenciada e contínua entre regiões.<br>**B** (errada): Rotina própria com RPO maior.<br>**C** (errada): Mount targets não replicam nem criam cópia independente.<br>**D** (errada): O RPO seria de até um dia. |
| 16 | **B** | 1.2 | Autorização individual e temporária sem trafegar pelo backend.<br>**A** (errada): Os limites de payload do API Gateway e do Lambda não comportam 2 GB.<br>**C** (errada): Expõe credenciais de longo prazo.<br>**D** (errada): Qualquer pessoa que descubra o prefixo poderia gravar. |
| 17 | **B** | 1.3 | Cobre interceptação, persistência e autenticação.<br>**A** (errada): Protege chamadas de gerenciamento, não o tráfego de dados.<br>**C** (errada): Não criptografa nem autentica clientes.<br>**D** (errada): Os dados em trânsito ficam expostos. |
| 18 | **C** | 3.4 | Uma conexão alcança VPCs em várias regiões.<br>**A** (errada): Peering não permite roteamento transitivo.<br>**B** (errada): NAT gateway não se liga a virtual interfaces.<br>**D** (errada): Um internet gateway pertence a uma VPC. |
| 19 | **D** | 3.3 | O write sharding distribui a carga e as leituras agregam os fragmentos.<br>**A** (errada): DAX não elimina o limite de gravação por partição.<br>**B** (errada): Replica o problema no índice e pode causar throttling.<br>**C** (errada): A partição quente continua limitada. |
| 20 | **C** | 1.3 | Os campos são cifrados na borda e só quem tem a chave privada os lê.<br>**A** (errada): Protege o trânsito, mas cada componente que termina TLS vê os dados.<br>**B** (errada): Mascara logs, sem cifrar o dado para os componentes.<br>**D** (errada): Protege em repouso, não ao longo da cadeia de processamento. |
| 21 | **B** | 4.1 | Apresenta uma biblioteca de fitas virtual compatível com o software existente.<br>**A** (errada): Sistema de alto desempenho, inadequado e caro para arquivamento.<br>**C** (errada): Mais caro para retenção longa e exige mudar o processo.<br>**D** (errada): O software usa fitas e a classe Standard é cara. |
| 22 | **D** | 2.2 | O Route 53 combina latência com a saúde dos targets.<br>**A** (errada): CNAME não é permitido no apex e não haveria failover.<br>**B** (errada): Os IPs de ALB mudam e não há avaliação de saúde.<br>**C** (errada): Não considera latência nem remove regiões com falha rapidamente. |
| 23 | **B** | 2.1 | Garante ordem por chave dentro do shard e leitura independente.<br>**A** (errada): Não garante ordem nem permite que cada equipe leia no próprio ritmo.<br>**C** (errada): A chave aleatória quebra a ordem por motorista.<br>**D** (errada): As equipes disputariam as mensagens, sem ordem garantida. |
| 24 | **C** | 1.2 | A equipe chega por rede privada e o banco não tem caminho para a internet.<br>**A** (errada): Expõe o banco publicamente.<br>**B** (errada): O banco teria endereço e caminho pela internet.<br>**D** (errada): Cria caminho de saída para a internet e expõe um bastion. |
| 25 | **C** | 4.3 | Reduz o custo de armazenamento sem alterar a aplicação.<br>**A** (errada): Capacidade não altera o preço de armazenamento.<br>**B** (errada): Duplica o armazenamento.<br>**D** (errada): DAX é cache e acrescenta custo. |
| 26 | **B** | 4.2 | Se a duração cai mais que proporcionalmente, o custo por execução diminui.<br>**A** (errada): Timeout não muda o preço.<br>**C** (errada): Acrescenta cobrança e não resolve o dimensionamento.<br>**D** (errada): A duração maior pode aumentar o custo. |
| 27 | **D, E** | 1.2 | Limita a rede de origem às faixas usadas pelo CloudFront. Distingue a distribuição da empresa de outras distribuições do CloudFront.<br>**A** (errada): Perde a proteção na borda e não impede o acesso direto.<br>**B** (errada): O DNS original do ALB continua acessível.<br>**C** (errada): OAC protege origens como S3 e Lambda function URL, não um ALB. |
| 28 | **D** | 1.1 | Centraliza a gestão fora da conta de gerenciamento.<br>**A** (errada): Mantém o uso da conta de gerenciamento com credencial compartilhada.<br>**B** (errada): Não inclui contas novas e não centraliza.<br>**C** (errada): SCPs não concedem permissões. |
| 29 | **B** | 3.5 | Lê o log do banco e replica as alterações sem mudar a aplicação.<br>**A** (errada): Neste cenário não cumpre a carga completa com captura contínua de forma direta.<br>**C** (errada): Copiar arquivos do banco não captura mudanças consistentes.<br>**D** (errada): Crawler descobre esquemas, não replica dados. |
| 30 | **C** | 1.3 | Governance permite ajustes por quem tem permissão especial; compliance torna a retenção irreversível.<br>**A** (errada): Alguém com permissão IAM administrativa ainda pode concedê-la.<br>**B** (errada): Em compliance a retenção não pode ser reduzida.<br>**D** (errada): A política pode ser alterada a qualquer momento e não garante imutabilidade. |
| 31 | **D** | 3.5 | Particiona por campos do registro e agrupa os dados sem consumidores próprios.<br>**A** (errada): Não atende a latência de minutos.<br>**B** (errada): Gera muitos arquivos pequenos e exige manter consumidores.<br>**C** (errada): DataSync copia arquivos e não particiona por campos do registro. |
| 32 | **B** | 2.2 | O cluster endpoint passa a apontar para a nova escritora.<br>**A** (errada): Reduz a disponibilidade.<br>**C** (errada): Após o failover o IP guardado fica incorreto.<br>**D** (errada): O reader endpoint direciona a réplicas de leitura. |
| 33 | **B** | 2.1 | Aplica throttling por cliente e responde 429 ao excesso.<br>**A** (errada): SQS é assíncrono e não devolve erro imediato por cliente.<br>**C** (errada): Não limita por cliente e pode servir dados de um cliente a outro.<br>**D** (errada): Repassa a rajada ao legado. |
| 34 | **A** | 1.1 | Uma única política por atributos cobre projetos atuais e futuros.<br>**B** (errada): SCPs valem para contas, não distinguem pessoas dessa forma e se multiplicariam.<br>**C** (errada): Exige nova política por projeto e atualização a cada instância.<br>**D** (errada): Gera ainda mais políticas para manter. |
| 35 | **D** | 4.4 | Evita a cobrança de transferência entre zonas.<br>**A** (errada): Transferência entre regiões também é cobrada.<br>**B** (errada): Gera cobrança e expõe o tráfego.<br>**C** (errada): Adiciona custo de processamento. |
| 36 | **A** | 1.1 | Federação OIDC entrega credenciais temporárias e a condição limita a origem.<br>**B** (errada): As chaves continuam sendo credenciais armazenadas.<br>**C** (errada): Ainda são chaves de longo prazo, e o workflow precisaria de outra credencial para lê-las.<br>**D** (errada): Qualquer repositório do GitHub poderia assumir a role. |
| 37 | **A** | 2.1 | Orquestra tarefas longas, repete apenas a etapa com falha e registra o histórico.<br>**B** (errada): Express limita a execução a 5 minutos.<br>**C** (errada): Exige manter servidor e código de orquestração.<br>**D** (errada): A Lambda não suporta 2 horas e repetiria etapas concluídas. |
| 38 | **B** | 3.2 | Restaura o ambiente a partir de um snapshot já inicializado.<br>**A** (errada): Limita e reserva concorrência, sem pré-inicializar.<br>**C** (errada): Não reduz o tempo de inicialização.<br>**D** (errada): Reduz cold start, mas cobra capacidade provisionada continuamente. |
| 39 | **A** | 1.3 | Autoridade certificadora privada gerenciada, com emissão e revogação.<br>**B** (errada): A empresa operaria a infraestrutura de chaves.<br>**C** (errada): Sem hierarquia nem revogação gerenciada.<br>**D** (errada): São para domínios públicos validados. |
| 40 | **A** | 3.1 | Usa a rede de borda da AWS e permite repetir somente partes com falha.<br>**B** (errada): Uma única operação PUT é limitada a 5 GB.<br>**C** (errada): Buckets S3 não são endpoints do Global Accelerator.<br>**D** (errada): O cache não acelera nem torna os uploads retomáveis. |
| 41 | **D** | 2.1 | A fila retém os pedidos durante a indisponibilidade e a idempotência evita cobrança dupla.<br>**A** (errada): A política de entrega pode se esgotar e não garante idempotência.<br>**B** (errada): Pedidos expiram durante horas de indisponibilidade e retries podem duplicar cobranças.<br>**C** (errada): A memória se perde se a instância for substituída. |
| 42 | **D** | 4.2 | Maior desconto no uso estável de uma família e desconto alto no que tolera interrupção.<br>**A** (errada): Compromete gasto com o lote, que poderia usar Spot mais barato.<br>**B** (errada): Arrisca a carga crítica e paga caro no lote.<br>**C** (errada): Sem descontos e a carga roda 24 horas. |
| 43 | **A, C** | 3.5 | Evita ler partições irrelevantes. Reduz o número de arquivos e o volume lido por coluna.<br>**B** (errada): Mantém o problema de arquivos pequenos.<br>**D** (errada): Não reduz o volume nem a quantidade de arquivos lidos.<br>**E** (errada): Os objetos deixam de ser consultáveis diretamente. |
| 44 | **B** | 3.3 | O índice contém apenas os itens relevantes e permite Query ordenada.<br>**A** (errada): Não resolve o padrão de acesso ineficiente.<br>**C** (errada): LSI só pode ser criado junto com a tabela e mantém a mesma chave de partição.<br>**D** (errada): Lê a tabela inteira a cada consulta. |
| 45 | **C** | 4.4 | Tira a carga das instâncias e usa cache na borda para conteúdo idêntico.<br>**A** (errada): A computação e a saída continuam no mesmo caminho.<br>**B** (errada): Multiplica o custo fixo.<br>**D** (errada): Mantém o custo de computação e de saída. |
| 46 | **A** | 2.2 | Sem a exclusão, a mensagem reaparece após o visibility timeout e outra instância a processa.<br>**B** (errada): A retenção não recupera mensagens já excluídas.<br>**C** (errada): Elimina a economia e não é necessário.<br>**D** (errada): A cópia se perde com a instância. |
| 47 | **C** | 4.2 | Cobra por uso, é multi-AZ por padrão e não exige servidores.<br>**A** (errada): Perde alta disponibilidade e exige operar o servidor.<br>**B** (errada): Mantém custo fixo de tarefas e load balancer.<br>**D** (errada): Custo fixo de cluster e operação maiores. |
| 48 | **C** | 3.2 | A métrica acompanha o fator que limita a aplicação.<br>**A** (errada): Reativa e não automática.<br>**B** (errada): A CPU não chega ao alvo, então não escala.<br>**D** (errada): Não trata o limite de requisições simultâneas nem escala. |
| 49 | **D** | 4.3 | A computação não é cobrada durante a pausa.<br>**A** (errada): Não substitui bancos transacionais.<br>**B** (errada): Paga continuamente e com redundância desnecessária.<br>**C** (errada): Custo fixo e mais operação. |
| 50 | **A** | 1.2 | Combina detecção de credential stuffing com limite específico na rota atacada.<br>**B** (errada): Bloquearia usuários reais que erram a senha ou compartilham IP.<br>**C** (errada): Shield Standard protege contra DDoS de rede e transporte, não abuso de login.<br>**D** (errada): Impede novos usuários e não escala. |
| 51 | **A, C** | 2.1 | As sessões passam a sobreviver à troca de instâncias. A aplicação continua gravando em caminhos, agora compartilhados entre instâncias.<br>**B** (errada): Os dados se perdem quando a instância é encerrada.<br>**D** (errada): Há atraso, conflitos e perda de dados.<br>**E** (errada): Um volume gp3 não pode ser compartilhado entre instâncias em várias zonas. |
| 52 | **D** | 1.2 | Combina o caminho dedicado com túneis IPsec gerenciados.<br>**A** (errada): Virtual interfaces não aceitam certificados.<br>**B** (errada): Deixa de usar o link contratado.<br>**C** (errada): Direct Connect não criptografa com IPsec por si só. |
| 53 | **C** | 4.2 | Somente tags ativadas aparecem nos relatórios de custo.<br>**A** (errada): Registra chamadas, não aloca custos.<br>**B** (errada): Pode exigir tags, mas não as ativa no faturamento.<br>**D** (errada): Organiza recursos sem incluir a tag na cobrança. |
| 54 | **C** | 3.4 | Tem menor custo e latência e atende aos recursos exigidos.<br>**A** (errada): Inadequada para chamadas REST simples.<br>**B** (errada): Não atende clientes pela internet.<br>**D** (errada): Adiciona custo e o cache não é útil. |
| 55 | **A** | 2.1 | A fila absorve o pico e o consumo respeita o limite sem perder documentos.<br>**B** (errada): Transfere a falha ao usuário e perde documentos.<br>**C** (errada): Pode aumentar a taxa de chamadas e o throttling.<br>**D** (errada): A rajada continua excedendo o limite do serviço. |
| 56 | **B, E** | 1.3 | Impede o compartilhamento público de snapshots. Garante que as contas membro não removam o controle.<br>**A** (errada): O Macie analisa objetos no S3.<br>**C** (errada): Não impede o compartilhamento.<br>**D** (errada): Não se aplica a snapshots do EBS. |
| 57 | **B** | 1.1 | No uso de chave KMS entre contas, a permissão é necessária nos dois lados.<br>**A** (errada): Bucket policy não concede permissões sobre chaves KMS.<br>**C** (errada): Sem a key policy da conta B, o acesso continua negado.<br>**D** (errada): A key policy de chaves gerenciadas pela AWS não pode ser editada. |
| 58 | **D** | 2.2 | A replicação atende o RPO e basta promover o banco e escalar a aplicação.<br>**A** (errada): Atende o tempo, mas paga computação total.<br>**B** (errada): As réplicas não sobrevivem à perda da região.<br>**C** (errada): O RPO seria de até uma hora. |
| 59 | **C** | 2.2 | O PITR recupera os dados sem descartar as transações posteriores da instância atual.<br>**A** (errada): A réplica nova já reflete a exclusão.<br>**B** (errada): Não é possível restaurar sobre a instância e as transações posteriores seriam perdidas.<br>**D** (errada): A replicação síncrona já propagou a exclusão. |
| 60 | **B, D** | 2.2 | O ALB para de enviar novas requisições e aguarda as que estão em andamento. A instância fica em espera até a tarefa concluir.<br>**A** (errada): Não impede o encerramento durante o processamento.<br>**C** (errada): Não altera o comportamento no scale-in.<br>**E** (errada): Afeta instâncias recém-criadas, não o encerramento. |
| 61 | **A** | 3.3 | A capacidade de leitura escala rapidamente conforme a demanda.<br>**B** (errada): A standby não atende leituras.<br>**C** (errada): Os eventos são imprevisíveis e a mudança causa interrupção.<br>**D** (errada): Paga o pico o tempo todo. |
| 62 | **C** | 2.2 | O failover passa a refletir a capacidade real de atender os usuários.<br>**A** (errada): Não resolve a falha do banco nem o failover.<br>**B** (errada): A página inicial continuaria indicando saúde.<br>**D** (errada): Remove o failover baseado em saúde. |
| 63 | **A** | 1.1 | Servidores externos obtêm credenciais temporárias autenticando-se com certificados X.509.<br>**B** (errada): Continua distribuindo access keys de longo prazo.<br>**C** (errada): Instance profiles só se anexam a instâncias EC2.<br>**D** (errada): Acesso por rede não fornece identidade nem credenciais temporárias. |
| 64 | **D** | 3.3 | Replica os dados para o data warehouse sem construir pipelines.<br>**A** (errada): Isola a carga, mas o motor orientado a linhas segue lento nessa escala.<br>**B** (errada): Ineficiente para análises agregadas.<br>**C** (errada): Exige pipeline e os dados ficam com um dia de atraso. |
| 65 | **B** | 4.2 | Alto desconto para carga pontual e tolerante a interrupção.<br>**A** (errada): O compromisso por hora é cobrado o tempo todo.<br>**C** (errada): Paga o ano inteiro por poucas horas por mês.<br>**D** (errada): Cobra mesmo sem uso. |

## Contagem
60 questões de escolha única e 5 de múltipla resposta (Q27, Q43, Q51, Q56, Q60).

## Desempenho por domínio (preencha)
| Domínio | Questões | Acertos | % |
|---|---|---|---|
| D1 Secure | 1, 4, 10, 11, 16, 17, 20, 24, 27, 28, 30, 34, 36, 39, 50, 52, 56, 57, 63 | | |
| D2 Resilient | 5, 9, 12, 15, 22, 23, 32, 33, 37, 41, 46, 51, 55, 58, 59, 60, 62 | | |
| D3 High-Performing | 2, 3, 6, 13, 18, 19, 29, 31, 38, 40, 43, 44, 48, 54, 61, 64 | | |
| D4 Cost-Optimized | 7, 8, 14, 21, 25, 26, 35, 42, 45, 47, 49, 53, 65 | | |
