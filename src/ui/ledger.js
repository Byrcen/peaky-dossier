/* ===================== v4 Task 9a · 账页(The Family Book) =====================
   ledgerPage(seatState, opts) → 全屏元素(牛皮账本纸皮肤)
     seatState  账房席状态 {wealth, trust, debt, ledger:[…], loans}
                ledger 每行 = {t, caseId, marketId, kind, choice, stake, odds, won, payout}
     opts       {onClose:fn, title:string?, subtitle:string?}
   —— 纯构造器:不读全局 state,不写存档;关闭由 opts.onClose 决定去哪。
   ============================================================================== */

/* 行内双语的 nZH()/nT(zh,en) 走 src/data/i18n.js 的那一份(本文件原有的
   _lgZH/_lgT 是它逐字节相同的副本,已删)。 */

/* 行内的案回查(数据缺席时优雅退回 id 本身) */
function _lgCaseTitle(caseId){
  var c = (caseId && typeof caseById === 'function') ? caseById(caseId) : null;
  return c ? (nZH() ? c.titleZh : c.titleEn) : (caseId || '—');
}
/* 一笔账的"押了什么"—— 盘口题面缩写 + 所押选项。
   盘口/命运签的 id→数据回查走 render.js 的 marketById(它排在本文件之前):
   原来这里另有一份 _lgMarket/_lgThread,是同一次遍历的第二份实现。
   区别只在 marketById 会把命运签包成盘口形状(fateMarket),所以下面按
   wagerOptions 判断该读 prompt 还是 wager —— 包出来的对象两边字段都在。 */
function _lgRowLabels(r){
  var found = (typeof marketById === 'function') ? marketById(r.marketId) : null;
  /* 命运签:marketById 返回的是 fateMarket() 的包装,原线索对象另取(取 name/wager 用) */
  var th = (found && found.kind === 'thread' && typeof THREADS !== 'undefined')
    ? THREADS.filter(function(x){ return x.id === r.marketId; })[0] : null;
  var m = th ? null : found;
  var subject, choice;
  if (m){
    subject = _mkShort(L(m, 'prompt'), nZH() ? 22 : 46);
    choice  = mktOptionLabel((m.options || [])[r.choice]);
  } else if (th){
    subject = _mkShort(L(th, 'wager'), nZH() ? 22 : 46);
    choice  = mktOptionLabel((th.wagerOptions || [])[r.choice]);
  } else {
    subject = r.marketId || '—';
    choice  = r.choice != null ? String(r.choice) : '—';
  }
  return { subject: subject, choice: choice || '—', kind: r.kind || (m && m.kind) || '' };
}

