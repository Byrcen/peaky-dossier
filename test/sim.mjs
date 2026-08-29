// Task 7: 千局经济仿真（验收门）— Monte-Carlo acceptance gate for the v4 clerk-seat economy.
//
// Reuses `loadSandbox` from test/run.mjs (per task-7-brief.md) to load the real
// src/engine/{market,seats,save}.js into a DOM-less vm sandbox. Runs three deterministic
// strategy bots (盲押/全查/均衡) over 1000 synthetic games each and checks the
// acceptance-gate assertions. Exits 1 if the gate (on ANY canonical seed) or the
// determinism check fails; exits 0 otherwise.
//
// THE FIXTURE IS PERMANENT — do not "swap it for the real data".
// The market table below (7 cases × 3 markets + 1 trap on case 0) is built in-file.
// It was originally a placeholder for the not-yet-written CASES[].markets, but the
// standing ruling is that it stays synthetic: this file is an *economy* gate, not a
// content regression. A fixture with an even spread of kinds/windows/oddsBase probes
// the tuning constants far harder than the 20 shipped markets do, and it doesn't move
// underfoot every time a writer retunes one prompt — a gate whose pass/fail depends on
// content edits stops being a gate. Running the same bots over the real CASES data is a
// separate, OPTIONAL exercise (plan T13) answering a different question ("is the
// shipped content balanced?"), and it would be a new file, not a replacement for this
// one. The engine under test (market.js / seats.js / save.js) is real either way.
//
// AMENDED GATE SPEC (controller amendment, supersedes the original task-7-brief.md —
// see the "Fix round" section of task-7-report.md for the full rationale):
//   1. ALL THREE bots share one fixed-cap stake policy (SIM_TUNING below) — bots differ
//      ONLY in evidence-viewing timing + guess accuracy, never in stake sizing.
//   2. Gate 2 band is [0.10, 0.40] (was [0.20, 0.35]).
//   3. The gate is evaluated on all four canonical seeds {42, 7, 1234, 31337} at
//      games=1000 each inside the DEFAULT invocation; exit 1 if ANY seed fails.
//   4. EVIDENCE_PER_CASE=4 and fixture oddsBase widened to 3..6 (was 3..5) so the
//      scout bot's post-view odds (oddsBase - viewedCount) aren't pinned at the 1.5
//      floor on every market.
//
// Usage:
//   node test/sim.mjs                       -> canonical multi-seed gate run (default)
//   node test/sim.mjs --games 500            -> canonical seeds, override games/seed
//   node test/sim.mjs --seed 42 --games 1000 -> single-seed debug/sweep mode

import { loadSandbox } from './run.mjs';

// ---------------------------------------------------------------------------
// CLI args. `seed` stays null unless explicitly passed — null means "run the
// canonical multi-seed gate", matching amendment #3 (the DEFAULT invocation
// must exercise all four canonical seeds). Passing --seed switches to a
// single-seed debug/sweep mode (used while tuning, and by the determinism
// check's design pattern of running the same seed twice).
// ---------------------------------------------------------------------------
var CANONICAL_SEEDS = [42, 7, 1234, 31337];

function parseArgs(argv){
  var out = { seed: null, games: 1000 };
  for (var i = 0; i < argv.length; i++){
    if (argv[i] === '--seed' && argv[i+1] !== undefined) out.seed = parseInt(argv[++i], 10);
    else if (argv[i] === '--games' && argv[i+1] !== undefined) out.games = parseInt(argv[++i], 10);
  }
  if (out.seed !== null && !Number.isFinite(out.seed)) out.seed = null;
  if (!Number.isFinite(out.games) || out.games <= 0) out.games = 1000;
  return out;
}

