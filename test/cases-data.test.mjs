// Task 8: 账房席 c1 样板案数据 — validation over CASES[*].markets (generic; covers future cases too).
// Self-contained vm sandbox loader (same pattern as test/market.test.mjs) — does NOT import test/run.mjs.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error('FAIL:', m); } };

const G = loadSandbox();

const PIN_WHITELIST = new Set([
  'pin-tommy','pin-arthur','pin-polly','pin-john','pin-ada','pin-finn','pin-michael',
  'pin-grace','pin-campbell','pin-alfie','pin-luca','pin-vicente','pin-aberama',
  'pin-mosley','pin-billygrade','pin-swing','pin-holford','pin-ruby','pin-sapphire'
]);
const KINDS = new Set(['outcome','who','cost','method','chain','inverse']);
const SEATS = new Set(['clerk','inspector','seer']);
const nonEmpty = (s) => typeof s === 'string' && s.length > 0;
const TIP_MAX_ZH = 40; // 账房耳目情报的中文字数上限(口吻关)

// === Task 10: 每案盘口花名册(c1 样板 + c2–c7 铺量,合计 20 盘) ===
const EXPECTED_MARKET_IDS = {
  'c1-mole':     ['m-c1-shield', 'm-c1-guns', 'm-c1-eyes'],
  'c2-bullet':   ['m-c2-big', 'm-c2-alive', 'm-c2-ira'],
  'c3-gala':     ['m-c3-bullet', 'm-c3-angel', 'm-c3-chain'],
  'c4-vendetta': ['m-c4-chain', 'm-c4-first', 'm-c4-hand'],
  'c5-leak':     ['m-c5-mouth', 'm-c5-chain', 'm-c5-cost'],
  'c6-curse':    ['m-c6-curse', 'm-c6-plot', 'm-c6-trigger'],
  'c7-fog':      ['m-c7-mask', 'm-c7-burn'],
};

