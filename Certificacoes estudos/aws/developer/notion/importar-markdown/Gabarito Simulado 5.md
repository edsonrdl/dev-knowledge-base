# Gabarito Simulado 5 (abra só no final)

**Q1 · B**

Concede acesso temporário àquele objeto.

**A** (errada): O S3 não usa security groups.

**C** (errada): Distribui credenciais.

**D** (errada): Qualquer pessoa poderia acessar nesse intervalo.

**Q2 · D**

Cada fila recebe apenas o que interessa.

**A** (errada): Aumenta o custo de processar eventos descartáveis.

**B** (errada): Ordenação não reduz eventos irrelevantes.

**C** (errada): Não filtra.

**Q3 · A, E**

Reduz o risco de o conteúdo ser seguido como instrução. Mesmo que o modelo seja enganado, não alcança dados de terceiros.

**B** (errada): Não é uma defesa.

**C** (errada): Não impede o vazamento.

**D** (errada): Depende apenas da obediência do modelo.

**Q4 · A**

É configurável entre 512 MB e 10.240 MB.

**B** (errada): A Lambda não monta volumes EBS.

**C** (errada): Layers são somente leitura durante a execução.

**D** (errada): Elas não são armazenamento de arquivos.

**Q5 · A**

Mantém o tráfego em conectividade privada com o serviço.

**B** (errada): Usa o endpoint público do serviço.

**C** (errada): Atende apenas o DynamoDB.

**D** (errada): Contraria o requisito.

**Q6 · C**

Mostram a cauda de latência que a média esconde.

**A** (errada): Indica quantidade, não latência.

**B** (errada): Depende do volume e não mostra a distribuição.

**D** (errada): Mostra apenas o melhor caso.

**Q7 · D**

Devolve respostas configuradas sem backend.

**A** (errada): Bloqueia o time.

**B** (errada): Não há resposta para armazenar.

**C** (errada): Exige infraestrutura.

**Q8 · B**

A tag identifica um commit específico e permite fazer o checkout daquela versão.

**A** (errada): A branch avança a cada commit e não é um ponto fixo.

**C** (errada): A marcação `latest` muda e não preserva a versão.

**D** (errada): A data não identifica com segurança o commit usado.

**Q9 · B**

Mantém a rastreabilidade e os controles de qualidade.

**A** (errada): Esconde o problema.

**C** (errada): Remove a revisão.

**D** (errada): Viola o menor privilégio.

**Q10 · C**

Desacopla a requisição do processamento e absorve picos.

**A** (errada): O API Gateway e outros intermediários continuam impondo limites.

**B** (errada): E-mail não processa o relatório.

**D** (errada): A conexão continua presa ao processamento.

**Q11 · D**

Um certificado autoassinado basta para desenvolvimento local e não expõe chaves de produção.

**A** (errada): Uma chave simétrica não é um certificado.

**B** (errada): Expõe a chave privada de produção.

**C** (errada): Autoridades públicas não emitem certificados para `localhost`.

**Q12 · B**

O interpretador não encontra o módulo.

**A** (errada): A importação não baixa pacotes automaticamente.

**C** (errada): Causaria *throttling*.

**D** (errada): A mensagem seria de timeout.

**Q13 · C**

A mensagem permanece invisível enquanto o consumidor trabalha.

**A** (errada): Não altera a visibilidade.

**B** (errada): Atrasa a entrega inicial, não protege o processamento.

**D** (errada): Não tem relação com o reprocessamento.

**Q14 · A**

Reduz chamadas e ainda atualiza o valor após o TTL.

**B** (errada): Expõe o segredo e quebra a rotação.

**C** (errada): Enfraquece a segurança.

**D** (errada): Fica desatualizado após a rotação.

**Q15 · A**

A verificação passa a refletir a saúde da aplicação com o código esperado.

**B** (errada): Todas falhariam da mesma forma.

**C** (errada): O ALB precisa dele para decidir o destino do tráfego.

**D** (errada): Não muda o código de resposta.

**Q16 · B**

As falhas posteriores costumam ser consequência da primeira.

**A** (errada): Em geral é apenas o resultado do rollback.

**C** (errada): Perde o contexto necessário.

