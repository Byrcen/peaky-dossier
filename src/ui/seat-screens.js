/* ===================== v4 Task 9a · 席位级屏幕组件 =====================
     seatHall(seatsState, onEnter)                     → 三把椅子的席位厅
     trackSelect(onPick)                               → 开局一问:明盘 / 暗盘
     endingLetter(letterDef, seatState, computed, onClose) → 账房席结局信屏
   全部纯构造器,不读 route/state;文案双语走 L()/内置词条。
   ====================================================================== */

/* 行内双语的 nZH()/nT(zh,en) 走 src/data/i18n.js 的那一份(本文件原有的
   _ssZH/_ssT 是它逐字节相同的副本,已删)。 */

/* ---------- 三席定义(文案层在 UI,数值/解锁由传入的 seatsState 决定) ---------- */
var SEAT_DEFS = [
  { id:'clerk', phase:'P1',
    nameZh:'账房',    nameEn:'The Clerk',
    subZh:'谢尔比家的账本',       subEn:'The Family Book',
    lineZh:'Tommy 的每一场豪赌都从你手里过账。正史由他写,盘口由你押。',
    lineEn:"Every one of Tommy's gambles passes through your hands. He writes the history; you take the book." },
  { id:'inspector', phase:'P2',
    nameZh:'督察',    nameEn:'The Inspector',
    subZh:'拿警徽下注',           subEn:'Stake the Badge',
    lineZh:'在正史的铁轨上,用警徽、仕途与灵魂对赌真相。',
    lineEn:'On the rails of history, you wager the badge, the career and the soul against the truth.' },
  { id:'seer', phase:'P3',
    nameZh:'看牌人',  nameEn:'The Seer',
    subZh:'雾中的账',             subEn:'The Fog Ledger',
    lineZh:'1934 年的雾夜,你与"命运"隔桌对坐,押的是对已注定之事的解读权。',
    lineEn:'A foggy night in 1934: you sit across from Fate itself, wagering on how the settled is read.' }
];

/* 铜版线稿的三把椅子(同一张椅子,座上摆各席的信物) */
function _seatChairSvg(id){
  var chair =
      '<path d="M22 132V70M78 132V70M22 92h56"/>'
    + '<path d="M18 70h64l-4 10H22z"/>'
    + '<path d="M26 70V26h48v44"/>'
    + '<path d="M34 34v30M50 32v32M66 34v30"/>'
    + '<path d="M26 26q24-8 48 0"/>';
  var prop = '';
  if (id === 'clerk'){
    prop = '<g class="ch-prop"><path d="M32 62h36l-3 8H35z"/><path d="M36 62V52h28v10"/>'
         + '<path d="M40 56h20M40 59h14"/><path d="M70 46l6-12 3 2-6 12z"/></g>';
  } else if (id === 'inspector'){
    prop = '<g class="ch-prop"><path d="M34 62q16-12 32 0"/><path d="M34 62h32l3 6H31z"/>'
         + '<circle cx="50" cy="44" r="7"/><path d="M50 37v14M43 44h14"/></g>';
  } else {
    prop = '<g class="ch-prop"><path d="M34 66l10-22 12 4-10 22z"/><path d="M46 66l10-22 12 4-10 22z"/>'
         + '<path d="M58 52l4-8"/><circle cx="42" cy="54" r="2"/>'
         + '<path d="M74 66q6-2 6-8 0-4-3-6l2-3q5 4 5 9 0 8-9 10z"/></g>';
  }
  return '<svg class="seat-chair-art" viewBox="0 0 100 140" role="img" aria-hidden="true">'
    + '<g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
    + chair + prop + '</g></svg>';
}

/* 锁席的链条纹样 */
function _seatChainSvg(){
  return '<svg class="seat-chain" viewBox="0 0 240 40" preserveAspectRatio="none" aria-hidden="true">'
    + '<g fill="none" stroke="currentColor" stroke-width="4">'
    + [0,1,2,3,4,5,6].map(function(i){
        return '<ellipse cx="' + (18 + i * 34) + '" cy="20" rx="15" ry="9"/>';
      }).join('')
    + '</g></svg>';
}

