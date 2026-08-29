import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

// in-memory localStorage shim, for testing save()/load()'s actual persistence
// round-trip (the plain loadSandbox() above has no localStorage at all, which
// is fine for exercising migrate()/freshState() directly, but not for the
// bare-load-mutates-state-in-place contract that src/ui/boot.js depends on).
function makeStorageShim(){
  const d = Object.create(null);
  return {
    getItem: k => (k in d ? d[k] : null),
    setItem: (k, v) => { d[k] = String(v); },
    removeItem: k => { delete d[k]; },
  };
}
function loadSandboxWithStorage(){
  const ctx = vm.createContext({ console, localStorage: makeStorageShim() });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

let fails = 0, checks = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error('FAIL:', m); } };

function freshSeatsDefault(){
  return {
    // NOTE: clerk gained errands/loans/garrison (Task 6 fix-round Finding 2) — this fixture
    // is kept in lockstep with src/engine/save.js's freshState().seats.clerk shape.
    // wealth is deliberately literal (20 = CLERK_TUNING.startWealth); the "one source of
    // truth" wiring itself is asserted separately below, against CLERK_TUNING.
    clerk:     { unlocked:true,  done:false, wealth:20, trust:0, debt:0, caseIdx:0, ledger:[], ending:null, errands:{}, loans:0, garrison:false },
    inspector: { unlocked:false, done:false, credit:0,  soul:0,  blots:[],  ledger:[], ending:null },
    seer:      { unlocked:false, done:false, obols:12,  fogdebt:0, weave:[], ledger:[], ending:null }
  };
}
// The night runtime's fresh shape, in one place — every assertion below compares against this.
const FRESH_NIGHT = { fees:{}, bets:{}, settled:{} };
const FRESH_CASES = { examined:{}, night:FRESH_NIGHT };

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
  // the night runtime is a FIRST-CLASS schema subtree, not a passthrough accident
  ok(JSON.stringify(f.cases) === JSON.stringify(FRESH_CASES), 'freshState cases === {examined, night:{fees,bets,settled}}');
  ok(f.lastBeat === null && f.lastThread === null && f.season === null, 'freshState lastBeat/lastThread/season null');
  // keys of the retired deduction flow are GONE from the schema, not merely unused
  ok(f.instinct === undefined, 'freshState no longer carries the retired instinct counter');
  ['solved', 'current', 'step', 'connected'].forEach(k =>
    ok(f.cases[k] === undefined, `freshState no longer carries the retired cases.${k}`));

  // one source of truth for the starting purse: CLERK_TUNING, not a literal in save.js
  ok(f.seats.clerk.wealth === G.CLERK_TUNING.startWealth,
     'freshState().seats.clerk.wealth reads CLERK_TUNING.startWealth (single source)');
  {
    // …and it is genuinely wired, not coincidentally equal: retune, re-derive.
    const before = G.CLERK_TUNING.startWealth;
    G.CLERK_TUNING.startWealth = 77;
    ok(G.freshState().seats.clerk.wealth === 77, 'retuning CLERK_TUNING.startWealth moves the starting purse');
    G.CLERK_TUNING.startWealth = before;
    ok(G.freshState().seats.clerk.wealth === before, 'starting purse restored with the tuning value');
  }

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
  // cases EXISTS (whitelist-driven freshState always includes it) but equals fresh
  // defaults — the v1 save's old case/instinct progress is NOT carried over.
  ok(JSON.stringify(m.cases) === JSON.stringify(FRESH_CASES),
     'v1 old case progress dropped; m.cases exists but equals fresh defaults');
  ok(m.instinct === undefined, 'v1 instinct is dropped outright (key no longer in the schema)');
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
  ok(m && JSON.stringify(m.cases) === JSON.stringify(FRESH_CASES), 'corrupt cases (wrong type) falls back to defaults');
}

// --- corrupt night subtree: every wrong-typed shape resets to an empty map rather
// than throwing or leaving a non-object where the UI will do `rt.bets[id]=…`. ---
{
  const G = loadSandbox();
  [
    ['night is a string', { v: 2, cases: { night: 'nope' } }],
    ['night is an array', { v: 2, cases: { night: [1, 2] } }],
    ['night is null', { v: 2, cases: { night: null } }],
    ['night.bets is a number', { v: 2, cases: { night: { fees: {}, bets: 7, settled: {} } } }],
    ['night.settled is an array', { v: 2, cases: { night: { fees: {}, bets: {}, settled: ['x'] } } }],
  ].forEach(([label, raw]) => {
    let threw = false, m;
    try { m = G.migrate(raw); } catch (e) { threw = true; }
    ok(!threw, `migrate() does not throw when ${label}`);
    ok(m && JSON.stringify(m.cases.night) === JSON.stringify(FRESH_NIGHT),
       `corrupt night (${label}) resets to {fees,bets,settled} empty maps`);
  });
}

