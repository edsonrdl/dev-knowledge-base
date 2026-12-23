# 📚 Guia de Estudos: Animações e Interações
#tag #design #ui #animacoes #interacoes

> [!info] Visão Geral
> Uma animação boa responde a uma ação da pessoa (rolar, passar o mouse, clicar) e ajuda a entender ou a desejar o que está na tela. Este guia reúne 22 efeitos usados em sites, agrupados pelo que os dispara, com o que cada um faz e quando usar.
>
> **Ver funcionando:** abra o arquivo [galeria-de-animacoes.html](exemplos/galeria-de-animacoes.html) no navegador. Todos os 22 efeitos têm um exemplo ao vivo, com o mesmo número deste índice. As explicações em linguagem simples estão em [[Animações e Interações — Como funciona cada efeito]].

---

## 1 Domínio: Rolagem (scroll)

### 1.1 O produto reage à rolagem
- **1.1.1. Contar uma história rolando**
  - [ ] 1.1.1.1. Vista explodida (exploded view) — o produto se desmonta quando você rola
  - [ ] 1.1.1.2. Scroll que enche (liquid fill scroll) — a página enche como um copo
  - [ ] 1.1.1.3. Revelar ao rolar (scroll reveal) — os blocos aparecem quando entram na tela
  - [ ] 1.1.1.4. Paralaxe em camadas (layered parallax) — fundo e frente andam em velocidades diferentes
  - [ ] 1.1.1.5. Rolagem horizontal (horizontal scroll) — rolar para baixo faz a fila andar para o lado

---

## 2 Domínio: Mouse e toque

### 2.1 Luz, distorção e rastro
- **2.1.1. O ponteiro como pincel**
  - [ ] 2.1.1.1. Modo lanterna (flashlight cursor) — o site fica escuro e o mouse vira a luz
  - [ ] 2.1.1.2. Distorção líquida (liquid distortion) — a foto ondula onde o mouse passa
  - [ ] 2.1.1.3. Rastro de fotos (image trail) — o mouse vai soltando fotos
  - [ ] 2.1.1.4. Retrato de partículas (particle portrait) — pontinhos formam uma figura e fogem do mouse

### 2.2 Objetos que respondem
- **2.2.1. Botões e cartões**
  - [ ] 2.2.1.1. Botão venom (venom button) — uma gosma sai do botão e segue o mouse
  - [ ] 2.2.1.2. Botão magnético (magnetic button) — o botão é atraído pelo ponteiro
  - [ ] 2.2.1.3. Cartão inclinado (3D tilt) — o cartão inclina como se fosse um objeto
  - [ ] 2.2.1.4. Paralaxe 3D (3D parallax) — a foto plana ganha profundidade

---

## 3 Domínio: Clique e arraste

### 3.1 A pessoa comanda a mudança
- **3.1.1. Comparar e trocar de tela**
  - [ ] 3.1.1.1. Antes e depois (before/after hero) — arrasta a linha e o desenho vira foto
  - [ ] 3.1.1.2. Vidro estilhaçado (glass shatter) — a página quebra e aparece outra atrás
  - [ ] 3.1.1.3. Voar para a sacola (fly to cart) — o item viaja até o carrinho

---

## 4 Domínio: Automáticas (sem ação da pessoa)

### 4.1 Texto e ambiente
- **4.1.1. Movimento contínuo ou de entrada**
  - [ ] 4.1.1.1. Faixa infinita (marquee) — texto ou marcas passando sem parar
  - [ ] 4.1.1.2. Máquina de escrever (typewriter) — o título é digitado letra por letra
  - [ ] 4.1.1.3. Letras em cascata (split text) — as letras sobem uma depois da outra
  - [ ] 4.1.1.4. Brilho metálico (shimmer) — um reflexo atravessa o texto ou a embalagem
  - [ ] 4.1.1.5. Forma que se transforma (blob morphing) — uma mancha orgânica muda de formato
  - [ ] 4.1.1.6. Número que conta (count up) — o valor sobe de zero até o final

---

## Cuidados que valem para todas

- **Celular não tem mouse.** Todo efeito de ponteiro precisa de uma versão para o toque, ou de nada no lugar. O conteúdo nunca pode depender do efeito para aparecer.
- **Respeite quem desliga movimento.** A configuração `prefers-reduced-motion` do sistema avisa que a pessoa prefere menos animação; o site deve obedecer.
- **Poucas por página.** Uma animação forte no topo e uma ou duas discretas no resto. Muitas ao mesmo tempo competem com o produto e deixam o celular lento.

---

> **Links Relacionados:**
> [[4. Design e Experiência do Usuário/Princípios de Design/Estilos Visuais de Design/0 Estilos Visuais de Design (Glossário )|Estilos Visuais de Design]]
> [[4. Design e Experiência do Usuário/Princípios de Design/Fundos e Texturas/0 Fundos e Texturas (Glossário )|Fundos e Texturas]]