/* ---------- 席位厅 ----------
   seatHall(seatsState, onEnter) → element
   seatsState = state.seats,形如 {clerk:{unlocked,done,wealth,…}, inspector:{…}, seer:{…}}
   onEnter(seatId) —— 只有已解锁的席位会回调 */
function seatHall(seatsState, onEnter){
  var seats = seatsState || {};
  var el = _mkEl('div', 'seat-hall');
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', nT('席位厅', 'The table'));

  var chairs = SEAT_DEFS.map(function(d){
    var s = seats[d.id] || {};
    var unlocked = !!s.unlocked, done = !!s.done;
    var status = unlocked
      ? (done ? '<span class="seat-badge done">' + nT('已收官', 'Finished') + '</span>'
              : '<span class="seat-badge open">' + nT('可入席', 'Open') + '</span>')
      : '<span class="seat-badge lock">' + d.phase + ' ' + nT('上桌', 'to come') + '</span>';
    var act = unlocked
      ? '<button class="seat-enter" type="button" data-seat="' + _mkEsc(d.id) + '">'
        + (done ? nT('回到这一席', 'Sit again') : nT('入席', 'Take the seat')) + ' &#9656;</button>'
      : '<span class="seat-lockline">' + nT('这把椅子还空着', 'This chair is still empty') + '</span>';
    var stat = (unlocked && d.id === 'clerk' && s.wealth != null)
      ? '<div class="seat-stat"><i>' + nT('家底', 'Purse') + '</i><b>' + mktMoney(s.wealth) + '</b>'
        + '<i>' + nT('信誉', 'Standing') + '</i><b>' + (s.trust || 0) + '</b>'
        + (s.debt > 0 ? '<i class="red">' + nT('欠债', 'Debt') + '</i><b class="red">' + mktMoney(s.debt) + '</b>' : '')
        + '</div>'
      : '';
    return '<article class="seat-chair ' + (unlocked ? 'on' : 'off') + '" data-seat="' + _mkEsc(d.id) + '">'
      + (unlocked ? '' : _seatChainSvg())
      + '<div class="seat-artwrap">' + _seatChairSvg(d.id) + '</div>'
      + '<h3 class="seat-name">' + _mkEsc(nZH() ? d.nameZh : d.nameEn) + '</h3>'
      + '<p class="seat-sub">' + _mkEsc(nZH() ? d.subZh : d.subEn) + '</p>'
      + '<p class="seat-line">' + _mkEsc(nZH() ? d.lineZh : d.lineEn) + '</p>'
      + stat + status
      + '<div class="seat-act">' + act + '</div>'
      + '</article>';
  }).join('');

  el.innerHTML =
    '<header class="seat-hall-head">'
    +  '<p class="seat-kicker">' + nT('一张桌 · 一部正史 · 三席轮坐', 'One table · one history · three seats') + '</p>'
    +  '<h2>' + nT('挑一把椅子坐下', 'Pick a chair') + '</h2>'
    + '</header>'
    + '<div class="seat-row">' + chairs + '</div>'
    + '<footer class="seat-foot" aria-hidden="true">'
    +   '<svg viewBox="-20 -22 40 44"><use href="#orn-horseshoe"/></svg>'
    +   '<svg viewBox="-18 -18 36 36"><use href="#orn-wheel"/></svg>'
    +   '<svg viewBox="-18 -22 36 44"><use href="#orn-bead"/></svg>'
    +   '<svg viewBox="-14 -22 28 44"><use href="#orn-cat"/></svg>'
    + '</footer>';

  /* T18:入席 = 划一根火柴(原来是 196→294Hz 的三角扫,和"坐下开盘"没有关系)。
     声音交给过渡层在画面开始那一帧打(trSound),不是在点击那一帧。 */
  el.querySelectorAll('.seat-enter').forEach(function(b){
    b.addEventListener('click', function(){
      if (typeof trSound === 'function') trSound('strike'); else _mkSfx('strike');
      if (typeof onEnter === 'function') onEnter(b.dataset.seat);
    });
  });
  return el;
}

