# Como desenhar a página

## Escolha o estilo

Cada página usa **um estilo só**, escolhido pelo tema e por quem vai ler. Se a pessoa pediu um estilo ("tipo infográfico", "mais sério", "estilo gibi"), use o dela. Sem pedido, o padrão é o **editorial**; gibi só quando o tom é leve de propósito (criança, brincadeira, a pessoa pediu).

| Estilo | Combina com | Como fica |
| --- | --- | --- |
| **Editorial** (padrão) | quase tudo: economia, saúde, tecnologia, trabalho | ilustração de revista: formas chapadas sem contorno preto, 4 ou 5 cores com uma de destaque, gente com proporção de gente, luz e sombra em camadas, grão leve |
| **Infográfico** | quando o assunto tem número, comparação ou ordem de grandeza | gráfico desenhado à mão do jeito certo (cascata, barra, escala, mapa), tipografia limpa, cor só onde carrega sentido, uma ilustração pequena para dar contexto |
| **Isométrico** | sistema com várias partes que conversam: cidade, fábrica, logística, internet | blocos em 30° com três faces sombreadas (topo claro, lados em dois tons), janelas e detalhes, pessoas miúdas fazendo algo |
| **Colagem** | história, cultura, linha do tempo, quando há fotos reais | foto livre recortada junto com formas chapadas, papel com textura, composição de revista |
| **Gibi** | tom leve de propósito, público infantil, quando pedirem | traço preto grosso, cor chapada, balão, onomatopeia, filtro de rabisco |

Valem para todos: cena e não diagrama de caixinhas, SVG à mão, `viewBox` de 400, as regras de pessoas e de acessibilidade abaixo. Não misture estilos entre quadros. Depois de entregar, diga numa linha qual estilo usou e que dá para trocar.

## Acabamento: tem que parecer pronto, não rascunho

Fora do gibi, o desenho tem que parecer ilustração finalizada, do tipo que sai numa revista ou num site bom. Evite clichê visual (planta azul de engenheiro, folha de caderno, lousa de giz): todo mundo já viu e parece improviso.

- **Profundidade em três camadas**: fundo (céu ou parede com degradê suave), meio (cidade, móveis, prédios em tom mais escuro) e frente (personagem e objeto principal, com mais contraste).
- **Cada cor em três tons**: base, sombra e luz. Sombra é uma forma chapada mais escura no lado oposto à luz, não um contorno.
- **Luz**: uma fonte de luz por cena (sol, poste, tela do celular), com um brilho radial suave onde ela está.
- **Gente com proporção de gente**: cabeça, pescoço, ombros, braços dobrados, pose que mostra a ação (sentada, apontando, olhando para cima). Nada de bonequinho de palito, círculo sobre retângulo ou pessoa de frente parada.
- **Textura discreta**: grão de papel por filtro, com opacidade baixa:

```html
<filter id="grao" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .10"/></feComponentTransfer><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter>
```

- **Texto no desenho com tipografia limpa** (`Inter`, `system-ui`), em etiqueta arredondada com cor de destaque. Fonte de mão só no gibi.
- **Isométrico**: projete com x' = (x − y)·cos 30°, y' = (x + y)·0,5 − z, e desenhe os blocos de trás para a frente (menor x + y primeiro), senão um prédio aparece por cima do outro.
- Antes de entregar, olhe o print: tem algo cortado na borda, um objeto em cima do outro, ou alguma coisa que pareça feita às pressas? Refaça essa parte.

## Cena, não diagrama

O erro mais comum é desenhar caixinha, seta e bonequinho de palito. Isso explica, mas não encanta e serve para qualquer assunto. Cada quadro é uma **cena** (os exemplos abaixo são do estilo gibi; adapte ao estilo escolhido):

- **Um lugar**: cozinha de azulejo, balcão de padaria com toldo listrado, feira, ponto de ônibus, sala com sofá e TV. Pinte o fundo (parede, chão, céu); quadro com fundo branco parece slide.
- **Um personagem fixo** que atravessa a página e muda de expressão a cada quadro (feliz, aflito, em dúvida, orgulhoso). Defina o corpo uma vez como `<symbol>` e troque só o rosto e os braços. Veja "Pessoas" abaixo.
- **Algo acontecendo**: ação e consequência no mesmo quadro (o bolo sola e sai fumaça; o pedido chega e o sino toca).
- **Recursos de gibi** (só no estilo gibi; nos outros, o equivalente: etiqueta arredondada com cor de destaque, seta fina, brilho): balão de fala, balão de pensamento, onomatopeia num estouro amarelo (PUFF!, PLIM!, TCHUM!), gotinha de suor, linhas de movimento, vapor saindo da xícara.
- **Objetos com detalhe de verdade**: ímã de abacaxi na geladeira, mancha de café no caderno, comanda de padaria, toalha xadrez. O detalhe do lugar está no objeto, não só no texto.
- **Tamanho comunica**: muito dinheiro é uma pilha alta; pouco tempo é um relógio pequeno.

Teste: tape o texto do quadro.

## Pessoas

### Pessoa real: foto, não desenho

