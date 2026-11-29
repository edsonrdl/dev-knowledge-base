# Gabarito Simulado 1 (abra só no final)

**Q1 · D**

`ReportBatchItemFailures` devolve só as mensagens com falha; as demais são apagadas.

**Q2 · D**

SQS absorve picos e desacopla com pouca mudança. SNS é push, não guarda para polling.

**Q3 · A**

Retry com backoff exponencial + jitter.

**Q4 · C**

O timeout de integração padrão é 29 s. REST APIs regionais e privadas permitem pedir aumento, mas para um processamento de cerca de 45 s o padrão assíncrono (202 + consulta de status) é o mais adequado.

**Q5 · B**

Chave de baixa cardinalidade cria *hot shard*.

**Q6 · B**

9 KB → 3 blocos de 4 KB; eventual = ½ RCU por bloco → 3×100÷2 = 150.

**Q7 · D**

2,5 KB arredonda para 3 WCU × 50 = 150.

**Q8 · C**

GSI + `Query`. LSI só na criação da tabela.

**Q9 · D**

Bloqueio otimista com versão e `ConditionExpression`.

**Q10 · A, B**

NAT para API pública; endpoint *gateway* do DynamoDB é gratuito e privado.

**Q11 · A**

SnapStart reduz *cold start* sem concorrência provisionada contínua.

**Q12 · C**

Destination de falha inclui contexto; DLQ só o evento.

**Q13 · B**

*Filter policy* na assinatura.

**Q14 · C**

Regras com *event patterns* distintos.

**Q15 · B**

Standard + `.waitForTaskToken` (até 1 ano). Express dura no máximo 5 min.

**Q16 · C**

FIFO com `MessageGroupId` por cliente = ordem por cliente + paralelismo.

**Q17 · B**

TTL limita a defasagem.

**Q18 · D**

Standard-IA (≥30 d) mantém milissegundos; Deep Archive não.

**Q19 · B, C**

KDS permite replay e múltiplos consumidores; ajustar retenção.

**Q20 · B**

`Converse` padroniza o formato entre modelos.

**Q21 · D**

Identity Pool troca token por credenciais AWS temporárias.

**Q22 · C**

*Cognito authorizer* valida o JWT sem código.

**Q23 · A, D**

Acesso cross-account exige permissão nos dois lados.

**Q24 · B**

Envelope encryption; `Encrypt` aceita só 4 KB.

**Q25 · D**

Secrets Manager faz rotação nativa.

**Q26 · A**

Também precisa de `kms:Decrypt` na CMK.

**Q27 · A**

Presigned URL com expiração.

**Q28 · B**

`Deny` com `aws:SecureTransport = false`.

**Q29 · C**

Deny explícito sempre vence.

**Q30 · D**

`ExternalId` previne *confused deputy*.

**Q31 · B**

Certificados para CloudFront ficam em us-east-1.

**Q32 · A**

Segredos em Secrets Manager, com cache na inicialização.

**Q33 · D, E**

Prompt attack filter e denied topics.

**Q34 · D**

Human-in-the-loop + permissão mínima por ferramenta.

**Q35 · B**

Instance profile/role.

**Q36 · A**

Client-side: o serviço nunca vê o texto claro.

**Q37 · A**

Rotação automática aceita período customizado (padrão 365 d).

**Q38 · C**

AppConfig: estratégias graduais e rollback por alarme.

**Q39 · D**

Mudanças só valem após novo *deployment* no stage.

**Q40 · B**

`generate-event` + `local invoke`.

**Q41 · D**

Linear a cada 3 min; Canary faz 2 passos.

**Q42 · B**

`ValidateService` roda após `ApplicationStart`.

**Q43 · D**

Push de imagem na `post_build`.

**Q44 · A**

Aprovação manual + SNS.

**Q45 · A**

Stack em `ROLLBACK_COMPLETE` só pode ser excluída e recriada.

**Q46 · C**

Change set mostra a prévia.

**Q47 · A**

`AutoPublishAlias` + `DeploymentPreference`.

**Q48 · A**

Task role (app) vs execution role (ECR/logs).

**Q49 · D**

Lifecycle policy do ECR.

**Q50 · B**

Immutable usa novo ASG; rollback encerra o novo grupo.

**Q51 · A, C**

Pacotes grandes e reuso do Docker. Container não elimina cold start nem muda o limite de 15 min.

**Q52 · C**

`pct(@duration, 95)` nos eventos `REPORT`.

**Q53 · C**

Annotations são indexadas e filtráveis.

**Q54 · D**

EMF extrai métricas dos logs.

**Q55 · A**

*Reserved concurrency* garante capacidade (e também limita).

**Q56 · B**

Power Tuning.

**Q57 · C**

*Long polling* reduz respostas vazias e custo.

**Q58 · C**

DAX é compatível com a API do DynamoDB.

**Q59 · B**

Cache key mínima aumenta o *hit ratio*.

**Q60 · C**

429 = throttling.

**Q61 · A**

Readiness controla quando recebe tráfego.

**Q62 · A, E**

Paralelismo e função mais rápida reduzem o `IteratorAge`.

**Q63 · A**

CloudTrail registra quem chamou qual API.

**Q64 · D**

RDS Proxy faz *pooling* de conexões.

**Q65 · C**

JSON estruturado facilita consultas no Logs Insights.