// === generic market validation over every case that carries markets[] ===
const allMarketIds = new Set();
const costMarketIds = [];
(G.CASES || []).forEach((c) => {
  const markets = c.markets || [];
  if (markets.length === 0) return;
  const evidenceScenes = new Set((c.evidence || []).map((e) => e.scene));
  const revealScenes = new Set(c.revealSeq || []);
  const supportPool = new Set([...evidenceScenes, ...revealScenes]);
  const evidenceCount = (c.evidence || []).length;

  // 每案 2–3 盘,恰好 1 个 big:true,且大盘窗口为正整数(不得 null)
  ok(markets.length >= 2 && markets.length <= 3, `case ${c.id} 应有 2–3 个盘口,实为 ${markets.length}`);
  const bigOnes = markets.filter((m) => m.big === true);
  ok(bigOnes.length === 1, `case ${c.id} 应恰好 1 个 big:true 盘口,实为 ${bigOnes.length}`);
  if (bigOnes.length === 1) {
    ok(Number.isInteger(bigOnes[0].window) && bigOnes[0].window > 0,
      `case ${c.id} 大盘 ${bigOnes[0].id} 的 window 应为正整数(落注窗口)`);
  }

  // 证物耳目情报:凡带盘口的案,每条证物必须有 tipZh/tipEn;并至少 1 条带家人私话 tip2
  // 口吻关:中文情报一律 ≤40 字(街面耳语的长度,长了就变成结论了)
  (c.evidence || []).forEach((e) => {
    ok(nonEmpty(e.tipZh) && nonEmpty(e.tipEn), `case ${c.id} evidence ${e.scene} 缺 tipZh/tipEn`);
    if (e.tip2Zh || e.tip2En) {
      ok(nonEmpty(e.tip2Zh) && nonEmpty(e.tip2En), `case ${c.id} evidence ${e.scene} 的 tip2 双语不齐`);
    }
    ['tipZh', 'tip2Zh'].forEach((f) => {
      if (!e[f]) return;
      const n = [...e[f]].length;
      ok(n <= TIP_MAX_ZH, `case ${c.id} evidence ${e.scene} ${f} 应 ≤${TIP_MAX_ZH} 字,实为 ${n}`);
    });
  });
  ok((c.evidence || []).some((e) => nonEmpty(e.tip2Zh) && nonEmpty(e.tip2En)),
    `case ${c.id} 应至少 1 条证物带家人私话 tip2Zh/tip2En`);

  markets.forEach((m) => {
    if (m.kind === 'cost') costMarketIds.push(m.id);
    // id unique across ALL markets (cross-case)
    ok(!allMarketIds.has(m.id), `case ${c.id} market id 重复(跨案): ${m.id}`);
    allMarketIds.add(m.id);

    // kind / seat enums
    ok(KINDS.has(m.kind), `case ${c.id} market ${m.id} kind 无效: ${m.kind}`);
    ok(SEATS.has(m.seat), `case ${c.id} market ${m.id} seat 无效: ${m.seat}`);

    // options / answer
    ok(Array.isArray(m.options) && m.options.length >= 2, `case ${c.id} market ${m.id} options 至少 2 项`);
    ok(Number.isInteger(m.answer) && m.answer >= 0 && m.answer < (m.options || []).length,
      `case ${c.id} market ${m.id} answer 不是 options 的合法下标`);
    (m.options || []).forEach((o, i) => {
      const hasRef = typeof o.ref === 'string' && PIN_WHITELIST.has(o.ref);
      const hasLabels = nonEmpty(o.labelZh) && nonEmpty(o.labelEn);
      ok(hasRef || hasLabels, `case ${c.id} market ${m.id} option[${i}] 既无合法 ref 也无双语 label`);
      // chain 盘赌的是"链子的哪一环",不是"哪个人":选项一律纯文本,不得用人物 ref
      if (m.kind === 'chain') {
        ok(!o.ref && hasLabels,
          `case ${c.id} chain 盘 ${m.id} option[${i}] 应为纯文本双语选项(不得用 ref: ${o.ref})`);
      }
    });

    // 大盘绝不可为 trap:marketsFor() 会在非 veteran 轨过滤掉 trap 盘,大盘设 trap 会让新手轨整案没有大盘
    ok(!(m.big === true && m.trap === true),
      `case ${c.id} market ${m.id} 大盘不得同时为 trap(新手轨会看不到该案大盘)`);

    // supports: non-empty subset of evidence.scene ∪ revealSeq
    ok(Array.isArray(m.supports) && m.supports.length > 0, `case ${c.id} market ${m.id} supports 不应为空`);
    (m.supports || []).forEach((s) => ok(supportPool.has(s), `case ${c.id} market ${m.id} supports 引用无效场景: ${s}`));

    // requires (optional): subset of evidence.scene
    if (m.requires) {
      m.requires.forEach((s) => ok(evidenceScenes.has(s), `case ${c.id} market ${m.id} requires 引用无效场景: ${s}`));
    }

    // window: null or positive int <= evidence count
    ok(m.window === null || (Number.isInteger(m.window) && m.window > 0 && m.window <= evidenceCount),
      `case ${c.id} market ${m.id} window 应为 null 或 (0, evidence.length] 内的正整数`);

    // oddsBase range
    ok(typeof m.oddsBase === 'number' && m.oddsBase >= 2 && m.oddsBase <= 8,
      `case ${c.id} market ${m.id} oddsBase 应在 2..8 之间`);

    // bilingual prompt/settle
    ok(nonEmpty(m.promptZh) && nonEmpty(m.promptEn), `case ${c.id} market ${m.id} prompt 双语缺失`);
    ok(nonEmpty(m.settleZh) && nonEmpty(m.settleEn), `case ${c.id} market ${m.id} settle 双语缺失`);
  });
});

