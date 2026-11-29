# Gabarito Simulado 6 (abra só no final)

**Q1 · D**

O TTL limita a defasagem em cada ambiente.

**A** (errada): Não há garantia de reciclagem nesse intervalo.

**B** (errada): Timeout não controla a vida do cache.

**C** (errada): `/tmp` é local a cada ambiente.

**Q2 · B**

`ApplyGuardrail` avalia conteúdo sem invocar um modelo.

**A** (errada): Endpoints não aplicam guardrails.

**C** (errada): Invoca um modelo, contrariando o requisito.

**D** (errada): O Bedrock não invoca esse modelo externo por esse caminho.

**Q3 · C**

Garante compatibilidade nos dois sentidos durante a transição.

**A** (errada): Gera perda de dados e coordenação rígida.

**B** (errada): Renomear e rejeitar quebra os dois lados.

**D** (errada): Acopla consumidores ao runtime e à versão das classes.

**Q4 · B, D**

O SAM cria o deployment com CodeDeploy, e o alarme informado aciona o rollback.

**A** (errada): Não envia uma parcela pequena primeiro.

**C** (errada): Não reverte automaticamente nem isola a nova versão.

**E** (errada): Concorrência provisionada não divide tráfego.

**Q5 · C**

O filtro vale a partir da criação, e a falta de pontos precisa ser tratada.

**A** (errada): As novas ocorrências mostram que o padrão funciona.

**B** (errada): Não há reprocessamento retroativo.

**D** (errada): A retenção não torna o filtro retroativo.

**Q6 · B, E**

O SDK envia segmentos a um daemon ou coletor, que precisa de permissão para publicá-los.

**A** (errada): Código e sidecar usam a task role.

**C** (errada): Não há essa injeção automática.

**D** (errada): O serviço não busca segmentos na tarefa.

**Q7 · C**

As métricas contradizem a hipótese de memória.

**A** (errada): As evidências não apontam falta de memória.

**B** (errada): Expõe segredos.

**D** (errada): Esconde a lentidão e prende concorrência.

**Q8 · B**

O formato da resposta proxy exige `body` como texto.

**A** (errada): CORS não causa 502.

**C** (errada): O campo é opcional para JSON.

**D** (errada): `statusCode` numérico é o correto.

**Q9 · B**

`Duration` não inclui a inicialização; a diferença está na integração.

**A** (errada): A diferença entre `Latency` e `IntegrationLatency` é de apenas 100 ms.

**C** (errada): A duração do handler é muito menor que a latência.

**D** (errada): A latência medida está concentrada na integração.

**Q10 · D**

Retorna apenas a cópia criptografada da chave de dados.

**A** (errada): Os bytes viriam em texto claro e sem proteção por chave KMS.

**B** (errada): `Encrypt` não gera chaves de dados e aceita no máximo 4 KB.

**C** (errada): A ingestão ainda receberia o texto claro.

**Q11 · A**

O endpoint de interface (PrivateLink) dá acesso privado à API do serviço.

**B** (errada): A função não recebe IP público, e o requisito proíbe internet.

**C** (errada): Resource policy é autorização IAM, não conectividade.

**D** (errada): Endpoints gateway existem para S3 e DynamoDB.

**Q12 · A, D**

O backoff trata o throttling transitório; o streaming reduz a espera percebida.

**B** (errada): Multiplica custo e consumo de cota.

**C** (errada): Mais tokens permitidos não aceleram a geração.

**E** (errada): Agrava o throttling.

**Q13 · C**

Isola a correção sobre o código em produção e evita que o bug volte.

**A** (errada): Perde rastreabilidade e testes.

**B** (errada): Levaria as funcionalidades não aprovadas.

**D** (errada): Altera um ponto que deveria ser fixo e inclui código extra.

**Q14 · C**

A exclusão por TTL é assíncrona; a validade deve ser verificada na leitura.

**A** (errada): O stream registra a exclusão quando ela ocorre.

