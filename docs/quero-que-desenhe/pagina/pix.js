// Cenas do exemplo do Pix, em estilo isométrico.
const iso = require('./iso');
const svg = (titulo, corpo) => `<svg role="img" viewBox="0 0 400 320" font-family="Inter,system-ui,sans-serif"><title>${titulo}</title>${corpo}</svg>`;
const ceu = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="320" fill="url(#${id})"/>`;
const CORAL = ['#fde0d3', '#f0a088', '#dd7f66'], AZUL = ['#e3ecfb', '#aebfe6', '#8b9fd0'], AREIA = ['#fff7e4', '#efdcb4', '#dcc391'];
const A = { pele: '#8d5a3b', cabelo: '#1d1410', roupa: '#f2b544', sombra: '#d99a28', longo: 1 };
const B = { pele: '#f6d7c3', cabelo: '#b8b2a6', roupa: '#2f8f6b', sombra: '#247356' };
const J = { pele: '#c98e62', cabelo: '#3a2418', roupa: '#ef6f52', sombra: '#d4502f' };

function janelas(i, x, y, z, larg, fundo, cols, lins, cor) {
  let s = '';
  for (let l = 0; l < lins; l++) for (let c = 0; c < cols; c++) {
    const pz = z + 14 + l * 17;
    s += i.naEsq(x + 6 + c * (larg - 6) / cols, y + fundo, pz, (larg - 6) / cols - 6, 9, cor);
    s += i.naDir(x + larg, y + 6 + c * (fundo - 6) / cols, pz, (fundo - 6) / cols - 6, 9, cor);
  }
  return s;
}

function capa() {
  const i = iso(200, 92, 1); let s = ceu('c', '#dcebfb', '#f7f3ea');
  s += i.caixa(0, 0, -10, 212, 212, 10, ['#dcebd8', '#a9c9ab', '#8fb393']);
  s += i.noTopo(84, 84, 0, 128, 26, '#5f6b7d') + i.noTopo(84, 84, 0, 26, 128, '#5f6b7d');
  for (let k = 0; k < 5; k++) s += i.noTopo(118 + k * 19, 96, 0, 10, 2.5, '#f7f3ea') + i.noTopo(96, 118 + k * 19, 0, 2.5, 10, '#f7f3ea');
  // Banco Central, ao fundo
  s += i.caixa(8, 8, 0, 72, 72, 8, AREIA);
  s += i.caixa(14, 14, 8, 60, 60, 50, ['#3a5486', '#24406b', '#1b3157']);
  for (let k = 0; k < 5; k++) s += i.naEsq(18 + k * 12, 75, 8, 5, 44, '#f2b544') + i.naDir(75, 18 + k * 12, 8, 5, 44, '#d99a28');
  s += i.caixa(10, 10, 58, 68, 68, 9, AREIA) + i.caixa(26, 26, 67, 36, 36, 8, AREIA);
  // bancos A (esquerda) e B (direita)
  s += i.caixa(10, 128, 0, 52, 52, 66, CORAL) + janelas(i, 10, 128, 0, 52, 52, 3, 3, '#fff1c9');
  s += i.caixa(128, 10, 0, 52, 52, 66, AZUL) + janelas(i, 128, 10, 0, 52, 52, 3, 3, '#fff1c9');
  // arvores
  for (const [x, y] of [[70, 196], [196, 70], [128, 128]]) { const [a, b] = i.P(x, y); s += `<ellipse cx="${a}" cy="${b}" rx="9" ry="4" fill="#14213d" opacity=".15"/><rect x="${a - 1.5}" y="${b - 12}" width="3" height="12" fill="#8a6a4a"/><circle cx="${a}" cy="${b - 20}" r="11" fill="#6fae7d"/><path d="M${a + 2} ${b - 31} a11 11 0 0 1 0 22 q6 -11 0 -22Z" fill="#558f64"/>`; }
  // caminho do dinheiro
  const ponto = (x, y, z) => i.P(x, y, z).join(' ');
  s += `<path d="M${ponto(36, 154, 70)} Q${ponto(44, 104, 128)} ${ponto(44, 46, 80)} Q${ponto(104, 44, 128)} ${ponto(154, 36, 70)}" fill="none" stroke="#d4502f" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  s += i.moeda(36, 154, 74, 10) + i.moeda(154, 36, 74, 10) + i.moeda(44, 46, 82, 10);
  s += i.gente(98, 176, 0, { ...A, celular: 1 }) + i.gente(178, 98, 0, { ...B, celular: 1, vira: -1 });
  s += i.etiqueta(200, 34, 'Banco Central') + i.etiqueta(70, 262, 'seu banco', '#d4502f') + i.etiqueta(330, 262, 'o outro banco', '#3f5fa8');
  return svg('Ilustração isométrica: uma maquete de cidade com o Banco Central ao fundo e um banco de cada lado; moedas saem do prédio da esquerda, passam pelo Banco Central e chegam ao da direita, enquanto duas pessoas na rua olham o celular', s);
}

