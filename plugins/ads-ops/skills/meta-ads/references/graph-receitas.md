# Receitas pelo Graph e pela API

Procedimentos que já deram certo (e tropeços que já custaram retrabalho) fora do caminho feliz do conector tipado. Tudo aqui é genérico: IDs de conta, página, Instagram, pixel, beneficiário e pagador vêm da referência local do projeto (o mapa da conta), nunca deste arquivo. **Acesso e permissões mudam: teste ao vivo antes de dizer "não dá".**

## Sumário

1. Transporte e limites do Graph
2. Anunciante verificado no Brasil
3. Tráfego para o perfil do Instagram com post existente
4. Conjunto novo pela cópia
5. Teto de frequência
6. Formulário de lead
7. Biblioteca de Anúncios
8. Prévia do anúncio por link
9. Post impulsionado: anúncios do post e orgânico × pago
10. Segmentação de menores de idade (13–17)

## 1. Transporte e limites do Graph

- Em conector genérico que manda os parâmetros na query string, **array vazio some**: `special_ad_categories` vai como a string `"[]"`. Objetos e arrays vão como JSON serializado em string.
- Uns 30 POSTs seguidos estouram o limite da conta ("User request limit reached"). Espace o lote e faça a releitura pelo conector tipado, que não disputa a mesma cota de escrita.
- Batch do Graph (`batch` no nó raiz) roda, mas algumas rotas quebram ao receber uma lista como resposta. Confira o resultado por GET depois, objeto por objeto.

## 2. Anunciante verificado no Brasil

Criar conjunto numa conta sem anunciante declarado falha com subcode **3858634** ("O anunciante está ausente"). Mande no conjunto:

```json
{
  "regional_regulated_categories": ["BRAZIL_REGULATION", "VOLUNTARY_VERIFICATION"],
  "regional_regulation_identities": {
    "universal_beneficiary": "<BENEFICIARY_ID>",
    "universal_payer": "<PAYER_ID>"
  }
}
```

Os IDs de beneficiário e pagador são da conta: leia de um conjunto vivo da mesma conta (`GET /{adset_id}?fields=regional_regulation_identities`) ou do mapa da conta.

## 3. Tráfego para o perfil do Instagram com post existente

- Campanha `OUTCOME_TRAFFIC`.
- Conjunto: `optimization_goal=VISIT_INSTAGRAM_PROFILE`, `destination_type=INSTAGRAM_PROFILE`, `promoted_object={"page_id":"<PAGE_ID>"}`.
- Criativo de post existente: `object_id` = página, `instagram_user_id`, `source_instagram_media_id` do post, CTA `VIEW_INSTAGRAM_PROFILE` com o link do perfil.
- Um post por conjunto: na releitura, confira `source_instagram_media_id` em cada anúncio.
- Pixel em `tracking_specs` de todo anúncio, mesmo quando o conjunto não otimiza para o pixel: a Meta só preenche sozinha quando a otimização é `OFFSITE_CONVERSIONS`, e conjunto de Alcance, perfil ou formulário fica sem. Formato: `[{"action.type":["offsite_conversion"],"fb_pixel":["<PIXEL_ID>"]}]`.

## 4. Conjunto novo pela cópia

A regra está na seção "Duplicar" do SKILL.md. O detalhe que falta lá: com `deep_copy: false` (irmão com 3 anúncios ou mais, porque a cópia síncrona estoura com 3 objetos filhos), traga os anúncios depois, um a um, com `POST /{ad_id}/copies` passando `adset_id` do conjunto novo e `status_option: PAUSED`.

## 5. Teto de frequência

Depois que o conjunto começa a entregar, `frequency_control_specs` não aceita edição (erro 100, subcode **3858722**). Para mudar, só duplicando o conjunto. Um teto apertado (ex.: 2 exibições a cada 7 dias) num público pequeno pode travar a entrega, então o teto se decide antes de ativar, e entra no plano.

## 6. Formulário de lead

- `POST /{page_id}/leadgen_forms` exige **token da página**, não o de usuário. Na mesma execução, leia `GET /{page_id}?fields=access_token` e passe o valor como `access_token` da criação. Nunca devolva o token na resposta, e tire o `paging` das respostas: o `paging.next` traz o token na URL.
- Anúncio de formulário com par feed+stories (`asset_feed_spec`): `link_urls: [{"website_url": "https://fb.me/"}]` e `call_to_actions: [{"type": "SIGN_UP", "value": {"lead_gen_form_id": "<FORM_ID>"}}]`.

## 7. Biblioteca de Anúncios

Leitura de anúncios de concorrentes. Não mostra gasto nem venda, então não serve para dizer que um concorrente vai pior.

