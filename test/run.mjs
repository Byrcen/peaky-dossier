import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { JS_ORDER } from '../build-manifest.mjs';

/* DOM 无关子集:排除 src/ui/*(需要 document)与 src/audio/audio.js(需要 AudioContext/window) */
const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');

export function loadSandbox(){
  const ctx = vm.createContext({ console, localStorage: undefined });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

let checks = 0, fails = 0;
export function ok(cond, msg){
  checks++;
  if (!cond) { fails++; console.error('FAIL:', msg); }
}

/* 双语齐全:凡对象上有 *Zh 字段,必有同名 *En 字段且为非空字符串;递归扫描数组/对象 */
function scanBilingual(node, path){
  if (node === null || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach((v, i) => scanBilingual(v, path + '[' + i + ']')); return; }
  for (const k of Object.keys(node)) {
    if (/Zh$/.test(k)) {
      const enKey = k.slice(0, -2) + 'En';
      ok(typeof node[enKey] === 'string' && node[enKey].length > 0, path + '.' + enKey + ' 缺失或为空(与 ' + k + ' 配对)');
    }
    const v = node[k];
    if (v && typeof v === 'object') scanBilingual(v, path + '.' + k);
  }
}

function runSuite(){
  const G = loadSandbox();

  /* —— 迁移原 __selftest 数据断言(原 888-979 行逐条搬来改写为 ok())—— */
  ok(Array.isArray(G.SCENES) && G.SCENES.length === 37, 'SCENES=37');
  ok(Array.isArray(G.CHARACTERS) && G.CHARACTERS.length === 39, 'CHARACTERS=39');
  ok(Array.isArray(G.THREADS) && G.THREADS.length >= 1, 'THREADS 至少 1 条');
  ok(Array.isArray(G.BOARD_PINS) && G.BOARD_PINS.length >= 5, 'BOARD_PINS 至少 5 条');

  const sceneIds = new Set();
  G.SCENES.forEach(function(s){ ok(!sceneIds.has(s.id), 'SCENE id 重复:' + s.id); sceneIds.add(s.id); });
  const charIds = new Set();
  G.CHARACTERS.forEach(function(c){ ok(!charIds.has(c.id), 'CHAR id 重复:' + c.id); charIds.add(c.id); });
  G.SCENES.forEach(function(s){ (s.cast || []).forEach(function(id){ ok(charIds.has(id), 'scene ' + s.id + ' 引用了不存在的人物 ' + id); }); });
  const pinIds = new Set(G.BOARD_PINS.map(function(p){ return p.id; }));
  G.THREADS.forEach(function(t){
    (t.beatIds || []).forEach(function(id){ ok(sceneIds.has(id), 'thread ' + t.id + ' beatId 无效:' + id); });
    (t.pinIds || []).forEach(function(id){ ok(pinIds.has(id), 'thread ' + t.id + ' pinId 无效:' + id); });
  });
  G.BOARD_PINS.forEach(function(p){
    if (p.kind === 'photo') ok(charIds.has(p.ref), 'pin ' + p.id + ' ref 人物无效:' + p.ref);
    else ok(sceneIds.has(p.ref), 'pin ' + p.id + ' ref 场景无效:' + p.ref);
  });

  /* 双语齐全:凡有 *Zh 字段必有同名 *En(对 SCENES/CHARACTERS/THREADS/CASES/FACTIONS/BOARD_PINS 递归扫描) */
  ['SCENES', 'CHARACTERS', 'THREADS', 'CASES', 'FACTIONS', 'BOARD_PINS'].forEach(function(name){
    scanBilingual(G[name], name);
  });

  /* t()/lang */
  ok(G.t('start') !== 'start' && G.t('start').length > 0, 't(start) 应返回译文');
  G.lang = 'en'; ok(G.t('start') === 'Press start', '英文 t(start) 应为 Press start');
  G.lang = 'zh'; ok(G.t('nope_key') === 'nope_key', '缺失 key 应回退为 key 本身');

  /* idRand / agedPhoto / portraitSvg / shade(纯视觉层) */
  ok(typeof G.idRand === 'function' && G.idRand('x')() === G.idRand('x')(), 'idRand 确定性');
  ok(G.agedPhoto('tommy').indexOf('halftone') > -1, 'agedPhoto 引用共享 defs');
  ok(G.portraitSvg('tommy').indexOf('<rect') === 0 && G.portraitSvg('nobody').length > 0, 'portraitSvg 有底色且未知 id 不炸');
  const _h1 = G.shade('M0 0H86V84H0Z', 30, 3, '#000'), _h2 = G.shade('M0 0H86V84H0Z', 30, 3, '#000');
  ok(_h1.indexOf('clipPath') > -1 && _h1.match(/id="hcl\d+"/)[0] !== _h2.match(/id="hcl\d+"/)[0], 'shade clip id 唯一');
  const TIER_A = ['tommy', 'grace', 'arthur', 'polly', 'john', 'ada', 'michael', 'campbell', 'alfie', 'luca', 'mosley', 'aberama', 'billygrade', 'swing', 'ruby', 'vicente', 'finn', 'holford'];
  TIER_A.forEach(function(id){ ok(typeof G.PORTRAITS[id] === 'function', '缺手绘肖像:' + id); });
  ok(G.variantPortrait(G.charById('lizzie')) !== G.variantPortrait(G.charById('gina')), 'Tier B 变体应人人不同');

  /* 时间序 / 暗线序(原经由 beatsInOrder()/threadOrder() 校验,二者定义于 src/ui/scene-ui.js,
     不在 DOMLESS 子集内;此处直接对底层数据做等价校验) */
  ok(G.SCENES[0].id === 'prologue' && G.SCENES[G.SCENES.length - 1].id === 'finale-end', '时间序应 prologue→终幕');
  const _sapphire = G.THREADS.filter(function(t){ return t.id === 'sapphire'; })[0];
  ok(!!_sapphire && _sapphire.beatIds.length >= 2 && _sapphire.beatIds[0] === 's3-grace' && _sapphire.beatIds[_sapphire.beatIds.length - 1] === 's6-ruby', '蓝宝石暗线序应 grace→ruby');

  /* --- 案件数据层 --- */
  ['pin-vicente', 'pin-finn', 'pin-holford'].forEach(function(id){ ok(pinIds.has(id), '应存在新图钉 ' + id); });
  /* 开局那一刻 state 上就该有开盘夜要用的两棵子树(存档形状见 test/save.test.mjs) */
  ok(G.state.cases && typeof G.state.cases.examined === 'object', 'state.cases.examined 应存在');
  ok(G.state.cases.night && typeof G.state.cases.night.bets === 'object', 'state.cases.night.bets 应存在');
  ok(Array.isArray(G.CASES) && G.CASES.length >= 7, 'CASES 应至少 7 案');
  const caseIds = new Set();
  G.CASES.forEach(function(c){
    ok(!caseIds.has(c.id), 'CASE id 重复:' + c.id); caseIds.add(c.id);
    (c.evidence || []).forEach(function(e){ ok(sceneIds.has(e.scene), 'case ' + c.id + ' 证物场景无效:' + e.scene); });
    ok((c.steps || []).length >= 1, 'case ' + c.id + ' 至少 1 步');
    (c.steps || []).forEach(function(st, i){
      if (st.kind === 'accuse') {
        ok(st.suspects.indexOf(st.answer) > -1, 'case ' + c.id + ' step' + i + ' answer 不在 suspects 内');
        st.suspects.forEach(function(p){ ok(pinIds.has(p), 'case ' + c.id + ' suspect 图钉无效:' + p); });
      } else if (st.kind === 'connect') {
        ok(st.links && st.links.length >= 1, 'case ' + c.id + ' connect 应有 links');
        st.links.forEach(function(L){ ok(pinIds.has(L[0]) && pinIds.has(L[1]), 'case ' + c.id + ' connect 图钉无效:' + L); });
      } else if (st.kind === 'predict') {
        ok(sceneIds.has(st.beforeScene), 'case ' + c.id + ' predict beforeScene 无效:' + st.beforeScene);
        ok(st.options.length >= 2 && st.options[st.answer], 'case ' + c.id + ' predict 选项/答案无效');
      } else ok(false, 'case ' + c.id + ' step' + i + ' 未知 kind:' + st.kind);
    });
    (c.revealSeq || []).forEach(function(id){ ok(sceneIds.has(id), 'case ' + c.id + ' revealSeq 场景无效:' + id); });
    (c.seeds || []).concat(c.closes || []).forEach(function(th){
      ok(G.THREADS.some(function(t){ return t.id === th; }), 'case ' + c.id + ' 暗线 id 无效:' + th);
    });
  });

  /* --- 数据回查(engine/rules.js)---
     旧推理判定层(caseStatus/accuseCorrect/connectMatches/linkExpectedAt/
     ratingFromCost/threadLit)随该玩法一并删除,对应断言同批删除;剩下的五个
     回查函数按"id → 数据"这一条契约验。 */
  ok(typeof G.caseById === 'function' && G.caseById('c5-leak').titleEn === 'The informant', 'caseById 应能查到案');
  ok(G.caseById('nope-such-case') === undefined, 'caseById 未知 id 返回 undefined,不抛');
  ok(G.caseIndex('c1-mole') === 0 && G.caseIndex('c7-fog') === G.CASES.length - 1, 'caseIndex 给出案序');
  ok(G.caseIndex('nope-such-case') === -1, 'caseIndex 未知 id 返回 -1');
  ok(G.charById('tommy').nameEn === 'Tommy Shelby', 'charById 应能查到人');
  ok(G.sceneById('prologue').id === 'prologue', 'sceneById 应能查到幕');
  ok(G.pinById('pin-tommy').kind === 'photo', 'pinById 应能查到图钉');
  ['charById', 'sceneById', 'pinById'].forEach(function(fn){
    ok(G[fn]('nope-such-id') === undefined, fn + ' 未知 id 返回 undefined,不抛');
  });

  return { G, checks, fails };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const r = runSuite();
  console.log(`checks: ${r.checks}, failures: ${r.fails}`);
  process.exit(r.fails ? 1 : 0);
}
