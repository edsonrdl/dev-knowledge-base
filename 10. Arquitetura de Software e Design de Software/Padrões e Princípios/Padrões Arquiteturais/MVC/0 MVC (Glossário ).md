# 📚 Guia de Estudos: MVC (Model-View-Controller)
#arquitetura #mvc #padroes-arquiteturais #design

> [!info] Visão Geral
> O MVC (Model-View-Controller) é um padrão de apresentação que separa uma aplicação em três papéis: o Model (estado e regras), a View (como a informação aparece) e o Controller (como a entrada do usuário vira ação). Nasceu no Smalltalk, nos anos 1970, e hoje aparece em frameworks web como Spring MVC e ASP.NET Core MVC. Este guia cobre a origem, a anatomia, o MVC na web e em APIs, as variações (MVP, MVVM, Flux), os trade-offs e a relação com Hexagonal, Clean e DDD.

---

## 1 Domínio: Fundamentos e Contexto Histórico

### 1.1 Origem e Motivação
- **1.1.1. Origem do MVC**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/1. Fundamentos e Contexto Histórico/1.1 Origem e Motivação/1.1.1. Origem do MVC/1.1.1.1. Origem do MVC — Smalltalk, Trygve Reenskaug e a separação de responsabilidades|1.1.1.1. Origem do MVC — Smalltalk, Trygve Reenskaug e a separação de responsabilidades]]

### 1.2 Os Três Papéis
- **1.2.1. Model, View e Controller**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/1. Fundamentos e Contexto Histórico/1.2 Os Três Papéis/1.2.1. Model, View e Controller/1.2.1.1. Model, View e Controller — papéis e responsabilidades|1.2.1.1. Model, View e Controller — papéis e responsabilidades]]

---

## 2 Domínio: Anatomia e Fluxo do MVC

### 2.1 Os Componentes
- **2.1.1. Model**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/2. Anatomia e Fluxo do MVC/2.1 Os Componentes/2.1.1. Model/2.1.1.1. Model — estado, regras de negócio e notificação|2.1.1.1. Model — estado, regras de negócio e notificação]]
- **2.1.2. View**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/2. Anatomia e Fluxo do MVC/2.1 Os Componentes/2.1.2. View/2.1.2.1. View — apresentação sem lógica de negócio|2.1.2.1. View — apresentação sem lógica de negócio]]
- **2.1.3. Controller**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/2. Anatomia e Fluxo do MVC/2.1 Os Componentes/2.1.3. Controller/2.1.3.1. Controller — entrada do usuário e coordenação|2.1.3.1. Controller — entrada do usuário e coordenação]]

### 2.2 O Fluxo de Interação
- **2.2.1. Ciclo de uma Interação**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/2. Anatomia e Fluxo do MVC/2.2 O Fluxo de Interação/2.2.1. Ciclo de uma Interação/2.2.1.1. O fluxo completo de uma interação no MVC|2.2.1.1. O fluxo completo de uma interação no MVC]]

---

## 3 Domínio: MVC na Web e em Frameworks

### 3.1 MVC no Servidor
- **3.1.1. Spring MVC**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/3. MVC na Web e em Frameworks/3.1 MVC no Servidor/3.1.1. Spring MVC/3.1.1.1. Spring MVC — DispatcherServlet, Controller, Model e View|3.1.1.1. Spring MVC — DispatcherServlet, Controller, Model e View]]
- **3.1.2. ASP.NET Core MVC**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/3. MVC na Web e em Frameworks/3.1 MVC no Servidor/3.1.2. ASP.NET Core MVC/3.1.2.1. ASP.NET Core MVC — controllers, views Razor e model binding|3.1.2.1. ASP.NET Core MVC — controllers, views Razor e model binding]]

### 3.2 MVC em APIs e Camadas
- **3.2.1. MVC e APIs REST**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/3. MVC na Web e em Frameworks/3.2 MVC em APIs e Camadas/3.2.1. MVC e APIs REST/3.2.1.1. MVC em APIs REST — a View como representação JSON|3.2.1.1. MVC em APIs REST — a View como representação JSON]]
- **3.2.2. Controller, Service e Repository**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/3. MVC na Web e em Frameworks/3.2 MVC em APIs e Camadas/3.2.2. Controller, Service e Repository/3.2.2.1. Controller, Service e Repository — o MVC em camadas e o modelo anêmico|3.2.2.1. Controller, Service e Repository — o MVC em camadas e o modelo anêmico]]

---

## 4 Domínio: Variações e Evolução

### 4.1 Derivados do MVC
- **4.1.1. MVP**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/4. Variações e Evolução/4.1 Derivados do MVC/4.1.1. MVP/4.1.1.1. MVP — o Presenter e a View passiva|4.1.1.1. MVP — o Presenter e a View passiva]]
- **4.1.2. MVVM**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/4. Variações e Evolução/4.1 Derivados do MVC/4.1.2. MVVM/4.1.2.1. MVVM — ViewModel e data binding|4.1.2.1. MVVM — ViewModel e data binding]]
- **4.1.3. MVC no Front-End**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/4. Variações e Evolução/4.1 Derivados do MVC/4.1.3. MVC no Front-End/4.1.3.1. MVC no front-end e o fluxo unidirecional (Flux e Redux)|4.1.3.1. MVC no front-end e o fluxo unidirecional (Flux e Redux)]]

---

## 5 Domínio: Trade-offs e Relação com Outras Arquiteturas

### 5.1 Vantagens e Custos
- **5.1.1. Ganhos**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/5. Trade-offs e Relação com Outras Arquiteturas/5.1 Vantagens e Custos/5.1.1. Ganhos/5.1.1.1. Separação de responsabilidades, testabilidade e trabalho em paralelo|5.1.1.1. Separação de responsabilidades, testabilidade e trabalho em paralelo]]
- **5.1.2. Custos**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/5. Trade-offs e Relação com Outras Arquiteturas/5.1 Vantagens e Custos/5.1.2. Custos/5.1.2.1. Controller gordo, acoplamento entre View e Model e armadilhas comuns|5.1.2.1. Controller gordo, acoplamento entre View e Model e armadilhas comuns]]

### 5.2 Relação com Outras Arquiteturas
- **5.2.1. MVC vs Hexagonal, Clean e DDD**
  - [x] [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/MVC/5. Trade-offs e Relação com Outras Arquiteturas/5.2 Relação com Outras Arquiteturas/5.2.1. MVC vs Hexagonal, Clean e DDD/5.2.1.1. MVC vs Hexagonal e Clean — padrão de apresentação e arquitetura de sistema|5.2.1.1. MVC vs Hexagonal e Clean — padrão de apresentação e arquitetura de sistema]]

---

> **Links Relacionados:**
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/Hexagonal/0 Hexagonal (Glossário )|Arquitetura Hexagonal]]
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Padrões Arquiteturais/Clean architecture/0 Clean Architecture (Glossário )|Clean Architecture]]
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Domain Driven Design DDD/0 Domain Driven Design DDD (Glossário )|Domain-Driven Design (DDD)]]
> [[10. Arquitetura de Software e Design de Software/Padrões e Princípios/Princípios SOLID/0 Princípios SOLID (Glossário )|Princípios SOLID]]
