---
tags: [aws, iam, seguranca, animacao]
---

# 🎬 IAM em movimento

Cada animação se repete sozinha, um passo a cada 7 segundos. As bolinhas embaixo mostram em qual passo você está. Veja na ordem: primeiro as palavras, depois as peças. Para pausar, voltar, usar o simulador e fazer o teste, abra a [animação completa](<IAM - Animacao completa.html>) no navegador.

## 1. As palavras de um pedido

Toda dúvida de IAM cabe em uma frase: **quem** (Principal) quer fazer **o quê** (Action), **em qual coisa** (Resource), **em que situação** (Condition).

![[iam-definicoes.svg]]

A mesma frase escrita como policy de identidade (o Principal não aparece, porque é quem tem a policy anexada):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::fotos/foto.jpg",
      "Condition": { "Bool": { "aws:MultiFactorAuthPresent": "true" } }
    }
  ]
}
```

> 💡 Sem olhar: qual é a diferença entre Resource e ARN?

## 2. Tipos de policy

Separe em dois montes: as que **dão** permissão e as que só **limitam**.

![[iam-tipos-de-policy.svg]]

> 💡 Sem olhar: uma SCP com Allow em tudo já deixa alguém ler um bucket?

## 3. O bucket não é o arquivo

![[iam-bucket-arquivo.svg]]

> 💡 Sem olhar: qual ARN o `s3:ListBucket` usa?

## 4. Roles e STS: o crachá de visitante

Antes de olhar, guarde as duas perguntas: **quem pode vestir** o crachá (trust policy) e **o que ele abre** (permission policy).

![[iam-roles-sts.svg]]

> 💡 Sem olhar: quem imprime o crachá com validade?

## 5. Quem ganha a briga

A portaria pergunta sempre na mesma ordem: **tem Deny?** → **cabe no teto?** → **alguém permite?**

![[iam-quem-ganha.svg]]

> 💡 Sem olhar: um Allow de administrador vence um Deny explícito?

## 6. Roles de serviço

É a mesma ideia do crachá, mas quem veste é um **serviço da AWS**. Você só **entrega** o crachá (PassRole).

![[iam-roles-de-servico.svg]]

> 💡 Sem olhar: no ECS, qual role o seu código usa?

## 7. Lambda: quem pode chamar x o que ela pode fazer

![[iam-lambda-entrada-saida.svg]]

> 💡 Sem olhar: o S3 não consegue disparar a função. Onde está faltando a permissão?

## Respostas

1. **Resource** é o campo da policy que diz o alvo; **ARN** é o formato do endereço escrito nele.
2. **Não.** A SCP só limita; ainda falta um Allow de identidade ou de recurso.
3. O ARN do **bucket**, sem `/*`.
4. O **STS**, quando alguém chama `sts:AssumeRole` (ou quando um serviço assume a role por você).
5. **Não.** O Deny explícito encerra a conversa.
6. A **task role**. A task execution role é de quem prepara a tarefa.
7. Na **policy baseada em recurso da função**, não na execution role.
