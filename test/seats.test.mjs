// Task 6: clerk seat economy — self-contained sandbox test (does NOT import test/run.mjs).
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

function freshSeat(over){
  return Object.assign({ unlocked:true, done:false, wealth:20, trust:0, debt:0, caseIdx:0, ledger:[], ending:null }, over || {});
}
const M_COST = { id:'m1', kind:'cost' };
const M_METHOD = { id:'m2', kind:'method' };
const M_WHO = { id:'m3', kind:'who' };

// === entryFee: floor of 3, else round(wealth*0.10) ===
ok(G.entryFee(freshSeat({wealth:20}))===3, 'entryFee: round(2)=2 -> floor to 3');
ok(G.entryFee(freshSeat({wealth:10}))===3, 'entryFee: round(1)=1 -> floor to 3');
ok(G.entryFee(freshSeat({wealth:0}))===3, 'entryFee: wealth 0 -> floor to 3');
ok(G.entryFee(freshSeat({wealth:50}))===5, 'entryFee: round(5)=5, above floor');
ok(G.entryFee(freshSeat({wealth:100}))===10, 'entryFee: round(10)=10');
ok(G.entryFee(freshSeat({wealth:29}))===3, 'entryFee: round(2.9)=3, still at floor boundary');
ok(G.entryFee(freshSeat({wealth:31}))===3, 'entryFee: round(3.1)=3');

// === applyResult: trust +1 on won cost/method, not on won who ===
{
  const seat = freshSeat({wealth:10, trust:0});
  const bet = G.placeBet(seat, 'wealth', M_COST, 1, 5, 3);
  const res = G.settleBet(bet, {answer:1});
  G.applyResult(seat, M_COST, bet, res, 'c1');
  ok(res.won===true, 'sanity: cost bet won');
  ok(seat.trust===1, 'applyResult: won cost bet -> trust+1');
  ok(seat.wealth===5+15, 'applyResult: wealth += payout (5 stake left + 15 payout)');
  ok(seat.ledger.length===1, 'applyResult: ledger record appended');
  const rec = seat.ledger[0];
  ok(rec.caseId==='c1' && rec.marketId==='m1' && rec.kind==='cost' && rec.choice===1 && rec.stake===5 && rec.odds===3 && rec.won===true && rec.payout===15, 'applyResult: ledger record shape correct');
  ok(typeof rec.t === 'number', 'applyResult: ledger record has numeric t');
}
{
  const seat = freshSeat({wealth:10, trust:0});
  const bet = G.placeBet(seat, 'wealth', {answer:1}, 1, 5, 3);
  const res = G.settleBet(bet, {answer:1});
  G.applyResult(seat, M_METHOD, bet, res, 'c1');
  ok(seat.trust===1, 'applyResult: won method bet -> trust+1');
}
{
  const seat = freshSeat({wealth:10, trust:0});
  const bet = G.placeBet(seat, 'wealth', {answer:1}, 1, 5, 3);
  const res = G.settleBet(bet, {answer:1});
  G.applyResult(seat, M_WHO, bet, res, 'c1');
  ok(seat.trust===0, 'applyResult: won who bet -> no trust change');
}
{
  // won but wrong kind (outcome) -> no trust bump either
  const seat = freshSeat({wealth:10, trust:2});
  const bet = G.placeBet(seat, 'wealth', {answer:0}, 0, 5, 2);
  const res = G.settleBet(bet, {answer:0});
  G.applyResult(seat, {id:'m4', kind:'outcome'}, bet, res, 'c1');
  ok(seat.trust===2, 'applyResult: won outcome bet -> no trust change');
}

