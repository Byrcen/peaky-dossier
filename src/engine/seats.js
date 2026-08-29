/* v4: seats economy (ledger/tiers/debt/ending) — clerk seat. Pure functions operating on a
   passed-in seat-state object; no globals read/written besides the object given. Seat shape
   (from the v2 save schema): {unlocked,done,wealth,trust,debt,caseIdx,ledger:[],ending}. */

/* All tunable numbers live here — nowhere else in this file. Task 7's Monte-Carlo sim adjusts
   these to pass the acceptance gate; the functions/interfaces below stay fixed.
   loanPrincipal/loanOwed/garrisonRefill raised from 10/12/8 (Task 6 defaults) to 18/21/16 in
   Task 7's "Fix round": under the amended gate's shared fixed-cap stake policy, 盲押流 (blind)
   goes bankrupt ~65-70% of games (low per-market accuracy), so its final mean was dominated by
   how much it recovers to on each loan/garrison reset, not by compounding — the low Task-6
   values kept it perpetually poor and opened a 35-50% EV gap against 全查流 (scout, which almost
   never busts and compounds freely). Raising these three constants lifts blind's post-bankruptcy
   floor without materially affecting scout (rarely triggers checkLoan) or balanced's bankruptcy
   *rate* (only the wealth it's refilled to afterward, not gate 2's pass/fail). See
   test/sim.mjs's "Fix round" and task-7-report.md for the full sweep. */
var CLERK_TUNING = {
  startWealth: 20,
  entryFeeFloor: 3,
  entryFeeRate: 0.10,
  errandPay: 3,
  errandCapPerCase: 2,
  loanPrincipal: 18,
  loanOwed: 21,
  garrisonRefill: 16,
  trustGate: [0, 1, 2, 3, 4, 5, 6],
  trustWinDelta: 1,
  trustAllinLossDelta: 1,
  gypsyEyeMinCostBets: 3,
  trustFamily: 8,
  wealthAmerica: 120
};

/* 开夜入场费：max(entryFeeFloor, round(wealth*entryFeeRate))。 */
function entryFee(seat){
  return Math.max(CLERK_TUNING.entryFeeFloor, Math.round(seat.wealth * CLERK_TUNING.entryFeeRate));
}

/* 结算落账：写 ledger、结钱、调信誉。
   CONTRACT (bet.allin): the CALLER sets this boolean at bet-placement time — true iff bet.stake
   equaled the seat's full wealth balance BEFORE the stake was deducted. market.js's placeBet()
   already deducts the stake before applyResult ever sees the bet, so the pre-bet balance can't be
   recovered here; the caller is the only party that still knows it at the moment of the wager.
   NOTE (ledger.kind): the base save-schema ledger shape is {t,caseId,marketId,choice,stake,odds,
   won,payout}. This is extended with `kind` (copied from m.kind) because clerkEnding() must scan
   the ledger for cost-kind bets (the gypsy-eye judgment) without re-looking-up market data. */
function applyResult(seat, m, bet, res, caseId){
  seat.ledger = seat.ledger || [];
  seat.ledger.push({
    t: Date.now(),
    caseId: caseId,
    marketId: bet.marketId,
    kind: m.kind,
    choice: bet.choice,
    stake: bet.stake,
    odds: bet.odds,
    won: res.won,
    payout: res.payout
  });
  seat.wealth += res.payout;
  seat.trust = seat.trust || 0;
  if (res.won && (m.kind === "cost" || m.kind === "method")) seat.trust += CLERK_TUNING.trustWinDelta;
  if (bet.allin && !res.won) seat.trust -= CLERK_TUNING.trustAllinLossDelta;
  seat.trust = Math.max(0, seat.trust);
  return seat;
}

/* 跑腿差事：重放已结算幕的保底回血，每案(caseId)上限 errandCapPerCase 次；超限返回 0 且不加钱。 */
function errandPay(seat, caseId){
  seat.errands = seat.errands || {};
  var count = seat.errands[caseId] || 0;
  if (count >= CLERK_TUNING.errandCapPerCase) return 0;
  seat.errands[caseId] = count + 1;
  seat.wealth += CLERK_TUNING.errandPay;
  return CLERK_TUNING.errandPay;
}

/* 破产检查：首次 wealth<=0 且无债 → 放贷(含息)，标记 "loan"；
   已有债时再度 wealth<=0 → 送 Garrison 强制回血，标记 seat.garrison=true 供 UI 触发插曲幕，返回 "garrison"；
   否则返回 null。 */
function checkLoan(seat){
  if (seat.wealth <= 0 && !(seat.debt > 0)) {
    seat.debt = CLERK_TUNING.loanOwed;
    seat.wealth += CLERK_TUNING.loanPrincipal;
    seat.loans = (seat.loans || 0) + 1;
    return "loan";
  }
  if (seat.wealth <= 0 && seat.debt > 0) {
    seat.garrison = true;
    seat.wealth = CLERK_TUNING.garrisonRefill;
    return "garrison";
  }
  return null;
}

/* 还债：实还额 = clamp(amt, 0, min(debt, wealth))；返回实还额。 */
function repayDebt(seat, amt){
  seat.debt = seat.debt || 0;
  seat.wealth = seat.wealth || 0;
  var repaid = Math.max(0, Math.min(amt, seat.debt, seat.wealth));
  seat.wealth -= repaid;
  seat.debt -= repaid;
  return repaid;
}

/* tier-2 门槛：trust >= trustGate[min(caseIdx, trustGate.length-1)]。 */
function tierUnlocked(seat, caseIdx){
  return seat.trust >= CLERK_TUNING.trustGate[Math.min(caseIdx, CLERK_TUNING.trustGate.length - 1)];
}

/* 结局判定矩阵 — 顺序即优先级，不可重排（5 个结局，判定轴见 task-6-brief）：
   1) debt>0                              → "red-ink"    （欠债最丢人，压过一切，包括吉普赛之眼）
   2) 吉普赛之眼命中                       → "gypsy-eye"  （ledger 中 kind==="cost" 的盘至少
                                             gypsyEyeMinCostBets 笔且全部命中；覆盖 family/america/
                                             garrison，但压不过 red-ink）
   3) trust>=trustFamily                  → "family"
   4) wealth>=wealthAmerica               → "america"
   5) 否则                                → "garrison"
   （数值见 CLERK_TUNING；eye 参数当前不参与判定，为未来数值/剧情调优保留，见 Task 7 仿真）。 */
function clerkEnding(seat, eye){
  if (seat.debt > 0) return "red-ink";
  var costBets = (seat.ledger || []).filter(function(r){ return r.kind === "cost"; });
  if (costBets.length >= CLERK_TUNING.gypsyEyeMinCostBets && costBets.every(function(r){ return r.won === true; })) return "gypsy-eye";
  if (seat.trust >= CLERK_TUNING.trustFamily) return "family";
  if (seat.wealth >= CLERK_TUNING.wealthAmerica) return "america";
  return "garrison";
}