**D** (errada): Não explica o provisionamento.

**Q17 · A**

Garante a ela uma parcela da concorrência da conta.

**B** (errada): Não altera a capacidade disponível.

**C** (errada): Não tem relação com concorrência.

**D** (errada): Não garante concorrência.

**Q18 · B**

Solicita leitura fortemente consistente.

**A** (errada): A espera não é uma garantia.

**C** (errada): Por padrão é eventual e é ineficiente.

**D** (errada): GSIs oferecem apenas consistência eventual.

**Q19 · D**

Cria um novo Auto Scaling group e o descarta se a implantação falhar.

**A** (errada): Também acaba alterando as instâncias existentes.

**B** (errada): Altera as instâncias existentes em lotes.

**C** (errada): Atualiza todas as instâncias existentes.

**Q20 · B**

Desloca o tráfego em parcelas iguais a cada intervalo.

**A** (errada): É uma política do Elastic Beanstalk.

**C** (errada): Desloca uma parcela inicial e depois todo o restante.

**D** (errada): Desloca tudo de uma vez.

**Q21 · A**

São três execuções no total: a original e duas tentativas.

**B** (errada): Há limite de tentativas e de idade do evento.

**C** (errada): Há retry automático em invocações assíncronas.

**D** (errada): Excede o padrão.

**Q22 · C**

Ambientes de execução reaproveitados mantêm esses objetos.

**A** (errada): Limita a escala sem eliminar a inicialização repetida.

**B** (errada): Reduz também a CPU.

**D** (errada): Repetiria ainda mais a inicialização.

**Q23 · B**

Orquestra o fluxo com tratamento de erros e histórico visual.

**A** (errada): Faz publicação e assinatura, não orquestração com estado.

**C** (errada): Ordena mensagens, mas não modela ramificações.

**D** (errada): A coordenação e a compensação ficam espalhadas no código.

**Q24 · A**

É feito para busca textual com relevância e correspondência aproximada.

**B** (errada): É uma fila.

**C** (errada): Não pesquisa o conteúdo.

**D** (errada): Não oferece relevância e é caro.

**Q25 · C**

É o mecanismo nativo de referência entre stacks.

**A** (errada): Só ordena recursos dentro do mesmo template.

**B** (errada): `Ref` só enxerga recursos e parâmetros do próprio template.

**D** (errada): Mappings são valores estáticos.

**Q26 · B**

Avisa quando há mensagens acumuladas.

**A** (errada): Esconde as falhas e arrisca perder mensagens.

**C** (errada): Preserva, mas não avisa.

**D** (errada): É manual e atrasado.

**Q27 · C**

A filtragem ocorre antes de invocar a função.

**A** (errada): Layer só compartilha código, que roda após a invocação.

**B** (errada): Não filtra registros.

**D** (errada): Os registros ainda invocariam a função.

**Q28 · D**

É usada pelo ECS para baixar a imagem, obter segredos e enviar logs.

**A** (errada): É usada pelo código da aplicação em execução.

**B** (errada): Não baixa imagens nem injeta segredos.

**C** (errada): Não é usada pela tarefa em execução.

**Q29 · D**

Entrega credenciais temporárias por conta e permissão.

**A** (errada): É a opção mais perigosa.

**B** (errada): Multiplica chaves de longo prazo.

**C** (errada): Perde rastreabilidade e controle.

**Q30 · A**

Reduz o tráfego de requisições do S3 ao KMS.

**B** (errada): Aumenta o custo e a complexidade.

**C** (errada): Viola o controle de segurança.

**D** (errada): Não reduz chamadas ao KMS.

**Q31 · D**

Gerencia pacotes internos e faz proxy de dependências.

**A** (errada): Armazena imagens e artefatos OCI, não é um repositório Maven.

**B** (errada): É uma fila.

**C** (errada): Gerencia configuração.

**Q32 · C**

Gerencia uma CA privada e emite certificados internos.

**A** (errada): O KMS gerencia chaves, não atua como CA completa.

**B** (errada): Trata de identidade de usuários.

**D** (errada): CAs públicas não validam esses nomes.

**Q33 · B**

Permite filtrar todos os eventos de uma requisição.