// === applyResult: all-in loss -> trust-1, floored at 0 ===
{
  const seat = freshSeat({wealth:10, trust:2});
  const bet = G.placeBet(seat, 'wealth', {answer:1}, 0, 10, 3); // stake === full wealth -> caller marks allin
  bet.allin = true;
  const res = G.settleBet(bet, {answer:1}); // choice 0 !== answer 1 -> lose
  ok(res.won===false, 'sanity: bet lost');
  G.applyResult(seat, M_COST, bet, res, 'c1');
  ok(seat.trust===1, 'applyResult: all-in loss -> trust-1');
}
{
  // all-in loss when trust already at 0 -> floors at 0, does not go negative
  const seat = freshSeat({wealth:10, trust:0});
  const bet = G.placeBet(seat, 'wealth', {answer:1}, 0, 10, 3);
  bet.allin = true;
  const res = G.settleBet(bet, {answer:1});
  G.applyResult(seat, M_COST, bet, res, 'c1');
  ok(seat.trust===0, 'applyResult: all-in loss floors trust at 0, never negative');
}
{
  // non-all-in loss -> no trust penalty
  const seat = freshSeat({wealth:10, trust:2});
  const bet = G.placeBet(seat, 'wealth', {answer:1}, 0, 4, 3); // partial stake, not all-in
  const res = G.settleBet(bet, {answer:1});
  G.applyResult(seat, M_COST, bet, res, 'c1');
  ok(seat.trust===2, 'applyResult: non-all-in loss -> no trust penalty');
}
{
  // all-in WIN -> no penalty (only losses penalize), trust bump still applies for cost/method
  const seat = freshSeat({wealth:10, trust:0});
  const bet = G.placeBet(seat, 'wealth', {answer:0}, 0, 10, 2);
  bet.allin = true;
  const res = G.settleBet(bet, {answer:0});
  G.applyResult(seat, M_COST, bet, res, 'c1');
  ok(seat.trust===1, 'applyResult: all-in WIN -> trust+1 from cost-kind win, no all-in penalty applied');
}

// === errandPay: pays out up to errandCapPerCase (2) per caseId, then returns 0 ===
{
  const seat = freshSeat({wealth:0});
  const p1 = G.errandPay(seat, 'c1');
  const p2 = G.errandPay(seat, 'c1');
  const p3 = G.errandPay(seat, 'c1');
  ok(p1===3 && p2===3, 'errandPay: pays 3 for first two calls under cap');
  ok(p3===0, 'errandPay: third call for same case exceeds cap -> returns 0');
  ok(seat.wealth===6, 'errandPay: wealth only credited for the two under-cap calls');
  ok(seat.errands['c1']===2, 'errandPay: per-case counter stops incrementing once capped');
}
{
  // different caseId has its own independent cap
  const seat = freshSeat({wealth:0});
  G.errandPay(seat, 'c1'); G.errandPay(seat, 'c1'); G.errandPay(seat, 'c1');
  const p = G.errandPay(seat, 'c2');
  ok(p===3, 'errandPay: cap is per-caseId, independent counters');
  ok(seat.wealth===9, 'errandPay: c2 payout added on top of c1 payouts');
}

