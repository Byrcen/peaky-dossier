import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error('FAIL:', m); } };

function freshSeatsDefault(){
  return {
    clerk:     { unlocked:true,  done:false, wealth:20, trust:0, debt:0, caseIdx:0, ledger:[], ending:null },
    inspector: { unlocked:false, done:false, credit:0,  soul:0,  blots:[],  ledger:[], ending:null },
    seer:      { unlocked:false, done:false, obols:12,  fogdebt:0, weave:[], ledger:[], ending:null }
  };
}

// --- module-level: sandbox loads clean, `state`/`freshState`/`save`/`load`/`migrate` exist ---
{
  const G = loadSandbox();
  ok(typeof G.freshState === 'function', 'freshState() is defined');
  ok(typeof G.migrate === 'function', 'migrate() is defined');
  ok(typeof G.save === 'function', 'save() is defined');
  ok(typeof G.load === 'function', 'load() is defined');
  ok(typeof G.state === 'object' && G.state !== null, 'state global is defined');

  // no localStorage in vm sandbox -> load() falls back to freshState() via try/catch
  ok(G.state.v === 2, 'var state = load() falls back to fresh v2 state (no localStorage in sandbox)');
  ok(G.lang === G.state.lang, 'top-level lang global synced from state.lang after load()');

  let threw = false;
  try { G.save(); } catch (e) { threw = true; }
  ok(!threw, 'save() does not throw when localStorage is unavailable (try/catch wrapped)');
}

// --- freshState() shape ---
{
  const G = loadSandbox();
  const f = G.freshState();
  ok(f.v === 2, 'freshState v===2');
  ok(f.lang === 'zh' && f.muted === false, 'freshState lang/muted defaults');
  ok(f.track === null && f.seat === null, 'freshState track/seat default to null');
  ok(f.seats.clerk.unlocked === true && f.seats.clerk.wealth === 20, 'freshState seats.clerk defaults');
  ok(f.seats.inspector.unlocked === false && f.seats.inspector.credit === 0, 'freshState seats.inspector defaults');
  ok(f.seats.seer.unlocked === false && f.seats.seer.obols === 12, 'freshState seats.seer defaults');
  ok(Array.isArray(f.seats.clerk.ledger) && f.seats.clerk.ledger.length === 0, 'freshState ledger arrays start empty');
  ok(f.eye.correct === 0 && f.eye.total === 0, 'freshState eye counters');
  ok(f.legacyNote === false, 'freshState legacyNote false');
  // transitional v1-compat keys (removed in Task 9)
  ok(f.cases && typeof f.cases.solved === 'object', 'freshState transitional cases.solved present');
  ok(f.instinct && f.instinct.correct === 0 && f.instinct.total === 0, 'freshState transitional instinct present');
  ok(f.lastBeat === null && f.lastThread === null && f.season === null, 'freshState transitional lastBeat/lastThread/season null');

  // freshState() returns independent objects each call (no shared references)
  const f2 = G.freshState();
  f2.seats.clerk.wealth = 999;
  f2.visited.x = 1;
  ok(f.seats.clerk.wealth === 20, 'freshState() calls do not share seats object references');
  ok(Object.keys(f.visited).length === 0, 'freshState() calls do not share visited object references');
}

// --- migrate(null | non-object) -> freshState ---
{
  const G = loadSandbox();
  ok(G.migrate(null).v === 2, 'migrate(null) -> fresh v2');
  ok(G.migrate(undefined).v === 2, 'migrate(undefined) -> fresh v2');
  ok(G.migrate('not an object').v === 2, 'migrate(string) -> fresh v2');
  ok(G.migrate(42).v === 2, 'migrate(number) -> fresh v2');
  ok(G.migrate([1, 2, 3]).v === 2, 'migrate(array) -> fresh v2 (arrays are not plain objects)');
}

// --- migrate(v1 save) -> lang/muted/visited carried, everything else reset, legacyNote true ---
{
  const G = loadSandbox();
  const v1 = { lang: 'en', muted: true, visited: { prologue: 1 }, cases: { solved: { 'c1-mole': { rating: 3 } } }, instinct: { correct: 3, total: 4 } };
  const m = G.migrate(v1);
  ok(m.v === 2 && m.lang === 'en' && m.muted === true && m.visited.prologue === 1, 'v1 keeps lang/muted/visited');
  ok(m.legacyNote === true, 'v1 migration flags first-boot note');
  // transitional keys EXIST (whitelist-driven freshState always includes them) but equal fresh
  // defaults — the v1 save's old case/instinct progress is NOT carried over.
  ok(m.cases !== undefined && JSON.stringify(m.cases) === JSON.stringify({ solved: {}, current: null, step: 0, examined: {}, connected: {} }),
     'v1 old case progress dropped; m.cases exists but equals fresh defaults');
  ok(m.instinct !== undefined && m.instinct.correct === 0 && m.instinct.total === 0,
     'v1 old instinct progress dropped; m.instinct exists but equals fresh defaults');
  ok(JSON.stringify(m.seats) === JSON.stringify(freshSeatsDefault()), 'v1 migration seats reset to v2 defaults');
}

