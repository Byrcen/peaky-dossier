/* === 屏幕层:标题页 + 账房席全流程 ===
   v2/v3 的旧推理案件流程(案卷夹/指认/连线/直觉准星/判决成色)已在 v4 整体下线,
   连同它在 board/render/rules/i18n/styles 里的分支一并删除。开盘夜复用了其中两个
   函数,所以它们留在这里的最前面:查证一幕(scout)与从幕里退回盘口板。 */

/* 查证一幕:标记已查证(赔率梯度与落注窗口都吃这个计数),进 scout 模式播这一幕。 */
/* origin:被点的那枚证物 chip(可选)。幕从它所在的位置开光圈 —— 点下去的东西
   被带过这一刀,而不是被删掉(audit 修复方向 6 的最便宜版本)。 */
function examineEvidence(sceneId,origin){
  state.cases.examined[sceneId]=1; save();
  var sc=sceneById(sceneId); startAmbient(sc?sc.season:0);
  if(origin) trFrom(origin);
  go({screen:"scene", sceneId:sceneId, sceneMode:"scout"});
}
/* scout 幕里那颗"回案子"的按钮:route.caseId 没动过,回去还是同一夜的盘口板。 */
function backToCaseBoard(){ trSound("drawer"); stopAmbient(); go({screen:"board", sceneId:null, sceneMode:null}); }

/* ---------- 标题页 ---------- */
function renderTitle(r){
 var el=document.getElementById("title");
 /* 三入口:入席(选轨→席位厅) / 警方档案室(自由板,原样保留) / 继续 */
 var canResume=state.track||state.lastBeat;
 var resume=canResume? '<button class="t-resume">'+t("resume")+' &#8250;</button>':'';
 el.innerHTML='<div class="t-bg">'+SVG_COVER()+'</div><div class="t-fg"><div class="t-plate">'
  +'<div class="t-strip">'+["tommy","polly","alfie","campbell"].map(function(id,i){
     return '<span class="t-ph" style="transform:rotate('+((i%2?1:-1)*(3+i))+'deg)"><svg viewBox="0 0 86 84">'+portraitSvg(id)+'</svg></span>';
   }).join("")+'</div>'
  +'<h1 class="t-h">浴血黑帮 · 卷宗</h1><div class="t-sub">'+t("subtitle")+'</div></div>'
  +'<button class="t-start">'+nT("入席","Take a seat")+' &#9656;</button>'
  +'<button class="t-free">'+t("freeBrowse")+'</button>'+resume
  +'<div class="lang" style="margin-top:22px"><button data-l="zh"'+(lang==="zh"?' class="active"':'')+'>中</button><button data-l="en"'+(lang==="en"?' class="active"':'')+'>EN</button></div></div>';
 /* T18:标题页的三个入口原来全是哑巴(audit #1/#2)。入席 = 划一根火柴;
    进档案室 / 继续 = 拉开抽屉。声音由过渡层在画面开始那一帧打出去。 */
 el.querySelector(".t-start").onclick=function(){ trSound("strike"); enterSeats(); };
 var fb=el.querySelector(".t-free"); if(fb)fb.onclick=function(){ trSound("drawer"); go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
 var rb=el.querySelector(".t-resume"); if(rb)rb.onclick=function(){
   trSound("drawer");
   if(state.track) go({screen:"hall", caseId:null, sceneId:null, sceneMode:null});
   else { go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); openScene(state.lastBeat); }
 };
 el.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){ setLang(b.dataset.l); });});
}

/* ===================== v4 Task 9b · 账房席:选轨 / 席位厅 / 开盘夜 / 结局 =====================
   路由链:title →(入席)→ track(仅首次)→ hall →(入席·账房)→ board(开盘夜)
           board ⇄ scene(scout 查证) → 封盘 → runSettle → scene(reveal 揭晓)
           → 破产检查 → 还债问询 → 下一夜 … c7 之后 → ending(结局信)→ hall
   ============================================================================================ */