// === CLERK_TUNING: the numbers themselves ===
// Everything below asserts against CLERK_TUNING.*, which proves the WIRING but can
// never catch tuning drift — a retune to loanOwed:5 would keep every one of those
// assertions green while quietly making borrowing free. These two blocks are the
// counterweight: one deliberately literal snapshot, and the invariants that must
// hold at ANY tuning.
{
  const T = G.CLERK_TUNING;
  // DELIBERATELY LITERAL — update these three numbers when the table is retuned.
  // 18/21/16 are Task 7's fix-round values (raised from 10/12/8 to lift blind's
  // post-bankruptcy floor); they are provisional pending playtest, and this line
  // is what makes a retune a visible, reviewed edit instead of a silent one.
  ok(T.loanPrincipal === 18 && T.loanOwed === 21 && T.garrisonRefill === 16,
     `debt-line snapshot: loanPrincipal/loanOwed/garrisonRefill should be 18/21/16, got ${T.loanPrincipal}/${T.loanOwed}/${T.garrisonRefill}`);
  ok(T.startWealth === 20, 'starting purse snapshot: startWealth should be 20 (deliberately literal)');

  // Invariants — true at any tuning, and each one is load-bearing:
  ok(T.loanOwed > T.loanPrincipal,
     'INVARIANT: loanOwed > loanPrincipal — Polly charges interest; equal values make borrowing free and red-ink costless');
  ok(T.garrisonRefill > 0,
     'INVARIANT: garrisonRefill > 0 — the second-bankruptcy floor must lift the seat off zero, or checkLoan re-fires forever (soft-lock)');
  ok(T.loanPrincipal > 0, 'INVARIANT: loanPrincipal > 0 — a loan that pays nothing leaves the seat bankrupt on the spot');
  ok(T.errandPay > 0 && T.errandCapPerCase > 0,
     'INVARIANT: the errand must actually pay, and be available at least once per case (the free way back from a broke purse)');
  ok(T.entryFeeFloor > 0 && T.entryFeeRate > 0 && T.entryFeeRate < 1,
     'INVARIANT: entry fee has a positive floor and a rate strictly inside (0,1) — the seat is never free, never confiscatory');
  ok(T.trustFamily > 0 && T.wealthAmerica > T.startWealth,
     'INVARIANT: the family/america endings sit above the starting position — neither is reachable by doing nothing');
  ok(T.gypsyEyeMinCostBets >= 2,
     'INVARIANT: the gypsy-eye hidden ending needs a real streak, not a single lucky cost bet');
  ok(Array.isArray(T.trustGate) && T.trustGate.length > 0 &&
     T.trustGate.every((v, i, a) => v >= 0 && (i === 0 || v >= a[i-1])),
     'INVARIANT: trustGate is a non-empty, non-decreasing ladder (a dip would un-gate tier-2 as the game goes on)');
}

// === checkLoan: first bankruptcy -> loan; second (with debt) -> garrison ===
{
  const seat = freshSeat({wealth:0, debt:0});
  const tag1 = G.checkLoan(seat);
  ok(tag1==='loan', 'checkLoan: first bankruptcy tags "loan"');
  ok(seat.debt===G.CLERK_TUNING.loanOwed, 'checkLoan: loan sets debt to loanOwed (incl. interest)');
  ok(seat.wealth===G.CLERK_TUNING.loanPrincipal, 'checkLoan: loan credits loanPrincipal to wealth');
  ok(seat.loans===1, 'checkLoan: increments seat.loans counter');

  // spend back down to zero while still in debt
  seat.wealth = 0;
  const tag2 = G.checkLoan(seat);
  ok(tag2==='garrison', 'checkLoan: second bankruptcy (debt>0) tags "garrison"');
  ok(seat.garrison===true, 'checkLoan: garrison flag set for UI episode trigger');
  ok(seat.wealth===G.CLERK_TUNING.garrisonRefill, 'checkLoan: garrison force-refills wealth to garrisonRefill');

  // solvent seat -> no-op
  const solvent = freshSeat({wealth:5, debt:0});
  ok(G.checkLoan(solvent)===null, 'checkLoan: solvent seat (wealth>0) -> null, no side effects');
  ok(solvent.debt===0 && solvent.wealth===5, 'checkLoan: no-op leaves seat untouched');
}

// === repayDebt: clamps to min(amt, debt, wealth) ===
{
  const seat = freshSeat({wealth:20, debt:12});
  const r1 = G.repayDebt(seat, 5);
  ok(r1===5 && seat.wealth===15 && seat.debt===7, 'repayDebt: normal partial repayment under both caps');
}
{
  const seat = freshSeat({wealth:100, debt:12});
  const r2 = G.repayDebt(seat, 999);
  ok(r2===12 && seat.debt===0 && seat.wealth===88, 'repayDebt: clamps to remaining debt when amt exceeds debt');
}
{
  const seat = freshSeat({wealth:4, debt:12});
  const r3 = G.repayDebt(seat, 10);
  ok(r3===4 && seat.wealth===0 && seat.debt===8, 'repayDebt: clamps to available wealth when amt exceeds wealth');
}