**B** (errada): A consistência não filtra itens expirados.

**D** (errada): O TTL espera segundos, e a exclusão continuaria assíncrona.

**Q15 · D**

Cada deploy referencia uma imagem identificável, e o rollback volta à revisão anterior.

**A** (errada): Com imutabilidade, `latest` não poderia ser sobrescrita.

**B** (errada): O serviço não usaria a tag nova, e há indisponibilidade.

**C** (errada): Scanning não dispara deploy.

**Q16 · B**

A `Query` soma os itens (60 KB) e arredonda para blocos de 4 KB: 15 blocos × 0,5 × 20 = 150.

**A** (errada): Arredonda por item e usa leitura forte.

**C** (errada): Arredonda cada item para 4 KB, regra de `GetItem`, não de `Query`.

**D** (errada): É o valor para leitura fortemente consistente.

**Q17 · D**

A concorrência provisionada só atende invocações do qualificador configurado.

**A** (errada): O valor não muda qual qualificador é atendido.

**B** (errada): Reserved concurrency não pré-inicializa nem redireciona.

**C** (errada): Concorrência provisionada não pode ser aplicada a `$LATEST`.

**Q18 · A**

Sem testes negativos, uma regressão que libere acesso indevido passaria despercebida.

**B** (errada): Desempenho não demonstra que a autorização está correta.

**C** (errada): A explicação não verifica o comportamento.

**D** (errada): Continuaria sem verificar as negações.

**Q19 · C**

Filtra, agrega por tenant, ordena pelo percentil e limita.

**A** (errada): Calcula média, não percentil.

**B** (errada): Depois da agregação o campo `level` não existe.

**D** (errada): Limita os registros antes de agregar.

**Q20 · D**

APIs regionais usam certificado na própria região; a validação DNS permite renovação automática.

**A** (errada): A validação por e-mail exige ação nas renovações.

**B** (errada): Certificados do ACM são regionais.

**C** (errada): `us-east-1` é exigido em endpoints edge-optimized e no CloudFront.

**Q21 · B**

O limite de 1 MB por página é aplicado antes do filtro; uma página pode vir vazia e ainda haver mais dados.

**A** (errada): Uma página pode não ter itens após o filtro e ainda ter continuação.

**C** (errada): `Limit` não ultrapassa o limite de 1 MB por página.

**D** (errada): O sintoma depende do volume de dados, não da consistência.

**Q22 · B**

Oferece múltiplos consumidores, ordem por chave e releitura dentro da retenção.

**A** (errada): O Firehose é um serviço de entrega, sem releitura por consumidores.

**C** (errada): As aplicações dividiriam as mensagens, e as apagadas não voltam.

**D** (errada): Mensagens apagadas da fila não podem ser relidas dela.

**Q23 · A, C**

`start-api` simula a API; `--env-vars` sobrescreve valores declarados no template.

**B** (errada): Só altera parâmetros do template, não valores literais.

**D** (errada): `sync` envia mudanças para a nuvem.

**E** (errada): `start-lambda` emula o endpoint de invocação da Lambda, não as rotas HTTP.

**Q24 · A**

O EMF cria métricas a partir dos logs; propriedades não viram dimensões.

**B** (errada): Usa chamada síncrona, e unidade não aceita ID.

**C** (errada): Não é viável nem atende à consulta.

**D** (errada): O ID como dimensão cria cardinalidade enorme.

**Q25 · A**

Para substituir, é preciso mudar o nome ou deixar o CloudFormation gerá-lo, além de planejar os dados.

**B** (errada): Nome fixo não ativa proteção contra exclusão.

**C** (errada): Atualizações sem substituição são permitidas.

**D** (errada): O change set mostra a substituição, mas não contorna o conflito.

**Q26 · D**

Retorna a stack a um estado atualizável sem excluí-la.

**A** (errada): A detecção de drift apenas informa diferenças.

**B** (errada): A nova política não protege o recurso na exclusão da stack atual.