// === 各案 evidence 幕互不重叠(赔率梯度的隔离前提) ===
// state.cases.examined 是一张**全局** sceneId→1 的自由映射,没有按案分区;
// examinedCount(c) (src/ui/render.js) 只是拿本案 evidence 去这张全局表里数命中。
// 只要两案共用同一幕,在 A 案查它就会顺手把 B 案的赔率也压下来、把 B 案的落注窗口
// 也推近关闭 —— 玩家还没坐到 B 案那一夜,盘面已经被改过了。
// 这条性质今天成立,但此前只写在注释里;这里把它钉成断言。
{
  const owner = new Map();          // sceneId -> 第一个用到它的 caseId
  const clashes = [];
  (G.CASES || []).forEach((c) => {
    (c.evidence || []).forEach((e) => {
      if (owner.has(e.scene) && owner.get(e.scene) !== c.id) {
        clashes.push(`${e.scene} 同时是 ${owner.get(e.scene)} 与 ${c.id} 的证物`);
      } else if (!owner.has(e.scene)) {
        owner.set(e.scene, c.id);
      }
    });
  });
  ok(clashes.length === 0,
    `各案 evidence 幕必须互不重叠(examinedCount 的隔离前提):${clashes.join(' / ')}`);

  // 同一案内也不该把同一幕列两遍 —— 那会让这一案的"已查证条数"凭空多算一条
  (G.CASES || []).forEach((c) => {
    const ids = (c.evidence || []).map((e) => e.scene);
    ok(new Set(ids).size === ids.length, `case ${c.id} 的 evidence 幕不应重复:[${ids.join(',')}]`);
  });

  // 证物幕总数 = 去重后的幕数(上面两条的合计口径,顺带把统计口径本身钉住)
  const total = (G.CASES || []).reduce((a, c) => a + (c.evidence || []).length, 0);
  ok(total === owner.size, `全部证物条目数(${total})应等于去重幕数(${owner.size})`);
}

// === 盘口花名册:每案 id 集合与 EXPECTED_MARKET_IDS 完全一致 ===
Object.keys(EXPECTED_MARKET_IDS).forEach((caseId) => {
  const c = (G.CASES || []).find((x) => x.id === caseId);
  ok(!!c, `${caseId} 应存在`);
  if (!c) return;
  const got = (c.markets || []).map((m) => m.id).sort().join(',');
  const want = EXPECTED_MARKET_IDS[caseId].slice().sort().join(',');
  ok(got === want, `case ${caseId} 盘口 id 集合应为 [${want}],实为 [${got}]`);
});
ok(allMarketIds.size === 20, `c1–c7 盘口总数应为 20(c1 样板 3 + c2–c7 铺量 17),实为 ${allMarketIds.size}`);

// === c1-mole specifics(样板案:大盘 window=3;s1-grace 带私话) ===
const c1 = (G.CASES || []).find((c) => c.id === 'c1-mole');
if (c1) {
  const c1big = (c1.markets || []).filter((m) => m.big === true)[0];
  ok(!!c1big && c1big.window === 3, 'c1 大盘 window 应为 3');
  const graceEv = (c1.evidence || []).find((e) => e.scene === 's1-grace');
  ok(!!graceEv && nonEmpty(graceEv.tip2Zh) && nonEmpty(graceEv.tip2En), 'c1 s1-grace 证物应有 tip2Zh/tip2En');
}