// === tierUnlocked: trust gates per caseIdx, table [0,1,2,3,4,5,6] ===
{
  ok(G.tierUnlocked(freshSeat({trust:0}), 0)===true, 'tierUnlocked: caseIdx 0 gate is 0, trust 0 passes');
  ok(G.tierUnlocked(freshSeat({trust:0}), 3)===false, 'tierUnlocked: caseIdx 3 gate is 3, trust 0 fails');
  ok(G.tierUnlocked(freshSeat({trust:3}), 3)===true, 'tierUnlocked: trust meeting gate exactly passes');
  ok(G.tierUnlocked(freshSeat({trust:5}), 6)===false, 'tierUnlocked: caseIdx 6 gate is 6, trust 5 fails');
  ok(G.tierUnlocked(freshSeat({trust:6}), 6)===true, 'tierUnlocked: trust 6 meets caseIdx 6 gate');
  ok(G.tierUnlocked(freshSeat({trust:6}), 99)===true, 'tierUnlocked: caseIdx beyond table clamps to last gate (6)');
  ok(G.tierUnlocked(freshSeat({trust:5}), 99)===false, 'tierUnlocked: clamped gate still enforced for huge caseIdx');
}

// === clerkEnding: five endings + priority order (debt > gypsy-eye > family > america > garrison) ===
function costLedger(n, allWon){
  const arr = [];
  for (let i=0;i<n;i++) arr.push({kind:'cost', won: allWon, marketId:'m'+i});
  return arr;
}
{
  const seat = freshSeat({debt:5, trust:9, wealth:200, ledger: costLedger(3, true)});
  ok(G.clerkEnding(seat)==='red-ink', 'clerkEnding: debt>0 -> red-ink, overrides gypsy-eye/family/america');
}
{
  const seat = freshSeat({debt:0, trust:2, wealth:10, ledger: costLedger(3, true)});
  ok(G.clerkEnding(seat)==='gypsy-eye', 'clerkEnding: 3+ cost bets all won, no debt -> gypsy-eye');
}
{
  const seat = freshSeat({debt:0, trust:9, wealth:10, ledger: costLedger(3, true)});
  ok(G.clerkEnding(seat)==='gypsy-eye', 'clerkEnding: gypsy-eye overrides family (trust>=8) when no debt');
}
{
  const seat = freshSeat({debt:0, trust:9, wealth:10, ledger: []});
  ok(G.clerkEnding(seat)==='family', 'clerkEnding: trust>=8, no gypsy-eye qualification -> family');
}
{
  const seat = freshSeat({debt:0, trust:9, wealth:10, ledger: costLedger(2, true)});
  ok(G.clerkEnding(seat)==='family', 'clerkEnding: only 2 cost bets (below 3 minimum) -> no gypsy-eye, falls to family');
}
{
  const seat = freshSeat({debt:0, trust:9, wealth:10, ledger: costLedger(3, false)});
  ok(G.clerkEnding(seat)==='family', 'clerkEnding: 3 cost bets but not all won -> no gypsy-eye, falls to family');
}
{
  const seat = freshSeat({debt:0, trust:2, wealth:150, ledger: []});
  ok(G.clerkEnding(seat)==='america', 'clerkEnding: trust<8, wealth>=120 -> america');
}
{
  const seat = freshSeat({debt:0, trust:2, wealth:10, ledger: []});
  ok(G.clerkEnding(seat)==='garrison', 'clerkEnding: none of the above conditions -> garrison (default)');
}
{
  const seat = freshSeat({debt:0, trust:0, wealth:0, ledger: []});
  ok(G.clerkEnding(seat, 'some-eye-tuning-value')==='garrison', 'clerkEnding: eye param accepted but unused in matrix');
}

console.log(`seats.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
