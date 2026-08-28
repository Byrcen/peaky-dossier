/* ========================= v4 Task 9a · 账房席盘口 UI 组件层 =========================
   全部为纯 DOM 构造器:入参 = 数据 + 回调,出参 = 元素。组件内不读 route/state 任何全局,
   席位状态一律由调用方传入(接线任务 Task 9b 按下面的签名直调)。

   本文件导出:
     mktCard(m, odds, st)                          → 盘口卡元素(黑板底 + 铜版肖像圆窗 + 粉笔赔率)
     betSlip(m, odds, seatMoney, onConfirm, onCancel) → 落注浮层元素
     fateSlipCard(thread, st, onWager)             → 命运签(塔罗牌面,长线仓)
     runSettle(caseData, seatState, betsWithResults, hooks) → 结算序列编排器
     以及若干供接线层复用的小工具:mktKindLabel / mktOptionLabel / mktOddsText /
     mktApplySettled / mktRemarkToast / mktToast
   —— 组件不做任何引擎调用(赔率、结果、扣款全由调用方算好传进来),纯呈现。
   ================================================================================ */

/* i18n:真正的 L(obj, field) 由 i18n 收敛任务提供。它还没落地时(独立预览页 / 本组件单跑)
   用同语义兜底;落地后本行原样让位给已存在的 L。 */
var L = (typeof L !== 'undefined') ? L : function(o, f){
  if (!o) return '';
  return o[f + ((typeof lang !== 'undefined' && lang === 'zh') ? 'Zh' : 'En')] || o[f + 'Zh'] || '';
};