**C** (errada): A atualização não é aceita nesse estado.

**Q27 · C**

A extensão faz cache local; o AppConfig valida, libera gradualmente e reverte.

**A** (errada): Exige construir validação, rollout e atualização do cache.

**B** (errada): Não há rollout gradual com rollback, e busca a cada invocação.

**D** (errada): Exige um novo deploy.

**Q28 · A, E**

Em acesso entre contas, a key policy e a política IAM do chamador precisam permitir o uso da chave.

**B** (errada): É amplo e não é o que o envio exige.

**C** (errada): A política da fila não concede ações do KMS.

**D** (errada): O KMS não precisa assumir a role.

**Q29 · B**

O serviço Lambda precisa ser um principal confiável da role.

**A** (errada): PassRole é do principal que faz o deploy e produz outra mensagem.

**C** (errada): A confiança é definida na trust policy.

**D** (errada): Cancelamentos são consequência.

**Q30 · C**

A política em cache é reaplicada a outras chamadas com o mesmo token.

**A** (errada): O authorizer nem é executado quando há entrada em cache.

**B** (errada): Prolonga a negação para os demais métodos.

**D** (errada): A chave de cache do authorizer TOKEN é o valor do token.

**Q31 · D**

Isolamento e limpeza tornam os testes repetíveis em paralelo.

**A** (errada): Mascara a colisão de dados.

**B** (errada): Reduz o que o teste verifica.

**C** (errada): É arriscado e mantém as colisões.

**Q32 · B**

Apenas a chave pública sai da máquina.

**A** (errada): Nesse fluxo a AWS gera a chave privada.

**C** (errada): O KMS não exporta chaves privadas criadas nele.

**D** (errada): Envia a chave privada.

**Q33 · D**

Em filas Standard, a expiração considera o momento do envio original.

**A** (errada): Não altera a expiração das mensagens.

**B** (errada): Atrasaria a chegada à DLQ e consumiria mais retenção.

**C** (errada): Não influencia a retenção.

**Q34 · A**

Os padrões do EventBridge suportam comparação numérica e exclusão de valores.

**B** (errada): Cada regra entrega separadamente; o resultado seria um OU com duplicidade.

**C** (errada): O registro de schemas não filtra eventos.

**D** (errada): O input transformer altera o payload, não descarta eventos.

**Q35 · C**

O CodeDeploy só avança quando o hook informa o resultado.

**A** (errada): `cfn-signal` é do CloudFormation.

**B** (errada): O valor de retorno não informa o resultado ao CodeDeploy.

**D** (errada): `ValidateService` é de deploys EC2/on-premises.

**Q36 · B, C**

Dá tempo para a função repetir lotes limitados antes de a mensagem reaparecer, e mais recebimentos antes da DLQ toleram o *throttling*.

**A** (errada): As mensagens voltariam antes e acumulariam recebimentos.

**D** (errada): Aumentaria o reprocessamento de mensagens válidas.

**E** (errada): Destinations de função valem para invocação assíncrona, não para o polling do SQS.

**Q37 · D**

A autorização não pode depender de texto gerado pelo modelo.

**A** (errada): A conta existir não significa que o usuário pode acessá-la.

**B** (errada): Filtros de conteúdo não substituem autorização.

**C** (errada): Instruções no prompt podem ser contornadas.

**Q38 · C**

Como há um único caminho de escrita e as alterações são raras, o cache é corrigido no momento da mudança.

**A** (errada): Réplicas copiam o cache, não leem alterações do banco.

**B** (errada): Derruba a taxa de acerto de todos os produtos.

**D** (errada): Arrisca perder a atualização.

**Q39 · A**

Evita que o dado chegue ao serviço de logs.

**B** (errada): O dado continua gravado e visível a quem lê o log group.

**C** (errada): Age depois da gravação e destrói o diagnóstico.

**D** (errada): Os números continuam sendo gravados.

