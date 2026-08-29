// T18: 过渡材质的结构断言。
//
// 动效是唯一一类"跑起来才看得见"的东西 —— 帧条与 CDP 回放抓得住它当天的样子,
// 抓不住半年后有人加了一条 keyframes 却忘了配 reduced-motion 兜底。这一套就是
// 把 T18 定下来的四条约束钉成静态检查:
//
//   1. styles.css 里每一条 @keyframes 都被用到,每一个被用到的名字都有定义;
//   2. 每一个"会动"的选择器,在 prefers-reduced-motion 块里都被点过名 ——
//      少一个,就是 reduced-motion 下会有一段动画照播;
//   3. 可见节点上不许裸 removeChild:退场统一走 fadeOutAndRemove,
//      例外必须在同一行写 /*motion-ok:…*/ 说明理由;
//   4. render.js 的 TR_MS / fx.js 的 FX_MS 与 CSS 里的 animation-duration 对得上;
//   5. 880Hz 方波的 `tick` 已退役(四个调用点全部改判),且 UI 用到的每一种音色
//      在 audio.js 里都有分支。
//
// 全部是文本层面的检查,不需要浏览器 —— 跑得起 node 就跑得起它。
import { readFileSync } from 'node:fs';

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error('FAIL:', m); } };

const CSS = readFileSync('src/styles.css', 'utf8');
const RENDER = readFileSync('src/ui/render.js', 'utf8');
const FX = readFileSync('src/ui/fx.js', 'utf8');
const AUDIO = readFileSync('src/audio/audio.js', 'utf8');
const UI_FILES = ['render', 'scene-ui', 'board', 'market-ui', 'ledger', 'screens', 'seat-screens', 'boot', 'fx']
  .map(n => ['src/ui/' + n + '.js', readFileSync('src/ui/' + n + '.js', 'utf8')]);
/* 注释里提到 removeChild / sfx("tick") 的地方(通常正是解释"为什么不再这么写"的那一段)
   不该被当成调用点。先把 /*motion-ok…*​/ 换成哨兵,再剃掉其余块注释,行号保持不变。 */