/* ---------- 小工具 ---------- */
function _mkZH(){ return (typeof lang === 'undefined') || lang === 'zh'; }
function _mkT(zh, en){ return _mkZH() ? zh : en; }
function _mkEsc(s){
  return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){
    return c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;';
  });
}
function _mkEl(tag, cls, html){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function _mkSfx(kind){ try { if (typeof sfx === 'function') sfx(kind); } catch(e){} }
function _mkFx(el, name, ms){ try { if (typeof fx === 'function') fx(el, name, ms); } catch(e){} return el; }
/* 截断长题面(账页表格用):中日文按字计,英文按词退让 */
function _mkShort(s, n){
  s = String(s == null ? '' : s);
  if (s.length <= n) return s;
  return s.slice(0, n - 1) + '…';
}

/* ---------- 盘口种类 ---------- */
var MKT_KIND = {
  outcome:{ zh:"成败", en:"Outcome" },
  who:    { zh:"归属", en:"Who" },
  cost:   { zh:"代价", en:"Cost" },
  method: { zh:"方式", en:"Method" },
  chain:  { zh:"串关", en:"Parlay" },
  inverse:{ zh:"逆位", en:"Reversed" },
  /* 长线仓(命运签)落账时 ledger 行的 kind */
  thread: { zh:"命运签", en:"Fate" }
};
function mktKindLabel(kind){
  var e = MKT_KIND[kind];
  return e ? (_mkZH() ? e.zh : e.en) : (kind || '');
}

/* 赔率显示:统一 1 位小数,永远带 × 前缀 */
function mktOddsText(odds){
  var n = Number(odds); if (!isFinite(n)) n = 0;
  return '×' + (Math.round(n * 10) / 10).toFixed(1);
}
function mktMoney(n){
  n = Math.round(Number(n) || 0);
  return (n < 0 ? '−£' : '£') + Math.abs(n);
}

/* ---------- 选项解析(选项可能是 {ref:"pin-x"} 或 {labelZh/En}) ---------- */
function mktOptionRef(o){
  if (!o || !o.ref) return null;
  var pin = (typeof pinById === 'function') ? pinById(o.ref) : null;
  if (pin) return pin.kind === 'photo' ? pin.ref : null;
  /* 预览页 / BOARD_PINS 未加载时的兜底:pin-tommy → tommy */
  return o.ref.indexOf('pin-') === 0 ? o.ref.slice(4) : o.ref;
}
function mktOptionLabel(o){
  if (!o) return '';
  if (o.ref){
    var cid = mktOptionRef(o);
    var c = (cid && typeof charById === 'function') ? charById(cid) : null;
    if (c) return _mkZH() ? c.nameZh : c.nameEn;
    var pin = (typeof pinById === 'function') ? pinById(o.ref) : null;
    if (pin && pin.kind !== 'photo' && typeof sceneById === 'function'){
      var s = sceneById(pin.ref); if (s) return _mkZH() ? s.titleZh : s.titleEn;
    }
    return cid || o.ref;
  }
  return L(o, 'label');
}
/* 铜版肖像圆窗;文本项退回粉笔手写字母盘(A/B/C),两者同尺寸同基线 */
function mktFaceHtml(o, px, idx){
  var cid = o && o.ref ? mktOptionRef(o) : null;
  var box = 'style="--fw:' + px + 'px"';
  if (cid && typeof portraitSvg === 'function'){
    return '<span class="mkt-face" ' + box + ' aria-hidden="true">'
      + '<svg viewBox="0 0 86 84" role="img">' + portraitSvg(cid) + '</svg>'
      + '<i class="mkt-facering"></i></span>';
  }
  var letter = String.fromCharCode(65 + (idx || 0));
  return '<span class="mkt-face chalkface" ' + box + ' aria-hidden="true">'
    + '<span class="mkt-facechar">' + letter + '</span><i class="mkt-facering"></i></span>';
}

/* ---------- 盘口卡 ----------
   mktCard(m, odds, st) → element
   m    盘口数据(CASES[].markets[] 的一项)
   odds 当前赔率(调用方用 oddsFor(m, viewedCount, track) 算好)
   st   {examined:int, bet:{choice,stake,odds}|null, settled:{won,payout}|null,
         windowClosed:bool, locked:bool, onBet:fn(m)|undefined}
        onBet 是可选糖:不传时按钮仍带 .mkt-bet[data-mid],接线层可用事件委托。
   返回的元素上挂了 el._mkt = m,结算时 mktApplySettled() 直接复用。 */
function mktCard(m, odds, st){
  st = st || {};
  var settled = st.settled || null, bet = st.bet || null;
  var closed  = !!st.windowClosed, locked = !!st.locked;

  var el = document.createElement('article');
  var cls = 'mkt-card seat-clerk';
  if (m.big) cls += ' big';
  if (m.trap) cls += ' trap';
  if (locked) cls += ' locked';
  if (closed && !settled) cls += ' closed';
  if (bet && !settled) cls += ' hasbet';
  if (settled) cls += ' settled ' + (settled.won ? 'won' : 'lost');
  el.className = cls;
  el.setAttribute('data-mid', m.id || '');
  el.setAttribute('data-kind', m.kind || '');
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', mktKindLabel(m.kind) + ' · ' + _mkShort(L(m, 'prompt'), 40));
  el._mkt = m;

  el.innerHTML =
    '<div class="mkt-slate">'
    +  '<div class="mkt-rail" aria-hidden="true"><i></i><i></i></div>'
    +  '<header class="mkt-head">'
    +    '<span class="mkt-kind" data-k="' + _mkEsc(m.kind || '') + '">' + _mkEsc(mktKindLabel(m.kind)) + '</span>'
    +    (m.big  ? '<span class="mkt-tag big">'  + _mkT('大盘', 'Main')  + '</span>' : '')
    +    (m.trap ? '<span class="mkt-tag trap">' + _mkT('陷阱', 'Trap')  + '</span>' : '')
    +    '<span class="mkt-odds" title="' + _mkT('赔率', 'Odds') + '">' + _mkEsc(mktOddsText(odds)) + '</span>'
    +  '</header>'
    +  '<p class="mkt-prompt">' + _mkEsc(L(m, 'prompt')) + '</p>'
    +  '<ol class="mkt-opts">' + _mktOptsHtml(m, st) + '</ol>'
    +  '<div class="mkt-state">' + _mktStateHtml(m, odds, st) + '</div>'
    +  '<div class="mkt-act">' + _mktActHtml(m, st) + '</div>'
    + '</div>'
    + '<span class="mkt-stampwrap" aria-hidden="true"><span class="mkt-stamp">' + _mkT('封盘', 'CLOSED') + '</span></span>'
    + '<span class="mkt-pin" aria-hidden="true"></span>'
    + '<span class="mkt-snip" aria-hidden="true"><i></i><i></i></span>'
    + '<span class="mkt-cross" aria-hidden="true">'
    +   '<svg viewBox="0 0 100 100" preserveAspectRatio="none">'
    +     '<path d="M8 10 L92 90" /><path d="M92 10 L8 90" />'
    +   '</svg></span>';

  var btn = el.querySelector('.mkt-bet');
  if (btn && typeof st.onBet === 'function'){
    btn.addEventListener('click', function(){ st.onBet(m); });
  }
  /* 赔率数字:粉笔手写擦出(每次重建卡片都写一次,查证降赔率时视觉上"改写了板") */
  var oddsEl = el.querySelector('.mkt-odds');
  if (oddsEl && !settled) fxOnMountSafe(oddsEl, function(){ _mkFx(oddsEl, 'fx-chalk'); });
  return el;
}

function fxOnMountSafe(el, fn){
  if (typeof fxOnMount === 'function') fxOnMount(el, fn); else setTimeout(function(){ fn(el); }, 16);
}

function _mktOptsHtml(m, st){
  var opts = m.options || [], bet = st.bet || null, settled = st.settled || null;
  var faceSize = m.big ? 52 : 44;
  return opts.map(function(o, i){
    var c = 'mkt-opt', mark = '';
    if (bet && bet.choice === i){ c += ' chosen'; mark = _mkT('你押的', 'YOURS'); }
    if (settled){
      if (i === m.answer){
        c += ' answer';
        /* 押中的那一项和"只是正解"的那一项要分得开 —— 前者是玩家的功劳 */
        mark = (bet && bet.choice === i) ? _mkT('押中了', 'CALLED IT') : _mkT('正解', 'TRUE');
      } else if (bet && bet.choice === i){ c += ' miss'; mark = _mkT('押砸', 'MISS'); }
    }
    return '<li class="' + c + '">'
      + mktFaceHtml(o, faceSize, i)
      + '<span class="mkt-olab">' + _mkEsc(mktOptionLabel(o)) + '</span>'
      + '<span class="mkt-omark">' + mark + '</span>'
      + '</li>';
  }).join('');
}

/* 状态行:未开盘 / 落注窗口 / 已押 / 已封盘 / 已结算 */
function _mktStateHtml(m, odds, st){
  var settled = st.settled || null, bet = st.bet || null;
  var examined = st.examined || 0;

  if (settled){
    var payout = settled.payout != null ? settled.payout
               : (bet ? Math.round(bet.stake * bet.odds) : 0);
    var net = settled.won ? (payout - (bet ? bet.stake : 0)) : -(bet ? bet.stake : 0);
    var money = bet
      ? '<span class="mkt-net ' + (net >= 0 ? 'up' : 'down') + '">' + (net >= 0 ? '+' : '') + mktMoney(net) + '</span>'
      : '<span class="mkt-net idle">' + _mkT('未落注', 'no stake') + '</span>';
    return '<p class="mkt-settleline"><span class="mkt-verdict ' + (settled.won ? 'won' : 'lost') + '">'
      + (settled.won ? _mkT('押中', 'CALLED') : _mkT('押砸', 'MISSED')) + '</span>' + money + '</p>'
      + '<p class="mkt-settletext">' + _mkEsc(L(m, 'settle')) + '</p>';
  }
  if (st.locked){
    var need = (m.requires || []).map(function(id){
      var s = (typeof sceneById === 'function') ? sceneById(id) : null;
      return s ? (_mkZH() ? s.titleZh : s.titleEn) : id;
    }).filter(Boolean).join(_mkT('、', ', '));
    return '<p class="mkt-note lock">'
      + (need ? _mkT('未开盘 · 先查证:', 'Not open — examine first: ') + _mkEsc(need)
              : _mkT('未开盘 · 条件还不够', 'Not open yet — conditions unmet'))
      + '</p>';
  }
  var lines = [];
  if (bet){
    lines.push('<p class="mkt-betline"><span class="mkt-betlab">' + _mkT('已押', 'Staked') + '</span>'
      + '<b>' + _mkEsc(mktOptionLabel((m.options || [])[bet.choice])) + '</b>'
      + '<span class="mkt-betnum">' + mktMoney(bet.stake) + ' @ ' + mktOddsText(bet.odds) + '</span>'
      + '<span class="mkt-betret">→ ' + mktMoney(Math.round(bet.stake * bet.odds)) + '</span></p>');
  }
  if (st.windowClosed){
    lines.push('<p class="mkt-note closed">' + _mkT('已封盘 · 不再收注', 'Board closed — no more stakes') + '</p>');
  } else if (m.window == null){
    lines.push('<p class="mkt-note">' + _mkT('小盘 · 随时可押', 'Side market — always open')
      + (examined ? '<i>' + _mkT('已查证 ' + examined + ' 条', examined + ' examined') + '</i>' : '') + '</p>');
  } else {
    var left = Math.max(0, m.window - examined);
    lines.push('<p class="mkt-note' + (left <= 1 ? ' warn' : '') + '">'
      + _mkT('落注窗口 · 还剩 ' + left + ' 条查证', 'Window — ' + left + ' more to examine')
      + '<i>' + _mkT('每查一条,赔率降 1', 'each check drops the odds by 1') + '</i></p>');
  }
  return lines.join('');
}

function _mktActHtml(m, st){
  if (st.settled || st.locked || st.windowClosed || st.bet) return '';
  return '<button class="mkt-bet" type="button" data-mid="' + _mkEsc(m.id || '') + '">'
    + _mkT('押一注', 'Place a bet') + '</button>';
}

/* 把一张已在 DOM 里的盘口卡切到"已结算"面 —— runSettle 在翻牌到一半时调用,
   也可供接线层在刷新页面时直接调用。 */
function mktApplySettled(card, m, bet, res){
  if (!card) return card;
  m = m || card._mkt; if (!m) return card;
  res = res || { won:false, payout:0 };
  var st = { bet: bet || null, settled: res, examined: 0 };
  card.classList.remove('closed', 'hasbet');
  card.classList.add('settled', res.won ? 'won' : 'lost');
  var opts = card.querySelector('.mkt-opts'); if (opts) opts.innerHTML = _mktOptsHtml(m, st);
  var state = card.querySelector('.mkt-state'); if (state) state.innerHTML = _mktStateHtml(m, 0, st);
  var act = card.querySelector('.mkt-act'); if (act) act.innerHTML = '';
  return card;
}

/* ---------- 焦点管理(review fix:betSlip / ledgerPage / endingLetter 三个 aria-modal 遮罩共用) ----------
   _modalFocus(dlg, onTeardown) → teardown()
   dlg 是那个挂了 role="dialog" aria-modal="true" 的元素。打开时记住 document.activeElement,
   等 dlg 真正挂进文档(走 fxOnMount,纯构造器返回时它可能还没被调用方 appendChild)后,
   把焦点送进去(优先 dlg 内第一个可聚焦控件,没有就退回 dlg 本身,补一个 tabindex="-1" 撑住),
   并挂一个 Tab 循环陷阱(Tab 到最后一个绕回第一个,Shift+Tab 反向)。
   调用方在自己的每一条关闭路径上(确认/取消/Esc/遮罩点击/×,视各组件实际有哪些)都调同一个
   teardown():它会摘掉 Tab 监听、跑 onTeardown()(通常就是"把 dlg 从 DOM 里摘掉"这段),
   再把焦点还给打开前记的那个元素。
   ledger.js / seat-screens.js 在 build-manifest.mjs / dev.html 里排在 market-ui.js 之后,
   直接当全局函数调用即可,不用各自抄一份。 */
var _MODAL_FOCUSABLE_SEL = 'a[href],button:not([disabled]),textarea:not([disabled]),input:not([disabled]),' +
  'select:not([disabled]),[tabindex]:not([tabindex="-1"])';
function _modalFocusables(dlg){
  if (!dlg || !dlg.querySelectorAll) return [];
  return Array.prototype.filter.call(dlg.querySelectorAll(_MODAL_FOCUSABLE_SEL), function(el){
    return el.offsetParent !== null || el === document.activeElement;
  });
}
function _modalFocus(dlg, onTeardown){
  var prevFocus = (typeof document !== 'undefined') ? document.activeElement : null;
  var onKeydown = null, done = false;
  if (dlg && !dlg.hasAttribute('tabindex')) dlg.setAttribute('tabindex', '-1');

  fxOnMountSafe(dlg, function(){
    if (done || !dlg) return;
    var first = _modalFocusables(dlg)[0];
    try { (first || dlg).focus(); } catch(e){}
    onKeydown = function(e){
      if (e.key !== 'Tab') return;
      var items = _modalFocusables(dlg);
      if (!items.length){ e.preventDefault(); dlg.focus(); return; }
      var f = items[0], l = items[items.length - 1];
      if (e.shiftKey && document.activeElement === f){ e.preventDefault(); l.focus(); }
      else if (!e.shiftKey && document.activeElement === l){ e.preventDefault(); f.focus(); }
    };
    dlg.addEventListener('keydown', onKeydown);
  });

  return function teardown(){
    if (done) return; done = true;
    if (onKeydown && dlg) dlg.removeEventListener('keydown', onKeydown);
    if (typeof onTeardown === 'function') onTeardown();
    if (prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)){
      try { prevFocus.focus(); } catch(e){}
    }
  };
}

