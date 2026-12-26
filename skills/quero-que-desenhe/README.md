![Na mesa da cozinha, um robozinho sem paciência, com um lápis maior que ele e a mão na cintura, pergunta: “Entendeu, ou quer que eu desenhe?”. O cara do outro lado, de bigode, cavanhaque e camiseta azul, com um sorriso amarelo e uma gota de suor, responde: “/quero-que-desenhe”](../../docs/quero-que-desenhe/capa.jpg)

# quero que desenhe

"Entendeu, ou quer que eu desenhe?" é o que a gente pergunta quando a explicação não entrou. Esta skill leva a pergunta ao pé da letra: o Claude trata você como alguém que não sabe nada do assunto e entrega **uma página HTML com desenhos grandes e pouco texto**, com comparações que qualquer brasileiro reconhece na hora: fila do banco, Pix, feira, pelada de domingo, grupo da família no WhatsApp, padaria às 7 da manhã. Serve para qualquer tema: juros, inflação, como funciona a internet, um contrato, um documento técnico que você precisa explicar para a família.

> *English summary:* a Claude skill that explains any topic in Brazilian Portuguese as if you knew nothing about it. It builds a self-contained HTML page with big hand-coded SVG illustrations (editorial by default; infographic, isometric, collage or comic on request), at most two sentences per panel, one faithful everyday Brazilian analogy per idea, a panel saying where each analogy breaks, and a pocket summary. Real people appear as freely licensed photos with credit, never drawn. In text-only environments it falls back to ASCII panels.

## Como fica

![Exemplo em blocos, com o pedido “me explica a relatividade desenhando”: a frase de almoço, a foto de Einstein com crédito, três quadros desenhados (uma rodoviária, um satélite sobre a cidade, uma moça perdida no mapa), onde a comparação falha e o resumo de bolso.](../../docs/quero-que-desenhe/pagina.png)

São de 3 a 6 quadros, cada um com uma cena que sozinha já conta a ideia. Toda analogia mente em algum ponto, e a página diz onde. É um arquivo só, com o desenho em SVG feito à mão dentro dele, e funciona no celular e no modo escuro.

## Estilos

Cada página usa um estilo do começo ao fim. Sem pedido, sai **editorial**.

![A mesma cena, o relógio do satélite de GPS que adianta 38 microssegundos por dia, em cinco estilos: editorial (o padrão), infográfico (número e comparação), isométrico (sistema com várias partes), colagem (história, com foto real) e gibi (tom leve). Para trocar, é só pedir: “faz em isométrico”.](../../docs/quero-que-desenhe/estilos.png)

## Como ela trabalha

![Três etapas: entender o pedido, achar o fio da meada (frase de almoço, de 3 a 6 ideias, uma comparação por ideia e onde cada uma quebra) e montar a página. O que você recebe depende de onde está: um artifact onde dá para publicar página (em geral, claude.ai e Cowork), um arquivo HTML onde dá para gravar arquivo (em geral, Claude Code) ou quadros em ASCII onde só existe texto.](../../docs/quero-que-desenhe/fluxo.png)

No chat, depois de entregar, ela não repete a explicação: manda uma linha com o link e a frase de almoço.

## Princípios que ela segue

- **O desenho explica, o texto legenda.** Cada quadro é uma cena (um lugar, alguém, algo acontecendo), não um diagrama de caixinha e seta. Se precisou de um parágrafo, o desenho está errado.
- **A comparação tem que ser fiel ao mecanismo.** Antes de usar, ela confere se quem faz o quê, em que ordem e o que acontece quando dá errado é igual nos dois lados. Comparação engraçada e errada é pior que nenhuma.
- **Correção primeiro.** Simplificar é cortar detalhe, não inventar. Número que ela não tem certeza fica de fora ou vem marcado como aproximado.
- **Pessoa real aparece em foto livre com crédito** (domínio público ou Creative Commons, de preferência do Wikimedia Commons). Sem foto livre, aparece um cartão com o nome.
- **Gente inventada é gente comum.** O jeito brasileiro fica no cenário e nos objetos (o toldo da padaria, a comanda, o ímã de geladeira), não em fantasia regional. Quando há mais de uma pessoa, varia tom de pele, cabelo, idade e gênero na mesma página.
- **Humor de boteco, respeito de almoço de domingo.** Pode gíria leve e meme conhecido; não pode estereótipo de região, gênero, classe ou religião. E o Brasil não é só Rio e São Paulo.