function chave() {
  const i = iso(196, 120, 1); let s = ceu('c', '#e8f0fb', '#f7f3ea');
  s += i.caixa(0, 0, -8, 190, 190, 8, ['#ead9bd', '#cdb48c', '#b99d72']);
  for (let k = 1; k < 5; k++) s += i.noTopo(k * 38, 0, 0, 1, 190, '#dcc7a4') + i.noTopo(0, k * 38, 0, 190, 1, '#dcc7a4');
  // paredes
  s += i.poli([[0, 0, 0], [190, 0, 0], [190, 0, 104], [0, 0, 104]], '#b9cdea') + i.poli([[0, 0, 0], [0, 190, 0], [0, 190, 104], [0, 0, 104]], '#cfdef3');
  // painel com a lista (parede do fundo, à direita)
  s += i.naEsq(16, 1, 22, 160, 74, '#14213d');
  s += i.texto('APELIDO', [28, 1, 82], 'esq', 10, '#f2b544', 'start') + i.texto('CONTA', [106, 1, 82], 'esq', 10, '#f2b544', 'start');
  [['celular', 'banco A'], ['e-mail', 'banco B'], ['CPF', 'banco C']].forEach(([a, b], k) => {
    const z = 60 - k * 17;
    if (k === 1) s += i.naEsq(21, 1, z - 2, 150, 16, '#ef6f52');
    s += i.texto(a, [28, 1, z + 2], 'esq', 11.5, '#fff', 'start') + i.texto(b, [106, 1, z + 2], 'esq', 11.5, '#fff', 'start');
  });
  // arquivo de gavetas na outra parede
  s += i.caixa(0, 36, 0, 26, 118, 62, ['#f6d894', '#e5b65a', '#d9a441']);
  for (let c = 0; c < 4; c++) for (let l = 0; l < 3; l++) s += i.naDir(26.1, 41 + c * 28, 5 + l * 19, 23, 15, '#f2c469') + i.naDir(26.2, 49 + c * 28, 11 + l * 19, 7, 3, '#8a5f1c');
  // atendente, balcão e cliente
  s += i.gente(82, 74, 0, { ...J, longo: 1 });
  s += i.caixa(66, 96, 0, 92, 24, 30, ['#fff7e4', '#3f69a8', '#2f5288']) + i.naEsq(72, 120.1, 5, 80, 20, '#5682c2');
  s += i.caixa(92, 102, 30, 24, 12, 3, ['#fff', '#d5dbe8', '#b9c2d6']);
  s += i.gente(122, 158, 0, { ...A, celular: 1 });
  s += i.etiqueta(110, 38, 'chave = apelido', '#d4502f');
  return svg('Ilustração isométrica: um balcão de informações; na parede, uma lista liga apelidos, como celular, e-mail e CPF, à conta de cada pessoa; a atendente achou a linha pedida pela cliente, que está com o celular na mão', s);
}

function gavetas() {
  const i = iso(200, 112, 1); let s = ceu('c', '#e6ebf6', '#f7f3ea');
  s += i.caixa(0, 0, -8, 196, 196, 8, ['#e4e7ee', '#b9c0cf', '#a3abbd']);
  s += i.poli([[0, 0, 0], [196, 0, 0], [196, 0, 92], [0, 0, 92]], '#24406b') + i.poli([[0, 0, 0], [0, 196, 0], [0, 196, 92], [0, 0, 92]], '#2f5288');
  s += i.naEsq(0, .5, 84, 196, 8, '#f2b544') + i.naDir(.5, 0, 84, 196, 8, '#f7c95c');
  const cofre = (x, y, cor, nome) => {
    let t = i.caixa(x, y, 0, 58, 50, 62, cor);
    t += i.naEsq(x + 5, y + 50.1, 6, 48, 50, '#fff7e4') + i.naEsq(x + 8, y + 50.2, 9, 42, 44, '#14213d');
    for (let k = 0; k < 2; k++) t += i.naEsq(x + 8, y + 50.3, 9 + k * 22, 42, 2, '#5f6b7d');
    return t + i.texto(nome, [x + 29, y + 26, 62], 'topo', 11, '#14213d');
  };
  const pilha = (x, y, n) => { let t = ''; for (let k = 0; k < n; k++) t += i.moeda(x, y, k * 4.5, 10); return t; };
  s += cofre(112, 14, AZUL, 'BANCO B') + cofre(14, 72, CORAL, 'BANCO A');
  // esteira entre os cofres
  s += i.caixa(56, 136, 0, 126, 26, 14, ['#5f6b7d', '#3a4660', '#2b354c']);
  for (let k = 0; k < 8; k++) s += i.noTopo(62 + k * 15, 139, 14.1, 2, 20, '#7d8a9e');
  s += i.moeda(76, 149, 18, 9) + i.moeda(106, 149, 18, 9) + i.moeda(136, 149, 18, 9);
  s += pilha(40, 146, 3) + pilha(156, 92, 7) + pilha(178, 100, 5);
  s += i.gente(96, 100, 0, { ...J });
  const [ax, ay] = i.P(168, 149, 18); s += `<path d="M${ax - 8} ${ay - 9} l15 9 l-15 1Z" fill="#f2b544"/>`;
  s += i.etiqueta(84, 128, '− R$ 50', '#d4502f') + i.etiqueta(322, 112, '+ R$ 50', '#247356') + i.etiqueta(200, 34, 'dentro do Banco Central');
  return svg('Ilustração isométrica: sala dentro do Banco Central com um cofre para cada banco; uma esteira leva moedas do cofre do banco A, que perde 50 reais, para o do banco B, que ganha 50 reais', s);
}