/* ---------- 落注浮层 ----------
   betSlip(m, odds, seatMoney, onConfirm, onCancel) → overlay element
   注码三档:平注 £2 / 重注 £5 / 梭哈(= seatMoney)。余额不足的档位禁用,
   全部禁用时给"家底不够,先去跑趟腿"提示且确认键不可点。
   onConfirm(choiceIdx, stake) —— 梭哈判定(applyResult 需要的 bet.allin)由调用方
   用 stake === seatMoney 得出,组件不碰引擎。
   浮层自身处理:遮罩点击 / × / Esc → 自摘除后回调 onCancel。 */
function betSlip(m, odds, seatMoney, onConfirm, onCancel){
  var money = Math.max(0, Math.round(Number(seatMoney) || 0));
  var choice = null, stake = null;
  var TIERS = [
    { k:'flat',  v:2,     zh:'平注', en:'Flat' },
    { k:'heavy', v:5,     zh:'重注', en:'Heavy' },
    { k:'allin', v:money, zh:'梭哈', en:'All in' }
  ];
  /* 只有一档都下不起(家底见底)才算"不够" —— £1 梭哈仍是一注合法的注 */
  var broke = !TIERS.some(function(tr){ return tr.v > 0 && tr.v <= money; });

  var ov = _mkEl('div', 'mkt-slip-ov seat-clerk');
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', _mkT('落注', 'Place a bet'));

  var optHtml = (m.options || []).map(function(o, i){
    return '<button class="slip-opt" type="button" data-i="' + i + '">'
      + mktFaceHtml(o, 68, i)
      + '<span class="slip-olab">' + _mkEsc(mktOptionLabel(o)) + '</span>'
      + '<span class="slip-otick" aria-hidden="true">✓</span>'
      + '</button>';
  }).join('');

  var tierHtml = TIERS.map(function(tr){
    var dis = (tr.v <= 0 || tr.v > money);
    return '<button class="slip-tier" type="button" data-v="' + tr.v + '" data-k="' + tr.k + '"'
      + (dis ? ' disabled' : '') + '>'
      + '<span class="slip-tlab">' + (_mkZH() ? tr.zh : tr.en) + '</span>'
      + '<span class="slip-tval">' + mktMoney(tr.v) + '</span></button>';
  }).join('');

  ov.innerHTML =
    '<div class="mkt-slip" role="document">'
    + '<header class="slip-head">'
    +   '<span class="mkt-kind" data-k="' + _mkEsc(m.kind || '') + '">' + _mkEsc(mktKindLabel(m.kind)) + '</span>'
    +   '<span class="slip-odds">' + _mkEsc(mktOddsText(odds)) + '</span>'
    +   '<button class="slip-x" type="button" aria-label="' + _mkT('取消', 'Cancel') + '">×</button>'
    + '</header>'
    + '<p class="slip-prompt">' + _mkEsc(L(m, 'prompt')) + '</p>'
    + '<div class="slip-sect"><h4>' + _mkT('押哪一个', 'Pick one') + '</h4>'
    +   '<div class="slip-opts">' + optHtml + '</div></div>'
    + '<div class="slip-sect"><h4>' + _mkT('下多少', 'How much') + '</h4>'
    +   '<div class="slip-tiers">' + tierHtml + '</div></div>'
    + '<div class="slip-calc">'
    +   '<span class="slip-purse">' + _mkT('家底', 'Purse') + ' <b>' + mktMoney(money) + '</b></span>'
    +   '<span class="slip-payout" aria-live="polite">' + _mkT('先选一档注码', 'Pick a stake first') + '</span>'
    + '</div>'
    + '<p class="slip-warn' + (broke ? '' : ' hidden') + '">'
    +   _mkT('家底不够,先去跑趟腿。', "Not enough in the purse — go run an errand first.") + '</p>'
    + '<footer class="slip-foot">'
    +   '<button class="slip-cancel" type="button">' + _mkT('算了', 'Leave it') + '</button>'
    +   '<button class="slip-ok" type="button" disabled>' + _mkT('落注', 'Lay it down') + '</button>'
    + '</footer>'
    + '</div>';

  var okBtn   = ov.querySelector('.slip-ok');
  var payoutEl= ov.querySelector('.slip-payout');
  var closed  = false;

  var teardownFocus = _modalFocus(ov, function(){
    if (ov.parentNode) ov.parentNode.removeChild(ov);
  });
  function close(){
    if (closed) return; closed = true;
    document.removeEventListener('keydown', onKey, true);
    teardownFocus();
  }
  function cancel(){ close(); if (typeof onCancel === 'function') onCancel(); }
  function onKey(e){ if (e.key === 'Escape'){ e.stopPropagation(); cancel(); } }

  function refresh(){
    var ready = (choice !== null && stake !== null && stake > 0 && stake <= money);
    okBtn.disabled = !ready;
    if (stake === null){
      payoutEl.className = 'slip-payout';
      payoutEl.textContent = _mkT('先选一档注码', 'Pick a stake first');
    } else {
      var pay = Math.round(stake * (Number(odds) || 0));
      payoutEl.className = 'slip-payout live';
      payoutEl.innerHTML = mktMoney(stake) + ' <i>' + _mkEsc(mktOddsText(odds)) + '</i> = <b>' + mktMoney(pay) + '</b>'
        + '<em>' + _mkT('净赚 ', 'net ') + '+' + mktMoney(pay - stake) + '</em>';
    }
  }

  ov.querySelectorAll('.slip-opt').forEach(function(b){
    b.addEventListener('click', function(){
      ov.querySelectorAll('.slip-opt').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on'); choice = +b.dataset.i; _mkSfx('tick'); refresh();
    });
  });
  ov.querySelectorAll('.slip-tier').forEach(function(b){
    b.addEventListener('click', function(){
      if (b.disabled) return;
      ov.querySelectorAll('.slip-tier').forEach(function(x){ x.classList.remove('on'); });
      b.classList.add('on'); stake = +b.dataset.v; _mkSfx('chalk'); refresh();
    });
  });
  ov.querySelector('.slip-x').addEventListener('click', cancel);
  ov.querySelector('.slip-cancel').addEventListener('click', cancel);
  ov.addEventListener('mousedown', function(e){ if (e.target === ov) cancel(); });
  okBtn.addEventListener('click', function(){
    if (okBtn.disabled) return;
    var c = choice, s = stake;
    _mkSfx('coin'); close();
    if (typeof onConfirm === 'function') onConfirm(c, s);
  });
  document.addEventListener('keydown', onKey, true);

  /* 预选最小可用档位:少点一次,且落注面板一进来就显示回本数 */
  var first = ov.querySelector('.slip-tier:not([disabled])');
  if (first){ first.classList.add('on'); stake = +first.dataset.v; }
  refresh();
  return ov;
}

