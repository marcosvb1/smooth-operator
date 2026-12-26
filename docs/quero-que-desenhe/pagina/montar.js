// Monta a página de divulgação da skill num arquivo só: node docs/quero-que-desenhe/pagina/montar.js
// Reaproveita os blocos de ../fontes e as cenas de pix.js e selic.js.
const fs = require('fs'), path = require('path');
const aqui = n => path.join(__dirname, n);
const fonte = n => fs.readFileSync(aqui('../fontes/' + n), 'utf8');
const pix = require('./pix'), selic = require('./selic');

let seq = 0; // cada SVG ganha ids próprios, porque a página junta desenhos que repetiam nomes
const isola = svg => {
  const n = 'd' + seq++;
  return svg.replace(/\bid="([^"]+)"/g, `id="${n}$1"`).replace(/url\(#([^)]+)\)/g, (m, id) => svg.includes(`id="${id}"`) ? `url(#${n}${id})` : m).replace(/href="#([^"]+)"/g, (m, id) => svg.includes(`id="${id}"`) ? `href="#${n}${id}"` : m);
};
const isolaTudo = h => h.replace(/<svg[\s\S]*?<\/svg>/g, isola);
const miolo = (arq, ini) => { const h = fonte(arq); return isolaTudo(h.slice(h.indexOf(ini), h.lastIndexOf('</main>'))); };
const svgs = h => h.match(/<svg[\s\S]*?<\/svg>/g);

const pagina = fonte('pagina.html');
const rel = svgs(pagina).filter(s => s.includes('viewBox="0 0 400 320"'));
const einstein = pagina.match(/src="(data:image\/jpeg[^"]+)"/)[1];
const grao = svgs(pagina)[0];
const capa = isola(svgs(fonte('capa.html'))[0]);