Quando a explicação passa por alguém que existe ou existiu (Einstein, o presidente do Banco Central, a fundadora de uma empresa), use uma **foto de verdade** dessa pessoa. Desenhar gente real vira caricatura e erra o rosto.

- Fonte: só imagem de licença livre (domínio público ou Creative Commons), de preferência do Wikimedia Commons. Nada de foto tirada de site de notícia ou banco de imagem pago. Pegue a URL direta do arquivo em `upload.wikimedia.org` pela página da pessoa na Wikipédia ou pela API (`https://commons.wikimedia.org/w/api.php?action=query&titles=File:<arquivo>&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=400&format=json`), e confira que a URL abre antes de usar (a API do Wikimedia pede um `User-Agent` descritivo; sem ele pode responder 429). Não invente URL de imagem.
- Na página: `<figure class="painel foto">` com `<img src="..." alt="Foto de <nome>" loading="lazy">` em moldura de polaroide (borda branca grossa, leve rotação) e uma legenda curta com nome e crédito/licença (`Foto: Autor, CC BY-SA 4.0, via Wikimedia Commons`). Se der para baixar o arquivo, embuta como `data:` URI (redimensionado para uns 400 px de largura) para a página continuar autocontida. Se não, a imagem externa é a única exceção à regra de nada externo, e o `<img>` leva `onerror` que troca a foto pelo cartão de fallback abaixo, porque alguns ambientes de artifact bloqueiam imagem externa.
- Fallback: se não achar foto livre ou o ambiente não tiver rede, ponha um cartão com o nome e uma linha sobre quem é, sem rosto desenhado. No modo só texto, cite o nome e, se você conferiu a foto, dê o link da página do arquivo no Commons (`commons.wikimedia.org/wiki/File:...`); sem ter conferido, só o nome.
- A pessoa real pode aparecer no quadro como foto colada na cena (um porta-retrato na parede, um recorte de jornal na mão do personagem), mas o rosto é sempre a foto.

### Pessoas inventadas: gente comum, de todo tipo

- **Variedade na mesma página**: quando a cena tem mais de uma pessoa (a fila, a feira, a família), cada uma tem tom de pele, cabelo, idade e corpo diferentes. Não deixe todo mundo com a mesma cor, qualquer que seja. Entre páginas diferentes, alterne também quem é o personagem fixo (tom de pele, gênero, idade).
- **Uma paleta de pele com pelo menos cinco tons**, do mais claro ao mais escuro, como classes CSS (`.pele1` a `.pele5`), e use várias delas:

```css
.pele1{fill:#f6d7c3} .pele2{fill:#e8b893} .pele3{fill:#c98e62} .pele4{fill:#8d5a3b} .pele5{fill:#5a3825}
```

- **Sem brasileirismo forçado na pessoa**: o personagem é alguém comum, de roupa comum, com nome comum ou sem nome ("a moça do caixa", "o cliente"). Nada de nome folclórico em todo quadro, chapéu de palha, camisa da seleção ou fantasia regional como uniforme. Quando a cena for brasileira, o jeito brasileiro fica no cenário e nos objetos (o toldo da padaria, o ímã de geladeira, a comanda), e na comparação.
- O personagem fixo segue igual do começo ao fim da página; a variedade está em quem contracena com ele.
- Para reaproveitar o mesmo `<symbol>` com peles diferentes, pinte a pele com `fill="var(--pele)"` dentro do símbolo e defina a cor em cada `<use>` (`<use href="#pessoa" style="--pele:#8d5a3b"/>`). Se o desenho sozinho não conta o que está acontecendo, refaça a cena.

## Estilo e técnica do SVG

- No gibi: traço de tinta grosso e escuro (`stroke-width` 4, finos de 2.5), cantos arredondados, **cores chapadas preenchendo tudo**. Nos outros estilos, sem contorno preto: as formas se separam pela cor e pela sombra. Use classes CSS (`.s`, `.pele1` a `.pele5`, `.camisa`...) para não repetir atributos.
- Traço de mão (só no gibi): um filtro aplicado à cena inteira deixa as linhas levemente tremidas, como desenho à mão:

```html
<filter id="rabisco"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter>
```

- Texturas por `<pattern>`: azulejo, xadrez de toalha, listras de toldo. Defina filtros, padrões e o personagem num `<svg width="0" height="0" style="position:absolute">` no começo da página (não use `display:none`, que quebra filtros em alguns navegadores).
- No gibi, letras dentro do desenho com fonte de mão (por exemplo `"Patrick Hand"` do Google Fonts, com fallback `cursive`) e onomatopeia em fonte grossa e colorida.
- Todo `<svg>` tem `role="img"` e um `<title>` que descreve a cena, para leitor de tela.
- Antes de fechar, confira sobreposições: balão em cima do rosto, objeto tampando um texto, texto saindo do estouro.

## Tamanho e responsividade