- **Conector tipado** (`ads_library_search`): devolve título do link, página, `page_id`, data de início e URL do snapshot, do mais novo para o mais antigo, no máximo 50, sem paginação e sem o texto do anúncio. Bom para confirmar se uma página tem anúncio ativo (`page_ids`) e pegar o `page_id`. Cada chamada de 50 custa uns 10 mil tokens.
- **API crua** (`/ads_archive`): costuma voltar negada sem a permissão do app (erro 10, subcode 2332002).
- **Página pública por navegador headless**, sem login: `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=BR&media_type=all&search_type=keyword_unordered&q=<termo>`. Entrega os ~25 primeiros anúncios com texto inteiro, data de início, "N anúncios usam esse criativo" e o destino (em `a[href*="l.facebook.com/l.php"]`, parâmetro `u`). A rolagem não carrega mais. Por página: `search_type=page&view_all_page_id=<page_id>`.
- **Bloqueio:** contexto novo a cada busca bloqueia depois de 2 buscas. Com perfil persistente (`launchPersistentContext`), uma aba e 8 a 12 s entre buscas, cerca de 6 em 10 voltam. As vazias vêm em sequência e voltam ao repetir mais tarde. **Resultado vazio não prova ausência de anúncio:** confira pelo conector tipado.
- **Página de um anúncio** (`/ads/library/?id=<ad_archive_id>`) abre mesmo quando a busca por palavra volta vazia e traz o texto; as imagens saem baixando os `img[src*=scontent]` pelo próprio contexto do navegador. Caminho bom: o conector tipado com `page_ids` lista os IDs, e a página de cada ID dá o conteúdo.
- **Anúncio de parceria** (criador + marca) aparece como "<criador> com <marca>" e sai na lista pela página da marca, com título vazio. No texto da página, a "Identificação da biblioteca" vem antes do conteúdo.
- Na biblioteca do Brasil só aparece anúncio comercial **ativo**: o que foi desligado some.

## 8. Prévia do anúncio por link

`GET /{ad_id}?fields=name,preview_shareable_link` devolve um link `https://fb.me/...` que abre a prévia oficial. Serve para pôr em relatório ou mandar para aprovação. Em ambientes que bloqueiam `*.fbcdn.net`, as thumbnails não baixam; o link de prévia é o caminho.

## 9. Post impulsionado: achar os anúncios e não confundir orgânico com pago

Verificação operacional antes de impulsionar de novo ou de mexer num post já anunciado. Relatório de desempenho fica fora desta skill.

- **Achar os anúncios de um post:** liste `act_<id>/ads` com `creative{source_instagram_media_id}` e compare com o ID da mídia.
- **`/{media_id}/insights` do Instagram conta só o orgânico.** Num post impulsionado o pago fica de fora (já se viu 1,3 mil no Insights contra 500 mil no pago), então não use esse número para decidir se o post "já rodou".
- O campo de seguidores por anúncio no conector tipado é `instagram_profile_follow_v2`; no Graph cru, `instagram_follows` é inválido.
- Impulsionamento feito pelo app do Instagram pode cair numa conta de anúncios que o token não enxerga. Se o gasto não aparece em nenhuma conta visível, diga isso em vez de tratar o resultado como orgânico sem aviso.

## 10. Segmentação de menores de idade (13–17)

Vale para qualquer faixa abaixo de 18 (13–14, 13–17, 16–17). **Nem todo objetivo aceita menores:** a Meta limita os objetivos, as otimizações e os posicionamentos disponíveis para esse público. Confira as regras atuais antes de montar o plano e nunca presuma que um objetivo serve só porque serve para maiores. A regra geral está no SKILL.md: não misture menor e maior no mesmo conjunto.

- **Público pequeno limita a entrega em qualquer tipo de campanha**, não só em Alcance. Com menores isso aparece mais porque as restrições da Meta já encolhem o público. Subentrega aí é limitação da ferramenta, não defeito da campanha: contorne pela segmentação e pela geo, dentro dos objetivos que a Meta libera para menores.
- Além das regras da plataforma, a comunicação com menores segue a regulação do país (no Brasil, o ECA e as normas de publicidade para crianças e adolescentes). Isso vale para criativo, copy e oferta, não só para o targeting: se o plano tocar nisso, sinalize ao usuário antes de subir.

- `targeting`: `age_min`/`age_max` dentro de 13–17, sem interesses nem comportamentos e com `advantage_audience: 0`, porque o teto rígido de idade exige isso. Como `targeting` substitui o objeto inteiro, mande geo, idade e `advantage_audience` juntos.
- Geo fina pode não sobreviver. Releia `targeting` depois de criar e compare com o que foi enviado.
- `quality_ranking` volta `UNKNOWN` para público menor de idade. Isso não é erro e não pede correção.
- Com Advantage+ placements, a entrega pode aparecer em posicionamentos inesperados (Status do WhatsApp, Threads, Explorar). Leia o breakdown por posicionamento antes de afirmar onde o anúncio rodou.
