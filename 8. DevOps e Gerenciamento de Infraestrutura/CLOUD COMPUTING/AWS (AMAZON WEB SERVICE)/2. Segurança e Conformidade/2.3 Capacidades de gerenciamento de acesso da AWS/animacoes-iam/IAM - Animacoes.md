---
tags: [aws, iam, seguranca, animacao]
---

# 🎬 IAM em movimento

As duas cenas abaixo se repetem sozinhas, cada passo por 7 segundos. As bolinhas embaixo mostram em qual passo você está. Para pausar, voltar, usar o simulador e fazer o teste, abra a [animação completa](<IAM - Animacao completa.html>) no navegador.

## 1. Roles e STS: o crachá de visitante

Antes de olhar, guarde as duas perguntas: **quem pode vestir** o crachá (trust policy) e **o que ele abre** (permission policy).

![[iam-roles-sts.svg]]

> 💡 Sem olhar: quem imprime o crachá com validade?

## 2. Quem ganha a briga

A portaria pergunta sempre na mesma ordem: **tem Deny?** → **cabe no teto?** → **alguém permite?**

![[iam-quem-ganha.svg]]

> 💡 Sem olhar: um Allow de administrador vence um Deny explícito?

## Respostas

- O **STS**, quando alguém chama `sts:AssumeRole` (ou quando um serviço assume a role por você).
- **Não.** O Deny explícito encerra a conversa.
