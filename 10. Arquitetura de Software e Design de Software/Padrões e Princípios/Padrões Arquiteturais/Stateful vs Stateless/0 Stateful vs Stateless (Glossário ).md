# 📚 Guia de Estudos: Stateful vs Stateless
#arquitetura #stateless #stateful #escalabilidade #padroes-arquiteturais

> [!info] Visão Geral
> Um serviço é **stateless** quando cada requisição carrega tudo o que ele precisa para respondê-la, sem guardar memória das anteriores; é **stateful** quando mantém estado entre as requisições. Essa escolha afeta escalabilidade, balanceamento de carga, resiliência e operação. Este guia cobre os conceitos, como funcionam serviços stateless e stateful, como externalizar e gerenciar o estado (sessão, Redis, Kubernetes, idempotência) e os critérios de decisão.

---

## 1 Domínio: Fundamentos

### 1.1 Conceitos Básicos
- **1.1.1. O que é estado**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/Stateful vs Stateless/1. Fundamentos/1.1 Conceitos Básicos/1.1.1. O que é estado/1.1.1.1. O que é estado — sessão, contexto e onde ele vive|1.1.1.1. O que é estado — sessão, contexto e onde ele vive]]
- **1.1.2. Stateless vs Stateful**
  - [ ] 1.1.2.1. Stateless vs Stateful — a diferença e o modelo mental

---

## 2 Domínio: Serviços Stateless

### 2.1 Como Funcionam
- **2.1.1. Requisição autocontida**
  - [ ] 2.1.1.1. Stateless na prática — requisição autocontida e estado externalizado
- **2.1.2. Autenticação Stateless**
  - [ ] 2.1.2.1. Autenticação stateless — tokens (JWT) vs sessão no servidor

### 2.2 Vantagens
- **2.2.1. Escalabilidade e Resiliência**
  - [ ] 2.2.1.1. Escalabilidade horizontal, balanceamento e tolerância a falhas

---

## 3 Domínio: Serviços Stateful

### 3.1 Como Funcionam
- **3.1.1. Sessão no Servidor**
  - [ ] 3.1.1.1. Sessão no servidor, afinidade (sticky sessions) e seus riscos
- **3.1.2. Sistemas Stateful por Natureza**
  - [ ] 3.1.2.1. Bancos, filas e caches — replicação e particionamento do estado

### 3.2 Quando São Necessários
- **3.2.1. Conexões de Longa Duração**
  - [ ] 3.2.1.1. Conexões de longa duração — WebSockets, streaming e jogos online

---

## 4 Domínio: Gerenciando o Estado

### 4.1 Externalizar o Estado
- **4.1.1. Sessão Distribuída**
  - [ ] 4.1.1.1. Sessão distribuída com Redis e cache externo
- **4.1.2. Estado no Cliente**
  - [ ] 4.1.2.1. Estado no cliente — cookies, tokens e armazenamento local

### 4.2 Estado em Orquestração e Resiliência
- **4.2.1. Kubernetes**
  - [ ] 4.2.1.1. Kubernetes — Deployment vs StatefulSet e volumes persistentes
- **4.2.2. Idempotência e Retentativas**
  - [ ] 4.2.2.1. Idempotência e retentativas em serviços stateless

---

## 5 Domínio: Decisão e Trade-offs

### 5.1 Escolher e Evitar Armadilhas
- **5.1.1. Critérios de Decisão**
  - [ ] 5.1.1.1. Comparativo e critérios para escolher entre stateless e stateful
- **5.1.2. Armadilhas**
  - [ ] 5.1.2.1. Armadilhas — estado escondido em memória, cache local e arquivos temporários

### 5.2 Relação com Outras Arquiteturas
- **5.2.1. Stateless e Arquiteturas Modernas**
  - [ ] 5.2.1.1. Stateless, 12-Factor, microsserviços e serverless

---

> **Links Relacionados:**
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/Microservices/0 Microservices (Glossário )|Microservices]]
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/Hexagonal/0 Hexagonal (Glossário )|Arquitetura Hexagonal]]
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/0 MVC (Glossário )|MVC]]
