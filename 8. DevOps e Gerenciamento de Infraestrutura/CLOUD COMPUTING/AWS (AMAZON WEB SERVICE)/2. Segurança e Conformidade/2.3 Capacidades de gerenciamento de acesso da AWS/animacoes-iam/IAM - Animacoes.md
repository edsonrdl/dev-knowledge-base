---
tags: [aws, iam, seguranca, animacao]
---

# 🎬 IAM em movimento

Cada animação se repete sozinha, um passo a cada 7 segundos. As bolinhas embaixo mostram em qual passo você está. Veja na ordem: primeiro as palavras, depois as peças. Abaixo de cada animação está a explicação, com os passos numerados na mesma ordem das bolinhas. Para pausar, voltar, usar o simulador e fazer o teste, abra a [animação completa](<IAM - Animacao completa.html>) no navegador.

## 1. As palavras de um pedido

Toda dúvida de IAM cabe em uma frase: **quem** (Principal) quer fazer **o quê** (Action), **em qual coisa** (Resource), **em que situação** (Condition).

![[iam-definicoes.svg]]

**A história.** A AWS é um prédio e o IAM é a portaria. Cada clique, comando ou linha de código vira um **pedido** na portaria, e o porteiro precisa entender a frase inteira antes de responder.

**Passo a passo (acompanhe pelas bolinhas):**

1. **Principal é quem bate na porta.** Pode ser a Ana, mas também um programa, um serviço da AWS ou alguém de outra conta. "Principal" só quer dizer *o autor do pedido*.
2. **Action é o verbo.** Vem sempre como `serviço:operação`. `s3:GetObject` significa "no S3, pegar um objeto". Ver a lista de arquivos é outro verbo (`s3:ListBucket`), com permissão separada.
3. **Resource é o alvo do verbo.** Não basta dizer "pode baixar": baixar **o quê**? Um arquivo, uma pasta inteira, um bucket?
4. **ARN é o endereço completo do alvo**, como um endereço com país, cidade, rua e número. `arn:aws:s3:::fotos/foto.jpg` aponta para um único arquivo no mundo. **Resource** é o nome do campo; **ARN** é o que se escreve dentro dele.
5. **Condition é o "só se".** A regra vale apenas quando a situação bate: só com MFA, só daquele IP, só naquela região. Sem Condition, vale sempre.
6. **Policy é a folha com a regra escrita, e Effect é o carimbo** nela: `Allow` (pode) ou `Deny` (proibido).

**Onde as pessoas tropeçam:** achar que a policy "faz" alguma coisa. Ela é só texto. Só tem efeito quando está **anexada** a alguém (identidade) ou a alguma coisa (recurso).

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

**A história.** Algumas regras **entregam chaves**. Outras são **muros**: impedem de passar, mas não abrem porta nenhuma.

**Passo a passo:**

1. **Policy de identidade: está no seu bolso.** Anexada a um user, grupo ou role. Diz "o portador pode isto". Por isso não tem o campo `Principal`.
2. **Policy de recurso: está colada na porta.** Fica no bucket, na fila, na função. Diz "**estes** podem entrar **aqui**", e por isso precisa do `Principal`.
3. **Trust policy é a placa do cabide de crachás.** É uma policy de recurso em que o recurso é a própria role. Responde só "quem pode vestir", nunca "o que o crachá abre".
4. **SCP é a regra do condomínio.** Vale para a conta inteira. Se ela não deixa usar uma região, nem o administrador da conta usa. Ela não entrega chave a ninguém.
5. **Boundary é o teto de um crachá específico.** Útil quando você deixa um dev criar roles, mas não quer que ele crie uma mais poderosa do que o combinado.
6. **Policy de sessão é um corte só para aquela visita.** Quem assume a role pode pedir um crachá temporário com **menos** poderes.
7. **Resumo:** verde entrega permissão, amarelo corta.

**Exemplo que fixa:** a SCP permite tudo, e a Ana não tem nenhuma policy. Ela consegue ler o bucket? **Não**: o muro está aberto, mas ninguém entregou a chave.

> 💡 Sem olhar: uma SCP com Allow em tudo já deixa alguém ler um bucket?

## 3. O bucket não é o arquivo

![[iam-bucket-arquivo.svg]]

**A história.** O bucket é um **arquivo de gavetas** e os objetos são os **papéis** dentro. Olhar o que há na gaveta é diferente de pegar um papel.

**Passo a passo:**

1. **São duas coisas, com dois endereços.** `arn:aws:s3:::fotos` é o bucket. `arn:aws:s3:::fotos/*` são todos os objetos dentro dele.
2. **Listar age sobre o bucket.** Por isso `s3:ListBucket` usa o ARN **sem** `/*`.
3. **Baixar age sobre o objeto.** `s3:GetObject`, `PutObject` e `DeleteObject` usam o ARN **com** `/*`.
4. **Trocar os endereços dá AccessDenied.** A policy é aceita, mas a regra não alcança nada do que foi pedido.

**Truque para lembrar:** a ação termina em **Bucket**? ARN do bucket. Termina em **Object**? ARN com `/*`. Vale para os exemplos acima, mas há exceções de nome, então confira na documentação ao usar outras ações.

> 💡 Sem olhar: qual ARN o `s3:ListBucket` usa?

## 4. Roles e STS: o crachá de visitante

Antes de olhar, guarde as duas perguntas: **quem pode vestir** o crachá (trust policy) e **o que ele abre** (permission policy).

![[iam-roles-sts.svg]]

**A história.** A role é um **crachá de visitante pendurado num cabide**. Não pertence a ninguém. Quem tem autorização veste, usa por um tempo e o crachá perde a validade.

**Passo a passo:**