// === 命运签(长线仓):THREADS 上的 wager 字段 ===
const caseIdList = (G.CASES || []).map((c) => c.id);
const caseIdSet = new Set(caseIdList);
const WAGER_THREADS = ['bullet', 'sapphire'];
const wagerThreads = (G.THREADS || []).filter((t) => t.wagerZh || t.wagerEn || t.wagerOptions || t.stakeWindow);
ok(wagerThreads.length === 2, `P1 应恰好 2 条命运签长线仓,实为 ${wagerThreads.length}`);
WAGER_THREADS.forEach((id) => {
  ok(wagerThreads.some((t) => t.id === id), `暗线 ${id} 应带命运签 wager 字段`);
});
const wagerMarketIds = [];
wagerThreads.forEach((t) => {
  wagerMarketIds.push('w-' + t.id);
  ['wager', 'omen', 'omenHit', 'omenMiss'].forEach((k) => {
    ok(nonEmpty(t[k + 'Zh']) && nonEmpty(t[k + 'En']), `thread ${t.id} ${k}Zh/${k}En 双语缺失`);
  });
  const opts = t.wagerOptions || [];
  ok(Array.isArray(opts) && opts.length >= 2 && opts.length <= 3, `thread ${t.id} wagerOptions 应为 2–3 项`);
  opts.forEach((o, i) => ok(nonEmpty(o.labelZh) && nonEmpty(o.labelEn), `thread ${t.id} wagerOptions[${i}] 双语 label 缺失`));
  ok(Number.isInteger(t.wagerAnswer) && t.wagerAnswer >= 0 && t.wagerAnswer < opts.length,
    `thread ${t.id} wagerAnswer 不是 wagerOptions 的合法下标`);
  const w = t.stakeWindow || {};
  ok(caseIdSet.has(w.openCase), `thread ${t.id} stakeWindow.openCase 无效: ${w.openCase}`);
  ok(caseIdSet.has(w.closeCase), `thread ${t.id} stakeWindow.closeCase 无效: ${w.closeCase}`);
  ok(caseIdList.indexOf(w.openCase) < caseIdList.indexOf(w.closeCase),
    `thread ${t.id} 建仓案应早于平仓案: ${w.openCase} → ${w.closeCase}`);
  // 建仓/平仓案须真的 seeds/closes 这条暗线
  const openCase = (G.CASES || []).find((c) => c.id === w.openCase);
  const closeCase = (G.CASES || []).find((c) => c.id === w.closeCase);
  ok(!!openCase && (openCase.seeds || []).indexOf(t.id) > -1, `thread ${t.id} 的 openCase ${w.openCase} 应 seeds 这条暗线`);
  ok(!!closeCase && (closeCase.closes || []).indexOf(t.id) > -1, `thread ${t.id} 的 closeCase ${w.closeCase} 应 closes 这条暗线`);
});

// === 家人评语:每个 cost 盘 + 2 条命运签各一条,双语齐全 ===
const REMARKS = G.FAMILY_REMARKS || [];
const remarkTargets = costMarketIds.concat(wagerMarketIds);
const knownRemarkIds = new Set(remarkTargets);
const seenRemarkIds = new Set();
ok(Array.isArray(G.FAMILY_REMARKS), 'FAMILY_REMARKS 应为数组');
REMARKS.forEach((r, i) => {
  ok(knownRemarkIds.has(r.marketId), `FAMILY_REMARKS[${i}] marketId 未知或非 cost 盘/命运签: ${r.marketId}`);
  ok(!seenRemarkIds.has(r.marketId), `FAMILY_REMARKS marketId 重复: ${r.marketId}`);
  seenRemarkIds.add(r.marketId);
  ok(nonEmpty(r.wrongZh) && nonEmpty(r.wrongEn), `FAMILY_REMARKS ${r.marketId} wrong 双语缺失`);
  ok(nonEmpty(r.rightZh) && nonEmpty(r.rightEn), `FAMILY_REMARKS ${r.marketId} right 双语缺失`);
});
remarkTargets.forEach((id) => ok(seenRemarkIds.has(id), `FAMILY_REMARKS 缺少条目: ${id}`));

// === 结局信:恰好 5 封,双语齐全,正文含 {bestBet}/{worstBet} 占位 ===
const LETTERS = G.CLERK_LETTERS || {};
const LETTER_KEYS = ['america', 'family', 'garrison', 'gypsy-eye', 'red-ink'];
ok(Object.keys(LETTERS).sort().join(',') === LETTER_KEYS.join(','),
  `CLERK_LETTERS 应恰好含 ${LETTER_KEYS.join('/')} 五封,实为 [${Object.keys(LETTERS).sort().join(',')}]`);
Object.keys(LETTERS).forEach((k) => {
  const L = LETTERS[k] || {};
  ok(nonEmpty(L.titleZh) && nonEmpty(L.titleEn), `CLERK_LETTERS.${k} title 双语缺失`);
  ok(nonEmpty(L.bodyZh) && nonEmpty(L.bodyEn), `CLERK_LETTERS.${k} body 双语缺失`);
  ['bodyZh', 'bodyEn'].forEach((f) => {
    const s = L[f] || '';
    ok(s.indexOf('{bestBet}') > -1, `CLERK_LETTERS.${k}.${f} 缺 {bestBet} 占位`);
    ok(s.indexOf('{worstBet}') > -1, `CLERK_LETTERS.${k}.${f} 缺 {worstBet} 占位`);
  });
});

console.log(`cases-data.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