- **`viewBox` de 400 de largura** e proporção perto de 4:3 (400×300 ou 400×320). Desenho panorâmico (800×300) vira uma tirinha minúscula no celular.
- Texto dentro do SVG com `font-size` de no mínimo 13 a 15 nessa escala (fica com ~12 a 14 px num celular de 390 px); títulos de balão com 20 ou mais. Frase longa não vai no desenho, vai na legenda em HTML.
- No desktop, quadro e legenda lado a lado em grid (`minmax(0,1.25fr) minmax(0,1fr)`), alternando o lado a cada quadro; abaixo de ~760 px, empilhe (desenho em cima, legenda embaixo) e desfaça a alternância.
- Legenda com `min-width: 0` e `max-width` de ~46ch; corpo com 18 px ou mais.
- Nada de largura fixa em px; nenhuma rolagem horizontal.

## Paleta e tema

No estilo gibi, o painel desenhado é **papel impresso**: fundo creme, tinta escura e cores fixas, iguais nos dois temas, com borda grossa e sombra dura (`box-shadow: 7px 7px 0`), como um quadrinho colado na página. Só a página em volta muda no modo escuro:

```css
:root { --fundo:#fbf3e4; --texto:#2a1f14; --nota:#fde68a; --sombra:#2a1f14; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { --fundo:#1a1611; --texto:#f5ecdc; --nota:#3d2f12; --sombra:#000; color-scheme: dark } }
:root[data-theme="dark"] { --fundo:#1a1611; --texto:#f5ecdc; --nota:#3d2f12; --sombra:#000; color-scheme: dark }
body { background: var(--fundo); color: var(--texto); }
.painel { background:#fffaf0; border:4px solid #2a1f14; border-radius:16px; box-shadow:7px 7px 0 var(--sombra); overflow:hidden }
```

Cores vivas: amarelo, verde, azul, vermelho, rosa, sem cara de bandeira nacional.

Nos outros estilos, a ideia é a mesma (o painel tem cores fixas, iguais nos dois temas, e só a página em volta muda), com a paleta do estilo: editorial com um fundo profundo ou areia (`#14213d`, `#f3e3cf`), um destaque quente (`#ef6f52`, `#f2b544`) e azuis intermediários; infográfico em fundo claro (`#f7f5f0`) com tinta `#1c2533` e uma cor por categoria; isométrico em pastéis com faces em dois tons; colagem com papel kraft e cores de recorte. Borda grossa e sombra dura são do gibi; nos outros, borda fina (2 px) ou nenhuma.

## Layout da página

- Coluna de até ~1040 px, margem lateral de 16 px no celular (`padding-left: max(16px, env(safe-area-inset-left, 0px))` e o mesmo à direita).
- Muito espaço entre quadros: a página se lê rolando, como um gibi.
- Títulos numa fonte com personalidade (`"Baloo 2"`, com fallback `system-ui`), corpo legível (`"Nunito"` ou fonte do sistema).
- "Onde a comparação falha" como bilhetinho (fundo `--nota`, borda tracejada, levemente torto); "Resumo de bolso" como cartão que caiba num print.

## Se der, confira no celular

Quando houver navegador ou ferramenta de preview, olhe a página uma vez a 390 px e a 1280 px, nos temas claro e escuro, antes de entregar. Procure rolagem horizontal, texto pequeno demais no desenho e sobreposições.

## Esqueleto

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Juros, desenhado</title>
  <style>/* paleta + layout acima */</style>
</head>
<body>
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><!-- filtro de grão (ou rabisco, no gibi), patterns, <symbol> do personagem --></defs></svg>
  <header class="capa">
    <h1>Juros, ou: o aluguel do dinheiro</h1>
    <p class="vo">Quem pega dinheiro emprestado paga aluguel por ele.</p>
    <figure class="painel"><svg role="img" viewBox="0 0 400 300"><title>...</title>...</svg></figure>
  </header>

  <section class="quadro">
    <figure class="painel">
      <svg role="img" viewBox="0 0 400 320"><title>O dono da venda, de avental, anota na caderneta o fiado de uma cliente no balcão</title><g filter="url(#grao)">...</g></svg>
    </figure>
    <div class="legenda">
      <h2><span class="num">1</span> O fiado na caderneta</h2>
      <p>Duas frases, no máximo.</p>
    </div>
  </section>
  <!-- mais quadros -->

  <aside class="falha">
    <h2>Onde a comparação falha</h2>
    <ul><li>...</li></ul>
  </aside>

  <section class="bolso">
    <h2>Resumo de bolso</h2>
    <ul><li>...</li><li>...</li><li>...</li></ul>
  </section>
</body>
</html>
```

## Erros comuns

- Diagrama de caixa e seta no lugar de cena; bonequinho de palito sem rosto nem lugar.
- Desenho decorativo que não explica nada (um ícone de "dinheiro" ao lado do texto).
- `viewBox` largo demais: no celular vira tirinha ilegível.
- Seis quadros com seis universos diferentes: a pessoa perde o fio.
- Balão, objeto ou estouro tampando o rosto do personagem ou outro texto.
- Todas as pessoas da página com o mesmo tom de pele.
- Pessoa real desenhada em vez de mostrada em foto; ou foto sem crédito.
- Personagem fantasiado de "brasileiro típico" (chapéu de palha, camisa da seleção, nome folclórico) sem motivo na história.
