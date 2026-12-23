# Animações e Interações — Como funciona cada efeito
#tag #design #ui #animacoes

Pense numa vitrine de loja. A vitrine parada mostra o produto; a vitrine com uma luz que se move ou um pedestal que gira faz a pessoa parar na calçada. A animação no site faz esse papel. A diferença é que no site ela também pode atrapalhar: se demora a carregar, a pessoa vai embora antes de ver o produto.

Os números abaixo são os mesmos do [[0 Animações e Interações (Glossário )|índice]] e da [galeria](exemplos/galeria-de-animacoes.html). "Canvas" é a área de desenho do navegador, onde o JavaScript pinta ponto a ponto.

## Rolagem

**1.1.1.1 Vista explodida.** O produto é separado em peças (tampa, válvula, frasco), cada uma numa camada. A posição da rolagem vira um número de 0 a 1, e esse número diz o quanto cada peça se afasta. Serve para mostrar do que algo é feito, como as notas de um perfume.

**1.1.1.2 Scroll que enche.** O mesmo número da rolagem vira a altura de um líquido desenhado na tela. Funciona como barra de progresso bonita: a pessoa sabe quanto falta.

**1.1.1.3 Revelar ao rolar.** O navegador avisa (pelo `IntersectionObserver`, um vigia que diz quando um elemento entrou na tela) e o bloco sobe e aparece. É o efeito mais barato e o mais seguro.

**1.1.1.4 Paralaxe em camadas.** Como na janela do ônibus, o que está longe passa devagar e o que está perto passa rápido. Cada camada recebe uma velocidade diferente.

**1.1.1.5 Rolagem horizontal.** A seção fica presa na tela enquanto a rolagem vertical empurra uma fileira de itens para o lado. Boa para coleções; cansa se a fila for longa.

## Mouse e toque

**2.1.1.1 Modo lanterna.** Uma camada escura cobre tudo e tem um buraco circular na posição do ponteiro. Cria suspense, mas esconde o conteúdo, então não serve para lista de preços.

**2.1.1.2 Distorção líquida.** A imagem é cortada em fatias finas e cada fatia é deslocada por uma onda mais forte perto do ponteiro. Sites grandes fazem isso com WebGL (desenho usando a placa de vídeo), que fica mais suave.

**2.1.1.3 Rastro de fotos.** A cada certa distância percorrida pelo ponteiro, uma miniatura nasce ali e some logo depois.

**2.1.1.4 Retrato de partículas.** Uma imagem é desenhada escondida, e cada pixel visível vira um pontinho com um "lugar de casa". O mouse empurra o ponto e uma força o puxa de volta, como um elástico.

**2.2.1.1 Botão venom.** Várias bolinhas seguem o ponteiro com atraso crescente. Um filtro que borra e depois aumenta o contraste faz as bolinhas próximas se fundirem numa gosma só.

**2.2.1.2 Botão magnético.** O botão anda uma fração da distância até o ponteiro e volta quando ele sai.

**2.2.1.3 Cartão inclinado.** A posição do ponteiro dentro do cartão vira um ângulo de rotação em dois eixos.

**2.2.1.4 Paralaxe 3D.** A foto é separada em fundo, meio e frente, e cada parte se move um pouco diferente conforme o ponteiro. O cérebro lê essa diferença como profundidade.

## Clique e arraste

**3.1.1.1 Antes e depois.** Duas imagens ficam empilhadas e a de cima é recortada até a posição da linha que a pessoa arrasta.

**3.1.1.2 Vidro estilhaçado.** A tela da frente é copiada em vários triângulos, e no clique cada um cai girando, revelando a tela de trás.

**3.1.1.3 Voar para a sacola.** Uma cópia do produto anda do botão até o ícone da sacola. Mostra para onde o item foi sem precisar de aviso escrito.

## Automáticas

**4.1.1.1 Faixa infinita.** O conteúdo é duplicado e desliza até metade do comprimento, voltando ao começo sem emenda visível.

**4.1.1.2 Máquina de escrever.** O texto é mostrado um caractere por vez. Use em frase curta: quem tem pressa não espera.

**4.1.1.3 Letras em cascata.** Cada letra recebe um pequeno atraso na mesma animação de subida.

**4.1.1.4 Brilho metálico.** Um degradê claro atravessa o texto. Combina com dourado e produtos de luxo.

**4.1.1.5 Forma que se transforma.** Os raios das bordas mudam continuamente, criando uma mancha viva para usar atrás de um produto.

**4.1.1.6 Número que conta.** O valor é atualizado várias vezes até chegar ao final. Serve para destacar desconto.