function ledgerPage(seatState, opts){
  opts = opts || {};
  var seat = seatState || {};
  var rows = (seat.ledger || []).slice();

  var staked = 0, back = 0, wins = 0;
  rows.forEach(function(r){
    staked += Number(r.stake) || 0;
    back   += Number(r.payout) || 0;
    if (r.won) wins++;
  });
  var net = back - staked;

  var el = _mkEl('div', 'ledger-page seat-clerk');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', nT('总账', 'The family book'));

  var head =
    '<header class="lg-head">'
    + '<div class="lg-title">'
    +   '<h2>' + _mkEsc(opts.title || nT('总账', 'The Family Book')) + '</h2>'
    +   '<p class="lg-sub">' + _mkEsc(opts.subtitle || nT('谢尔比公司 · 账房记', 'Shelby Company Ltd · kept by the clerk')) + '</p>'
    + '</div>'
    + '<button class="lg-x" type="button" aria-label="' + nT('合上', 'Close') + '">' + nT('合上账本', 'Close the book') + ' ×</button>'
    + '</header>'
    + '<div class="lg-stats">'
    +   '<span class="lg-stat"><i>' + nT('家底', 'Purse') + '</i><b>' + mktMoney(seat.wealth || 0) + '</b></span>'
    +   '<span class="lg-stat"><i>' + nT('信誉', 'Standing') + '</i><b>' + (seat.trust || 0) + '</b></span>'
    +   '<span class="lg-stat"><i>' + nT('笔数', 'Entries') + '</i><b>' + rows.length + '</b></span>'
    +   '<span class="lg-stat"><i>' + nT('押中', 'Called') + '</i><b>' + wins + '/' + rows.length + '</b></span>'
    + '</div>';

  var body;
  if (!rows.length){
    body = '<div class="lg-empty"><p>' + nT('这一页还是空的。', 'This page is still empty.') + '</p>'
      + '<p class="lg-empty-sub">' + nT('先去开一夜盘。', 'Go and open a night of book.') + '</p></div>';
  } else {
    var trs = rows.map(function(r, i){
      var lab = _lgRowLabels(r);
      var stake = Number(r.stake) || 0, payout = Number(r.payout) || 0;
      var pnl = payout - stake;
      return '<tr class="' + (r.won ? 'won' : 'lost') + '">'
        + '<td class="lg-no">' + (i + 1) + '</td>'
        + '<td class="lg-case">' + _mkEsc(_lgCaseTitle(r.caseId)) + '</td>'
        + '<td class="lg-mkt"><span class="mkt-kind sm" data-k="' + _mkEsc(lab.kind) + '">' + _mkEsc(mktKindLabel(lab.kind)) + '</span>'
        +   '<span class="lg-subj" title="' + _mkEsc(lab.subject) + '">' + _mkEsc(lab.subject) + '</span></td>'
        + '<td class="lg-choice">' + _mkEsc(lab.choice) + '</td>'
        + '<td class="lg-num">' + mktMoney(stake) + '</td>'
        + '<td class="lg-num">' + _mkEsc(mktOddsText(r.odds)) + '</td>'
        + '<td class="lg-num lg-pnl ' + (pnl >= 0 ? 'up' : 'down') + '">' + (pnl > 0 ? '+' : '') + mktMoney(pnl) + '</td>'
        + '</tr>';
    }).join('');

    body = '<div class="lg-scroll"><table class="lg-table">'
      + '<thead><tr>'
      +   '<th class="lg-no">#</th>'
      +   '<th>' + nT('案', 'Case') + '</th>'
      +   '<th>' + nT('盘口', 'Market') + '</th>'
      +   '<th>' + nT('押', 'Called') + '</th>'
      +   '<th class="lg-num">' + nT('注码', 'Stake') + '</th>'
      +   '<th class="lg-num">' + nT('赔率', 'Odds') + '</th>'
      +   '<th class="lg-num">' + nT('盈亏', 'P/L') + '</th>'
      + '</tr></thead>'
      + '<tbody>' + trs + '</tbody>'
      /* 合计行不复用 注码/赔率 两列 —— 把总额塞进"赔率"栏是错读的 */
      + '<tfoot><tr class="lg-total">'
      +   '<td colspan="6">' + nT('盈亏合计', 'Net for the book')
      +     '<i>' + nT('共押 ', 'staked ') + mktMoney(staked)
      +     nT(' · 回 ', ' · returned ') + mktMoney(back) + '</i></td>'
      +   '<td class="lg-num lg-pnl ' + (net >= 0 ? 'up' : 'down') + '">' + (net > 0 ? '+' : '') + mktMoney(net) + '</td>'
      + '</tr></tfoot>'
      + '</table></div>'
      /* 竖屏下表格在自己的容器里横向滚动 —— 给一句可发现性提示(≥721px 时 CSS 隐藏) */
      + '<p class="lg-swipe">' + nT('← 左右滑动看完整一行', '← swipe the table for the rest of each row') + '</p>';
  }

  var debt = Number(seat.debt) || 0;
  var debtLine = debt > 0
    ? '<p class="lg-debt">' + nT('欠 Polly', 'Owed to Polly') + ' <b>' + mktMoney(debt) + '</b>'
      + '<i>' + nT('红字未销 —— 这一笔比什么都难看。', 'Red ink, unpaid — nothing on this page looks worse.') + '</i></p>'
    : '';

  var foot =
    debtLine
    + '<div class="lg-orn" aria-hidden="true">'
    +   '<svg viewBox="-20 -22 40 44"><use href="#orn-horseshoe"/></svg>'
    +   '<svg viewBox="-18 -18 36 36"><use href="#orn-wheel"/></svg>'
    +   '<svg viewBox="-18 -22 36 44"><use href="#orn-bead"/></svg>'
    +   '<svg viewBox="-14 -22 28 44"><use href="#orn-cat"/></svg>'
    + '</div>';

  el.innerHTML = '<div class="lg-sheet">' + head + body + foot + '</div>';

  /* review fix:焦点管理走 market-ui.js 的共用助手(它排在本文件前,直接当全局函数用) */
  /* T18 #12:进场有 680ms 的翻页,出场原来是零帧 removeChild —— 一本书翻得开、
     合不上,读起来像 bug 不像风格。现在按同一条弧反着荡回去(fxPageOut)。 */
  var teardownFocus = _modalFocus(el, function(){
    if (typeof fadeOutAndRemove === 'function') fadeOutAndRemove(el, 'lg-out', 400);
    else if (el.parentNode) el.parentNode.removeChild(el);/*motion-ok:预览页无过渡层时的兜底*/
  });
  /* T16 a11y:Esc 也能合上账本 —— onKey 写法照抄 betSlip(document capture + stopPropagation) */
  var closed = false;
  function close(){
    if (closed) return; closed = true;
    document.removeEventListener('keydown', onKey, true);
    teardownFocus();
    if (typeof opts.onClose === 'function') opts.onClose();
  }
  function onKey(e){ if (e.key === 'Escape'){ e.stopPropagation(); close(); } }
  document.addEventListener('keydown', onKey, true);
  var x = el.querySelector('.lg-x');
  if (x) x.addEventListener('click', close);

  fxOnMountSafe(el, function(){ _mkSfx('page'); _mkFx(el.querySelector('.lg-sheet'), 'fx-page'); });
  return el;
}