/* ---------- 命运签(长线仓 / 塔罗牌面) ----------
   fateSlipCard(thread, st, onWager) → element
   thread  THREADS 里带 wagerZh/En + wagerOptions + omen* + stakeWindow 的那一条
   st      {odds:number, bet:{choice,stake,odds}|null, settled:{won,payout}|null,
            open:bool(默认 true,可建仓), closed:bool(窗口已过)}
   onWager(thread) 建仓回调(按钮 .fate-bet)
   建仓可押状态下挂载时自动播 fx-leaves + sfx('fate')。 */
function fateSlipCard(thread, st, onWager){
  st = st || {};
  var odds = st.odds != null ? st.odds : 8;
  var settled = st.settled || null, bet = st.bet || null;
  var canWager = (st.open !== false) && !bet && !settled && !st.closed;

  var el = document.createElement('article');
  el.className = 'fate-slip'
    + (settled ? ' settled ' + (settled.won ? 'won' : 'lost') : '')
    + (bet && !settled ? ' hasbet' : '')
    + (st.closed && !settled ? ' closed' : '');
  el.setAttribute('data-thread', thread.id || '');
  el.setAttribute('data-mid', thread.id || '');   /* runSettle 用同一把钥匙找卡 */
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', _mkT('命运签', 'Fate slip') + ' · ' + (_mkZH() ? thread.nameZh : thread.nameEn));
  el._mkt = thread;

  var win = thread.stakeWindow || {};
  function caseLabel(id){
    var c = (id && typeof caseById === 'function') ? caseById(id) : null;
    return c ? (_mkZH() ? c.titleZh : c.titleEn) : (id || '');
  }
  var winLine = (win.openCase || win.closeCase)
    ? _mkT('建仓 ', 'Opens ') + caseLabel(win.openCase) + ' → ' + _mkT('平仓 ', 'settles ') + caseLabel(win.closeCase)
    : '';

  var omen = settled
    ? L(thread, settled.won ? 'omenHit' : 'omenMiss')
    : L(thread, 'omen');

  var optHtml = (thread.wagerOptions || []).map(function(o, i){
    var c = 'fate-opt';
    if (bet && bet.choice === i) c += ' chosen';
    if (settled){
      if (i === thread.wagerAnswer) c += ' answer';
      else if (bet && bet.choice === i) c += ' miss';
    }
    return '<li class="' + c + '"><span class="fate-num">' + (i + 1) + '</span>'
      + '<span class="fate-olab">' + _mkEsc(mktOptionLabel(o)) + '</span></li>';
  }).join('');

  var footHtml;
  if (settled){
    var pay = settled.payout != null ? settled.payout : (bet ? Math.round(bet.stake * bet.odds) : 0);
    var net = settled.won ? pay - (bet ? bet.stake : 0) : -(bet ? bet.stake : 0);
    footHtml = '<span class="fate-verdict ' + (settled.won ? 'won' : 'lost') + '">'
      + (settled.won ? _mkT('应验', 'It held') : _mkT('落空', 'It missed')) + '</span>'
      + (bet ? '<span class="mkt-net ' + (net >= 0 ? 'up' : 'down') + '">' + (net >= 0 ? '+' : '') + mktMoney(net) + '</span>' : '');
  } else if (bet){
    footHtml = '<span class="fate-held">' + _mkT('已建仓 ', 'Position open ')
      + mktMoney(bet.stake) + ' @ ' + mktOddsText(bet.odds) + '</span>';
  } else if (canWager){
    footHtml = '<button class="fate-bet" type="button" data-thread="' + _mkEsc(thread.id || '') + '">'
      + _mkT('押这一签', 'Take the slip') + '</button>';
  } else {
    footHtml = '<span class="fate-held muted">' + _mkT('这一签已经过了', 'This slip has passed') + '</span>';
  }

  el.innerHTML =
    '<div class="fate-frame" aria-hidden="true"></div>'
    + '<svg class="fate-orn tl" viewBox="-20 -22 40 44" aria-hidden="true"><use href="#orn-horseshoe"/></svg>'
    + '<svg class="fate-orn tr" viewBox="-18 -18 36 36" aria-hidden="true"><use href="#orn-wheel"/></svg>'
    + '<svg class="fate-orn bl" viewBox="-18 -18 36 36" aria-hidden="true"><use href="#orn-wheel"/></svg>'
    + '<svg class="fate-orn br" viewBox="-20 -22 40 44" aria-hidden="true"><use href="#orn-horseshoe"/></svg>'
    + '<div class="fate-body">'
    +   '<div class="fate-tag">' + _mkT('命运签', 'THE FATE SLIP') + '</div>'
    +   '<h3 class="fate-name">' + _mkEsc(_mkZH() ? thread.nameZh : thread.nameEn) + '</h3>'
    +   '<div class="fate-rule" aria-hidden="true"></div>'
    +   '<p class="fate-wager">' + _mkEsc(L(thread, 'wager')) + '</p>'
    +   '<ol class="fate-opts">' + optHtml + '</ol>'
    +   (omen ? '<p class="fate-omen' + (settled ? ' resolved' : '') + '">' + _mkEsc(omen) + '</p>' : '')
    +   '<div class="fate-foot">'
    +     '<span class="fate-odds">' + _mkEsc(mktOddsText(odds)) + '</span>'
    +     (winLine ? '<span class="fate-window">' + _mkEsc(winLine) + '</span>' : '')
    +   '</div>'
    +   '<div class="fate-act">' + footHtml + '</div>'
    + '</div>';

  var b = el.querySelector('.fate-bet');
  if (b && typeof onWager === 'function') b.addEventListener('click', function(){ onWager(thread); });

  if (canWager){
    fxOnMountSafe(el, function(){
      _mkSfx('fate');
      if (typeof fxLeaves === 'function') fxLeaves(el, 3);
    });
  }
  return el;
}