const exemplos = [
  { id: 'pix', nome: 'Pix', estilo: 'isométrico', resumo: 'Por que cai na hora, até domingo de noite.', titulo: 'Pix, ou: como R$ 50 mudam de banco em segundos', pedido: 'quero que desenhe como funciona o Pix',
    vo: 'Pix é o Banco Central tirando o dinheiro do cofre de um banco e pondo no cofre do outro, em segundos, a qualquer hora.', capa: pix.capa,
    quadros: [
      [pix.chave, 'A chave é um apelido', 'Celular, e-mail ou CPF: a chave aponta para uma conta. Seu banco procura o apelido na lista do Banco Central e mostra o nome de quem vai receber.'],
      [pix.gavetas, 'Cada banco tem um cofre', 'Saem R$ 50 do cofre do seu banco e entram R$ 50 no do outro. Na mesma hora, cada banco acerta o saldo do cliente.'],
      [pix.noite, 'Domingo à noite também', 'O sistema não fecha nem em feriado, e o dinheiro costuma cair em segundos. Confira o nome antes: depois que caiu, não tem botão de desfazer.']],
    falha: ['Não existe cofre com moedas: são números mudando num sistema.', 'Se as duas contas são do mesmo banco, o dinheiro nem passa pelo cofre do Banco Central.', 'O “sem volta” tem exceção: em caso de golpe, dá para pedir a devolução ao seu banco.'],
    bolso: ['Chave é o apelido de uma conta.', 'O Banco Central passa o dinheiro de um banco para o outro.', 'Funciona todo dia, a qualquer hora.'] },
  { id: 'selic', nome: 'Selic', estilo: 'editorial', resumo: 'O que o Banco Central faz quando os preços esquentam.', titulo: 'Selic, ou: o registro do chuveiro da economia', pedido: 'me explica a Selic como se eu tivesse 5 anos',
    vo: 'A Selic é o juro que o Banco Central usa como registro: quando os preços esquentam, ele abre a água fria.', capa: selic.capa,
    quadros: [
      [selic.quente, 'A água esquentou', 'Quando tem mais gente querendo comprar do que coisa para vender, os preços sobem. Quando sobe quase tudo, isso tem nome: <em>inflação</em>.'],
      [selic.loja, 'O crédito esfria', 'Com a Selic alta, a parcela fica mais cara e muita gente adia a compra. Com menos procura, os preços perdem força.'],
      [selic.espera, 'Demora para chegar', 'O efeito leva meses, como água fria andando no cano. Por isso o Copom, o comitê que mexe no registro, se reúne a cada 45 dias, mais ou menos, para ver se acertou.']],
    falha: ['O chuveiro obedece a um registro só. Preço também muda com o dólar, a chuva e as contas do governo.', 'Água fria demais só incomoda. Juro alto demais pode custar emprego.', 'A Selic é a referência. O juro do cartão é bem maior que ela.'],
    bolso: ['Selic sobe: crédito mais caro, preços perdem força.', 'Selic desce: crédito mais barato, a economia acelera.', 'O efeito demora meses.'],
    fonte: 'Selic em 13,75% ao ano: decisão do Copom de 9 de dezembro de 2026.' },
  { id: 'relatividade', nome: 'Relatividade', estilo: 'editorial', resumo: 'Por que o relógio do GPS precisa de correção.', titulo: 'Relatividade, ou: por que o relógio do GPS vem “errado” de fábrica', pedido: 'me explica a relatividade desenhando',
    vo: 'O tempo não passa igual para todo mundo: depende de quão rápido você anda e de quanta gravidade tem por perto.', foto: 1, card: () => rel[2],
    quadros: [
      [() => rel[0], 'Dois relógios, uma rodoviária', 'Visto da plataforma, o relógio de quem passa rápido anda um tiquinho mais devagar. Num ônibus, só um relógio atômico perceberia.'],
      [() => rel[1], 'Lá em cima, o relógio adianta', 'Longe da gravidade da Terra, o relógio do satélite corre mais. Já descontada a velocidade dele, sobram uns 38 milionésimos de segundo por dia (38 µs).'],
      [() => rel[2], 'Sem correção, o mapa erra feio', 'O GPS calcula onde você está pelo tempo que o sinal leva para chegar. Sem corrigir aqueles 38 µs, o erro cresceria uns 11 km por dia.']],
    falha: ['Ônibus de verdade não muda o tempo de um jeito que alguém note.', 'Quem está no ônibus não sente o tempo “devagar”: ali dentro tudo é normal.', 'O satélite não está errado: cada relógio mede certo o próprio tempo.'],
    bolso: ['Velocidade faz o relógio andar mais devagar.', 'Menos gravidade faz o relógio andar mais rápido.', 'O GPS só acerta porque leva isso em conta.'] },
];
const lista = l => `<ul>${l.map(i => `<li>${i}</li>`).join('')}</ul>`;
const vista = e => `<main class="larg vista" id="v-${e.id}" hidden><a class="volta" href="#exemplos">← Todos os exemplos</a>
<header class="topo"><div><h1>${e.titulo}</h1><p class="vo">${e.vo}</p></div>${e.foto ? `<figure class="polaroide"><img src="${einstein}" alt="Foto de Albert Einstein"><figcaption>Albert Einstein, o físico que juntou espaço e tempo numa coisa só.<small>Foto: Orren Jack Turner, 1947. Domínio público, via Wikimedia Commons.</small></figcaption></figure>` : `<figure class="painel">${isola(e.capa())}</figure>`}</header>
${e.quadros.map(([d, t, p], k) => `<section class="quadro"><figure class="painel">${isola(d())}</figure><div><h2><span class="n">${k + 1}</span>${t}</h2><p>${p}</p></div></section>`).join('\n')}
<div class="grade c2 fim"><aside class="cartao falha"><h2>Onde a comparação falha</h2>${lista(e.falha)}</aside><div class="cartao escuro"><h2>Resumo de bolso</h2>${lista(e.bolso)}</div></div>
${e.fonte ? `<p class="fonte">${e.fonte}</p>` : ''}<p class="pedido">O pedido foi: <b>“${e.pedido}”</b>. <a href="#instalar">Instalar a skill</a></p></main>`;
const cmd = c => `<div class="cmd"><code>${c.split(' ').map(t => `<span>${t}</span>`).join(' ')}</code><button type="button" data-c="${c}">Copiar</button></div>`;
const npx = 'npx skills add marcosvb1/smooth-operator --skill quero-que-desenhe';
const desc = 'Skill para o Claude que explica qualquer assunto com desenhos grandes e pouco texto, em português do Brasil.';