// --- migrate(v2 save) -> whitelist copy + backfill, junk dropped ---
{
  const G = loadSandbox();
  const w = G.migrate({ v: 2, seats: { clerk: { wealth: 99 } }, junk: 1 });
  ok(w.seats.clerk.wealth === 99, 'v2 whitelist keeps known nested field (seats.clerk.wealth)');
  ok(w.junk === undefined, 'v2 whitelist drops unknown top-level key');
  ok(w.seats.clerk.trust === 0, 'v2 whitelist backfills missing sibling field (seats.clerk.trust) from freshState');
  ok(w.seats.clerk.unlocked === true && w.seats.clerk.done === false, 'v2 whitelist backfills remaining seats.clerk fields');
  ok(JSON.stringify(w.seats.inspector) === JSON.stringify(freshSeatsDefault().inspector), 'v2 whitelist backfills entirely-absent seats.inspector subtree');
}

// --- seats subtree backfill when a v2 save lacks seats.seer entirely ---
{
  const G = loadSandbox();
  const raw = {
    v: 2,
    seats: {
      clerk: { unlocked: true, done: true, wealth: 45, trust: 3, debt: 0, caseIdx: 2, ledger: [], ending: 'fair' },
      inspector: { unlocked: true, done: false, credit: 5, soul: -2, blots: ['b1'], ledger: [], ending: null }
      // seer entirely absent
    }
  };
  const m = G.migrate(raw);
  ok(m.seats.clerk.wealth === 45 && m.seats.clerk.ending === 'fair', 'seats.clerk passes through when present');
  ok(m.seats.inspector.blots.length === 1 && m.seats.inspector.blots[0] === 'b1', 'seats.inspector passes through when present');
  ok(m.seats.seer !== undefined, 'missing seats.seer subtree is backfilled, not dropped');
  ok(JSON.stringify(m.seats.seer) === JSON.stringify(freshSeatsDefault().seer), 'seats.seer backfilled to full fresh defaults');
}

// --- ledger entry shape passthrough for a valid v2 save ---
{
  const G = loadSandbox();
  const entry = { t: 12345, caseId: 'c3-fire', marketId: 'm-1', choice: 'accuse:pin-arthur', stake: 5, odds: 2.5, won: true, payout: 12.5 };
  const raw = { v: 2, seats: { clerk: { ledger: [entry] } } };
  const m = G.migrate(raw);
  ok(Array.isArray(m.seats.clerk.ledger) && m.seats.clerk.ledger.length === 1, 'ledger array passed through with one entry');
  const got = m.seats.clerk.ledger[0];
  ok(got.t === 12345 && got.caseId === 'c3-fire' && got.marketId === 'm-1' && got.choice === 'accuse:pin-arthur'
     && got.stake === 5 && got.odds === 2.5 && got.won === true && got.payout === 12.5,
     'ledger entry shape (t/caseId/marketId/choice/stake/odds/won/payout) passed through intact');
}

// --- migrate(corrupt JSON-ish object with wrong types) doesn't throw ---
{
  const G = loadSandbox();
  const corrupt = {
    v: 2,
    lang: 42,
    muted: 'yes',
    track: {},
    seat: 5,
    seats: 'nope',
    eye: 123,
    visited: [1, 2, 3],
    legacyNote: 'x',
    cases: 5,
    instinct: null
  };
  let threw = false, m;
  try { m = G.migrate(corrupt); } catch (e) { threw = true; }
  ok(!threw, 'migrate() does not throw on an object with wrong-typed fields');
  ok(m && m.v === 2, 'corrupt migrate still yields a v2-shaped state');
  ok(m && JSON.stringify(m.seats) === JSON.stringify(freshSeatsDefault()), 'corrupt seats (wrong type) resets to fresh defaults instead of throwing');
  ok(m && m.lang === 'zh', 'corrupt lang (wrong type) falls back to default');
  ok(m && m.muted === false, 'corrupt muted (wrong type) falls back to default');
  ok(m && Object.keys(m.visited).length === 0, 'corrupt visited (array, not object) falls back to default empty map');
  ok(m && m.eye.correct === 0 && m.eye.total === 0, 'corrupt eye (wrong type) falls back to defaults');
  ok(m && JSON.stringify(m.cases) === JSON.stringify({ solved: {}, current: null, step: 0, examined: {}, connected: {} }), 'corrupt cases (wrong type) falls back to defaults');
  ok(m && m.instinct.correct === 0 && m.instinct.total === 0, 'corrupt instinct (null) falls back to defaults');
}

console.log(`save.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