// --- v2 input keeps legacyNote false (only the v1 legacy path ever sets it true) ---
{
  const G = loadSandbox();
  const m = G.migrate({ v: 2, seats: { clerk: { wealth: 5 } } });
  ok(m.legacyNote === false, 'v2 migrate input keeps legacyNote false');
}

// --- nested junk key is dropped, not just top-level junk ---
{
  const G = loadSandbox();
  const m = G.migrate({ v: 2, seats: { clerk: { wealth: 5, junk: 'nope' } } });
  ok(m.seats.clerk.wealth === 5, 'seats.clerk.wealth kept alongside nested junk');
  ok(m.seats.clerk.junk === undefined, 'nested seats.clerk.junk key dropped (fixed-shape subtree, not free-form)');
}

// --- FINDING 1 fix: bare `load()` (return discarded) mutates the existing
// `state` global in place, restoring a previously save()'d value — this is
// the exact contract src/ui/boot.js's boot() and its round-trip selftest
// depend on (they never use load()'s return value).
{
  const G = loadSandboxWithStorage();
  ok(G.state.v === 2, 'sandbox-with-storage also boots to a fresh v2 state (no prior save)');

  G.state.lastBeat = 's3-grace';
  G.state.lang = 'en';
  G.save();
  G.state.lastBeat = null;
  G.state.lang = 'zh';
  const stateRefBefore = G.state;
  G.load(); // bare call, return value intentionally discarded — mirrors boot.js
  ok(G.state === stateRefBefore, 'load() mutates the SAME state object in place rather than replacing the global');
  ok(G.state.lastBeat === 's3-grace', 'bare load() restores lastBeat into the existing state object');
  ok(G.state.lang === 'en', 'bare load() restores lang into the existing state object');

  // load()'s return value is still usable directly, for callers that do use it
  const returned = G.load();
  ok(returned === G.state, "load()'s return value is the same (mutated) state object");
}

