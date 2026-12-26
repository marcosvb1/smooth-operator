// Desenho isométrico: x desce para a direita, y desce para a esquerda, z sobe.
const C = 0.866;
module.exports = (ox, oy, s) => {
  const P = (x, y, z = 0) => [ox + (x - y) * C * s, oy + ((x + y) / 2 - z) * s].map(n => +n.toFixed(1));
  const poli = (pts, cor, extra = '') => `<path d="M${pts.map(p => P(...p).join(' ')).join('L')}Z" fill="${cor}" ${extra}/>`;
  const caixa = (x, y, z, w, d, h, [topo, esq, dir]) =>
    poli([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], esq) +
    poli([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], dir) +
    poli([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], topo);
  // retângulos colados nas faces: esq = plano y constante, dir = plano x constante
  const naEsq = (x, y, z, w, h, cor) => poli([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], cor);
  const naDir = (x, y, z, d, h, cor) => poli([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]], cor);
  const noTopo = (x, y, z, w, d, cor) => poli([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], cor);
  const texto = (t, p, plano, tam, cor, ancora = 'middle') => {
    const m = { esq: `${C},.5,0,1`, dir: `${C},-.5,0,1`, topo: `${C},.5,-${C},.5` }[plano];
    return `<text transform="matrix(${m},${P(...p)})" text-anchor="${ancora}" font-size="${tam}" font-weight="800" fill="${cor}">${t}</text>`;
  };
  const gente = (x, y, z, { pele, cabelo, roupa, sombra, calca = '#24406b', longo, celular, vira = 1, e = 1 }) => {
    const [a, b] = P(x, y, z);
    return `<g transform="translate(${a},${b}) scale(${e * vira},${e})"><ellipse rx="11" ry="5" fill="#14213d" opacity=".22"/>
<path d="M-6 -20 L-5.500 -1 h4.500 L0 -17 L1.500 0 h4.500 L6 -20Z" fill="${calca}"/>
<path d="M-7 -1.500 h6 v3 h-6Z M1 -.5 h7 v3 h-7Z" fill="#14213d"/>
<path d="M-7.500 -39 Q0 -43 7.500 -39 L8 -18 H-8Z" fill="${roupa}"/><path d="M2 -41 Q6 -41 7.500 -39 L8 -18 H3.500Z" fill="${sombra}"/>
<path d="M-7 -37 L-10 -27 L-7 -19" fill="none" stroke="${roupa}" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>
${celular ? `<path d="M7 -37 L11 -28" stroke="${sombra}" stroke-width="4.200" stroke-linecap="round"/><path d="M11 -28 L16 -33" stroke="${pele}" stroke-width="3.400" stroke-linecap="round"/><rect x="14.500" y="-41" width="6" height="10" rx="1.300" fill="#14213d"/><rect x="15.500" y="-40" width="4" height="7.500" fill="#ffe6a8"/>` : `<path d="M7 -37 L10 -27 L8 -19" fill="none" stroke="${sombra}" stroke-width="4.200" stroke-linecap="round" stroke-linejoin="round"/>`}
${longo ? `<path d="M-7.500 -51 Q-9 -40 -6 -35 H5 Q7 -42 6 -50Z" fill="${cabelo}"/>` : ''}
<rect x="-2.200" y="-44" width="4.400" height="5" fill="${pele}"/><ellipse cy="-49.500" rx="6" ry="7" fill="${pele}"/>
<path d="M-6.800 -48 C-8 -59 5 -60 6.800 -51 C3 -54 -1 -54 -3 -52 C-3.500 -50 -5 -47 -6.800 -48Z" fill="${cabelo}"/></g>`;
  };
  const etiqueta = (x, y, t, fundo = '#14213d', cor = '#fff', tam = 13.5) => {
    const w = t.length * tam * 0.57 + 22;
    return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="13" fill="${fundo}"/><text y="4.800" text-anchor="middle" font-size="${tam}" font-weight="700" fill="${cor}">${t}</text></g>`;
  };
  const moeda = (x, y, z, r = 7) => { const [a, b] = P(x, y, z); return `<g transform="translate(${a},${b})"><ellipse cy="2.500" rx="${r}" ry="${r * .58}" fill="#c98a1e"/><ellipse rx="${r}" ry="${r * .58}" fill="#f7c95c"/><ellipse rx="${r * .6}" ry="${r * .33}" fill="#e5a935"/></g>`; };
  return { P, poli, caixa, naEsq, naDir, noTopo, texto, gente, etiqueta, moeda };
};