/* ---------- 通用提示条 ---------- */
function mktToast(host, text, ms){
  host = host || document.body;
  var t = _mkEl('div', 'mkt-toast', _mkEsc(text));
  host.appendChild(t);
  setTimeout(function(){ if (t.parentNode) t.parentNode.removeChild(t); }, ms || 3200);
  return t;
}

/* 家人评语 toast:纸条质感 + 可手动关掉,默认 5s。
   timers(可选):自动关闭的 setTimeout 句柄会顺带 push 进这个数组 —— runSettle 传自己的
   timers 表进来,这样中途 cancel() 能把它跟翻牌节拍的其它计时器一起收掉。不传就是原来的
   独立行为,不影响其它调用方。 */
function mktRemarkToast(host, text, ms, timers){
  host = host || document.body;
  var col = host.querySelector(':scope > .mkt-remarks');
  if (!col){ col = _mkEl('div', 'mkt-remarks'); host.appendChild(col); }
  var t = _mkEl('div', 'mkt-remark');
  t.innerHTML = '<p>' + _mkEsc(text) + '</p>'
    + '<button class="mkt-remark-x" type="button" aria-label="' + _mkT('知道了', 'Dismiss') + '">×</button>';
  function kill(){ if (t.parentNode) t.parentNode.removeChild(t); }
  t.querySelector('.mkt-remark-x').addEventListener('click', kill);
  col.appendChild(t);
  var h = setTimeout(kill, ms || 5000);
  if (timers) timers.push(h);
  return t;
}

