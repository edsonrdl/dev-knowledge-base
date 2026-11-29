# Gabarito Simulado 2 (abra só no final)

**Q1 · D**

Lambda tem limite de 15 min; Fargate roda contêiner longo sem servidores.

**Q2 · D**

*Destination* on-success suporta EventBridge.

**Q3 · B**

Reserved = 0 bloqueia a função (throttle total).

**Q4 · B**

Layer compartilha dependências.

**Q5 · C**

`DelaySeconds` (até 15 min) atrasa a visibilidade.

**Q6 · C**

`maxReceiveCount` fica na *redrive policy* da fila de origem.

**Q7 · C**

Extended Client usa S3 para payloads acima do limite (1 MiB).

**Q8 · B**

Fan-out SNS → SQS.

**Q9 · C**

LSI só na criação; GSI resolve.

**Q10 · D**

Transações ACID.

**Q11 · A**

TTL não consome WCU.

**Q12 · A**

Streams + Lambda.

**Q13 · A**

5 KB → 2 blocos de 4 KB × 40 = 80.

**Q14 · C**

3 WCU × 2 (transacional) × 20 = 120.

**Q15 · A**

Reenviar apenas `UnprocessedItems` com backoff.

**Q16 · B**

Stage variables.

**Q17 · D**

*Request validation* devolve 400 sem invocar.

**Q18 · A**

Cache integrado é de REST API.

**Q19 · C**

*Enhanced fan-out* dá 2 MB/s por consumidor/shard.

**Q20 · B, C**

Idempotência: escrita condicional ou FIFO com deduplicação.

**Q21 · A**

User Pool = diretório + JWT.

**Q22 · B**

Cache do authorizer.

**Q23 · D**

*Permissions boundary* define o teto.

**Q24 · C**

`aws:MultiFactorAuthPresent`.

**Q25 · A**

Cross-account com KMS exige *key policy* e IAM.

**Q26 · C**

Estado inválido da chave.

**Q27 · B**

Réplicas de segredos multi-região.

**Q28 · A**

Cache/extension.

**Q29 · B**

*Signed cookies* para vários arquivos.

**Q30 · D**

Presigned PUT/POST.

**Q31 · B, E**

IMDSv2 + roles em vez de chaves.

**Q32 · C**

ACM renova automaticamente.

**Q33 · C**

Private CA.

**Q34 · D**

Data protection policy.

**Q35 · B**

ARN do modelo no `Resource`.

**Q36 · D, E**

Endpoint privado + permissão restrita.

**Q37 · A**

Isolamento de sessão.

**Q38 · A**

`env.secrets-manager`.

**Q39 · B**

CodeArtifact com upstream.

**Q40 · C**

Alarme no *deployment group* + rollback automático.

**Q41 · C, E**

Blue/green com CodeDeploy e *test listener*. In-place não existe para ECS.

**Q42 · D**

`DeletionPolicy: Snapshot`.

**Q43 · C**

Export + `!ImportValue`.

**Q44 · A**

StackSets.

**Q45 · B**

`cdk synth`.

**Q46 · B**

`sam sync --watch`.

**Q47 · B**

Amplify branches.

**Q48 · C**

Alias ponderado.

**Q49 · B**

Blue/green com troca de CNAME.

**Q50 · D**

Multi-stage build.

**Q51 · C, D**

MOCK e mocks de SDK.

**Q52 · D**

Metric filter → métrica → alarme.

**Q53 · B**

Composite alarm.

**Q54 · D**

Sampling rules.

**Q55 · C**

Daemon escuta em UDP 2000.

**Q56 · D**

`StorageResolution=1`.

**Q57 · A**

50 × 2 = 100.

**Q58 · D**

Visibility timeout > processamento.

**Q59 · C**

Liveness reinicia; readiness só tira do tráfego.

**Q60 · D**

Timeout padrão de 3 s.

**Q61 · A**

Handler/módulo/dependências.

**Q62 · A**

Corrigir a execution role.

**Q63 · A**

`IntegrationLatency` aponta para o backend.

**Q64 · A, C**

DAX e leituras eventuais reduzem custo.

**Q65 · D**

Arquivos versionados evitam invalidações.