1. **A role não é uma pessoa.** Não tem senha nem access key próprias.
2. **Ela carrega duas respostas.** A *trust policy* diz **quem pode vestir**. A *permission policy* diz **o que se pode fazer vestido**. São perguntas diferentes, escritas em lugares diferentes.
3. **Pedir o crachá é chamar `sts:AssumeRole`.** O STS é o balcão: confere se a trust policy aceita quem está pedindo.
4. **Sai uma credencial temporária** com três partes: access key, secret e **session token**. O token é o que mostra que ela é temporária.
5. **Vestido, você é a role.** Suas permissões antigas não somam com as dela durante a sessão.
6. **A validade acaba** (1 hora por padrão, ajustável) e a credencial para de funcionar. Se vazar, o estrago tem prazo.

**Onde as pessoas tropeçam:** dar a permissão de S3 e esquecer a trust policy. O crachá abre a porta certa, mas ninguém consegue vesti-lo.

> 💡 Sem olhar: quem imprime o crachá com validade?

## 5. Quem ganha a briga

A portaria pergunta sempre na mesma ordem: **tem Deny?** → **cabe no teto?** → **alguém permite?**

![[iam-quem-ganha.svg]]

**A história.** O porteiro faz sempre as mesmas perguntas, na mesma ordem, e para na primeira que barrar.

**Passo a passo:**

1. **O padrão é não.** Ninguém precisa proibir: sem permissão escrita, está negado. É a *negação implícita*.
2. **"Tem alguma proibição explícita?"** Um único `Deny` que se aplique encerra tudo, mesmo que a pessoa seja administradora.
3. **"Cabe nos tetos?"** Se a SCP ou o boundary não incluem aquela ação, barra, mesmo com `Allow` na policy da pessoa.
4. **"Alguém deu permissão?"** Na mesma conta, serve o Allow da identidade **ou** o do recurso. Entre contas diferentes, precisa dos **dois**.
5. **Passou por tudo:** o pedido é atendido.

**Como usar quando der AccessDenied:** siga a mesma ordem. Primeiro procure um Deny, depois olhe os tetos, e só então procure o Allow que falta.

**Simplificação:** há casos especiais (chaves KMS, confiança de roles, detalhes de boundary com policy de recurso) que este desenho não cobre.

> 💡 Sem olhar: um Allow de administrador vence um Deny explícito?

## 6. Roles de serviço

É a mesma ideia do crachá, mas quem veste é um **serviço da AWS**. Você só **entrega** o crachá (PassRole).

![[iam-roles-de-servico.svg]]

**A história.** Um programa também precisa de crachá. Em vez de entregar a ele uma senha fixa, você deixa o **serviço da AWS** vestir uma role.

**Passo a passo:**

1. **O Principal da trust policy é o serviço**: `ec2.amazonaws.com`, `lambda.amazonaws.com`, `ecs-tasks.amazonaws.com`. Uma role feita para Lambda não serve para EC2 sem mudar a trust.
2. **PassRole é entregar o crachá, não vestir.** Quem cria o recurso precisa de `iam:PassRole`. Sem essa trava, um dev fraco criaria uma Lambda com uma role de administrador e usaria o código para fazer o que ele mesmo não pode.
3. **EC2** usa um *instance profile*, o "prendedor" que liga a role à máquina.
4. **Lambda** usa a *execution role* enquanto a função roda.
5. **ECS, crachá 1 (task execution role):** é do **ajudante que monta o palco**. Baixa a imagem, busca segredos, envia logs.
6. **ECS, crachá 2 (task role):** é do **artista**, o seu código. É aqui que entra a permissão de S3 ou DynamoDB.
7. **Service-linked role** já vem definida pelo próprio serviço. O nome começa com `AWSServiceRoleFor`, e você não edita as permissões.

**Sintoma útil:** a tarefa ECS **nem sobe** (não consegue baixar a imagem)? Olhe a *execution role*. Ela sobe e o **código** toma AccessDenied? Olhe a *task role*.

> 💡 Sem olhar: no ECS, qual role o seu código usa?

## 7. Lambda: quem pode chamar x o que ela pode fazer

![[iam-lambda-entrada-saida.svg]]

**A história.** Pense numa sala com porta de entrada e porta de saída, cada uma com a sua chave.

**Passo a passo:**

1. **São dois sentidos.** Alguém chamar a função é um. A função mexer em outra coisa é outro.
2. **Entrada:** para o S3 disparar a função, a **policy baseada em recurso da função** precisa permitir o S3. A execution role não participa disso.
3. **Saída:** para a função gravar no DynamoDB, a **execution role** precisa permitir.
4. **Filas e streams são diferentes:** com SQS, Kinesis e DynamoDB Streams, é o Lambda que vai até lá buscar os registros. Como é uma saída para buscar, a permissão de leitura fica na **execution role**.

**Pergunta que resolve:** *quem está fazendo o pedido?* Se é o S3 pedindo para chamar a função, a permissão fica na função. Se é a função pedindo para ler ou gravar, fica na role.

> 💡 Sem olhar: o S3 não consegue disparar a função. Onde está faltando a permissão?

## Respostas

1. **Resource** é o campo da policy que diz o alvo; **ARN** é o formato do endereço escrito nele.
2. **Não.** A SCP só limita; ainda falta um Allow de identidade ou de recurso.
3. O ARN do **bucket**, sem `/*`.
4. O **STS**, quando alguém chama `sts:AssumeRole` (ou quando um serviço assume a role por você).
5. **Não.** O Deny explícito encerra a conversa.
6. A **task role**. A task execution role é de quem prepara a tarefa.
7. Na **policy baseada em recurso da função**, não na execution role.
