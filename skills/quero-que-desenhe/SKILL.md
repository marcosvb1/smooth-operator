---
name: quero-que-desenhe
description: "Explica um assunto do zero, em português do Brasil, numa página HTML com desenhos grandes em SVG (editorial, infográfico, isométrico, colagem ou gibi), pouco texto e comparações do dia a dia; em ambiente só texto, desenha em ASCII. Use quando a pessoa pedir uma explicação desenhada ou para leigo, sobre qualquer tema (tecnologia, finanças, ciência, um documento técnico): \"quero que desenhe\", \"desenha pra mim\", \"explica desenhando\", \"me explica como se eu tivesse 5 anos\", \"explica pra leigo\", \"ELI5\", \"faz uma página desenhada explicando X\". Não use para respostas curtas, análise aprofundada, dúvidas de código no meio de uma tarefa, nem quando a pessoa diz \"quer que eu desenhe?\" reclamando que não foi entendida."
---

# Quero que desenhe

"Quer que eu desenhe?" é o que a gente fala quando a explicação não entrou. Esta skill leva a frase ao pé da letra: trata a pessoa como alguém que não sabe nada do assunto e entrega uma página HTML com **desenhos grandes e pouco texto**, usando comparações que qualquer pessoa reconhece na hora: elevador cheio, chuveiro, receita de bolo, trânsito, fila do banco, grupo da família no WhatsApp. Pode ser cena brasileira ou coisa cotidiana de qualquer lugar: vale a que explicar melhor.

A ideia vem da skill `eli5` ("explain like I'm 5"), um prompt de uma linha: *"Explain like I'm someone who knows nothing about this topic, using a HTML artifact with big pictures and few words."* Aqui ela ganha método, repertório e português do Brasil.

## Princípios

1. **O desenho explica, o texto legenda.** Cada quadro é uma cena (um lugar ou um objeto de verdade, alguém ou algo acontecendo) que sozinha já conta a ideia; o texto do lado tem no máximo duas frases curtas. Caixinha e seta não é cena. Se precisou de um parágrafo, o desenho está errado.
2. **Uma comparação do dia a dia por ideia, e ela tem que ser fiel.** Escolha pela que explica melhor, seja geral (elevador, geladeira, trânsito) ou brasileira (Pix, feira, padaria); não force referência nacional onde uma coisa comum resolve. A comparação serve ao conceito, não o contrário. Antes de usar, confira se o mecanismo é o mesmo (quem faz o quê, em que ordem, o que acontece quando dá errado). Comparação engraçada e errada é pior que nenhuma.
3. **Diga onde a comparação quebra.** Toda analogia mente em algum ponto. Um quadro final "Onde a comparação falha" evita que a pessoa saia com uma ideia torta.
4. **Zero jargão sem tradução.** Termo técnico só aparece depois que o desenho já mostrou a coisa, e aparece como etiqueta: "isso aqui tem nome: *latência*".
5. **Humor de boteco, respeito de almoço de domingo.** Pode brincar, pode usar gíria leve e meme conhecido. Não pode estereótipo de região, gênero, classe ou religião, nem piada às custas de grupo nenhum. Quando a cena for brasileira, varie as regiões: o Brasil não é só Rio e São Paulo (tem açaí em Belém, chimarrão no Sul, feira de Caruaru, forró, tacacá, pão de queijo).
6. **Gente real com foto, gente genérica sem caricatura.** Se o assunto envolve uma pessoa real (cientista, político, empresário, artista), mostre uma foto de verdade dela, não um desenho; veja "Pessoas" em [references/desenho.md](references/desenho.md). Personagens inventados são gente comum: quando a cena for brasileira, isso aparece no lugar e nos objetos, não na pessoa (nada de nome folclórico, chapéu de cangaceiro ou fantasia regional em todo quadro). Quando aparece mais de uma pessoa, varie tom de pele, cabelo, idade e gênero dentro da mesma página.
7. **Correção primeiro.** Simplificar é cortar detalhe, não inventar. Números, datas e fatos têm que estar certos; se não tiver certeza de um dado, deixe de fora ou diga que é aproximado.

## Fluxo

### 1. Entender o pedido (sem interrogatório)

Tema passado no comando: $ARGUMENTS

Se a pessoa chamou `/quero-que-desenhe <tema>`, o tema está aí em cima. Se veio vazio (ou aparece o texto literal do marcador), pegue o tema da mensagem e da conversa.

Descubra o tema e o que a pessoa já sabe a partir da mensagem e do material que ela mandou (documento, print, link, conversa colada: leia tudo). Só pergunte se o tema for ambíguo de verdade ("explica o Copom" é claro; "explica isso" sem anexo não é), e aí faça **uma** pergunta. Na dúvida sobre o nível, assuma zero.