/* 未落地的提示条:很多提示产生在导航之前(扣入场费、借债),得等目标屏渲染出来才有宿主。
   排队的定时器句柄要留着 —— 换屏时一并收掉,否则上一屏的提示条会飘到下一屏上。 */
var nightNotice=[], noticeTimers=[];
function notice(msg){ nightNotice.push(msg); }
function flushNotices(host){
 if(!nightNotice.length) return;
 var q=nightNotice.slice(); nightNotice.length=0;
 /* T18 #4:第一条原来 t≈0 就弹 —— 和整屏的进场、板上六个数字的粉笔擦出叠在同一
    250ms 里,三件事一件都读不清。让屏先落定、粉笔先写完,提示条最后进来。
    夜界那一档还要再等日期字卡的底片化开(trContentDelay),否则它会弹在底片背面。
    reduced-motion 下没有进场动画、也没有粉笔擦出可等 —— 板在渲染那一帧就已经
    落定,900ms 的等待纯粹是延迟,违反"即时但正确"的硬性红线(review Important 2)。
    第一条改 d=0 立即弹;后面几条仍按固定小间距(600ms)顺序进,只是不再互相
    延迟第一条,也不会因为 0ms 同时弹出而叠成读不清的一坨。 */
 var reduced=trReduced();
 var d=reduced?0:900+(typeof trContentDelay==="function"?trContentDelay():0);
 q.forEach(function(m,i){
  var delay=reduced?i*600:d+i*3600;
  noticeTimers.push(setTimeout(function(){ mktToast(host||document.body,m,4600); }, delay));
 });
}
function cancelNotices(){
 for(var i=0;i<noticeTimers.length;i++) clearTimeout(noticeTimers[i]);
 noticeTimers.length=0;
}

/* 当前结算编排 + 它那一批算好的结果。切屏时收掉挂起的定时器,免得回调打在已重建的 DOM 上;
   但**账不能丢** —— 注在 placeBet 那一刻就扣过款了,翻牌动画只是演出。所以中途被打断时
   把剩下的结果同步补进账本(不播动画、不弹评语),再把收尾链推到本轮 render 之后跑
   (在 render() 内部再 go() 会重入)。封盘后板上的导航键已经全部按灭,这条路正常走不到,
   是留给"万一"的安全网。 */
var settleRun=null, settlePending=null;
function fastForwardSettle(p){
 var rt=nightRuntime(), seat=clerkSeat(), n=0;
 (p.list||[]).forEach(function(it){
  var id=it.m.id, e=p.byId[id];
  if(!e||rt.settled[id]) return;
  applyResult(seat,e.mk,e.bet,e.res,p.c.id);
  rt.settled[id]=e.res;
  state.eye.total++; if(e.res.won) state.eye.correct++;
  n++;
 });
 if(n) save();
 return n;
}
function cancelSettle(){
 if(!settleRun) return;
 var p=settlePending;
 settleRun.cancel(); settleRun=null; settlePending=null;
 if(!p) return;
 fastForwardSettle(p);
 setTimeout(function(){ if(!settleRun) afterSettle(p.c); },0);
}

function enterSeats(){
 if(!state.track){ go({screen:"track", caseId:null, sceneId:null, sceneMode:null}); return; }
 trSound("chair");                       /* 入席位厅 = 拉开椅子 + 一块呢子落桌 */
 go({screen:"hall", caseId:null, sceneId:null, sceneMode:null});
}

/* ---------- 选轨屏 ----------
   开局第一次进来没有退路(必须选一条);从席位厅的「换轨」进来的,得给一条原路返回。 */