// ---------------------------------------------------------------------------
// Seeded LCG — NO Math.random anywhere in this file. Numerical-Recipes constants,
// 32-bit state, returns a float in [0,1). Fully deterministic for a given seed.
// ---------------------------------------------------------------------------
function lcg(seed){
  var s = seed >>> 0;
  return function(){
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// SIM_TUNING — the ONE shared staking policy for all three bots (sim-owned,
// not a CLERK_TUNING knob: it's bot behavior, not game economy). Controller
// amendment #1: stake = clamp(round(wealth × stakeRate), stakeMin, stakeMax),
// then additionally capped at current wealth so placeBet never throws
// "insufficient" (betting is just skipped once wealth < 1). Fixed absolute
// caps (rather than the earlier per-strategy proportional-of-wealth sizing)
// mean a rich bot's wins/losses stop scaling with its wealth while entryFee
// keeps scaling with it (CLERK_TUNING.entryFeeRate) — this is what restores
// real bankruptcy reachability without an asymmetric per-strategy knob.
//
// stakeMin raised from the amendment's suggested starting point (2) to 8: at
// stakeMin=2 every bot's stake is dominated by the 25%-of-wealth term almost
// everywhere except very low wealth, so the floor barely bites and balanced's
// bankruptcy rate stayed at 4-5% (short of the [10%,40%] band) regardless of
// stakeMax. Raising stakeMin forces a materially larger, wealth-independent
// stake on EVERY bet (not just early-game ones), which is what actually moves
// bankruptcy risk into range — combined with the CLERK_TUNING loan/garrison
// refill increase below (which fixed gate 1, a separate problem). See
// task-7-report.md's "Fix round" for the full sweep (stakeMax alone, stakeRate
// alone, entryFeeFloor/entryFeeRate alone — all tried and rejected first).
// ---------------------------------------------------------------------------
var SIM_TUNING = { stakeRate: 0.25, stakeMin: 8, stakeMax: 12 };

function stakeFor(wealth){
  if (wealth < 1) return 0;
  var target = Math.min(SIM_TUNING.stakeMax, Math.max(SIM_TUNING.stakeMin, Math.round(wealth * SIM_TUNING.stakeRate)));
  return Math.min(wealth, target);
}

// ---------------------------------------------------------------------------
// Synthetic market fixtures — 7 cases × 3 markets each (1 big + 2 small per case),
// plus one extra trap:true market on case 0 used only for the marketsFor
// track-filtering assertion further down (reviewer Minor #5) — it is NOT part of
// bot gameplay: simulateGame fetches bettable markets via G.marketsFor(kase,
// 'clerk', 'fresh'), and marketsFor's own trap filter excludes trap:true markets
// on any non-veteran track, so this extra market has zero effect on the sim's
// economics (all three bots play the 'fresh' track — see STRATEGIES below).
//
// Real market data (CASES[].markets) only exists for c1-mole at this point in the
// plan (Task 8/10 land the rest); this fixture exists purely to exercise the
// betting/settlement/economy pipeline end-to-end for the acceptance gate. Kinds are
// spread across cost/method/who/outcome/chain; oddsBase widened to a 3..6 range
// (was 3..5) per amendment #4 — see the note just above CASES_FX for exactly which
// four markets moved and why (a targeted fix for scout's 1.5-odds-floor artifact,
// not a wholesale range shift); 3-4 options each; two markets (sim-c1-s1,
// sim-c4-s1) carry `requires` to exercise conditional-open.
//
// `window` semantics (market.js windowOpen): compared against viewedCount, the
// number of evidence pieces viewed so far this case. Each synthetic case models
// EVIDENCE_PER_CASE=4 evidence pieces with ids "e0".."e3" (visited in that order;
// amendment #4 lowered this from 5 to 4 — it only controls how many evidence pieces
// 全查流 views before betting, not the 3-per-case market count).
// ---------------------------------------------------------------------------
var EVIDENCE_PER_CASE = 4;

function mkMarket(id, kind, big, window, oddsBase, nOptions, answer, requires, trap){
  var options = [];
  for (var i = 0; i < nOptions; i++) options.push({ labelZh: '选项' + i, labelEn: 'opt' + i });
  var m = { id: id, seat: 'clerk', kind: kind, big: !!big, window: (window == null ? null : window), oddsBase: oddsBase, options: options, answer: answer };
  if (requires) m.requires = requires;
  if (trap) m.trap = true;
  return m;
}

// NOTE on the oddsBase widening (amendment #4): only the four SMALL markets that
// were originally at oddsBase=5 (sim-c1-s2, sim-c3-s1, sim-c5-s2, sim-c6-s2) are
// bumped to 6 — every other market keeps its original oddsBase (3, 4, or 5)
// unchanged. This is deliberate: scout only ever bets small (window:null) markets
// (it always misses big ones — see STRATEGIES comment below), so only small-market
// oddsBase affects whether scout's post-view odds clear the 1.5 floor; big-market
// oddsBase only matters to blind/balanced. An earlier pass that uniformly shifted
// EVERY market's oddsBase up by ~1 to "widen the range" accidentally inflated
// blind's edge on every market it touches (blind bets big markets too, at
// viewedCount=0, using the undiminished oddsBase) and blew gate 1's blind-vs-scout
// gap to 40-50% — reverted; see task-7-report.md's "Fix round" for the numbers.
var CASES_FX = [
  { id: 'sim-c0', markets: [
    mkMarket('sim-c0-big',  'cost',    true,  3,    5, 3, 1),
    mkMarket('sim-c0-s1',   'method',  false, null, 4, 3, 0),
    mkMarket('sim-c0-s2',   'who',     false, null, 4, 3, 2),
    mkMarket('sim-c0-trap', 'who',     false, null, 4, 3, 0, null, true)
  ]},
  { id: 'sim-c1', markets: [
    mkMarket('sim-c1-big', 'method',  true,  2,    4, 4, 2),
    mkMarket('sim-c1-s1',  'outcome', false, null, 3, 3, 0, ['e0']),
    mkMarket('sim-c1-s2',  'chain',   false, null, 6, 3, 1)
  ]},
  { id: 'sim-c2', markets: [
    mkMarket('sim-c2-big', 'who',     true,  3,    5, 3, 1),
    mkMarket('sim-c2-s1',  'cost',    false, null, 4, 3, 2),
    mkMarket('sim-c2-s2',  'outcome', false, null, 3, 4, 0)
  ]},
  { id: 'sim-c3', markets: [
    mkMarket('sim-c3-big', 'outcome', true,  2,    3, 3, 2),
    mkMarket('sim-c3-s1',  'chain',   false, null, 6, 3, 0),
    mkMarket('sim-c3-s2',  'method',  false, null, 4, 3, 1)
  ]},
  { id: 'sim-c4', markets: [
    mkMarket('sim-c4-big', 'chain',   true,  3,    5, 4, 3),
    mkMarket('sim-c4-s1',  'who',     false, null, 4, 3, 1, ['e0']),
    mkMarket('sim-c4-s2',  'cost',    false, null, 4, 3, 0)
  ]},
  { id: 'sim-c5', markets: [
    mkMarket('sim-c5-big', 'cost',    true,  2,    4, 3, 0),
    mkMarket('sim-c5-s1',  'method',  false, null, 3, 3, 2),
    mkMarket('sim-c5-s2',  'who',     false, null, 6, 4, 1)
  ]},
  { id: 'sim-c6', markets: [
    mkMarket('sim-c6-big', 'outcome', true,  3,    4, 3, 1),
    mkMarket('sim-c6-s1',  'chain',   false, null, 3, 3, 0),
    mkMarket('sim-c6-s2',  'method',  false, null, 6, 4, 2)
  ]}
];

// ---------------------------------------------------------------------------
// Strategies — differ ONLY in evidence-viewing timing and guess accuracy
// (controller amendment #1); stake sizing is the single shared SIM_TUNING
// policy above for all three, so the labels below still honestly describe
// the sole remaining axis of difference (no rename needed — see task-7-report.md).
//   盲押流 blind    — bets at viewedCount=0 on every market it can, including big
//                      markets (their window is still open at vc=0); accuracy is
//                      NOT an explicit knob — it picks a uniformly random option
//                      via the LCG, so P(hit) = 1/options.length naturally.
//   全查流 scout     — views all 4 evidence pieces first, THEN bets; accuracy 0.9.
//                      Because vc=4 by the time it bets, any big market whose
//                      window (2 or 3) has already closed is skipped automatically
//                      by windowOpen() — this is how "misses big markets" is
//                      modeled, no special-casing needed.
//   均衡流 balanced  — views (window-1) evidence pieces before betting (so the big
//                      market's window is still open by exactly one card), then
//                      bets everything open including the big market; accuracy 0.7.
//                      For cases with no big market... n/a here (every case has one),
//                      falls back to vc=2 defensively.
// ---------------------------------------------------------------------------
var STRATEGIES = [
  { name: 'blind',    label: '盲押流', accuracy: null },
  { name: 'scout',    label: '全查流', accuracy: 0.9 },
  { name: 'balanced', label: '均衡流', accuracy: 0.7 }
];

function viewingFor(strategyName, kase){
  if (strategyName === 'blind') return { viewedCount: 0, visitedMap: {} };
  if (strategyName === 'scout'){
    var vmAll = {};
    for (var i = 0; i < EVIDENCE_PER_CASE; i++) vmAll['e' + i] = true;
    return { viewedCount: EVIDENCE_PER_CASE, visitedMap: vmAll };
  }
  // balanced
  var big = kase.markets.filter(function(m){ return m.big; })[0];
  var vc = big ? Math.max(0, big.window - 1) : 2;
  var vmSome = {};
  for (var j = 0; j < vc; j++) vmSome['e' + j] = true;
  return { viewedCount: vc, visitedMap: vmSome };
}

// choice picker: accuracy===null -> uniform random (blind); otherwise hit w.p.
// accuracy (choice=answer), else a uniformly random WRONG option.
function pickChoice(rng, m, accuracy){
  if (accuracy == null) return Math.floor(rng() * m.options.length);
  if (rng() < accuracy) return m.answer;
  var wrongs = [];
  for (var i = 0; i < m.options.length; i++) if (i !== m.answer) wrongs.push(i);
  if (!wrongs.length) return m.answer;
  return wrongs[Math.floor(rng() * wrongs.length)];
}

// ---------------------------------------------------------------------------
// One game = fresh clerk seat played through all 7 synthetic cases.
// Per-case order (matches brief): errands-if-broke (capped at 2 by errandPay
// itself) -> pay entryFee -> view evidence per strategy -> bet every open+
// affordable market -> settle all -> checkLoan -> repayDebt when wealth allows.
// ---------------------------------------------------------------------------
function simulateGame(G, rng, strategy){
  var seat = G.freshState().seats.clerk;
  var hadBankruptcy = false, hadGarrison = false;

  for (var ci = 0; ci < CASES_FX.length; ci++){
    var kase = CASES_FX[ci];
    var caseId = kase.id;

    // 2 errands if broke (errandPay itself enforces the errandCapPerCase cap).
    var fee = G.entryFee(seat);
    var tries = 0;
    while (seat.wealth < fee && tries < 2){
      G.errandPay(seat, caseId);
      tries++;
      fee = G.entryFee(seat);
    }
    seat.wealth -= fee;

    var viewing = viewingFor(strategy.name, kase);
    var viewedCount = viewing.viewedCount, visitedMap = viewing.visitedMap;

    // All bots play the 'fresh' track, so marketsFor here also strips case 0's
    // trap:true market from gameplay (see CASES_FX comment above) — this list
    // is the real engine's notion of "what's biddable", not a hand-rolled filter.
    var bettable = G.marketsFor(kase, 'clerk', 'fresh');

    var placed = [];
    for (var mi = 0; mi < bettable.length; mi++){
      var m = bettable[mi];
      if (!G.windowOpen(m, viewedCount)) continue;
      if (!G.marketOpen(m, visitedMap)) continue;
      var stake = stakeFor(seat.wealth);
      if (stake <= 0) continue;
      var preWealth = seat.wealth;
      var odds = G.oddsFor(m, viewedCount, 'fresh');
      var choice = pickChoice(rng, m, strategy.accuracy);
      var bet;
      try { bet = G.placeBet(seat, 'wealth', m, choice, stake, odds); }
      catch (e){ continue; }
      bet.allin = (stake === preWealth);
      placed.push({ bet: bet, m: m });
    }

    for (var pi = 0; pi < placed.length; pi++){
      var res = G.settleBet(placed[pi].bet, placed[pi].m);
      G.applyResult(seat, placed[pi].m, placed[pi].bet, res, caseId);
    }

    var loanTag = G.checkLoan(seat);
    if (loanTag) hadBankruptcy = true;
    if (loanTag === 'garrison') hadGarrison = true;

    // Repay-debt policy: pay down debt as aggressively as affordable (full current
    // wealth, clamped internally by repayDebt to min(wealth,debt)) whenever any debt
    // is outstanding — models a clerk who prioritizes clearing red ink over banking
    // a cushion, which is what makes reaching the "red-ink" ending at game end mean
    // something (it requires *never* fully recovering, not just dipping into debt once).
    if (seat.debt > 0 && seat.wealth > 0) G.repayDebt(seat, seat.wealth);
  }

  var ending = G.clerkEnding(seat, null);
  return { finalWealth: seat.wealth, hadBankruptcy: hadBankruptcy, hadGarrison: hadGarrison, ending: ending };
}

// ---------------------------------------------------------------------------
// N-game run per strategy, returning raw per-game data (not just aggregates) so
// callers can both summarize a single seed AND pool multiple seeds' raw games
// together for the pooled report. Each (strategy, game-index) pair gets its own
// independent LCG stream, seeded deterministically from (seed, gameIndex,
// strategyIndex) — common-random-numbers style so each strategy sees the same
// "luck budget" per game index, and the whole run is reproducible bit-for-bit for
// a given seed/games.
// ---------------------------------------------------------------------------
function runStrategy(G, seed, games, strategy, strategyIndex){
  var wealths = [], bankrupt = 0, garrison = 0, endings = {};
  for (var gi = 0; gi < games; gi++){
    var gameSeed = ((seed * 1000003) + (gi * 97) + (strategyIndex * 7919)) >>> 0;
    var rng = lcg(gameSeed);
    var result = simulateGame(G, rng, strategy);
    wealths.push(result.finalWealth);
    if (result.hadBankruptcy) bankrupt++;
    if (result.hadGarrison) garrison++;
    endings[result.ending] = (endings[result.ending] || 0) + 1;
  }
  return { wealths: wealths, bankrupt: bankrupt, garrison: garrison, endings: endings, games: games };
}

function runAll(seed, games){
  var G = loadSandbox();
  var raw = {};
  STRATEGIES.forEach(function(strategy, si){ raw[strategy.name] = runStrategy(G, seed, games, strategy, si); });
  return raw;
}

function mean(arr){ if (!arr.length) return 0; var s = 0; for (var i = 0; i < arr.length; i++) s += arr[i]; return s / arr.length; }
function median(arr){
  var s = arr.slice().sort(function(a, b){ return a - b; });
  var n = s.length;
  if (!n) return 0;
  var mid = Math.floor(n / 2);
  return (n % 2) ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function summarize(run){
  return {
    games: run.games,
    meanWealth: mean(run.wealths),
    medianWealth: median(run.wealths),
    bankruptcyRate: run.bankrupt / run.games,
    garrisonRate: run.garrison / run.games,
    endings: run.endings
  };
}

function pool(runs){ // runs: array of per-seed raw run objects for ONE strategy
  var wealths = [], bankrupt = 0, garrison = 0, endings = {}, games = 0;
  runs.forEach(function(r){
    wealths = wealths.concat(r.wealths);
    bankrupt += r.bankrupt;
    garrison += r.garrison;
    games += r.games;
    for (var k in r.endings) endings[k] = (endings[k] || 0) + r.endings[k];
  });
  return { wealths: wealths, bankrupt: bankrupt, garrison: garrison, endings: endings, games: games };
}

// Amended acceptance gate (controller amendment #2: gate 2 band is [0.10, 0.40]).
function evalGates(summary){
  var evBlind = summary.blind.meanWealth;
  var evScout = summary.scout.meanWealth;
  var evGapPct = Math.abs(evBlind - evScout) / Math.max(evScout, 1);
  var gate1 = evGapPct < 0.15;

  var balancedBankrupt = summary.balanced.bankruptcyRate;
  var gate2 = balancedBankrupt >= 0.10 && balancedBankrupt <= 0.40;

  var gate3 = STRATEGIES.every(function(s){ return summary[s.name].medianWealth > 0; });

  return { evBlind: evBlind, evScout: evScout, evGapPct: evGapPct, gate1: gate1,
    balancedBankrupt: balancedBankrupt, gate2: gate2, gate3: gate3, pass: gate1 && gate2 && gate3 };
}

function fmtPct(x){ return (x * 100).toFixed(1) + '%'; }
function fmtNum(x){ return x.toFixed(2); }

function printTable(summary){
  console.log(['strategy', 'mean', 'median', 'bankrupt%', 'garrison%', 'endings'].join('\t'));
  STRATEGIES.forEach(function(s){
    var row = summary[s.name];
    console.log([
      s.label, fmtNum(row.meanWealth), fmtNum(row.medianWealth),
      fmtPct(row.bankruptcyRate), fmtPct(row.garrisonRate), JSON.stringify(row.endings)
    ].join('\t'));
  });
}

function printGate(g, tag){
  console.log('[' + (g.gate1 ? 'PASS' : 'FAIL') + '] ' + tag + ' |EV_blind - EV_scout| / max(EV_scout,1) = ' + fmtPct(g.evGapPct) + ' < 15%  (blind=' + fmtNum(g.evBlind) + ', scout=' + fmtNum(g.evScout) + ')');
  console.log('[' + (g.gate2 ? 'PASS' : 'FAIL') + '] ' + tag + ' 均衡流 bankruptcy rate = ' + fmtPct(g.balancedBankrupt) + ' in [10%,40%]');
  console.log('[' + (g.gate3 ? 'PASS' : 'FAIL') + '] ' + tag + ' no strategy median wealth <= 0');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
var args = parseArgs(process.argv.slice(2));
var checks = 0, fails = 0;
function ok(cond, msg){ checks++; if (!cond){ fails++; console.error('FAIL:', msg); } return cond; }

// Reviewer Minor #5: trap-market track-filtering assertion. Runs once, independent
// of seed/games — it exercises market.js's own marketsFor() directly against the
// fixture's trap:true market (see CASES_FX comment above), not the bot economy, so
// it belongs outside the per-seed loop below.
{
  var Gcheck = loadSandbox();
  var trapCase = CASES_FX[0];
  var freshList = Gcheck.marketsFor(trapCase, 'clerk', 'fresh');
  var veteranList = Gcheck.marketsFor(trapCase, 'clerk', 'veteran');
  ok(!freshList.some(function(m){ return m.id === 'sim-c0-trap'; }), 'marketsFor: trap market excluded on fresh track');
  ok(veteranList.some(function(m){ return m.id === 'sim-c0-trap'; }), 'marketsFor: trap market included on veteran track');
}

var seeds = (args.seed !== null) ? [args.seed] : CANONICAL_SEEDS;
var multiSeed = (args.seed === null);

console.log('');
console.log('=== 千局经济仿真 Monte-Carlo clerk economy sim — seeds=[' + seeds.join(',') + '] games=' + args.games + ' each ===');

var perSeed = []; // { seed, raw, summary, gate, deterministic }
seeds.forEach(function(seed){
  var raw = runAll(seed, args.games);
  var summary = {};
  STRATEGIES.forEach(function(s){ summary[s.name] = summarize(raw[s.name]); });
  var gate = evalGates(summary);

  // determinism: same seed+games run twice -> identical raw per-strategy data
  var raw2 = runAll(seed, args.games);
  var deterministic = JSON.stringify(raw) === JSON.stringify(raw2);
  ok(deterministic, 'determinism: seed(' + seed + ')+games(' + args.games + ') run twice yields identical result');

  console.log('');
  console.log('--- seed ' + seed + ' ---');
  printTable(summary);
  printGate(gate, 'seed ' + seed + ':');
  console.log('seed ' + seed + ': ' + (gate.pass ? 'GATE PASS' : 'GATE FAIL') + ', determinism ' + (deterministic ? 'ok' : 'FAILED'));

  perSeed.push({ seed: seed, raw: raw, summary: summary, gate: gate, deterministic: deterministic });
});

if (multiSeed){
  var pooledSummary = {};
  STRATEGIES.forEach(function(s){
    var runs = perSeed.map(function(ps){ return ps.raw[s.name]; });
    pooledSummary[s.name] = summarize(pool(runs));
  });
  var pooledGate = evalGates(pooledSummary);
  console.log('');
  console.log('=== POOLED (all ' + seeds.length + ' seeds, ' + (seeds.length * args.games) + ' games/strategy) — reported for context; exit code is per-seed, not pooled ===');
  printTable(pooledSummary);
  printGate(pooledGate, 'pooled:');
}

console.log('');
console.log('=== PER-SEED SUMMARY ===');
perSeed.forEach(function(ps){
  console.log('seed ' + ps.seed + ': ' + (ps.gate.pass ? 'PASS' : 'FAIL') + ' (EV gap ' + fmtPct(ps.gate.evGapPct) + ', balanced bankruptcy ' + fmtPct(ps.gate.balancedBankrupt) + ')');
});

var allSeedsPass = perSeed.every(function(ps){ return ps.gate.pass; });
var allDeterministic = perSeed.every(function(ps){ return ps.deterministic; });

console.log('');
console.log('GATE: ' + (allSeedsPass ? 'PASS' : 'FAIL') + (multiSeed ? ' (all ' + seeds.length + ' canonical seeds required)' : ''));
console.log('determinism check: ' + (allDeterministic ? 'ok' : 'FAILED'));
console.log('checks: ' + checks + ', failures: ' + fails);

process.exit((allSeedsPass && allDeterministic && fails === 0) ? 0 : 1);