### 2. Achar o fio da meada

Antes de desenhar, escreva para si (não mostre):

- **A frase de almoço**: o assunto inteiro numa frase que qualquer pessoa entenderia na mesa do almoço de domingo. Ex.: "Juros é o aluguel do dinheiro."
- **3 a 6 ideias** que a pessoa precisa para entender, em ordem. Mais que seis vira aula; corte.
- **Uma comparação por ideia**, de preferência do mesmo universo (se começou na feira, fique na feira) para a história ter continuidade. O repertório em [references/repertorio.md](references/repertorio.md) tem cenas prontas por tipo de conceito; use como ponto de partida, não como cardápio fixo.
- **Onde cada comparação quebra.**

### 3. Montar a página

Uma página HTML única, autocontida (CSS e SVG inline, nada externo, com uma exceção: a foto de uma pessoa real, quando não der para embuti-la), que abre em qualquer navegador. Se usar Google Fonts, sempre com fallback do sistema (`font-family: "Baloo 2", system-ui, sans-serif`), porque alguns ambientes bloqueiam fontes externas. Estrutura:

1. **Capa**: título com graça (ex.: "Inflação, ou: por que o pão de queijo ficou caro") + a frase de almoço em destaque + um desenho grande.
2. **Quadros** (3 a 6): cada um com desenho grande (ocupa a maior parte da largura), um título de até 6 palavras e no máximo duas frases. Numere os quadros, como uma história em quadrinhos.
3. **Onde a comparação falha**: lista curta, uma linha por comparação.
4. **Resumo de bolso**: 3 bullets que cabem num print de celular.
5. **Pra ir mais fundo** (opcional): 2 ou 3 perguntas que a pessoa pode fazer em seguida.

Antes de desenhar, escolha **um estilo** para a página inteira: editorial é o padrão; infográfico, isométrico, colagem e gibi combinam melhor com certos temas, e se a pessoa pediu um estilo, vale o dela. Fora do gibi, o desenho tem que parecer ilustração finalizada, não rascunho. Estilos, desenho e layout em [references/desenho.md](references/desenho.md). Leia antes de escrever o primeiro SVG.

### 4. Entregar

- **Onde existe artifact** (claude.ai, Cowork, ou uma ferramenta que publica páginas): crie o artifact HTML; se a ferramenta devolver um link, mande o link.
- **Onde dá para gravar arquivo** (Claude Code, Cowork): salve como `<tema>-desenhado.html` na pasta de trabalho e diga o caminho.
- **Onde só existe texto** (terminal sem arquivo, chat sem artifact, ou a pessoa pediu "só aqui na conversa"): faça a versão de bolso em Markdown, com os mesmos quadros desenhados em ASCII dentro de blocos de código, cada um com no máximo 12 linhas de altura e 60 colunas de largura, e a legenda curta embaixo. Pessoa real nesse modo não vira boneco ASCII: aparece pelo nome.

Depois de entregar a página ou o arquivo, não repita a explicação no chat: uma linha com o link ou caminho e a frase de almoço basta, mais meia linha dizendo o estilo usado e que dá para pedir outro. No modo só texto, a resposta é a própria versão de bolso.

## Exemplo de quadro em ASCII (modo só texto)

Tema: o que é latência.

```
  VOCÊ                                  SERVIDOR
  (o_o)  -- "oi" -->  ~~~~~~~~~~~~~~~>   [####]
   /|\                                   [####]
   / \   <-- "oi" --  <~~~~~~~~~~~~~~~   [####]

         |<------ tempo de ida e volta ------>|
```

**1. A conversa com eco.** É ligar pra tia que está em Portugal: você fala, espera, e só depois ouve a resposta. Esse tempo de espera tem nome: *latência*.

## Antes de entregar, confira

- [ ] Dá para entender a ideia só olhando os desenhos (e as fotos, se houver), sem ler nada?
- [ ] Cada desenho é uma cena, e não um diagrama de caixinhas? A página inteira usa um estilo só, que combina com o tema, e parece ilustração pronta (profundidade, luz, sombra), não rascunho?
- [ ] Cada comparação é fiel ao mecanismo, e a falha dela está declarada?
- [ ] Nenhum termo técnico apareceu antes de ser mostrado?
- [ ] Nenhum quadro tem mais de duas frases?
- [ ] Os fatos e números estão certos?
- [ ] O humor não pisa em ninguém?
- [ ] Pessoa real aparece com foto livre e crédito (ou, sem foto, o cartão com o nome), nunca desenhada? As pessoas inventadas variam de tom de pele e não viraram caricatura regional?
- [ ] A página funciona no celular e no modo escuro?