/* ---------- 开局一问:明盘 / 暗盘 ----------
   trackSelect(onPick) → element;onPick("fresh"|"veteran") */
function trackSelect(onPick){
  var el = _mkEl('div', 'track-select');
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', nT('选轨', 'Choose your track'));

  var CARDS = [
    { id:'fresh',
      nameZh:'明盘', nameEn:'Open board',
      capZh:'没看过', capEn:"Haven't seen it",
      lineZh:'全部盘口照常开,成败盘是真悬念——答案永远能从在场情报推出来。',
      lineEn:'Every market opens as written, and the outcome bets are real suspense — the answer is always in the evidence on the table.' },
    { id:'veteran',
      nameZh:'暗盘', nameEn:'Insiders’ board',
      capZh:'看过', capEn:'Seen it all',
      lineZh:'成败盘折成 ×1.0(你知道结果,庄家不傻),代价/方式/逆位盘 ×2 起,陷阱盘开放。',
      lineEn:'Outcome bets fold to ×1.0 (you know how it ends, and so does the house); cost/method/reversed pay double, and the trap markets open.' }
  ];

  el.innerHTML =
    '<header class="track-head">'
    +  '<p class="track-kicker">' + nT('开局一问', 'One question first') + '</p>'
    +  '<h2>' + nT('这二十年,你看过吗?', 'These twenty years — have you seen them?') + '</h2>'
    + '</header>'
    + '<div class="track-row">'
    + CARDS.map(function(c){
        return '<button class="track-card" type="button" data-track="' + c.id + '">'
          + '<span class="track-cap">' + _mkEsc(nZH() ? c.capZh : c.capEn) + '</span>'
          + '<span class="track-name">' + _mkEsc(nZH() ? c.nameZh : c.nameEn) + '</span>'
          + '<span class="track-line">' + _mkEsc(nZH() ? c.lineZh : c.lineEn) + '</span>'
          + '<span class="track-go">' + nT('就这个', 'This one') + ' &#9656;</span>'
          + '</button>';
      }).join('')
    + '</div>'
    /* 这里原来写"设置里随时可以改"—— 这个游戏没有设置页。真实路径是席位厅工具条上的
       「换轨」,而且带门禁(手上有未结算的注时锁住)。文案照实说,别开空头支票。 */
    + '<p class="track-note">' + nT('之后在席位厅的「换轨」还能改 —— 但要等这一夜的注都结完。',
                                    'You can switch later from “Track” at the table — once the night’s stakes have settled.') + '</p>';

  /* T18 #3:这里一直在放 `stamp`(橡皮章砸下来的声音),画面上却什么都没盖 ——
     全建构最刺耳的一处声画错位。现在让这张牌**真的被盖一下**:压下去 + 一枚
     朱红戳记落上来,180ms 之后才换屏。声音没改,是画面追上了声音。 */
  el.querySelectorAll('.track-card').forEach(function(b){
    b.addEventListener('click', function(){
      _mkSfx('stamp');
      var go2 = function(){ if (typeof onPick === 'function') onPick(b.dataset.track); };
      if (typeof fxReduced === 'function' && fxReduced()){ go2(); return; }
      b.classList.add('stamped');
      setTimeout(go2, 190);
    });
  });
  return el;
}

/* ---------- 结局信 ----------
   endingLetter(letterDef, seatState, computed, onClose) → element
     letterDef  CLERK_LETTERS[ending] —— {titleZh/En, bodyZh/En}(正文含 {bestBet}/{worstBet})
                可选 letterDef.opts:尾注盘卡的选项(不改写、原样渲染)
     seatState  账房席状态(取 wealth/trust/debt/ledger 做落款统计)
     computed   {bestBet:string, worstBet:string, ending?:string, signer?:cid}
     onClose()  关闭 */
