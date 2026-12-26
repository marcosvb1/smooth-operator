// Gera as imagens do README da skill quero-que-desenhe a partir dos HTML em fontes/.
// Uso (na raiz do repo, com Playwright e Chromium instalados): node docs/quero-que-desenhe/gerar.js
const path = require('path');
const { chromium } = require('playwright');

const aqui = __dirname;
const imagens = [
  { fonte: 'capa.html', saida: 'capa.jpg', largura: 1280, altura: 600, pagina: false },
  { fonte: 'pagina.html', saida: 'pagina.png', largura: 960, altura: 400, pagina: true },
  { fonte: 'estilos.html', saida: 'estilos.png', largura: 960, altura: 400, pagina: true },
  { fonte: 'fluxo.html', saida: 'fluxo.png', largura: 960, altura: 400, pagina: true },
  { fonte: 'uso.html', saida: 'uso.png', largura: 960, altura: 400, pagina: true },
  { fonte: 'dentro.html', saida: 'dentro.png', largura: 960, altura: 400, pagina: true },
];

(async () => {
  const navegador = await chromium.launch();
  for (const img of imagens) {
    const aba = await navegador.newPage({ viewport: { width: img.largura, height: img.altura }, deviceScaleFactor: 2 });
    await aba.goto('file://' + path.join(aqui, 'fontes', img.fonte));
    await aba.waitForTimeout(300);
    await aba.screenshot({ path: path.join(aqui, img.saida), fullPage: img.pagina, omitBackground: true, ...(img.saida.endsWith('.jpg') ? { type: 'jpeg', quality: 82 } : {}) });
    await aba.close();
    console.log('ok', img.saida);
  }
  await navegador.close();
})();