function noite() {
  const i = iso(200, 118, 1); let s = ceu('c', '#14213d', '#3d4f86');
  s += '<g fill="#f3e3cf" opacity=".8">' + [[40, 40], [90, 74], [150, 28], [262, 44], [372, 96], [24, 120], [230, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.3"/>`).join('') + '</g><circle cx="338" cy="50" r="20" fill="#ffe6a8"/><circle cx="346" cy="44" r="17" fill="#1b2a4e"/>';
  s += i.caixa(0, 0, -10, 190, 190, 10, ['#4c5d86', '#2c3a60', '#222e4e']);
  s += i.noTopo(0, 134, 0, 190, 40, '#333f5e');
  for (let k = 0; k < 6; k++) s += i.noTopo(8 + k * 32, 153, .1, 18, 2.5, '#c7cbd6');
  s += i.caixa(4, 4, 0, 46, 60, 82, ['#5a6ea3', '#3b4c7c', '#314069']) + janelas(i, 4, 4, 0, 46, 60, 2, 3, '#2a3659') + i.naDir(50.1, 36, 48, 17, 9, '#ffe6a8');
  // luz da barraca
  const [lx, ly] = i.P(112, 88); s += `<defs><radialGradient id="l"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient></defs><ellipse cx="${lx}" cy="${ly}" rx="118" ry="60" fill="url(#l)"/>`;
  // barraca
  for (const [x, y] of [[70, 34], [146, 34]]) s += i.caixa(x, y, 0, 4, 4, 96, ['#d9b98a', '#a87c4a', '#8f6538']);
  s += i.gente(112, 62, 6, { ...J, longo: 1 });
  s += i.caixa(70, 74, 0, 80, 24, 28, ['#f6d894', '#e2563f', '#b93f2b']) + i.naEsq(76, 98.1, 5, 68, 17, '#fff4e0') + i.texto('PASTEL', [110, 98.2, 9], 'esq', 13, '#b93f2b');
  for (const [x, y] of [[84, 84], [96, 88], [108, 84], [122, 86]]) { const [a, b] = i.P(x, y, 29); s += `<path d="M${a - 7} ${b} q7 -10 14 0Z" fill="#e5a935"/><path d="M${a - 7} ${b} h14" stroke="#b97a1a" stroke-width="1.5"/>`; }
  s += i.caixa(70, 96, 0, 4, 4, 88, ['#d9b98a', '#a87c4a', '#8f6538']) + i.caixa(146, 96, 0, 4, 4, 88, ['#d9b98a', '#a87c4a', '#8f6538']);
  for (let k = 0; k < 8; k++) { const x = 64 + k * 11.5; s += i.poli([[x, 28, 106], [x + 11.5, 28, 106], [x + 11.5, 106, 88], [x, 106, 88]], k % 2 ? '#fff4e0' : '#ef6f52') + i.poli([[x, 106, 88], [x + 11.5, 106, 88], [x + 11.5, 106, 80], [x, 106, 80]], k % 2 ? '#e6d6b8' : '#d4502f'); }
  s += i.poli([[156, 28, 106], [156, 106, 88], [156, 28, 88]], '#b93f2b');
  s += i.gente(62, 124, 0, { ...A, celular: 1 });
  s += i.etiqueta(100, 44, 'domingo, 23h47', '#f2b544', '#14213d') + i.etiqueta(322, 176, 'caiu!', '#247356');
  return svg('Ilustração isométrica: noite de domingo, uma barraca de pastel acesa na rua; a cliente paga pelo celular e o dinheiro cai na hora para a vendedora', s);
}
module.exports = { capa, chave, gavetas, noite };
