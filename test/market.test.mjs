// Task 5: market engine — self-contained sandbox test (does NOT import test/run.mjs).
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p,'utf8'), ctx, {filename:p});
  return ctx;
}

let checks = 0, fails = 0;
const ok = (c,m)=>{ checks++; if(!c){ fails++; console.error('FAIL:',m); } };

const G = loadSandbox();

// --- fixtures ---
const M = { id:"x", kind:"cost", oddsBase:5, window:3, answer:1,
  options:[{labelZh:"甲",labelEn:"A"},{labelZh:"乙",labelEn:"B"}],
  supports:["prologue"], settleZh:"…", settleEn:"…" };

// === brief §Step 1 test cases (verbatim, adapted to sanctioned placeBet signature) ===
ok(G.oddsFor(M,0,"fresh")===5 && G.oddsFor(M,2,"fresh")===3, 'odds ladder');
ok(G.oddsFor(M,9,"fresh")===1.5, 'odds floor 1.5');
ok(G.oddsFor({...M,kind:"outcome"},0,"veteran")===1.0, 'veteran outcome frozen 1.0');
ok(G.oddsFor(M,0,"veteran")===10, 'veteran cost ×2');
ok(G.windowOpen(M,2) && !G.windowOpen(M,3), 'bet window closes at N');
ok(!G.marketOpen({...M,requires:["s1-grace"]},{}), 'conditional market gated');
ok(G.settleBet({choice:1,stake:4,odds:3},M).payout===12, 'settle win');
ok(G.settleBet({choice:0,stake:4,odds:3},M).payout===0, 'settle lose');
ok(G.parlayOdds([3,4,5])===40, 'parlay capped ×40');

// === settleBet.won field ===
ok(G.settleBet({choice:1,stake:4,odds:3},M).won===true, 'settle win .won true');
ok(G.settleBet({choice:0,stake:4,odds:3},M).won===false, 'settle lose .won false');

// === windowOpen: null window means always open ===
ok(G.windowOpen({...M,window:null},999)===true, 'null window always open');
ok(G.windowOpen({...M,window:undefined},999)===true, 'undefined window always open');

// === marketOpen: no requires => open; all requires visited => open ===
ok(G.marketOpen(M,{})===true, 'no requires => market open');
ok(G.marketOpen({...M,requires:["s1-grace","s1-campbell"]},{"s1-grace":true,"s1-campbell":true})===true, 'all requires visited => open');
ok(G.marketOpen({...M,requires:["s1-grace","s1-campbell"]},{"s1-grace":true})===false, 'partial requires => still gated');
// requires:[] — `[]` is truthy, so the `!m.requires` shortcut does NOT fire and the
// call falls through to [].every(...) === true. Same answer as "no requires", by a
// different route; a data author writing `requires:[]` instead of omitting the key
// gets an open market either way. Pinned because the two code paths differ.
ok(G.marketOpen({...M,requires:[]},{})===true, 'requires:[] => open (empty every() is vacuously true)');
ok(G.marketOpen({...M,requires:[]},{"s1-grace":true})===true, 'requires:[] stays open regardless of what has been examined');
// falsy `requires` values take the `!m.requires` shortcut instead — same answer again
ok(G.marketOpen({...M,requires:null},{})===true, 'requires:null => open (shortcut path)');
ok(G.marketOpen({...M,requires:undefined},{})===true, 'requires:undefined => open (shortcut path)');
// marketOpen must tolerate a missing/odd visitedMap rather than throwing at render time
ok(G.marketOpen(M,undefined)===true, 'no requires + no visitedMap => open, does not throw');

// === oddsFor: veteran boost applies ONLY to cost/method/inverse; outcome frozen; others unboosted ladder ===
ok(G.oddsFor({...M,kind:"method"},0,"veteran")===10, 'veteran method ×2');
ok(G.oddsFor({...M,kind:"inverse"},0,"veteran")===10, 'veteran inverse ×2');
ok(G.oddsFor({...M,kind:"who"},0,"veteran")===5, 'veteran who: no boost, plain ladder');
ok(G.oddsFor({...M,kind:"chain"},0,"veteran")===5, 'veteran chain: no boost, plain ladder');