function renderTrack(r){
 var host=screenHost(); if(!host) return;
 var revisit=!!state.track;
 if(revisit){
  var bar=document.createElement("div");
  bar.className="cb";
  bar.innerHTML='<button class="cb-back track-back">&#9664; '+nT("席位厅","The table")+'</button>';
  bar.querySelector(".track-back").onclick=function(){ trSound("chair"); go({screen:"hall", caseId:null}); };
  host.appendChild(bar);
 }
 host.appendChild(trackSelect(function(tr){
  var changed=(state.track!==tr);
  state.track=tr; save();
  if(changed&&revisit){
   notice(tr==="veteran"
    ? nT("换到暗盘。陷阱盘开出来了,成败盘折成 ×1.0。","Switched to the insiders' board: the trap markets open, outcome bets fold to ×1.0.")
    : nT("换到明盘。陷阱盘收起来了,成败盘恢复真悬念。","Switched to the open board: the trap markets close, outcome bets are real suspense again."));
  }
  trSound("chair");
  go({screen:"hall", caseId:null, sceneId:null, sceneMode:null});
 }));
}

/* ---------- 席位厅 ----------
   「换轨」只挂在席位厅这一条工具条上(盘口板上没有),而且要过门禁:手上还有未结算的
   盘口注时不许换。两条被证过的后果 ——
   (a) 孤注:在暗盘押了陷阱盘,换到明盘后 marketsFor 把它过滤掉,本金扣了、这盘再也不开,
       永远结不了账;
   (b) 倍率套利:切到暗盘吃代价/方式盘的 ×2,再切回明盘躲开成败盘被折成 ×1.0 ——
       已落注的赔率是锁死的,一夜之内来回切就等于两条轨的好处全拿。
   门禁把两条一起堵死:一夜之内只要下了注就锁轨,结完账(案子推进)才能改。 */