**A** (errada): Gera volume sem criar a ligação entre eventos.

**C** (errada): Dificulta a correlação.

**D** (errada): Piora as consultas.

**Q34 · D**

Partes são enviadas em paralelo e apenas as que falham são repetidas.

**A** (errada): O limite de mensagem é muito menor.

**B** (errada): Aumenta o tamanho.

**C** (errada): Uma falha obriga a reenviar tudo.

**Q35 · B**

A operação pode ser concluída parcialmente.

**A** (errada): É muito mais caro.

**C** (errada): Desperdiça capacidade e piora o *throttling*.

**D** (errada): Não foram processados, o que é diferente de não existirem.

**Q36 · C**

O DynamoDB remove os itens expirados em segundo plano.

**A** (errada): Apagaria sessões válidas.

**B** (errada): Não se aplica a itens do DynamoDB.

**D** (errada): Consome capacidade e exige código.

**Q37 · A**

A aplicação atualiza o cache junto com cada escrita.

**B** (errada): Não muda a estratégia de atualização.

**C** (errada): Pode manter dados desatualizados indefinidamente.

**D** (errada): Permite dados antigos por até um dia.

**Q38 · C**

Roteia por padrão de conteúdo e permite reprocessar eventos arquivados.

**A** (errada): Não roteia por regras nem reproduz mensagens apagadas.

**B** (errada): Orquestra fluxos, não atua como barramento de eventos.

**D** (errada): Filtra assinaturas, mas não oferece replay arquivado equivalente.

**Q39 · D**

Converte ocorrências em métrica monitorável.

**A** (errada): Não representa falhas de pagamento.

**B** (errada): Não lê o texto dos logs da aplicação.

**C** (errada): Não gera alerta automático por si só.

**Q40 · A**

Fornece credenciais temporárias com permissão mínima.

**B** (errada): Concede mais acesso do que o necessário e sem credenciais temporárias.

**C** (errada): Continua sendo uma chave de longo prazo exposta.

**D** (errada): Compartilha uma identidade e não emite, sozinho, credenciais AWS.

**Q41 · C, E**

Na integração proxy, os headers da resposta real vêm da função. O navegador consulta as permissões antes de certas requisições.

**A** (errada): Não envia os headers necessários.

**B** (errada): Ajuda a observar, não corrige.

**D** (errada): CORS não é uma permissão IAM.

**Q42 · C**

Direciona a otimização com base em evidência.

**A** (errada): Esconde a lentidão.

**B** (errada): É caro e não parte de um diagnóstico.

**D** (errada): Pode elevar o custo sem resolver.

**Q43 · A**

Cada stage resolve o alias conforme sua variável.

**B** (errada): Entrega ao cliente uma decisão de implantação.

**C** (errada): Duplica recursos e acopla o cliente.

**D** (errada): Não escolhe o backend.

**Q44 · A**

A IA ajuda no diagnóstico, enquanto o pull request, o pipeline e a revisão continuam controlando a mudança.

**B** (errada): Esconde a falha.

**C** (errada): Privilégio excessivo e mudanças sem revisão.

**D** (errada): Expõe credenciais à ferramenta.

**Q45 · B**

Testa o comportamento de forma isolada e repetível.

**A** (errada): É arriscado e não é um teste unitário.

**C** (errada): Não tem relação com isolamento de testes.

**D** (errada): Atrasa o retorno.

**Q46 · A, D**

Permite lotes concorrentes por shard preservando a ordem por chave. Eleva o paralelismo e a capacidade.

**B** (errada): Restringe o paralelismo.

**C** (errada): Cria um shard sobrecarregado.

**E** (errada): Dá mais prazo, sem acelerar o consumo.

**Q47 · C**

Definem cota e *throttling* por chave.

**A** (errada): Seria compartilhado por todos.

**B** (errada): Não impõe cota por parceiro.

**D** (errada): É uma regra de navegador, não de cota.

**Q48 · A**

1,5 KB arredonda para 2 KB, e a transação dobra: 2 × 2 × 20 = 80.

**B** (errada): Seria o valor de gravações padrão.

**C** (errada): Dobra o custo transacional duas vezes.

**D** (errada): Multiplica 1,5 KB sem arredondar cada item.

