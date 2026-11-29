# Gabarito Simulado 3 (abra só no final)

**Q1 · D**

`Retry` com backoff é nativo no Step Functions.

**Q2 · C**

Express: alto volume, curta duração, *at-least-once*.

**Q3 · C**

EventBridge `cron`.

**Q4 · A**

EventBridge Pipes liga origem → enriquecimento → destino.

**Q5 · D**

S3 → SQS → Lambda dá durabilidade e controle de taxa.

**Q6 · C**

Acima de 5 GB o *multipart* é obrigatório.

**Q7 · A**

Byte-range fetch.

**Q8 · A**

Parquet + partições reduzem dados varridos.

**Q9 · C**

OpenSearch para busca full-text.

**Q10 · C**

Redis/Valkey: estruturas ricas, persistência, replicação.

**Q11 · D**

*Write-through*.

**Q12 · B**

*Filter criteria* no event source mapping.

**Q13 · A, C**

Bisect + destino de falha/limites de retry.

**Q14 · A**

Imagem de contêiner (até 10 GB).

**Q15 · B**

`/tmp` configurável até 10 GB.

**Q16 · B**

Inicializar fora do handler.

**Q17 · C**

Modo `adaptive`.

**Q18 · B**

Paginação.

**Q19 · A, E**

Proxy: formato de resposta e CORS na função.

**Q20 · D**

`ConverseStream`.

**Q21 · D**

Identidades não autenticadas do Identity Pool.

**Q22 · D**

Federação SAML/Identity Center.

**Q23 · A**

`aws sso login`.

**Q24 · C**

Relógio dessincronizado.

**Q25 · B**

Variáveis de ambiente vêm antes do perfil.

**Q26 · D**

`iam:PassRole`.

**Q27 · B**

Trust policy precisa do principal do serviço.

**Q28 · D**

Contexto de criptografia deve ser idêntico.

**Q29 · A**

Chaves *multi-Region*.

**Q30 · D**

SSE-C.

**Q31 · B**

CMK permite política própria e auditoria via CloudTrail.

**Q32 · A**

Restrição por caminho do parâmetro.

**Q33 · B**

Quatro etapas da função de rotação.

**Q34 · C**

AWS WAF.

**Q35 · B, E**

Guardrails para PII; logs criptografados e restritos.

**Q36 · D**

Entradas/saídas não treinam os modelos base.

**Q37 · C**

AgentCore Identity.

**Q38 · C**

CodeConnections.

**Q39 · B**

Cache do CodeBuild.

**Q40 · A**

`BeforeAllowTraffic`.

**Q41 · A**

ApplicationStop → BeforeInstall → AfterInstall → ApplicationStart → ValidateService.

**Q42 · B**

`Conditions`.

**Q43 · B**

`CreationPolicy` + `cfn-signal`.

**Q44 · A**

`AWS::Serverless-2016-10-31`.

**Q45 · C**

L2 = abstração de alto nível.

**Q46 · D**

Versões imutáveis; alias aponta para versão.

**Q47 · D**

Canary release no stage.

**Q48 · B**

100% mínimo, 200% máximo.

**Q49 · D**

`kubectl rollout undo`.

**Q50 · A**

Tag immutability.

**Q51 · B, D**

Stages e stage variables.

**Q52 · D**

`stats count(*) ... sort desc | limit 5`.

**Q53 · A**

Service map mostra o serviço com falhas.

**Q54 · A**

S3 object-level exige *data events*.

**Q55 · A**

504 do ALB = backend lento / idle timeout.

**Q56 · C, E**

Hot partition: alta cardinalidade e *write sharding*.

**Q57 · B**

arm64 (Graviton) tem preço menor por GB-segundo; o desempenho deve ser confirmado com medições.

**Q58 · D**

Alarme na DLQ.

**Q59 · A**

DLQ na assinatura SNS.

**Q60 · B**

`INSUFFICIENT_DATA`.

**Q61 · B**

Service Quotas + alarmes de uso.

**Q62 · B, C**

O cache nas edge locations aproxima as respostas dos usuários, e a compressão reduz os bytes transferidos.

**Q63 · C**

Anomaly detection.

**Q64 · C**

Health check falha → tarefa substituída.

**Q65 · C**

Higienizar o contexto e validar antes de aplicar.