**Q40 · A**

Um GSI sem capacidade ou com partição quente aplica *back pressure* sobre as gravações da tabela base.

**B** (errada): LSIs só são criados junto com a tabela.

**C** (errada): O problema é de escrita, e o DAX não evita a propagação para o índice.

**D** (errada): A propagação para GSI é sempre assíncrona e não configurável.

**Q41 · D**

Combina criptografia, menor privilégio e retenção definida.

**A** (errada): Não restringe o acesso nem atende à remoção.

**B** (errada): Eventos de gerenciamento não substituem o log de conteúdo.

**C** (errada): O conteúdo continua acessível a outros leitores.

**Q42 · A**

Limita somente os ambientes acionados por essa fila.

**B** (errada): Limitaria também as invocações diretas.

**C** (errada): Não limita o número de ambientes.

**D** (errada): Não é um controle de concorrência.

**Q43 · D**

A escrita condicional é atômica; apenas um dos concorrentes consegue criar o item.

**A** (errada): Duas execuções podem ler "não existe" antes de qualquer uma gravar.

**B** (errada): Cada ambiente de execução tem sua própria memória.

**C** (errada): Não há exclusão mútua e logs não são um controle transacional.

**Q44 · A, B**

Em multipart com SSE-KMS, o chamador também precisa de `kms:Decrypt`.

**C** (errada): São compatíveis com as permissões corretas.

**D** (errada): O KMS não recebe o conteúdo das partes.

**E** (errada): Com SSE-KMS a criptografia é feita pelo S3.

**Q45 · B**

Integrações sem proxy permitem transformar o corpo com VTL antes de chamar o backend.

**A** (errada): Models validam; não transformam o payload.

**C** (errada): O authorizer decide acesso e não reescreve o corpo.

**D** (errada): Na integração proxy o corpo é repassado sem mapping template.

**Q46 · D**

Testa o contrato da resposta parcial de forma isolada.

**A** (errada): O identificador exigido é o `messageId`.

**B** (errada): Depende de recurso real e não é determinístico.

**C** (errada): Lançar exceção faz o lote inteiro falhar.

**Q47 · B**

O OAC precisa de permissão na key policy para ler objetos cifrados com a chave.

**A** (errada): A distribuição com OAC não usa uma role selecionável.

**C** (errada): O cabeçalho não concede permissão de descriptografia.

**D** (errada): Bucket policy não concede ações do KMS.

**Q48 · B**

A variável de política é resolvida para a identidade de cada usuário.

**A** (errada): O S3 não avalia JWT como condição de política.

**C** (errada): Não escala e viola o requisito de não criar role por pessoa.

**D** (errada): O controle no cliente pode ser contornado.

**Q49 · D**

Com stage variables, a permissão não é adicionada automaticamente aos qualificadores.

**A** (errada): A execution role não autoriza o API Gateway.

**B** (errada): Não afeta permissões.

**C** (errada): Elimina o recurso desejado e não resolve a permissão em si.

**Q50 · A**

`PutRecords` aceita sucesso parcial com HTTP 200; o chamador precisa tratar as entradas que falharam.

**B** (errada): A falha parcial não gera exceção da chamada, e reenviar tudo duplica os aceitos.

**C** (errada): O retry do SDK não repete uma resposta 200 com falhas parciais.

**D** (errada): Chamadas individuais também podem ser limitadas e aumentam o volume de requisições.

**Q51 · C**

A validade efetiva é limitada pela sessão que assinou a URL.

**A** (errada): URLs com SigV4 podem durar até 7 dias com credenciais adequadas.

**B** (errada): O que importa é a validade das credenciais, não a vida do ambiente.

**D** (errada): O timeout só limita a execução.

**Q52 · B**

`reports` cria relatórios de teste; `artifacts` define a saída do build.

**A** (errada): Artifacts não geram relatórios, e cache não é saída para o pipeline.

**C** (errada): Essa seção exporta variáveis.