const html = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>Quero que desenhe</title>
<meta name="claude:search" content="Página de apresentação da skill quero-que-desenhe, que explica assuntos com desenhos grandes e pouco texto em português. Tem capa ilustrada, três explicações prontas para abrir (Pix, Selic e relatividade), os cinco estilos de desenho e os comandos de instalação.">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${desc}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=JetBrains+Mono:wght@500;700&display=swap">
<style>
${fs.readFileSync(aqui('estilo.css'), 'utf8')}</style></head><body>
${grao}
<main class="larg" id="v-inicio">
<nav><b>quero que desenhe</b><a href="#exemplos">Exemplos</a><a href="#estilos">Estilos</a><a href="#instalar">Instalar</a><a href="https://github.com/marcosvb1/smooth-operator/tree/main/skills/quero-que-desenhe">GitHub</a></nav>
<figure class="capa-home">${capa}</figure>
<header class="abre"><div><h1>Explica desenhando, com pouco texto</h1><p>Uma skill para o Claude. Você pede qualquer assunto e volta uma página com desenhos grandes e comparações do dia a dia.</p></div><div><b>Para instalar</b>${cmd(npx)}</div></header>
<section id="exemplos"><h2>Abra uma explicação pronta</h2><p class="sub">Três pedidos, três páginas.</p>
<div class="grade c3">${exemplos.map(e => `<a class="cartao exemplo" href="#${e.id}"><div class="cena">${isola((e.card || e.capa)())}</div><h3>${e.nome}</h3><p>${e.resumo}</p><b>Abrir a página →</b></a>`).join('')}</div></section>
<section id="estilos"><h2>A mesma cena em cinco estilos</h2><p class="sub">O relógio do satélite de GPS adianta 38 microssegundos por dia.</p>${miolo('estilos.html', '<div class="grade c3">')}</section>
<section><h2>Do pedido à página, em três etapas</h2><p class="sub">O desenho só começa depois que a comparação está de pé.</p>${miolo('fluxo.html', '<div class="etapas">').replace(/stroke="#14213d" stroke-width="2.4"/g, 'stroke="currentColor" stroke-width="2.4"')}</section>
<section><h2>É só pedir do seu jeito</h2><p class="sub">Pedidos assim já acionam a skill.</p>${miolo('uso.html', '<div class="grade c3">').replace('grade c3', 'grade c3 pares')}</section>
<section id="instalar"><h2>Instalar</h2><p class="sub">É de graça e o código é aberto.</p><div class="grade c2 instala"><div class="cartao"><h3>No Claude Code</h3><p>Um comando de cada vez.</p>${cmd('/plugin marketplace add marcosvb1/smooth-operator')}${cmd('/plugin install quero-que-desenhe@smooth-operator')}</div><div class="cartao"><h3>Pelo terminal</h3><p>Uma linha só.</p>${cmd(npx)}</div></div></section>
<footer>Licença MIT. O código está no <a href="https://github.com/marcosvb1/smooth-operator">GitHub</a>.</footer>
</main>
${exemplos.map(vista).join('\n')}
<script>
{
  const vistas = ['pix', 'selic', 'relatividade'], $ = id => document.getElementById(id);
  const rota = () => {
    const h = location.hash.slice(1), v = vistas.includes(h) ? h : 'inicio';
    ['inicio', ...vistas].forEach(n => { $('v-' + n).hidden = n !== v; });
    if (v !== 'inicio' || !h) scrollTo({ top: 0, behavior: 'instant' }); else $(h)?.scrollIntoView({ behavior: 'instant' });
  };
  addEventListener('hashchange', rota);
  if (location.hash) rota();
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-c]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.c); b.textContent = 'Copiado'; }
    catch { getSelection().selectAllChildren(b.previousElementSibling); b.textContent = 'Selecionado'; }
    setTimeout(() => { b.textContent = 'Copiar'; }, 1800);
  });
}
</script></body></html>
`;
fs.writeFileSync(aqui('index.html'), html);
console.log('ok index.html', Math.round(html.length / 1024) + ' KB');
