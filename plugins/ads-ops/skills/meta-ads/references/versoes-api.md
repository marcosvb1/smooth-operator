---
name: Versões da API e defaults que mudam sozinhos
description: Versão usada pelo runner, prazos das versões da Marketing API e mudanças da v26 e da v27 que alteram o resultado sem dar erro.
---

# Versões da API e defaults que mudam sozinhos

O runner usa a **v27.0** (`DEFAULT_API_VERSION` em `scripts/meta_ads_core.py`). `api_version` no JSON do job (`context`) ou no perfil do config, `META_API_VERSION_<PERFIL>` e `META_API_VERSION` trocam a versão: perfil fixado em versão antiga continua nela. O conector oficial escolhe a dele.

Fontes: changelog da Marketing API, [v26.0](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog/version26.0) e [v27.0](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog/version27.0). Conferido em 2026-12-26.

## Prazos

| Versão | Fim |
|---|---|
| v24.0 | 2026-11-10 (já venceu) |
| v25.0 | 2027-02-23 |
| v26.0 e v27.0 | a definir |

Chamada a versão vencida pode falhar ou ser promovida para a seguinte.

## Liga sozinho quando o campo é omitido

| O que liga | Quando | Como desligar |
|---|---|---|
| **Produtos do catálogo sob o anúncio** (v27) | creative sem `product_extensions`, quando a Meta acha um conjunto de produtos que combina com o anúncio. Vale para imagem única e vídeo único em Vendas ou Tráfego, e fica gravado no creative | `degrees_of_freedom_spec: {"creative_features_spec": {"product_extensions": {"enroll_status": "OPT_OUT", "action_metadata": {"type": "MANUAL"}}}}`. O runner já manda em `image_ads` e `video_ads`; em `existing_post_ads` não, porque a Meta não diz se post do Instagram entra na regra; no conector, `advantage_plus_creative_defaults: "OFF"` gravou o opt-out em teste ao vivo (2026-12) |
| **Destino site + Shop** (v26) | creative de Shops Ads elegível, em conta com loja de checkout externo habilitado | `destination_spec: {"destination_type": "WEBSITE_AND_SHOP_OPT_OUT"}`. O runner não manda: só interessa a quem tem essa loja |
| **Público de idade desconhecida** (v26) | posicionamento Status do WhatsApp incluído, sem `user_age_unknown`, em conta habilitada | `user_age_unknown: false`. O changelog cita o campo em `/adcreatives`, sem mostrar o payload: confirme na releitura |
| **Alcance em outros aparelhos** (v27; chega a todas as versões cerca de 90 dias depois do lançamento, data a confirmar) | conjunto de campanha de Vendas, fora de conversão em app, com `user_device` ou `user_os` no targeting | `targeting.targeting_automation.individual_setting.device: 0`. O runner não acrescenta: ponha no `targeting` do input |

## Deixou de funcionar ou passou a ser exigido

- **v26:** `explore` (Instagram) e `story` (Messenger) saíram dos posicionamentos; enquete em anúncio acabou.
- **v26:** campanha de moradia, emprego ou finanças com público restrito precisa de `advantage_audience` explícito, na criação do conjunto e na cópia.
- **v27:** `lookalike_spec` com `country` ou `location_spec` é recusado (na v26 era ignorado calado). A localização vai no `geo_locations` do conjunto.
- **v27:** `POST /{catalog_id}/batch` não funciona mais.
- **v27:** `meta_moment_maker_spec` é recusado para apps de terceiros.
- **v27, formulário de lead:** campo novo `phone_otp_verification_type` (`NOT_ENABLED`, `OTP_REQUIRED`, `OTP_OPTIONAL`). `OTP_OPTIONAL` exige `ad_account_id` de conta elegível.
