/* v4: market engine (odds ladder, bet window, conditional open, parlay, dual-track) — pure functions, no DOM/state deps. */

/* 赔率梯度：max(1.5, base - viewedCount)。
   veteran 轨：kind==="outcome" → 固定 1.0；kind∈{cost,method,inverse} → base×2 后走梯度；
   其余 kind（who/chain 等）在 veteran 轨下不加成，走普通梯度（与 fresh 轨相同）。 */
function oddsFor(m, viewedCount, track){
  if (track === "veteran") {
    if (m.kind === "outcome") return 1.0;
    if (m.kind === "cost" || m.kind === "method" || m.kind === "inverse") {
      return Math.max(1.5, (m.oddsBase * 2) - viewedCount);
    }
  }
  return Math.max(1.5, m.oddsBase - viewedCount);
}

/* 落注窗口：window==null 表示无窗口（小盘，永远可押）；否则查证条数须 < window。 */
function windowOpen(m, viewedCount){
  return m.window == null || viewedCount < m.window;
}

/* 条件开盘：无 requires 视为已开；有 requires 则须全部已查证（visitedMap[id] 真值）。 */
function marketOpen(m, visitedMap){
  return !m.requires || m.requires.every(function(id){ return !!visitedMap[id]; });
}

/* 下注：扣本金，返回下注凭据。stake<=0 或余额不足一律抛 "insufficient"（由 UI 层拦截展示）。
   NOTE (sanctioned deviation from task-5-brief's placeBet(seatState, m, choiceIdx, stake, odds)):
   the seat-state object's money field name differs per seat (clerk/inspector/seer), so this stays
   seat-agnostic by taking the field name explicitly — see task-5-brief ambiguity resolution #1. */
function placeBet(seatState, moneyField, m, choiceIdx, stake, odds){
  if (stake <= 0 || stake > seatState[moneyField]) throw new Error("insufficient");
  seatState[moneyField] -= stake;
  return { marketId: m.id, choice: choiceIdx, stake: stake, odds: odds };
}

/* 结算：won = 命中答案；payout = 命中则 round(stake*odds)，否则 0。 */
function settleBet(bet, m){
  var won = bet.choice === m.answer;
  return { won: won, payout: won ? Math.round(bet.stake * bet.odds) : 0 };
}

/* 串关：各腿赔率连乘，四舍五入到 1 位小数，封顶 ×40。空腿视为中性倍率 1。
   ⚠️ P1 未接线（已知欠账，非遗漏）：本函数正确、有单测，但**没有调用方**。
   设计稿 §2.1 的「S4 血仇四跳链招牌局」(m-c4-chain) 在 P1 里退化成了单选盘 ——
   玩家押"链子的哪一环"，而不是把四跳串起来吃连乘。拖线串关的 UI 与结算是
   P2 的一个具名任务（见 docs/2026-08-28-peaky-dossier-v4-plan-p1.md 的
   「P2 待办」段与 README 的已知取舍）。改动 chain 盘前先读那两处。 */
function parlayOdds(legs){
  var product = (legs || []).reduce(function(acc, o){ return acc * o; }, 1);
  var rounded = Math.round(product * 10) / 10;
  return Math.min(40, rounded);
}

/* 该案对该席可见的盘口：按 seat 过滤；非 veteran 轨排除陷阱盘（trap 仅暗盘/veteran 轨开放）；保序。 */
function marketsFor(caseData, seat, track){
  var markets = (caseData && caseData.markets) || [];
  return markets.filter(function(m){
    if (m.seat !== seat) return false;
    if (track !== "veteran" && m.trap === true) return false;
    return true;
  });
}