## Instalação

### Claude Code, pelo marketplace

```bash
/plugin marketplace add marcosvb1/smooth-operator
/plugin install quero-que-desenhe@smooth-operator
```

Para instalar só num projeto: `claude plugin install quero-que-desenhe@smooth-operator --scope project`.

### Com `npx skills`

```bash
npx skills add marcosvb1/smooth-operator --skill quero-que-desenhe
```

### Cópia manual

```bash
git clone https://github.com/marcosvb1/smooth-operator.git
cp -r smooth-operator/skills/quero-que-desenhe ~/.claude/skills/
```

### Apps do Claude

Nos apps que aceitam skills personalizadas (claude.ai, Cowork), compacte a pasta `quero-que-desenhe/` em um `.zip` e envie pela área de skills das configurações.

## Como usar

Não precisa chamar pelo nome. Ela entra quando você pede uma explicação desenhada ou para leigo, por exemplo:

- "Quero que desenhe como funciona o Pix"
- "Me explica a Selic como se eu tivesse 5 anos"
- "Explica desenhando o que é inflação"
- "Faz uma página desenhada explicando esse contrato" (com o PDF anexado)
- "Explica pra leigo o que esse relatório quer dizer"
- "ELI5: o que é uma API"

No Claude Code também dá para chamar direto: `/quero-que-desenhe juros compostos`.

Ela fica de fora de respostas curtas, de análise aprofundada, de dúvida de código no meio de uma tarefa e de quando alguém diz "quer que eu desenhe?" reclamando que não foi entendido.

## Estrutura

![O SKILL.md é lido sempre; o repertorio.md, na hora de escolher as comparações; o desenho.md, antes do primeiro desenho.](../../docs/quero-que-desenhe/dentro.png)

```
quero-que-desenhe/
├── SKILL.md              # princípios, fluxo, estrutura da página, entrega e checklist final
└── references/
    ├── desenho.md        # estilos, acabamento, pessoas, técnica do SVG, layout, paleta e esqueleto da página
    └── repertorio.md     # cenas brasileiras prontas por tipo de conceito, com onde cada uma quebra
```

As imagens deste README ficam em [`docs/quero-que-desenhe/`](../../docs/quero-que-desenhe/) e saem dos HTML em `fontes/`, desenhados seguindo a própria skill. Para gerar de novo, com Playwright e Chromium instalados: `node docs/quero-que-desenhe/gerar.js`. A foto de Albert Einstein é de Orren Jack Turner (1947), em domínio público, via Wikimedia Commons.

## De onde vem

A ideia vem da skill `eli5` ("explain like I'm 5"), um prompt de uma linha: *"Explain like I'm someone who knows nothing about this topic, using a HTML artifact with big pictures and few words."* Aqui ela ganhou sotaque, método (frase de almoço, comparação fiel, onde a comparação falha), repertório brasileiro e um padrão de desenho com cara de ilustração pronta.

## Limitações

- Escreve só em português do Brasil. É a exceção deliberada deste repositório, onde as outras skills são em inglês.
- Explica para leigo, não substitui estudo: a página corta detalhe de propósito, e o quadro "onde a comparação falha" diz o que ficou de fora.
- O desenho é SVG escrito pelo modelo. Cena muito cheia pode sair com algum objeto sobreposto; pedir para refazer um quadro costuma resolver.
- Foto de pessoa real depende de rede para buscar no Wikimedia Commons; sem rede, entra o cartão com o nome.
- Ainda não tem casos de avaliação (`evals/`).

## Licença

[MIT](../../LICENSE), como o resto do repositório.