// === THE NIGHT RUNTIME (final-review Important #1) ==========================
// state.cases.night holds REAL DEDUCTED MONEY: every entry in night.bets had its
// stake taken out of seat.wealth at placeBet() time and has not settled yet, and
// night.fees is the "entry fee already charged for this case" mark. Losing either
// across a reload burns the player's stake / double-charges the table.
//
// Until this wave it survived migrate() only via _whitelistCopy's passthroughExtra
// escape hatch — an accident of a mechanism written for the retired flow's ad-hoc
// flags, and one stale comment away from deletion. It is now a declared, fixed-shape
// schema subtree, and these are the assertions that keep it one.
{
  const G = loadSandbox();
  const raw = {
    v: 2,
    cases: {
      examined: { 'prologue': 1, 's1-guns': 1 },
      night: {
        fees: { 'c1-mole': 3 },
        bets: {
          'm-c1-shield': { marketId: 'm-c1-shield', choice: 1, stake: 5, odds: 3, allin: false },
          // an all-in bet: `allin` is set by the caller at placement time and is the
          // only record that the stake equalled the whole purse — applyResult() reads
          // it to dock trust on a loss. Dropping it silently changes the ending.
          'm-c1-guns':   { marketId: 'm-c1-guns', choice: 0, stake: 12, odds: 2.5, allin: true },
          'bullet':      { marketId: 'bullet', choice: 1, stake: 4, odds: 8, allin: false }
        },
        settled: { 'm-c1-eyes': { won: true, payout: 15 } }
      }
    }
  };
  const m = G.migrate(raw);

  ok(m.cases.night.fees['c1-mole'] === 3, 'night.fees survives migrate() (no double entry-fee on reload)');
  ok(Object.keys(m.cases.night.bets).length === 3, 'night.bets keeps every open stake');
  const shield = m.cases.night.bets['m-c1-shield'];
  ok(shield.marketId === 'm-c1-shield' && shield.choice === 1 && shield.stake === 5 && shield.odds === 3,
     'an open bet round-trips with marketId/choice/stake/odds intact');
  ok(m.cases.night.bets['m-c1-guns'].allin === true, 'bet.allin === true survives (drives the all-in trust penalty)');
  ok(m.cases.night.bets['m-c1-shield'].allin === false, 'bet.allin === false survives too');
  ok(m.cases.night.bets['bullet'].odds === 8, 'a fate-slip position (thread id key, ×8) round-trips like any other stake');
  ok(m.cases.night.settled['m-c1-eyes'].won === true && m.cases.night.settled['m-c1-eyes'].payout === 15,
     'night.settled results round-trip (a reload mid-settle resumes instead of re-settling)');
  ok(m.cases.examined['prologue'] === 1 && m.cases.examined['s1-guns'] === 1,
     'cases.examined round-trips (odds ladder + bet windows both read it)');

  // a full JSON round-trip through save()'s serialiser, not just migrate()
  const back = G.migrate(JSON.parse(JSON.stringify(m)));
  ok(JSON.stringify(back.cases) === JSON.stringify(m.cases), 'cases subtree is stable across a second save/load round-trip');

  // absent night backfills instead of leaving undefined for `rt.bets[id]=…`
  ok(JSON.stringify(G.migrate({ v: 2 }).cases) === JSON.stringify(FRESH_CASES),
     'cases subtree fully backfills when entirely absent from raw');
  ok(JSON.stringify(G.migrate({ v: 2, cases: { examined: { x: 1 } } }).cases.night) === JSON.stringify(FRESH_NIGHT),
     'night backfills when a save has examined but no night yet');

  // junk is still junk, in `cases` as everywhere else — the escape hatch is gone
  const m3 = G.migrate({ v: 2, cases: { onboarded: 1, justSolved: 'c1-mole', solved: { x: 1 } }, junkTop: 1, seats: { clerk: { junkNested: 1 } } });
  ok(m3.cases.onboarded === undefined && m3.cases.justSolved === undefined,
     'the retired ad-hoc cases flags are dropped now that nothing writes them');
  ok(m3.cases.solved === undefined, 'retired cases.solved is dropped');
  ok(m3.junkTop === undefined, 'top-level junk is dropped');
  ok(m3.seats.clerk.junkNested === undefined, 'junk nested inside a fixed-shape subtree (seats.clerk) is dropped');
  ok(JSON.stringify(m3.cases.night) === JSON.stringify(FRESH_NIGHT), 'dropping junk siblings does not disturb night');
}

// --- SAVE-COMPAT: a real save written by the PREVIOUS build (captured from a live
// mid-night session over CDP: entry fee charged, two markets staked, nothing settled)
// must still load, with the money intact, after the schema change. ---
{
  const G = loadSandbox();
  const ON_DISK = '{"v":2,"lang":"zh","muted":false,"track":"fresh","seat":"clerk","seats":{"clerk":{"unlocked":true,"done":false,"wealth":10,"trust":0,"debt":0,"caseIdx":0,"ledger":[],"ending":null,"errands":{},"loans":0,"garrison":false},"inspector":{"unlocked":false,"done":false,"credit":0,"soul":0,"blots":[],"ledger":[],"ending":null},"seer":{"unlocked":false,"done":false,"obols":12,"fogdebt":0,"weave":[],"ledger":[],"ending":null}},"eye":{"correct":0,"total":0},"visited":{},"legacyNote":false,"cases":{"solved":{},"current":null,"step":0,"examined":{"prologue":1,"s1-guns":1},"connected":{},"night":{"fees":{"c1-mole":3},"bets":{"m-c1-shield":{"marketId":"m-c1-shield","choice":1,"stake":5,"odds":3,"allin":false},"m-c1-guns":{"marketId":"m-c1-guns","choice":1,"stake":2,"odds":2,"allin":false}},"settled":{}}},"instinct":{"correct":0,"total":0},"lastBeat":null,"lastThread":null,"season":null}';
  const m = G.migrate(JSON.parse(ON_DISK));

  ok(m.v === 2 && m.track === 'fresh' && m.seat === 'clerk', 'pre-change save: track/seat survive');
  ok(m.seats.clerk.wealth === 10 && m.seats.clerk.caseIdx === 0, 'pre-change save: purse and case index survive');
  ok(m.cases.night.fees['c1-mole'] === 3, 'pre-change save: the already-charged entry fee survives (no double charge)');
  ok(m.cases.night.bets['m-c1-shield'].stake === 5 && m.cases.night.bets['m-c1-shield'].odds === 3,
     'pre-change save: the £5 @ ×3 open stake survives the schema change');
  ok(m.cases.night.bets['m-c1-guns'].stake === 2 && m.cases.night.bets['m-c1-guns'].odds === 2,
     'pre-change save: the £2 @ ×2 open stake survives the schema change');
  ok(Object.keys(m.cases.night.settled).length === 0, 'pre-change save: nothing was settled, and nothing is invented');
  ok(m.cases.examined['prologue'] === 1 && m.cases.examined['s1-guns'] === 1,
     'pre-change save: the two examined scenes survive (the odds the bets were struck at stay reproducible)');
  // the money in the purse plus the money on the table is conserved across the migration
  const staked = Object.keys(m.cases.night.bets).reduce((a, k) => a + m.cases.night.bets[k].stake, 0);
  ok(m.seats.clerk.wealth + staked + m.cases.night.fees['c1-mole'] === G.CLERK_TUNING.startWealth,
     'pre-change save: purse + open stakes + entry fee still reconcile to the starting purse');
  // dead keys of the retired flow are gone from the loaded state
  ok(m.instinct === undefined && m.cases.solved === undefined && m.cases.connected === undefined,
     'pre-change save: retired keys drop out on load');
}