**D** (errada): Cache apenas acelera builds.

**Q53 · C**

O conteúdo de `/tmp` sobrevive em ambientes quentes e se acumula.

**A** (errada): O limite é configurado por função, e o sintoma é de acúmulo.

**B** (errada): Cada ambiente tem seu `/tmp`, e a concorrência não resolve o acúmulo.

**D** (errada): Memória e armazenamento efêmero são ajustes independentes.

**Q54 · D**

Sem eles na chave, respostas diferentes compartilham a mesma entrada.

**A** (errada): Criptografia não altera a chave.

**B** (errada): Invalidaria o benefício do cache e requer controle de invalidação.

**C** (errada): A resposta errada continuaria possível.

**Q55 · A**

São até 5 lotes concorrentes por shard: 4 × 5 = 20, mantendo a ordem por chave.

**B** (errada): Considera o fator máximo de 10, não o configurado.

**C** (errada): Esse é o padrão, com fator igual a 1.

**D** (errada): O fator é por shard, não por stream.

**Q56 · B**

Mantém poucas chamadas e se recupera logo após a rotação.

**A** (errada): Acopla a rotação ao deploy.

**C** (errada): Contraria o requisito de evitar chamadas por invocação.

**D** (errada): A versão fixa deixa de ser válida no banco.

**Q57 · A**

O gatilho permite personalizar os claims antes da emissão.

**B** (errada): O cliente poderia falsificar o valor.

**C** (errada): Um token assinado não pode ser alterado depois.

**D** (errada): O usuário poderia alterar o atributo.

**Q58 · B**

O workflow obtém credenciais temporárias e a condição limita quem pode assumir a role.

**A** (errada): Continua sendo uma credencial de longa duração.

**C** (errada): Ainda usa chave de longa duração e precisaria de credencial para buscá-la.

**D** (errada): Quem pode assumir a role é definido na trust policy.

**Q59 · C**

Standard suporta longa duração e histórico por execução; `Catch` implementa o padrão saga.

**A** (errada): Exige escrever a coordenação e o rastreamento.

**B** (errada): Express dura no máximo 5 minutos, e `Retry` não executa compensação.

**D** (errada): O limite de 15 minutos é menor que a duração do fluxo.

**Q60 · A**

Com role chaining, pedir mais de 1 hora faz a chamada falhar.

**B** (errada): O encadeamento é permitido, apenas com limite de duração.

**C** (errada): Não há esse limite, e boundary não define duração.

**D** (errada): Não existe essa regra de 15 minutos.

**Q61 · A**

0,5 GB × 8 s = 4 GB-s; 1 GB × 3,5 s = 3,5 GB-s.

**B** (errada): Inverte o resultado.

**C** (errada): Ignora a redução do tempo.

**D** (errada): Considera apenas a redução de tempo.

**Q62 · A**

O agente do ECS busca o segredo com a execution role antes de iniciar o contêiner.

**B** (errada): `environment` entregaria o texto do ARN, sem resolver o segredo.

**C** (errada): Grava o valor no processo de build e não acompanha a rotação.

**D** (errada): A injeção na inicialização usa a execution role.

**Q63 · B**

O token é temporário e deve ser obtido a cada build com a role.

**A** (errada): Continua armazenando token no código.

**C** (errada): Modo privilegiado é para Docker.

**D** (errada): Expõe os pacotes e não elimina a autenticação.

**Q64 · C**

Binários precisam ser compilados para o Linux e a arquitetura do runtime.

**A** (errada): Binários do macOS não funcionam no Linux.

**B** (errada): O binário continua incompatível.

**D** (errada): O erro não é de recursos.

**Q65 · A**

Quem invoca é o serviço S3; a permissão fica na política de recurso da função.

**B** (errada): Isso não autoriza o S3 a invocar a função.

**C** (errada): A execution role define o que a função pode fazer, não quem pode invocá-la.

**D** (errada): O S3 não assume a execution role para invocar.
