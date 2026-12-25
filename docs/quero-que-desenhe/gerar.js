// Gera as imagens do README da skill quero-que-desenhe a partir dos HTML em fontes/.
// Uso (na raiz do repo, com Playwright e Chromium instalados): node docs/quero-que-desenhe/gerar.js
const path = require('path');
const { chromium } = require('playwright');

const aqui = __dirname;
const imagens = [
  { fonte: 'capa.html', saida: 'capa.jpg', largura: 1280, altura: 560, pagina: false },
  { fonte: 'fluxo.html', saida: 'fluxo.png', largura: 1280, altura: 400, pagina: true },
  { fonte: 'estilos.html', saida: 'estilos.jpg', largura: 1280, altura: 800, pagina: true },
  { fonte: 'exemplo.html', saida: 'exemplo.jpg', largura: 390, altura: 800, pagina: true },
];

(async () => {
  const navegador = await chromium.launch();
  for (const img of imagens) {
    const aba = await navegador.newPage({ viewport: { width: img.largura, height: img.altura }, deviceScaleFactor: 2 });
    await aba.goto('file://' + path.join(aqui, 'fontes', img.fonte));
    await aba.waitForTimeout(300);
    await aba.screenshot({ path: path.join(aqui, img.saida), fullPage: img.pagina, ...(img.saida.endsWith('.jpg') ? { type: 'jpeg', quality: 82 } : {}) });
    await aba.close();
    console.log('ok', img.saida);
  }
  await navegador.close();
})();