var CLERK_SIGNER = { family:'polly', america:'tommy', garrison:'arthur', 'red-ink':'charlie', 'gypsy-eye':'polly' };
var CLERK_SIGN_NAME = {
  polly:   { zh:'帕姨',  en:'Polly' },
  tommy:   { zh:'T.S.',  en:'T.S.' },
  arthur:  { zh:'亚瑟',  en:'Arthur' },
  charlie: { zh:'查理',  en:'Charlie' }
};
/* 永不结算的尾注盘 —— 全剧唯一一张不会翻面的卡 */
var FOREVER_MARKET = {
  id: 'm-forever-tommy', kind: 'outcome', big: true,
  promptZh: '押 Tommy Shelby 的结局。',
  promptEn: 'Bet on how Tommy Shelby ends.',
  options: [
    { labelZh:'他死在了那片雾里',            labelEn:'He died out in that fog' },
    { labelZh:'他还活着,只是不再叫这个名字', labelEn:"He's alive — just not under that name" },
    { labelZh:'谁也不知道,所以这一盘不开',   labelEn:'Nobody knows, so this one never opens' }
  ],
  noteZh: '本盘永不结算。庄家自己也不敢开。',
  noteEn: 'This market never settles. The house daren’t open it either.'
};

function endingLetter(letterDef, seatState, computed, onClose){
  letterDef = letterDef || {};
  var seat = seatState || {};
  var c = computed || {};
  var dash = nT('（那一笔,你自己知道）', '(that entry — you know the one)');

  var body = String(L(letterDef, 'body') || '')
    .split('{bestBet}').join(c.bestBet || dash)
    .split('{worstBet}').join(c.worstBet || dash);
  var lines = body.split('\n').map(function(p){ return p.trim(); }).filter(Boolean);

  var endingId = c.ending || letterDef.ending || letterDef.id || '';
  var signer = c.signer || CLERK_SIGNER[endingId] || 'polly';
  var sname = CLERK_SIGN_NAME[signer] || { zh: signer, en: signer };

  /* 信末的落款(数据里就是最后一行短句,如 "帕姨" / "T.S.")升格成署名位,
     免得正文和署名位把同一个名字印两遍。 */
  var tail = lines.length > 1 ? lines[lines.length - 1] : '';
  /* 句读一律排除,但保留 "T.S." 这类缩写里的点 */
  if (tail && tail.length <= 12 && !/[。,,!!??;;:—]/.test(tail) && !/\.\s/.test(tail)){
    lines.pop();
    sname = { zh: tail, en: tail };
  }
  var paras = lines.map(function(p){ return '<p>' + _mkEsc(p) + '</p>'; }).join('');

  var el = _mkEl('div', 'ending-letter seat-clerk');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', L(letterDef, 'title') || nT('结局信', 'The letter'));

  var opts = (letterDef.opts && letterDef.opts.length) ? letterDef.opts : FOREVER_MARKET.options;
  var foreverOpts = opts.map(function(o, i){
    return '<li class="mkt-opt"><span class="mkt-face chalkface" style="--fw:40px" aria-hidden="true">'
      + '<span class="mkt-facechar">' + String.fromCharCode(65 + i) + '</span><i class="mkt-facering"></i></span>'
      + '<span class="mkt-olab">' + _mkEsc(L(o, 'label') || mktOptionLabel(o)) + '</span></li>';
  }).join('');

  el.innerHTML =
    '<div class="el-sheet">'
    +  '<div class="el-wax" aria-hidden="true"><svg viewBox="-20 -22 40 44"><use href="#orn-horseshoe"/></svg></div>'
    +  '<header class="el-head">'
    +    '<p class="el-kicker">' + nT('给账房的信', 'A letter to the clerk') + '</p>'
    +    '<h2>' + _mkEsc(L(letterDef, 'title')) + '</h2>'
    +  '</header>'
    +  '<div class="el-body">' + paras + '</div>'
    +  '<div class="el-sign">'
    +    '<span class="el-portrait">'
    +      (typeof portraitSvg === 'function'
          ? '<svg viewBox="0 0 86 84" role="img" aria-hidden="true">' + portraitSvg(signer) + '</svg>' : '')
    +    '</span>'
    +    '<span class="el-signname">' + _mkEsc(nZH() ? sname.zh : sname.en) + '</span>'
    +  '</div>'
    +  '<div class="el-stats">'
    +    '<span><i>' + nT('家底', 'Purse') + '</i><b>' + mktMoney(seat.wealth || 0) + '</b></span>'
    +    '<span><i>' + nT('信誉', 'Standing') + '</i><b>' + (seat.trust || 0) + '</b></span>'
    +    '<span><i>' + nT('笔数', 'Entries') + '</i><b>' + ((seat.ledger || []).length) + '</b></span>'
    +    (seat.debt > 0 ? '<span class="red"><i>' + nT('欠债', 'Debt') + '</i><b>' + mktMoney(seat.debt) + '</b></span>' : '')
    +  '</div>'
    +  '<article class="mkt-card seat-clerk big forever" data-mid="' + FOREVER_MARKET.id + '" data-kind="outcome">'
    +    '<div class="mkt-slate">'
    +      '<div class="mkt-rail" aria-hidden="true"><i></i><i></i></div>'
    +      '<header class="mkt-head">'
    +        '<span class="mkt-kind" data-k="outcome">' + _mkEsc(mktKindLabel('outcome')) + '</span>'
    +        '<span class="mkt-tag big">' + nT('尾注', 'Last call') + '</span>'
    +        '<span class="mkt-odds">×?</span>'
    +      '</header>'
    +      '<p class="mkt-prompt">' + _mkEsc(L(FOREVER_MARKET, 'prompt')) + '</p>'
    +      '<ol class="mkt-opts">' + foreverOpts + '</ol>'
    +      '<div class="mkt-state"><p class="mkt-note">' + _mkEsc(L(FOREVER_MARKET, 'note')) + '</p></div>'
    +    '</div>'
    +    '<span class="mkt-stampwrap" aria-hidden="true"><span class="mkt-stamp forever">'
    +      nT('永不结算', 'NEVER SETTLES') + '</span></span>'
    +  '</article>'
    +  '<footer class="el-foot"><button class="el-close" type="button">'
    +    nT('合上案卷', 'Close the dossier') + '</button></footer>'
    + '</div>';

  /* review fix:焦点管理走 market-ui.js 的共用助手(它排在本文件前,直接当全局函数用) */
  /* T18 #21/#22:全游戏的最后一个动作原来是"让一封信零帧消失",而且整封信从头到尾
     没有声音。现在:摊开时一声翻页,合上时按同一条弧荡回去。 */
  var teardownFocus = _modalFocus(el, function(){
    if (typeof fadeOutAndRemove === 'function') fadeOutAndRemove(el, 'el-out', 400);
    else if (el.parentNode) el.parentNode.removeChild(el);/*motion-ok:预览页无过渡层时的兜底*/
  });
  /* T16 a11y:Esc 也能合上结局信 —— onKey 写法照抄 betSlip(document capture + stopPropagation) */
  var closed = false;
  function close(){
    if (closed) return; closed = true;
    document.removeEventListener('keydown', onKey, true);
    teardownFocus();
    if (typeof onClose === 'function') onClose();
  }
  function onKey(e){ if (e.key === 'Escape'){ e.stopPropagation(); close(); } }
  document.addEventListener('keydown', onKey, true);
  var x = el.querySelector('.el-close');
  if (x) x.addEventListener('click', close);
  fxOnMountSafe(el, function(){ _mkSfx('page'); _mkFx(el.querySelector('.el-sheet'), 'fx-page'); });
  return el;
}