**Q49 · A**

Vincula a chamada ao relacionamento específico daquele cliente.

**B** (errada): Amplia a janela, sem mitigar o problema.

**C** (errada): Permite que qualquer um tente assumir.

**D** (errada): Introduz credencial de longo prazo.

**Q50 · D**

Aproveita as roles e políticas IAM existentes.

**A** (errada): Não é mecanismo de autenticação ou autorização.

**B** (errada): Duplica identidades.

**C** (errada): Exige código e uma credencial extra.

**Q51 · D**

O dado sensível nunca sai do serviço.

**A** (errada): É reversível.

**B** (errada): Protege o trânsito, não o excesso de dados entregues ao cliente.

**C** (errada): O dado continua visível na resposta da rede.

**Q52 · D**

Mantém ordem por partição, permite vários consumidores e releitura na retenção.

**A** (errada): Não armazena eventos para releitura pelos assinantes.

**B** (errada): Não garante ordem nem releitura após a exclusão.

**C** (errada): Não são um stream ordenado e reproduzível.

**Q53 · C**

Restringe o acesso pela chave de partição.

**A** (errada): Filtra resultados, mas não é um controle de acesso.

**B** (errada): Controla o uso de TLS.

**D** (errada): Índices não isolam permissões por si só.

**Q54 · B**

Limita a escala especificamente daquela fonte.

**A** (errada): Filas SQS não têm esse ajuste.

**C** (errada): Não limita a concorrência.

**D** (errada): Interrompe todo o processamento.

**Q55 · D**

Expira imagens automaticamente conforme regras.

**A** (errada): Exige trabalho recorrente.

**B** (errada): Procura vulnerabilidades.

**C** (errada): Impede sobrescrever tags, não remove imagens.

**Q56 · C**

Credenciais temporárias expiram e precisam ser atualizadas.

**A** (errada): Não renova o token.

**B** (errada): Credenciais temporárias exigem o token de sessão.

**D** (errada): É inseguro.

**Q57 · B**

Autoriza entregar apenas essa role ao serviço previsto.

**A** (errada): Não altera as permissões.

**C** (errada): Não concede a ele a permissão de passar a role ao serviço.

**D** (errada): É privilégio excessivo.

**Q58 · D**

Oferece uma interface unificada de mensagens para modelos compatíveis.

**A** (errada): Não invoca modelos.

**B** (errada): Não é uma API de inferência.

**C** (errada): Exige adaptar o formato a cada provedor.

**Q59 · C, D**

Permite executar o daemon do Docker no ambiente de build padrão. São necessárias para o login e o push.

**A** (errada): Não afeta o Docker.

**B** (errada): É inseguro e desnecessário.

**E** (errada): É inseguro.

**Q60 · C**

Ela expande os recursos SAM em recursos CloudFormation.

**A** (errada): Pertence ao CDK.

**B** (errada): É opcional.

**D** (errada): É opcional e não expande recursos.

**Q61 · C**

Respostas repetidas são atendidas sem chamar o backend.

**A** (errada): Aumentaria a carga que chega.

**B** (errada): O backend continuaria sendo chamado.

**D** (errada): Não armazena respostas.

**Q62 · B, C**

O lado do chamador também precisa autorizar. Sem permissão na chave, o acesso entre contas é negado.

**A** (errada): Sua política não pode ser editada para esse compartilhamento.

**D** (errada): Não concede permissão de descriptografia.

**E** (errada): O material não é exportado dessa forma.

**Q63 · D**

Atende a auditoria e limita a exposição.

**A** (errada): Expõe os dados.

**B** (errada): Espalha dados sensíveis.

**C** (errada): Viola o menor privilégio e a minimização.

**Q64 · A**

Annotations são indexadas; metadata guarda dados não indexados.

**B** (errada): Regras de amostragem não armazenam dados do trace.

**C** (errada): Annotations aceitam valores simples e não um objeto completo.

**D** (errada): Não permitiria filtrar por `tenantId`.

**Q65 · B**

429 sem invocação aponta para limite de taxa ou cota no gateway.

**A** (errada): Não produz 429.

**C** (errada): Geraria 502 após a invocação.

**D** (errada): A função teria sido invocada.
