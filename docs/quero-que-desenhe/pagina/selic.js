// Cenas do exemplo da Selic, em estilo editorial.
const svg = (titulo, corpo) => `<svg role="img" viewBox="0 0 400 320" font-family="Inter,system-ui,sans-serif"><title>${titulo}</title>${corpo}</svg>`;
const etiqueta = (x, y, t, fundo = '#14213d', cor = '#fff', tam = 14) => { const w = t.length * tam * .56 + 24; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="14" fill="${fundo}"/><text y="5" text-anchor="middle" font-size="${tam}" font-weight="700" fill="${cor}">${t}</text></g>`; };
const banheiro = `<defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f5a86"/><stop offset="1" stop-color="#1c3560"/></linearGradient>
<pattern id="z" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 0H40M0 0V40" stroke="#fff" stroke-opacity=".1" stroke-width="2"/></pattern>
<linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef6f52"/><stop offset="1" stop-color="#ffc49a" stop-opacity=".45"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f5"/><stop offset="1" stop-color="#d6f0ff" stop-opacity=".5"/></linearGradient>
<radialGradient id="l"><stop offset="0" stop-color="#ffe6a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6a8" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="320" fill="url(#p)"/><rect width="400" height="268" fill="url(#z)"/><circle cx="300" cy="40" r="170" fill="url(#l)"/>`;
const chuveiro = (x, y) => `<g transform="translate(${x},${y})"><path d="M-30 0 H30 L38 14 H-38Z" fill="#e9e2d4"/><path d="M8 0 H30 L38 14 H14Z" fill="#c4bba9"/><rect x="-38" y="14" width="76" height="6" rx="3" fill="#9aa3b2"/></g>`;
const jatos = (x, y, h, cor) => [-30, -20, -10, 0, 10, 20, 30].map((d, k) => `<rect x="${x + d * 1.1 - 2}" y="${y}" width="4" height="${h - (k % 2) * 14}" rx="2" fill="${cor}"/>`).join('');
// pessoa em pé, de roupão; braço direito estendido até (bx,by)
const deRoupao = (x, y, { pele, tom, cabelo, roupao, sombra, bx, by, boca, sobr }) => `<g transform="translate(${x},${y})">
<ellipse cy="2" rx="38" ry="7" fill="#14213d" opacity=".3"/>
<path d="M-13 -44 L-14 -6 M12 -44 L13 -6" stroke="${tom}" stroke-width="13" stroke-linecap="round"/>
<path d="M-27 0 q0 -9 12 -9 h7 v9Z M4 0 v-9 h7 q12 0 13 9Z" fill="#ef6f52"/>
<path d="M-27 -158 C-34 -120 -33 -70 -30 -38 H30 C34 -72 34 -120 27 -158 C14 -168 -14 -168 -27 -158Z" fill="${roupao}"/>
<path d="M10 -164 C20 -163 26 -160 27 -154 C34 -120 34 -72 30 -38 H14Z" fill="${sombra}"/>
<path d="M-10 -165 L4 -128 L12 -165Z" fill="${tom}"/><path d="M-12 -166 L3 -126 L-2 -38 M14 -166 L3 -126" fill="none" stroke="${sombra}" stroke-width="5"/>
<path d="M-31 -102 H31 V-91 H-32Z" fill="${sombra}"/><path d="M-4 -98 l-7 26 M0 -98 l5 24" stroke="${sombra}" stroke-width="6" stroke-linecap="round"/>
<path d="M-24 -148 L-39 -118 L-26 -94" fill="none" stroke="${roupao}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="-92" r="7.500" fill="${pele}"/>
<path d="M24 -148 L${bx * .62} ${by * .62 - 56}" stroke="${sombra}" stroke-width="17" stroke-linecap="round"/>
<path d="M${bx * .62} ${by * .62 - 56} L${bx} ${by}" stroke="${pele}" stroke-width="11" stroke-linecap="round"/><path d="M${bx} ${by} l13 -5 M${bx} ${by} l14 1 M${bx} ${by} l11 7" stroke="${pele}" stroke-width="5" stroke-linecap="round"/>
<rect x="-7" y="-181" width="15" height="21" fill="${tom}"/>
<ellipse cy="-198" rx="20" ry="23" fill="${pele}"/><ellipse cx="-19" cy="-196" rx="4" ry="6" fill="${tom}"/>
<path d="M-21 -199 C-26 -228 6 -234 18 -216 C23 -210 21 -205 19 -203 C10 -213 -4 -214 -11 -208 C-13 -203 -15 -198 -21 -199Z" fill="${cabelo}"/>
<circle cx="4" cy="-198" r="2.200" fill="#14213d"/><circle cx="14" cy="-198" r="2.200" fill="#14213d"/>
<path d="${sobr}" stroke="${cabelo}" stroke-width="2.600" stroke-linecap="round" fill="none"/><path d="M10 -196 l3 6 h-4" stroke="${tom}" stroke-width="2" fill="none" stroke-linecap="round"/>${boca}</g>`;
const chao = `<path d="M0 268H400V320H0Z" fill="#c9b99c"/><path d="M0 268H400V274H0Z" fill="#e6d8bd"/>`;

function capa() { // a mão no registro
  let marcas = ''; for (let k = 0; k <= 10; k++) { const a = Math.PI * (1.15 - k * .13); marcas += `<path d="M${200 + Math.cos(a) * 92} ${178 - Math.sin(a) * 92}L${200 + Math.cos(a) * 104} ${178 - Math.sin(a) * 104}" stroke="${k < 5 ? '#8fd0f5' : '#ef8f6b'}" stroke-width="6" stroke-linecap="round"/>`; }
  return svg('Ilustração editorial: na parede de azulejo de um banheiro, uma mão gira um registro grande de chuveiro para o lado da água fria; a etiqueta marca Selic em 13,75 por cento ao ano', `${banheiro}
<rect x="188" y="-4" width="24" height="120" fill="#c4bba9"/><rect x="188" y="-4" width="9" height="120" fill="#efe8da"/>${marcas}
<ellipse cx="208" cy="190" rx="82" ry="80" fill="#0d1a36" opacity=".35"/>
<circle cx="200" cy="178" r="78" fill="#e9e2d4"/><path d="M200 100 A78 78 0 0 1 200 256 A92 92 0 0 0 200 100Z" fill="#c4bba9"/><circle cx="200" cy="178" r="56" fill="#f6f1e6"/>
<g transform="rotate(-38 200 178)"><rect x="184" y="96" width="32" height="112" rx="16" fill="#ef6f52"/><path d="M204 96 a16 16 0 0 1 12 16 V192 a16 16 0 0 1 -12 16Z" fill="#c9553d"/></g>
<circle cx="200" cy="178" r="20" fill="#d4502f"/><circle cx="195" cy="172" r="7" fill="#f59a80"/>
<!-- mão -->
<path d="M430 330 L330 262 L252 178 L212 140 L176 128 L156 150 L188 172 L214 214 L282 300 L330 340Z" fill="none"/>
<path d="M420 236 C350 226 290 196 238 146 L196 176 C236 236 306 290 400 330Z" fill="#8d5a3b"/><path d="M400 330 C306 290 236 236 196 176 L204 170 C250 226 322 268 420 296Z" fill="#744628"/>
<path d="M300 176 L430 214 V340 H352 L258 254Z" fill="#8f9bb0"/><path d="M258 254 L352 340 H430 V300 C360 300 304 270 272 240Z" fill="#717e95"/>
<path d="M300 176 L258 254" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
<g stroke-linecap="round" fill="none"><path d="M236 150 C212 124 186 112 162 116" stroke="#8d5a3b" stroke-width="23"/><path d="M226 160 C204 138 180 128 156 134" stroke="#9a6644" stroke-width="21"/><path d="M216 170 C198 154 178 146 158 152" stroke="#8d5a3b" stroke-width="19"/><path d="M212 182 C196 178 184 172 172 176" stroke="#7f4f33" stroke-width="18"/></g>
<g fill="#d9a98a"><ellipse cx="157" cy="114" rx="7" ry="5.500" transform="rotate(-8 157 114)"/><ellipse cx="152" cy="133" rx="6.500" ry="5"/></g>
<g font-size="17" font-weight="800"><text x="58" y="196" text-anchor="middle" fill="#a9dcf8">fria</text><text x="334" y="122" text-anchor="middle" fill="#ffb49c">quente</text></g>
${etiqueta(200, 36, 'Selic: 13,75% ao ano', '#f2b544', '#14213d', 17)}`);
}
function quente() {
  return svg('Ilustração editorial: num banheiro cheio de vapor, a água sai quente demais do chuveiro; um homem de roupão testa com a mão e recua, de olhos arregalados; a etiqueta diz preços subindo', `${banheiro}
<path d="M400 34 H292 V62" fill="none" stroke="#c4bba9" stroke-width="12"/>${chuveiro(292, 62)}${jatos(292, 86, 176, 'url(#q)')}${chao}
<ellipse cx="292" cy="284" rx="66" ry="10" fill="#ef8f6b" opacity=".55"/>
<g fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="9" stroke-linecap="round"><path d="M352 220 q-14 -20 0 -40 t0 -40 t0 -36"/><path d="M234 118 q-12 -16 0 -32 t0 -34"/><path d="M380 250 q-12 -18 0 -36 t0 -36"/></g>
${deRoupao(120, 300, { pele: '#f6d7c3', tom: '#e3b797', cabelo: '#7a4a2a', roupao: '#f2b544', sombra: '#d99a28', bx: 122, by: -124, sobr: 'M-1 -209 q5 -5 9 -1 M11 -210 q5 -4 8 1', boca: '<ellipse cx="9" cy="-184" rx="4" ry="5" fill="#6b2a20"/>' })}
<path d="M88 78 q-9 12 0 17 q9 -5 0 -17Z" fill="#8fd0f5"/>${etiqueta(104, 34, 'preços subindo', '#ef6f52', '#fff', 16)}`);
}
const emPe = (x, y, { pele, tom, cabelo, roupa, sombra, calca, olha = 1, longo, bracos }) => `<g transform="translate(${x},${y}) scale(${olha},1)"><ellipse cy="2" rx="32" ry="6" fill="#14213d" opacity=".25"/>
<path d="M-9 -88 L-11 -7 M9 -88 L11 -7" stroke="${calca}" stroke-width="17" stroke-linecap="round"/><path d="M-23 0 q0 -9 12 -9 h9 v9Z M4 0 v-9 h9 q12 0 14 9Z" fill="#14213d"/>
<path d="M-23 -156 C-28 -128 -26 -104 -22 -82 H22 C27 -104 28 -128 23 -156 C12 -164 -12 -164 -23 -156Z" fill="${roupa}"/><path d="M8 -161 C18 -160 23 -157 23 -152 C28 -128 27 -104 22 -82 H11Z" fill="${sombra}"/>
${longo ? `<path d="M-19 -192 C-26 -170 -24 -154 -16 -146 H8 V-190Z" fill="${cabelo}"/>` : ''}<rect x="-6" y="-176" width="13" height="19" fill="${tom}"/><ellipse cy="-191" rx="17" ry="20" fill="${pele}"/><ellipse cx="-16" cy="-189" rx="3.500" ry="5" fill="${tom}"/>
<path d="M-18 -191 C-23 -217 5 -222 16 -206 C20 -201 18 -197 16 -195 C8 -203 -3 -205 -9 -200 C-11 -195 -13 -190 -18 -191Z" fill="${cabelo}"/>
<circle cx="4" cy="-191" r="1.900" fill="#14213d"/><circle cx="12" cy="-191" r="1.900" fill="#14213d"/><path d="M1 -199 l6 -1.500 M10 -200.500 l5 2" stroke="${cabelo}" stroke-width="2.200" stroke-linecap="round"/><path d="M4 -178 q4 -3 8 0" stroke="#6b2a20" stroke-width="2" fill="none" stroke-linecap="round"/>${bracos}</g>`;
function loja() {
  return svg('Ilustração editorial: numa loja de eletrodomésticos, um casal olha uma geladeira; a placa mostra a parcela mais cara por causa dos juros, e os dois desistem de comprar agora', `<defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7dcb4"/><stop offset="1" stop-color="#f3c9a0"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9e2ee"/></linearGradient><radialGradient id="l"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="320" fill="url(#p)"/><circle cx="282" cy="40" r="140" fill="url(#l)"/><rect width="400" height="22" fill="#14213d"/><g fill="#ffe6a8"><rect x="60" y="22" width="60" height="6" rx="3"/><rect x="252" y="22" width="60" height="6" rx="3"/></g>
<!-- prateleira ao fundo -->
<g transform="translate(0,14)"><rect x="6" y="96" width="172" height="8" fill="#b9793f"/><rect x="6" y="170" width="172" height="8" fill="#b9793f"/><rect x="18" y="56" width="62" height="40" rx="4" fill="#24406b"/><rect x="23" y="61" width="52" height="28" fill="#5b8fd6"/><path d="M23 61h22l-14 28h-8Z" fill="#8fb4e6"/><rect x="102" y="62" width="56" height="34" rx="5" fill="#d4502f"/><rect x="108" y="68" width="32" height="22" rx="2" fill="#3a2418"/><circle cx="150" cy="74" r="3" fill="#ffe6a8"/><circle cx="150" cy="84" r="3" fill="#ffe6a8"/><path d="M26 170 v-26 q0 -12 14 -12 h8 q14 0 14 12 v26Z" fill="#2f8f8b"/><rect x="104" y="136" width="48" height="34" rx="5" fill="#e9e2d4"/><circle cx="128" cy="153" r="12" fill="#5f6b7d"/></g>
<path d="M0 262H400V320H0Z" fill="#c98f63"/><path d="M0 262H400V268H0Z" fill="#e2b084"/>
<!-- geladeira -->
<ellipse cx="312" cy="286" rx="62" ry="9" fill="#14213d" opacity=".25"/><rect x="258" y="74" width="104" height="210" rx="10" fill="url(#g)"/><path d="M340 74 h12 q10 0 10 10 v190 q0 10 -10 10 h-12Z" fill="#b7c4d6"/><path d="M258 146 H362" stroke="#9fb0c6" stroke-width="4"/><rect x="268" y="104" width="7" height="32" rx="3.500" fill="#5f6b7d"/><rect x="268" y="158" width="7" height="58" rx="3.500" fill="#5f6b7d"/>
<!-- placa de preço -->
<g transform="translate(314,206) rotate(-5)"><rect x="-54" y="-38" width="112" height="84" rx="8" fill="#14213d" opacity=".2"/><rect x="-58" y="-43" width="112" height="84" rx="8" fill="#fde047"/><text x="-2" y="-22" text-anchor="middle" font-size="14" font-weight="700" fill="#14213d">em 12 vezes</text><text x="-2" y="6" text-anchor="middle" font-size="25" font-weight="800" fill="#c23a22">+ juros</text><path d="M-2 14 l11 13 h-7 v9 h-8 v-9 h-7Z" fill="#c23a22"/></g>
${emPe(88, 302, { pele: '#5a3825', tom: '#4a2e1e', cabelo: '#1d1410', roupa: '#3b6fb6', sombra: '#2b5590', calca: '#24304e', bracos: '<path d="M-20 -148 L-30 -118 L-22 -90" fill="none" stroke="#3b6fb6" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="-86" r="6" fill="#5a3825"/><path d="M20 -148 L33 -122" stroke="#2b5590" stroke-width="13" stroke-linecap="round"/><path d="M33 -122 L13 -168" stroke="#5a3825" stroke-width="9" stroke-linecap="round"/>' })}
${emPe(170, 306, { pele: '#e8b893', tom: '#d19d76', cabelo: '#a3462a', roupa: '#2f8f6b', sombra: '#247356', calca: '#7a4b6b', longo: 1, bracos: '<path d="M-20 -148 L-31 -120 L-14 -108" fill="none" stroke="#2f8f6b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 -148 L30 -118 L10 -108" fill="none" stroke="#247356" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14 -108 L8 -112 M10 -108 L-8 -106" stroke="#e8b893" stroke-width="9" stroke-linecap="round"/>' })}
${etiqueta(128, 48, 'melhor esperar', '#14213d', '#fff', 15)}`);
}
function espera() {
  return svg('Ilustração editorial: no mesmo banheiro, a água fria azul já saiu do registro mas ainda está no meio do cano; do chuveiro ainda cai água morna, e o homem de roupão espera com a mão estendida', `${banheiro}
<g fill="none" stroke-linejoin="round"><path d="M372 214 V34 H232 V62" stroke="#c4bba9" stroke-width="22"/><path d="M372 214 V34 H318" stroke="#5bb4ea" stroke-width="12"/><path d="M322 34 H232 V62" stroke="#ef8f6b" stroke-width="12"/></g>
<circle cx="372" cy="222" r="21" fill="#e9e2d4"/><path d="M372 201 a21 21 0 0 1 0 42 a28 28 0 0 0 0 -42Z" fill="#c4bba9"/><rect x="367" y="204" width="10" height="26" rx="5" fill="#d4502f" transform="rotate(-50 372 222)"/>
${chuveiro(232, 62)}${jatos(232, 86, 178, 'url(#q)')}${chao}<ellipse cx="232" cy="284" rx="62" ry="10" fill="#ef8f6b" opacity=".4"/>
<g transform="translate(308,120)"><circle r="27" fill="#0d1a36" opacity=".3" cx="3" cy="4"/><circle r="27" fill="#f3e3cf"/><circle r="22" fill="#fffaf0"/><path d="M0 0V-14M0 0L10 6" stroke="#14213d" stroke-width="3.500" stroke-linecap="round"/></g>
${deRoupao(84, 300, { pele: '#f6d7c3', tom: '#e3b797', cabelo: '#7a4a2a', roupao: '#f2b544', sombra: '#d99a28', bx: 104, by: -122, sobr: 'M0 -207 h8 M11 -207 h7', boca: '<path d="M4 -184 h9" stroke="#6b2a20" stroke-width="2.400" stroke-linecap="round"/>' })}
${etiqueta(308, 166, 'leva meses', '#f2b544', '#14213d', 15)}`);
}
module.exports = { capa, quente, loja, espera };