// === oddsFor never below 1.5 for any inputs, EXCEPT the documented veteran+outcome
// exception (frozen at a constant 1.0 regardless of viewedCount — brief + ambiguity
// resolution #2 make this an intentional carve-out, not a ladder floor violation). ===
{
  let allFloor = true;
  const kinds = ["outcome","who","cost","method","chain","inverse"];
  const tracks = ["fresh","veteran"];
  const bases = [0, 1.5, 5, 12, 100];
  const viewedCounts = [0, 1, 5, 50, 9999];
  for (const kind of kinds) for (const track of tracks) for (const base of bases) for (const vc of viewedCounts) {
    if (track === "veteran" && kind === "outcome") continue; // frozen 1.0 by design
    const v = G.oddsFor({...M, kind, oddsBase:base}, vc, track);
    if (v < 1.5) allFloor = false;
  }
  ok(allFloor, 'oddsFor never below 1.5 for any inputs (excluding frozen veteran-outcome)');
  ok(G.oddsFor({...M,kind:"outcome"},9999,"veteran")===1.0, 'veteran-outcome stays frozen at 1.0 even for huge viewedCount');
}

// === placeBet: sanctioned signature placeBet(seatState, moneyField, m, choiceIdx, stake, odds) ===
// Deviation from brief's placeBet(seatState, m, choiceIdx, stake, odds): seatState alone doesn't
// name which field holds money (clerk/inspector/seer use different field names), so the controller
// resolution adds an explicit `moneyField` parameter. Sanctioned in task-5-brief ambiguity resolution #1.
{
  const seatState = { gold: 100 };
  const bet = G.placeBet(seatState, 'gold', M, 1, 20, 3);
  ok(bet.marketId===M.id && bet.choice===1 && bet.stake===20 && bet.odds===3, 'placeBet returns correct bet shape');
  ok(seatState.gold===80, 'placeBet deducts stake from named money field');
}

// === placeBet: insufficient funds throws ===
{
  const seatState = { gold: 10 };
  let threw = false, msg = null;
  try { G.placeBet(seatState, 'gold', M, 0, 20, 3); }
  catch(e){ threw = true; msg = e.message; }
  ok(threw && msg==='insufficient', 'placeBet throws insufficient when stake > balance');
  ok(seatState.gold===10, 'placeBet leaves balance untouched on throw');
}

// === placeBet: stake <= 0 also throws insufficient ===
{
  const seatState = { gold: 100 };
  let threw0 = false, threwNeg = false;
  try { G.placeBet(seatState, 'gold', M, 0, 0, 3); } catch(e){ threw0 = e.message==='insufficient'; }
  try { G.placeBet(seatState, 'gold', M, 0, -5, 3); } catch(e){ threwNeg = e.message==='insufficient'; }
  ok(threw0, 'placeBet throws insufficient for stake===0');
  ok(threwNeg, 'placeBet throws insufficient for stake<0');
}

// === marketsFor: seat filter + trap filter (veteran-only) + order preservation ===
{
  const caseData = { markets: [
    { id:'a', seat:'clerk', trap:false },
    { id:'b', seat:'inspector', trap:false },
    { id:'c', seat:'clerk', trap:true },
    { id:'d', seat:'clerk', trap:false },
  ]};
  const freshClerk = G.marketsFor(caseData, 'clerk', 'fresh');
  ok(freshClerk.length===2 && freshClerk[0].id==='a' && freshClerk[1].id==='d', 'marketsFor fresh: seat filter + trap excluded, order preserved');

  const veteranClerk = G.marketsFor(caseData, 'clerk', 'veteran');
  ok(veteranClerk.length===3 && veteranClerk[0].id==='a' && veteranClerk[1].id==='c' && veteranClerk[2].id==='d', 'marketsFor veteran: trap markets included, order preserved');

  const freshInspector = G.marketsFor(caseData, 'inspector', 'fresh');
  ok(freshInspector.length===1 && freshInspector[0].id==='b', 'marketsFor filters by seat');

  ok(G.marketsFor({}, 'clerk', 'fresh').length===0, 'marketsFor: missing markets array => empty');
}

// === settleBet: parlay-style odds float rounding (Math.round(stake*odds)) ===
{
  const po = G.parlayOdds([1.5, 2.5]); // 1.5*2.5=3.75 -> round to 1 decimal -> 3.8
  ok(po===3.8, 'parlayOdds rounds product to 1 decimal');
  const bet = { choice:0, stake:10, odds:po };
  const m2 = { answer:0 };
  const res = G.settleBet(bet, m2);
  ok(res.won===true && res.payout===38, 'settleBet rounds stake*odds with Math.round for float odds');

  // half-up rounding boundary: 7 * 2.5 = 17.5 -> Math.round -> 18
  const res2 = G.settleBet({choice:0,stake:7,odds:2.5}, m2);
  ok(res2.payout===18, 'settleBet Math.round half-up boundary');
}

// === parlayOdds: plain product under cap, no false capping ===
ok(G.parlayOdds([2,3])===6, 'parlayOdds uncapped product');
ok(G.parlayOdds([])===1, 'parlayOdds empty legs => neutral 1');
ok(G.parlayOdds([10,10])===40, 'parlayOdds caps exactly at boundary');

console.log(`market.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