/* ---------- 结算序列 ----------
   runSettle(caseData, seatState, betsWithResults, hooks) → {cancel()}
   纯呈现编排:结果由调用方算好(settleBet/applyResult 都在调用方那边跑),
   这里只负责 封盘锣 → 逐张翻牌(金钉/剪线) → 家人评语 → 账页落账 → done。

   betsWithResults: [{ m|market|thread, bet:{marketId,choice,stake,odds}, res:{won,payout} }, ...]
   hooks: {
     host      : 挂封盘章/评语条的容器(默认 document.body)
     cardFor   : fn(marketId) → 盘口卡元素(默认在 host 里找 [data-mid="…"])
     remarkFor : fn(m, won) → string|null   —— 返回文本才弹家人评语
     onLedger  : fn(record)                —— 每笔翻完立刻回调,record 见下
     onEach    : fn(entry, i)              —— 可选,翻牌那一刻的钩子
     pageEl    : 账页元素(可选,收尾时播 fx-page)
     done      : fn()                      —— 全部结束
   }
   record: {caseId, marketId, kind, choice, stake, odds, won, payout, m, bet, res} */
function runSettle(caseData, seatState, betsWithResults, hooks){
  /* seatState 目前编排逻辑不读它(结算面全由 betsWithResults/res 决定)——占位保留给以后
     想在结算文案/评语里插一句"当前信誉/家底"之类的钩子,先把签名订下来,免得以后改签名。 */
  hooks = hooks || {};
  var host = hooks.host || document.body;
  var list = (betsWithResults || []).slice();
  var timers = [], cancelled = false, idx = 0, lastRemarkAt = 0;

  function later(fn, ms){
    var h = setTimeout(function(){ if (!cancelled) fn(); }, ms);
    timers.push(h); return h;
  }
  function cardFor(id){
    if (typeof hooks.cardFor === 'function') return hooks.cardFor(id);
    if (!id) return null;
    return host.querySelector('[data-mid="' + id + '"]') || document.querySelector('[data-mid="' + id + '"]');
  }

  /* 1) 封盘锣 + 封盘章砸下 */
  _mkSfx('gong');
  var gong = _mkEl('div', 'mkt-gong');
  gong.innerHTML = '<span class="mkt-gong-seal">' + _mkT('封盘', 'BOARD CLOSED') + '</span>';
  host.appendChild(gong);
  _mkFx(gong, 'fx-gong');
  later(function(){
    if (gong.parentNode) gong.parentNode.removeChild(gong);
    step();
  }, 1050);

  /* 2) 逐张翻牌,700ms 节拍 */
  function step(){
    if (idx >= list.length){ finish(); return; }
    var it = list[idx++] || {};
    var m = it.m || it.market || it.thread || {};
    var bet = it.bet || null;
    var res = it.res || { won:false, payout:0 };
    var card = cardFor(m.id || (bet && bet.marketId));

    if (card){ _mkFx(card, 'fx-flip'); }
    _mkSfx('flip');
    if (typeof hooks.onEach === 'function') hooks.onEach(it, idx - 1);

    /* 350ms ≈ fx-flip 的 50% 关键帧:卡片正立在侧面(宽度趋零)时换面,看不出接缝 */
    later(function(){
      if (card){
        if (card.classList.contains('fate-slip')) _fateApplySettled(card, m, bet, res);
        else mktApplySettled(card, m, bet, res);
        var mark = card.querySelector(res.won ? '.mkt-pin' : '.mkt-snip');
        if (mark) _mkFx(mark, res.won ? 'fx-goldpin' : 'fx-snip');
        if (res.won){ var net = card.querySelector('.mkt-net'); if (net) _mkFx(net, 'fx-coin'); }
      }
      _mkSfx(res.won ? 'coin' : 'snip');
    }, 350);

    /* 落账 + 家人评语 */
    later(function(){
      if (typeof hooks.onLedger === 'function'){
        hooks.onLedger({
          caseId: (caseData && caseData.id) || null,
          marketId: m.id || (bet && bet.marketId) || null,
          kind: m.kind || null,
          choice: bet ? bet.choice : null,
          stake: bet ? bet.stake : 0,
          odds: bet ? bet.odds : 0,
          won: !!res.won,
          payout: res.payout || 0,
          m: m, bet: bet, res: res
        });
      }
      var remark = (typeof hooks.remarkFor === 'function') ? hooks.remarkFor(m, !!res.won) : null;
      /* 评语条自己的自动关闭计时器也报到 timers 里 —— 中途 cancel() 要能一并收掉,
         不然切屏之后它还会在后台空转再摸一次(已摘除的)DOM */
      if (remark){ mktRemarkToast(host, remark, 5000, timers); lastRemarkAt = Date.now(); }
    }, 620);

    later(step, 700);
  }

  function finish(){
    /* 最后一条评语刚弹出来就切屏会读不完 —— 留一口气(最多 2.6s) */
    var wait = 420;
    if (lastRemarkAt) wait = Math.max(wait, Math.min(2600, 2600 - (Date.now() - lastRemarkAt)));
    later(function(){
      if (hooks.pageEl) _mkFx(hooks.pageEl, 'fx-page');
      if (typeof hooks.done === 'function') hooks.done();
    }, wait);
  }

  return {
    cancel: function(){
      cancelled = true;
      for (var i = 0; i < timers.length; i++) clearTimeout(timers[i]);
      timers.length = 0;
      /* 收掉所有挂起的 fx(翻牌翻到一半时切屏,不该让回调再摸已卸载的卡) */
      if (typeof fxCancelAll === 'function') fxCancelAll();
      if (gong && gong.parentNode) gong.parentNode.removeChild(gong);
    }
  };
}

/* 命运签的"翻正/翻逆"面(与 mktApplySettled 对称,但用 omenHit/omenMiss 的口吻) */
function _fateApplySettled(card, thread, bet, res){
  if (!card) return card;
  thread = thread || card._mkt; if (!thread) return card;
  var fresh = fateSlipCard(thread, { odds: bet ? bet.odds : 0, bet: bet, settled: res, open:false }, null);
  card.className = fresh.className;
  card.innerHTML = fresh.innerHTML;
  return card;
}