// --- Task 6 fix-round FINDING 2: seats.clerk.errands/loans/garrison (runtime keys
// introduced by src/engine/seats.js) must survive a migrate() round-trip instead of
// being dropped as unknown keys by _whitelistCopy's fixed-shape walk. ---
{
  const G = loadSandbox();
  const raw = {
    v: 2,
    seats: {
      clerk: {
        wealth: 42, trust: 3, debt: 0, caseIdx: 1, ledger: [], ending: null,
        errands: { 'c1-mole': 2, 'c2-bullet': 1 }, loans: 1, garrison: true
      }
    }
  };
  const m = G.migrate(raw);
  ok(m.seats.clerk.wealth === 42, 'seats.clerk fix-round sanity: known field still passes through');
  ok(JSON.stringify(m.seats.clerk.errands) === JSON.stringify({ 'c1-mole': 2, 'c2-bullet': 1 }),
     'seats.clerk.errands (free-form per-case map) round-trips intact through migrate()');
  ok(m.seats.clerk.loans === 1, 'seats.clerk.loans (bankruptcy counter) round-trips intact through migrate()');
  ok(m.seats.clerk.garrison === true, 'seats.clerk.garrison (episode flag) round-trips intact through migrate()');
}

// --- FINDING 2 backfill: a v2 save whose seats.clerk predates these three keys
// (i.e. omits them entirely) backfills to freshState()'s defaults rather than
// leaving them undefined or throwing. ---
{
  const G = loadSandbox();
  const raw = { v: 2, seats: { clerk: { wealth: 7, trust: 0, debt: 0, caseIdx: 0, ledger: [], ending: null } } };
  const m = G.migrate(raw);
  ok(m.seats.clerk.wealth === 7, 'backfill fix-round sanity: known pre-existing field still passes through');
  ok(typeof m.seats.clerk.errands === 'object' && Object.keys(m.seats.clerk.errands).length === 0,
     'seats.clerk.errands backfills to {} when absent from an old-shaped v2 save');
  ok(m.seats.clerk.loans === 0, 'seats.clerk.loans backfills to 0 when absent from an old-shaped v2 save');
  ok(m.seats.clerk.garrison === false, 'seats.clerk.garrison backfills to false when absent from an old-shaped v2 save');
}

// --- FINDING 2: freshState() itself carries the three new clerk keys with the
// documented defaults (belt-and-suspenders alongside the freshSeatsDefault() fixture
// check baked into the existing "v1 migration seats reset" / "corrupt seats resets"
// assertions above, which were updated in lockstep with this fix). ---
{
  const G = loadSandbox();
  const f = G.freshState();
  ok(typeof f.seats.clerk.errands === 'object' && Object.keys(f.seats.clerk.errands).length === 0,
     'freshState().seats.clerk.errands defaults to empty map');
  ok(f.seats.clerk.loans === 0, 'freshState().seats.clerk.loans defaults to 0');
  ok(f.seats.clerk.garrison === false, 'freshState().seats.clerk.garrison defaults to false');
}

console.log(`save.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