function hallBar(){
 var b=document.createElement("div");
 b.className="cb";
 var open=openMarketStakes();
 var gated=open.length>0;
 var why=gated
  ? nT("手上还有 "+open.length+" 笔注没结算 —— 换轨会把某些盘从板上撤走,那些注就再也结不了账。封完这一夜再来换。",
       "You still have "+open.length+" unsettled stake(s). Switching can take a market off the board and those stakes could never settle. Close the night first.")
  : "";
 b.innerHTML='<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">'
  +'<button class="cb-back hall-title">&#9664; '+nT("标题页","Title")+'</button>'
  +'<button class="thb hall-ledger">'+nT("账页","The book")+'</button>'
  +'<button class="thb hall-archive">'+t("freeBrowse")+'</button>'
  +'<button class="thb hall-track"'+(gated?' aria-disabled="true" title="'+_mkEsc(why)+'" style="opacity:.45;cursor:not-allowed"':'')+'>'
   +nT("换轨","Track")+' · '
   +(state.track==="veteran"?nT("暗盘","Insiders"):nT("明盘","Open"))
   +(gated?' &#128274;':'')+'</button></div>'
  +toolbar({});
 b.querySelector(".hall-title").onclick=function(){ trSound("drawer"); go({screen:"title", caseId:null, sceneId:null, sceneMode:null}); };
 b.querySelector(".hall-ledger").onclick=function(){ trSound("page"); go({screen:"ledger", caseId:null}); };
 b.querySelector(".hall-archive").onclick=function(){ trSound("drawer"); go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
 /* 上锁时按钮**照样可点** —— 真 disabled 的按钮点了没反应,触屏上连 title 提示都看不到,
    玩家只会以为坏了。点一下弹一条说明,比闷着强。 */
 b.querySelector(".hall-track").onclick=function(){
  if(gated){ mktToast(document.body, why, 5200); return; }
  clerkConfirm(
   nT("换轨","SWITCH TRACK"),
   nT("换轨会改这一席的盘面:暗盘多开陷阱盘、代价/方式盘倍率翻倍、成败盘折成 ×1.0;明盘反之。"
      +"已经落账的注不受影响,新规矩从下一夜起算。要去改吗?",
      "Switching changes what this seat is offered: the insiders' board opens the trap markets, doubles cost/method odds and folds outcome bets to ×1.0 — the open board does the reverse. "
      +"Settled entries are untouched; the new rules start with the next night. Go and change it?"),
   nT("去选轨","Choose a track"), nT("算了","Leave it"),
   function(){ go({screen:"track", caseId:null, sceneId:null, sceneMode:null}); }, null);
 };
 wireToolbar(b);
 return b;
}
function renderHall(r){
 var host=screenHost(); if(!host) return;
 host.appendChild(hallBar());
 host.appendChild(seatHall(state.seats, function(id){
  if(id!=="clerk") return;                       /* 督察/看牌人是 P2/P3,seatHall 本身也不给按钮 */
  state.seat="clerk"; save();
  var seat=clerkSeat();
  if(seat.done){ go({screen:"ending", seat:"clerk", caseId:null}); return; }
  enterNight(seat.caseIdx||0);
 }));
 flushNotices(host);
}

/* ---------- 账页(浮在盘口板 / 席位厅之上) ----------
   底下那一屏本来就是可见的(账页是浮层,不是换屏),所以 showSection 走"原地重绘"
   这条路,不再多播一次段落过渡 —— 玩家看到的应该只有那本书翻上来。 */
function renderLedgerScreen(r,k){
 if(r.caseId){ showSection("board",k); renderBoard(r); }
 else { showSection("casebook",k); renderHall(r); }
 var back=r.caseId?"board":"hall";
 document.getElementById("app").appendChild(
  ledgerPage(clerkSeat(), { onClose:function(){ trSound("page"); go({screen:back}); } })
 );
}

/* ---------- 结局信 ---------- */
/* 结局信正文里的 {bestBet}/{worstBet}:从总账两端取,带盘口题面与所押选项。
   五封信的模板都把占位符当**名词短语**用(「最漂亮的一笔是 {bestBet}」/「{bestBet} 那一笔」),
   所以这里出的必须是"哪一盘上的哪一项",判词只能进括号,不能收成一句完整的话。 */
function betPhrase(hit,won){
 if(!hit) return null;
 var r=hit.r, m=marketById(r.marketId);
 var subject=m? _mkShort(L(m,"prompt"), lang==="zh"?22:46) : (r.marketId||"");
 var pick=m? mktOptionLabel((m.options||[])[r.choice]) : "";
 var money=won? nT(mktMoney(r.stake)+' 博 '+mktMoney(r.payout), mktMoney(r.stake)+' → '+mktMoney(r.payout))
              : nT(mktMoney(r.stake)+' 全填了进去', mktMoney(r.stake)+' gone');
 return nT('「'+subject+'」里的「'+pick+'」('+money+')',
           '“'+pick+'” on “'+subject+'” ('+money+')');
}
function ledgerHighlights(seat){
 var rows=(seat&&seat.ledger)||[], best=null, worst=null;
 rows.forEach(function(r){
  var pnl=(Number(r.payout)||0)-(Number(r.stake)||0);
  if(r.won){ if(!best||pnl>best.pnl) best={r:r,pnl:pnl}; }
  else if(!worst||pnl<worst.pnl) worst={r:r,pnl:pnl};
 });
 return { bestBet:betPhrase(best,true), worstBet:betPhrase(worst,false) };
}
function renderEnding(r){
 var host=screenHost(); if(!host) return;
 var seat=clerkSeat();
 host.appendChild(hallBar());
 host.appendChild(seatHall(state.seats, function(id){ if(id==="clerk") go({screen:"ending"}); }));
 var def=CLERK_LETTERS[seat.ending]||CLERK_LETTERS["garrison"];
 var hi=ledgerHighlights(seat);
 document.getElementById("app").appendChild(
  endingLetter(def, seat, { bestBet:hi.bestBet, worstBet:hi.worstBet, ending:seat.ending },
   function(){ go({screen:"hall", caseId:null}); })
 );
}

/* ---------- 开盘夜:进夜 ---------- */
function enterNight(idx){
 var seat=clerkSeat();
 if(idx>=CASES.length){ finishClerk(); return; }
 var c=CASES[idx], rt=nightRuntime();
 /* 入场费每案只抽一次(按家底百分比,防滚雪球);标记落在存档里,重载不会二次扣。 */
 if(!rt.fees[c.id]){
  var fee=entryFee(seat);
  seat.wealth-=fee; rt.fees[c.id]=fee;
  notice(nT("开夜入场费 "+mktMoney(fee)+" —— 这张桌子不白坐。",
            "Table money for the night: "+mktMoney(fee)+" — the seat isn't free."));
 }
 state.seat="clerk"; seat.caseIdx=idx; save();
 var open=function(){ go({screen:"board", seat:"clerk", caseId:c.id, sceneId:null, sceneMode:null}); };
 if(seat.wealth<=0) bankruptcyFlow(open); else open();
}

/* 破产通道(永不 game over):首次见底 → Polly 放债(带息);已有债再见底 →
   亚瑟把你拉去加里森喝一杯的插曲幕之后强制回血。回血由 checkLoan 完成,这里只演。 */
function bankruptcyFlow(done){
 var seat=clerkSeat(), r=checkLoan(seat); save();
 if(r==="loan"){
  notice(nT("家底见了底。Polly 数出 "+mktMoney(CLERK_TUNING.loanPrincipal)+",在账本上记了 "
            +mktMoney(CLERK_TUNING.loanOwed)+":「利息是规矩,不是人情。」",
            "The purse is empty. Polly counts out "+mktMoney(CLERK_TUNING.loanPrincipal)
            +" and writes "+mktMoney(CLERK_TUNING.loanOwed)
            +" in the book: 'The interest is the rule, not the favour.'"));
  done(); return;
 }
 if(r==="garrison"){
  seat.garrison=false; save();
  notice(nT("亚瑟把你从桌边拎起来:「今晚不记账了。」加里森替你续上 "+mktMoney(CLERK_TUNING.garrisonRefill)+"。",
            "Arthur hauls you up off the desk: 'No book tonight.' The Garrison stakes you "
            +mktMoney(CLERK_TUNING.garrisonRefill)+"."));
  playReveal(["s2-garrison"], done); return;
 }
 done();
}

/* 有钱有债时问一句还不还(不强制):红字压过一切结局,但也不该逼玩家。 */
function offerRepay(done){
 var seat=clerkSeat();
 if(!(seat.debt>0)||!(seat.wealth>0)){ done(); return; }
 var amt=Math.min(seat.debt,seat.wealth);
 clerkConfirm(
  nT("红字","RED INK"),
  nT("你欠 Polly "+mktMoney(seat.debt)+",手上有 "+mktMoney(seat.wealth)+"。现在还 "+mktMoney(amt)+"?",
     "You owe Polly "+mktMoney(seat.debt)+" and you're holding "+mktMoney(seat.wealth)+". Pay "+mktMoney(amt)+" now?"),
  nT("还 "+mktMoney(amt),"Pay "+mktMoney(amt)), nT("先欠着","Let it ride"),
  function(){
   var paid=repayDebt(seat,amt); save();
   notice(nT("还了 "+mktMoney(paid)+"。"+(seat.debt>0?"账上还剩 "+mktMoney(seat.debt)+"。":"红字销了。"),
             "Paid "+mktMoney(paid)+". "+(seat.debt>0?mktMoney(seat.debt)+" still on the page.":"The red ink is gone.")));
   done();
  }, done);
}

/* 简易两选一确认框,借 #dossier 弹层与既有判决纸样式(不新增 CSS)。 */
function clerkConfirm(title,body,okLab,cancelLab,onOk,onCancel){
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="verdict cold"><div class="vpaper">'
  +'<div class="stamp">'+_mkEsc(title)+'</div>'
  +'<p class="vbecause">'+_mkEsc(body)+'</p>'
  +'<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">'
  +'<button class="vbtn" data-a="ok">'+_mkEsc(okLab)+'</button>'
  +'<button class="vbtn" data-a="no">'+_mkEsc(cancelLab)+'</button></div></div></div>';
 d.onclick=null; d.classList.remove("hidden"); d.style.removeProperty("--dz-dx");
 d.style.removeProperty("--dz-dy"); d.style.removeProperty("--dz-k");
 /* T18:关掉时不再是零帧消失 —— 判决纸淡出 220ms 之后才跑回调 */
 var fin=function(fn){ closeDossier(function(){ if(typeof fn==="function") fn(); }); };
 d.querySelector('[data-a="ok"]').onclick=function(){ sfx("stamp"); fin(onOk); };
 d.querySelector('[data-a="no"]').onclick=function(){ sfx("pluck"); fin(onCancel); };  /* was: tick(880Hz 方波) */
}

/* ---------- 开盘夜:落注 ---------- */
/* m 可以是真盘口,也可以是 fateMarket() 包出来的命运签;两者走同一条路。 */
/* origin:被点的那张盘口卡 / 命运签。落注单从**它**的矩形上撕下来,而不是从
   屏幕正中央浮上来(audit #9:全建构里最"框架自带"的一段动效)。 */
function openBetSlip(m,odds,origin){
 var seat=clerkSeat(), pre=seat.wealth;
 if(origin&&origin.classList) origin.classList.add("picking");
 var unpick=function(){ if(origin&&origin.classList) origin.classList.remove("picking"); };
 document.body.appendChild(betSlip(m, odds, pre, function(choice,stake){
  unpick();
  var bet;
  try{ bet=placeBet(seat,"wealth",m,choice,stake,odds); }
  catch(e){
   mktToast(document.getElementById("board"),
    nT("家底不够,先去跑趟腿。","Not enough in the purse — go run an errand first."));
   return;
  }
  /* applyResult 要的 allin 只有落注这一刻算得出来(placeBet 已经把本金扣掉了) */
  bet.allin=(stake===pre);
  nightRuntime().bets[m.id]=bet; save();
  render(route);
 }, unpick, origin));
}

/* ---------- 开盘夜:封盘结算 ---------- */
/* 大盘全部"已押"或"窗口已封"才能敲锣 —— 小盘可以整夜不碰。
   返回 null=可封盘 / "unbet"=还有开着的大盘没押 / "locked"=大盘还没开出来但窗口还没关
   (条件开盘的大盘,例如 c5:得先查到 s5-plot 才开;或者查够 3 条把窗口关上认输)。
   这不是死局:每查一条都在把窗口推向关闭,两条路都通。 */
function nightBlockReason(c){
 var ex=examinedCount(c), rt=nightRuntime(), locked=false, unbet=false;
 marketsFor(c,"clerk",state.track).forEach(function(m){
  if(!m.big||rt.bets[m.id]||rt.settled[m.id]||!windowOpen(m,ex)) return;
  if(!marketOpen(m,state.cases.examined||{})) locked=true; else unbet=true;
 });
 return locked?"locked":(unbet?"unbet":null);
}
/* 本夜是否已经结过账(重载恰好落在揭晓幕中间时用来接上进度) */
function nightSettled(c){
 var rt=nightRuntime(), ids=marketsFor(c,"clerk",state.track).map(function(m){return m.id;});
 fateSlipsFor(c.id).forEach(function(th){ if((th.stakeWindow||{}).closeCase===c.id) ids.push(th.id); });
 var staked=ids.filter(function(id){ return !!rt.bets[id]; });
 return staked.length>0 && staked.every(function(id){ return !!rt.settled[id]; });
}
function closeNight(){
 var c=caseById(route.caseId); if(!c||settleRun) return;
 var seat=clerkSeat(), rt=nightRuntime(), byId={}, list=[];
 marketsFor(c,"clerk",state.track).forEach(function(m){
  var b=rt.bets[m.id]; if(!b||rt.settled[m.id]) return;
  var res=settleBet(b,m); byId[m.id]={mk:m,bet:b,res:res}; list.push({m:m,bet:b,res:res});
 });
 /* 命运签只在平仓案结算;建仓案上的那张留着不动 */
 fateSlipsFor(c.id).forEach(function(th){
  if((th.stakeWindow||{}).closeCase!==c.id) return;
  var b=rt.bets[th.id]; if(!b||rt.settled[th.id]) return;
  var mk=fateMarket(th), res=settleBet(b,mk);
  byId[th.id]={mk:mk,bet:b,res:res}; list.push({m:th,bet:b,res:res});
 });
 sealBoardUi();
 settlePending={c:c, byId:byId, list:list};
 settleRun=runSettle(c, seat, list, {
  host: document.getElementById("board"),
  remarkFor: familyRemark,
  onLedger: function(rec){
   var e=byId[rec.marketId]; if(!e) return;
   applyResult(seat, e.mk, e.bet, e.res, c.id);          /* 落账 + 结钱 + 调信誉 */
   rt.settled[rec.marketId]=e.res;
   state.eye.total++; if(e.res.won) state.eye.correct++; /* 眼力:每一笔结算都进 */
   save();
  },
  done: function(){ settleRun=null; settlePending=null; afterSettle(c); }
 });
}
/* 敲锣之后板上什么都不能点:直接把按钮按灭,不重绘(重绘会把卡片换成新节点,
   runSettle 手上那批 [data-mid] 就翻不到了,粉笔赔率动效也会重播一遍)。
   **导航键必须一起按灭** —— 席位厅/账页/中英切换任何一个都会触发 render(),
   把翻牌序列拦腰打断、揭晓幕直接跳过。落注键与导航键是同一类风险,不是两件事。 */
function sealBoardUi(){
 var el=document.getElementById("board"); if(!el) return;
 /* T18 #28:原来是行内 style 一帧 snap 到 .4 —— 十枚按钮同时"啪"地变淡,是全屏
    最显眼的一次硬切。改成给 #board 挂 .sealed,由 §12 的 .34s 曲线把它们熄下去;
    disabled/pointerEvents 仍旧同步设,那是功能,不是外观。 */
 el.classList.add("sealed");
 el.querySelectorAll(".mkt-bet,.fate-bet,.evchip,.night-close,.night-errand,"
  +".night-back,.night-ledger,.mutebtn,.lang button").forEach(function(b){
  b.disabled=true; b.style.pointerEvents="none";
 });
}
function afterSettle(c){ playReveal((c.revealSeq||[]).slice(), function(){ postNight(c); }); }
function postNight(c){
 var seat=clerkSeat(), idx=caseIndex(c.id);
 bankruptcyFlow(function(){
  offerRepay(function(){
   seat.caseIdx=idx+1; save();
   if(seat.caseIdx>=CASES.length) finishClerk(); else enterNight(seat.caseIdx);
  });
 });
}
function finishClerk(){
 var seat=clerkSeat();
 seat.caseIdx=CASES.length;
 seat.ending=clerkEnding(seat,state.eye);
 seat.done=true; save();
 go({screen:"ending", seat:"clerk", caseId:null, sceneId:null, sceneMode:null});
}

/* ---------- 开盘夜:跑腿 ---------- */
function runErrand(){
 var seat=clerkSeat(), c=caseById(route.caseId); if(!c) return;
 var got=errandPay(seat,c.id); save();
 var host=document.getElementById("board");
 if(!got){ mktToast(host, nT("今晚的腿跑完了。","No more errands to run tonight.")); return; }
 sfx("coin");
 mktToast(host, nT("替卷毛跑了趟马棚,挣 "+mktMoney(got)+"。",
                   "Ran to the stables for Curly. "+mktMoney(got)+" in the pocket."));
 render(route);
}
