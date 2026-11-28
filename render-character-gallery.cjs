const fs = require('fs');
const vm = require('vm');
const sharp = require('sharp');

function el() { return { children: [], style: {}, classList: {}, append(...items) { this.children.push(...items); }, appendChild(item) { this.children.push(item); }, replaceChildren() {}, setAttribute() {} }; }
const els = new Map();
const context = {
  document: {
    head: el(),
    getElementById(id) { if (!els.has(id)) els.set(id, el()); return els.get(id); },
    querySelector(selector) { return selector === '.hero' ? el() : null; },
    createElement: el
  },
  window: {},
  MutationObserver: class { observe() {} },
  URL: {},
  setTimeout() {}
};
vm.createContext(context);
vm.runInContext(fs.readFileSync('dist/characters-v11.js', 'utf8'), context);
const makeSvg = context.window.XGPYCharacters.svg;
const types = [
  ['DULL','无聊'],['AWKS','尬王'],['FLEX','装货'],['DUMB','纯傻'],
  ['WHAT','已读乱回'],['NPCS','人机'],['SALT','阴阳大师'],['JOKE','小丑'],
  ['MEME','抽象圣体'],['FAKE','假笑怪'],['BOSS','爹味大师'],['YAPP','话痨'],
  ['NORM','老实人'],['HYPE','气氛组'],['DRAM','戏精'],['WILD','发疯文学']
];
const width = 1810, height = 2340, tileW = 405, tileH = 490, gap = 20, x0 = 65, y0 = 240;
const labelSvg = (code, label, x, y) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="405" height="85"><text x="0" y="38" font-size="42" font-weight="900" fill="#c6ff86" font-family="Arial, sans-serif">${code}</text><text x="0" y="77" font-size="27" font-weight="700" fill="#fff" font-family="Noto Sans CJK SC, sans-serif">${label}</text></svg>`);
(async () => {
  const layers = [];
  for (let i = 0; i < types.length; i++) {
    const [code, label] = types[i];
    const x = x0 + (i % 4) * (tileW + gap);
    const y = y0 + Math.floor(i / 4) * (tileH + gap);
    const avatar = await sharp(Buffer.from(makeSvg(code))).resize(385, 385).png().toBuffer();
    layers.push({ input: avatar, left: x + 10, top: y });
    layers.push({ input: await sharp(labelSvg(code, label)).png().toBuffer(), left: x + 10, top: y + 389 });
  }
  const heading = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="150"><text x="0" y="76" fill="#fff" font-size="78" font-weight="900" font-family="Arial,sans-serif">XGPY</text><text x="275" y="75" fill="#c6ff86" font-size="58" font-weight="800" font-family="Noto Sans CJK SC,sans-serif">笑格屁呀 · 16 种角色总览</text><text x="2" y="122" fill="#9ca5b4" font-size="25" font-family="Noto Sans CJK SC,sans-serif">ORIGINAL CHARACTER COLLECTION · V11</text></svg>`);
  layers.push({ input: await sharp(heading).png().toBuffer(), left: 70, top: 47 });
  const out = 'xgpy-16-characters.png';
  await sharp({ create: { width, height, channels: 4, background: '#131721' } }).composite(layers).png().toFile(out);
  console.log(out);
})().catch(err => { console.error(err); process.exitCode = 1; });