function stripBlockComments(src) {
  return src
    .replace(/\/\*motion-ok[\s\S]*?\*\//g, m => '/@MOTIONOK@' + ' '.repeat(Math.max(0, m.length - 12)))
    .replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
}
const UI_CODE = UI_FILES.map(([n, s]) => [n, stripBlockComments(s)]);

/* ---------- 把 CSS 拆成「规则块」与「reduced-motion 块」 ---------- */
/* 注释先剃掉:注释里出现的 animation: / removeChild 都不是代码。 */
const cssNoComments = CSS.replace(/\/\*[\s\S]*?\*\//g, '');

/* 收集所有 @media 里带 prefers-reduced-motion: reduce 的块的正文(含嵌套花括号) */
function reducedBlocks(src) {
  const out = [];
  const re = /@media[^{]*prefers-reduced-motion:\s*reduce[^{]*\{/g;
  let m;
  while ((m = re.exec(src))) {
    let i = re.lastIndex, depth = 1;
    while (i < src.length && depth > 0) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') depth--;
      i++;
    }
    out.push(src.slice(re.lastIndex, i - 1));
  }
  return out;
}
const RM = reducedBlocks(cssNoComments).join('\n');
ok(RM.length > 500, 'styles.css 里有 prefers-reduced-motion 块');

/* 顶层规则(不含 @media / @keyframes 内部)+ @media 内部规则,都要收 —— 但
   reduced-motion 块自己排除在外,不然它写的 animation:none 会被当成"会动"。 */
function ruleBlocks(src) {
  const rules = [];
  const kfRanges = [];
  const kfRe = /@keyframes\s+[\w-]+\s*\{/g;
  let k;
  while ((k = kfRe.exec(src))) {
    let i = kfRe.lastIndex, d = 1;
    while (i < src.length && d > 0) { if (src[i] === '{') d++; else if (src[i] === '}') d--; i++; }
    kfRanges.push([k.index, i]);
  }
  const inKf = p => kfRanges.some(([a, b]) => p >= a && p < b);
  const re = /([^{}@]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(src))) {
    if (inKf(m.index)) continue;
    rules.push({ sel: m[1].trim().replace(/\s+/g, ' '), body: m[2] });
  }
  return rules;
}
const RULES = ruleBlocks(cssNoComments);
const RM_RULES = ruleBlocks(RM);
const rmSelText = RM_RULES.map(r => r.sel).join(' , ');

/* ---------- 1. keyframes 定义 ↔ 使用 双向闭合 ---------- */
const defined = new Set([...cssNoComments.matchAll(/@keyframes\s+([\w-]+)/g)].map(m => m[1]));
const used = new Set();
for (const r of RULES) {
  for (const m of r.body.matchAll(/animation(?:-name)?\s*:\s*([^;]+)/g)) {
    for (const tok of m[1].split(/[\s,]+/)) if (defined.has(tok)) used.add(tok);
  }
}
ok(defined.size >= 30, '@keyframes 至少 30 条(当前 ' + defined.size + ')');
for (const n of defined) ok(used.has(n), '@keyframes ' + n + ' 有人用(没人用就是死代码)');
for (const n of used) ok(defined.has(n), 'animation 引用的 ' + n + ' 有定义');

/* ---------- 2. 每个会动的选择器都在 reduced-motion 块里被点过名 ---------- */
/* 判据:该选择器里出现的 .class / #id 记号,至少有一个也出现在某条 reduced 规则的
   选择器里。这比"逐字相同"宽,但足以抓住"新加了一条动画,忘了配兜底"这件事。
   已知盲区(review 记录在案,未来在这修):这一节只交叉核对 `animation:` 规则 ——
   靠 `transition:` 驱动的动效(比如某个状态类切换时触发的 transition)不在
   RULES/animatedSels 的收集范围内,少配一条 reduced-motion 兜底不会被这里抓到。
   目前站内动效都走 animation(§12 的规矩),但以后如果有人加 transition 型动效,
   这道检查不会报警 —— 需要单独补一节扫 `transition:` 才能补上。 */
const rmTokens = new Set([...rmSelText.matchAll(/[.#][\w-]+/g)].map(m => m[0]));
const animatedSels = [];
for (const r of RULES) {
  if (!/animation(-name)?\s*:/.test(r.body)) continue;
  if (/animation(-name)?\s*:\s*none/.test(r.body)) continue;
  if (RM_RULES.some(x => x.sel === r.sel && x.body === r.body)) continue;   /* 它本身就在 reduced 块里 */
  animatedSels.push(r.sel);
}
ok(animatedSels.length >= 25, '带 animation 的选择器 ≥25(当前 ' + animatedSels.length + ')');
for (const sel of animatedSels) {
  const toks = [...sel.matchAll(/[.#][\w-]+/g)].map(m => m[0]);
  ok(toks.length > 0 && toks.some(t => rmTokens.has(t)),
     'reduced-motion 兜底覆盖了 `' + sel + '`');
}

/* ---------- 3. 可见节点不许裸 removeChild ---------- */
for (const [name, src] of UI_CODE) {
  src.split('\n').forEach((line, i) => {
    if (!/\.removeChild\(/.test(line)) return;
    ok(line.includes('/@MOTIONOK@'),
       name + ':' + (i + 1) + ' 的 removeChild 必须走 fadeOutAndRemove,或在同一行注明 motion-ok 理由');
  });
}
ok(/function fadeOutAndRemove\(/.test(RENDER), 'render.js 提供 fadeOutAndRemove()');
/* 审计点名的那几类固定层,退场都得报到 ROUTE_OVERLAYS 或自己调 fadeOutAndRemove */
for (const cls of ['ledger-page', 'ending-letter', 'mkt-slip-ov', 'mkt-gong', 'mkt-toast'])
  ok(RENDER.includes(cls), 'clearOverlays 认得 .' + cls);
/* 家人评语故意不在表里:换屏不该把玩家读到一半的一句话拦腰砍掉 */
ok(!/ROUTE_OVERLAYS[\s\S]{0,400}mkt-remarks/.test(RENDER),
   '.mkt-remarks 不在 ROUTE_OVERLAYS 里(它靠自己的计时器淡出)');

/* ---------- 4. JS 时长常量 ↔ CSS animation-duration ---------- */
function cssDurMs(sel) {
  for (const r of RULES) {
    if (r.sel !== sel) continue;
    const m = r.body.match(/animation\s*:[^;]*?([\d.]+)s/);
    if (m) return Math.round(parseFloat(m[1]) * 1000);
  }
  return null;
}
function jsNum(src, re) { const m = src.match(re); return m ? +m[1] : null; }
/* TR_MS.paper.out / gate.out / burn.out ←→ .sec-out-* 的时长 */
ok(jsNum(RENDER, /paper:\{out:(\d+)/) === cssDurMs('.sec-out-paper'), 'TR_MS.paper.out == .sec-out-paper 时长');
ok(jsNum(RENDER, /gate:\s*\{out:(\d+)/) !== null, 'TR_MS.gate.out 有值');
ok(jsNum(RENDER, /burn:\s*\{out:(\d+)/) === cssDurMs('.sec-out-burn'), 'TR_MS.burn.out == .sec-out-burn 时长');
ok(jsNum(RENDER, /paper:\{out:\d+,in:(\d+)/) === cssDurMs('.sec-in-paper'), 'TR_MS.paper.in == .sec-in-paper 时长');
ok(jsNum(RENDER, /burn:\s*\{out:\d+,in:(\d+)/) === cssDurMs('.sec-in-burn'), 'TR_MS.burn.in == .sec-in-burn 时长');
/* FX_MS ←→ .fx-* 的时长(T18 之前就有的约定,这里第一次钉住) */
const FX_MS = {};
for (const m of FX.matchAll(/"(fx-[\w-]+)":\s*(\d+)/g)) FX_MS[m[1]] = +m[2];
ok(Object.keys(FX_MS).length >= 8, 'FX_MS 至少 8 条');
for (const k in FX_MS) {
  const d = cssDurMs('.' + k);
  if (d === null) continue;                       /* 少数 fx 的时长挂在子选择器上 */
  ok(d === FX_MS[k], 'FX_MS["' + k + '"]=' + FX_MS[k] + ' == CSS ' + d + 'ms');
}

/* ---------- 5. 音:tick 退役 + 每种用到的音色都有分支 ---------- */
ok(!/kind\s*===\s*["']tick["']/.test(stripBlockComments(AUDIO)), 'audio.js 里 880Hz 方波的 tick 分支已删');
for (const [name, src] of UI_CODE)
  ok(!/(?:_mkSfx|sfx|trSound)\(\s*["']tick["']/.test(src), name + ' 不再调用 sfx("tick")');
const audioKinds = new Set([...stripBlockComments(AUDIO).matchAll(/kind\s*===\s*["']([\w-]+)["']/g)].map(m => m[1]));
const uiKinds = new Set();
for (const [, src] of UI_CODE) {
  for (const m of src.matchAll(/(?:_mkSfx|sfx|trSound)\(\s*["']([\w-]+)["']/g)) uiKinds.add(m[1]);
}
ok(uiKinds.size >= 10, 'UI 用到的音色 ≥10 种(当前 ' + uiKinds.size + ')');
for (const k of uiKinds) ok(audioKinds.has(k), 'audio.js 有 "' + k + '" 的分支');
/* T18 新配的音,一个都不能少 */
for (const k of ['page', 'drawer', 'strike', 'chair', 'gate', 'scorch', 'night', 'slip'])
  ok(audioKinds.has(k), 'T18 新音色 "' + k + '" 在 audio.js 里');

/* ---------- 6. 过渡档次的路由判据还在 ---------- */
ok(/function transitionKind\(/.test(RENDER), 'render.js 有 transitionKind()');
for (const k of ['"burn"', '"night"', '"gate"', '"paper"', '"none"'])
  ok(RENDER.includes(k), 'transitionKind 覆盖档次 ' + k);
ok(/prev\.screen===next\.screen[\s\S]{0,200}return "none"/.test(RENDER),
   '原地重绘(同一 route)不播过渡 —— 否则切语言会在幕上闪一次过片');

console.log(`motion.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
