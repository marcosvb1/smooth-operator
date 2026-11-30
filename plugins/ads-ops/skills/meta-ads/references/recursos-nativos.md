# Recursos nativos da conta (acima dos objetivos)

Recursos do Meta Ads que não dependem de objetivo, público nem faixa etária: valem para Alcance, Leads, Vendas, Tráfego etc. Não os trate como parte do guia de um objetivo.

## Teste A/B (split test)

**O que é.** A Meta divide o público entre as variantes (células) sem sobreposição e compara uma variável pelo KPI principal. O padrão é custo por resultado, e só o KPI principal decide o vencedor; os secundários só aparecem no relatório. O teste pode ser no nível de campanha, conjunto ou anúncio. Cada célula tem exatamente 1 entidade, do mesmo nível e da mesma conta, e **publicada** (rascunho não vale).

**O que ele responde.** Ele compara o que difere entre as variantes. Dois conjuntos que diferem no criativo fazem um teste de criativo. Para testar localização, teto de frequência ou lance, os conjuntos têm de diferir **só** nisso, senão o resultado mistura variáveis.

**Elegibilidade.** Rode a checagem antes de propor (`ads_experiment_check_eligibility` no conector oficial).
- Pede no mínimo 2 entidades. Com 1 só, a checagem recusa.
- Não vale para campanha de Reach & Frequency (compra reservada). Alcance comum (`OUTCOME_AWARENESS` com `REACH`) **é elegível**.
- As entidades não podem estar em outro estudo ativo, e campanha iOS 14 (SKAN) não entra.

**Criar.**
- O início é a partir de amanhã, no fuso da conta. O fim padrão é em 7 dias, e o KPI padrão é custo por resultado.
- Criar o estudo com os conjuntos pausados não mexe nos conjuntos nem gasta: o estudo fica "Planned". Para coletar dado, as entidades precisam estar ligadas, e ligar é decisão do usuário, como qualquer ativação.
- Criar estudo é escrita: entra no plano e espera o OK, como o resto.

**Durante a janela.** Não edite as entidades do estudo, porque isso compromete o resultado, e deixe rodar a duração inteira. Antes de propor qualquer edição numa entidade, confira se ela está num estudo ativo (`ads_experiment_list_tests`).

**Desfazer.** Use `end_test_now`, que encerra e guarda o que coletou (preferível), ou `cancel`, que encerra sem resultados.

**Lift não é A/B.** O estudo de incrementalidade (Conversion Lift) é outro recurso. Serve para conversão e pede volume (na ordem de US$ 5 mil de gasto e 500 conversões em 90 dias) e sinal de qualidade (CAPI com boa correspondência). Não serve para Alcance, que tem o Brand Lift. Confira os requisitos atuais na checagem antes de prometer.
