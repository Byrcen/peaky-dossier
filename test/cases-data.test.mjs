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

// === generic market validation over every case that carries markets[] ===
const allMarketIds = new Set();
(G.CASES || []).forEach((c) => {
  const markets = c.markets || [];
  if (markets.length === 0) return;
  const evidenceScenes = new Set((c.evidence || []).map((e) => e.scene));
  const revealScenes = new Set(c.revealSeq || []);
  const supportPool = new Set([...evidenceScenes, ...revealScenes]);
  const evidenceCount = (c.evidence || []).length;

  markets.forEach((m) => {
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
    });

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

// === c1-mole specifics ===
const c1 = (G.CASES || []).find((c) => c.id === 'c1-mole');
ok(!!c1, 'c1-mole 应存在');
if (c1) {
  ok((c1.markets || []).length === 3, 'c1 应恰好 3 个盘口');
  const bigOnes = (c1.markets || []).filter((m) => m.big === true);
  ok(bigOnes.length === 1 && bigOnes[0].window === 3, 'c1 应恰好 1 个 big:true 盘口且 window=3');

  (c1.evidence || []).forEach((e) => {
    ok(nonEmpty(e.tipZh) && nonEmpty(e.tipEn), `c1 evidence ${e.scene} 缺 tipZh/tipEn`);
  });
  const graceEv = (c1.evidence || []).find((e) => e.scene === 's1-grace');
  ok(!!graceEv && nonEmpty(graceEv.tip2Zh) && nonEmpty(graceEv.tip2En), 'c1 s1-grace 证物应有 tip2Zh/tip2En');
}

console.log(`cases-data.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
