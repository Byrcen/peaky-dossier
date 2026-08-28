/* === 旧推理玩法:案件流程 (Task C/D) === 【v4 Task 9b 起已下线】
   v4 的主循环是账房席的「开盘夜」(本文件下半段),这一整段旧流程
   (openCase/enterStep/doAccuse/doConnectTap/doPredict/solveCase/useHunch/
    renderCasebook/renderFinalVerdict + renderCaseBoard/paintCasePins/…)
   **已经没有任何 UI 入口通到它**:标题页的主按钮改成「入席」,案卷夹按钮撤掉。
   代码暂留是因为它与自由板共用 pinEl/paintStrings/dossier 弹层,拆除是独立的
   清理任务(见 Task 9b 报告"遗留代码"一节)。activeCaseData 恒为 null,
   renderBoard 因此永远走新的盘口板分支。 */
var activeCaseData=null;
var connTap=null, caseLinks=[], stepProgress=0, caseCost={wrong:0,hints:0}, connMoveHandler=null;
function resetCaseScratch(){ connTap=null; caseLinks=[]; stepProgress=0; caseCost={wrong:0,hints:0}; connMoveHandler=null; }
function openCase(id){
  if(caseStatus(id)==="locked")return;
  activeCaseData=JSON.parse(JSON.stringify(caseById(id)));
  state.cases.current=id; state.cases.step=0;
  resetCaseScratch(); save();
  enterStep();
  if(!state.cases.onboarded){ state.cases.onboarded=1; save(); caseToast(t("caseOnboard"), 5200); }
}
function exitToCasebook(){ stopAmbient(); activeCaseData=null; resetCaseScratch(); lens={order:[],label:""};
  go({screen:"casebook", caseId:null, sceneId:null, sceneMode:null}); }
function enterStep(){
  var c=activeCaseData; if(!c)return;
  if(state.cases.step>=c.steps.length){ solveCase(); return; }
  var st=c.steps[state.cases.step]; connTap=null; connMoveHandler=null; stepProgress=0;
  go({screen:"board", caseId:c.id, sceneId:null, sceneMode:null});
  if(st.kind==="predict"){ doPredict(st); }
}
function advanceStep(){ state.cases.step++; save(); enterStep(); }
function caseLabel(pinId){ var p=pinById(pinId); if(!p)return""; if(p.kind==="photo"){ var c=charById(p.ref); return c?L(c,"name"):""; } var s=sceneById(p.ref); return s?L(s,"title"):""; }
function evidenceNeed(){ return Math.ceil(activeCaseData.evidence.length/2); }
function evidenceSeen(){ return activeCaseData.evidence.filter(function(e){return state.cases.examined[e.scene];}).length; }
function evidenceGateOK(){ return !!state.cases.solved[activeCaseData.id] || evidenceSeen()>=evidenceNeed(); }
function registerWrong(){ caseCost.wrong++; sfx("buzz");
  if(caseCost.wrong>=3){ verdictOverlay(false,t("notEnough"),true,null); return true; }
  return false;
}
function doAccuse(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(accuseCorrect(st,pinId)){ sfx("stamp"); verdictOverlay(true,L(st,"because"),false,advanceStep); }
  else { flashWrongPin(pinId); if(!registerWrong()) caseToast(t("wrongAccuse")); }
}
function doConnectTap(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(connTap===null){ connTap=pinId; markPinSelected(pinId,true); startPending(pinId); caseToast(t("pickedPin",{n:caseLabel(pinId)})); return; }
  if(connTap===pinId){ markPinSelected(pinId,false); connTap=null; clearPending(); return; }
  var from=connTap,to=pinId; markPinSelected(from,false); connTap=null; clearPending();
  if(linkExpectedAt(st,stepProgress,from,to)){
    caseLinks.push([from,to]); stepProgress++; sfx("pluck"); paintCaseStrings();
    if(stepProgress>=st.links.length){ verdictOverlay(true,L(st,"because"),false,advanceStep); }
  } else { flashWrongPin(from); flashWrongPin(to); if(!registerWrong()) caseToast(t("wrongOrder")); }
}
function doPredict(st){
  var d=document.getElementById("dossier");
  var opts=st.options.map(function(o,i){return '<button class="predopt" data-i="'+i+'">'+L(o,"label")+'</button>';}).join("");
  d.innerHTML='<div class="predict"><div class="predq">'+L(st,"prompt")+'</div><div class="predopts">'+opts+'</div><div class="predtag">'+t("callIt")+'</div></div>';
  d.onclick=null; d.classList.remove("hidden");
  d.querySelectorAll(".predopt").forEach(function(b){ b.onclick=function(){
    var i=+b.dataset.i, okFlag=(i===st.answer); recordInstinct(okFlag); b.classList.add(okFlag?"good":"bad");
    d.querySelectorAll(".predopt").forEach(function(x){x.onclick=null;});
    setTimeout(function(){ d.classList.add("hidden"); advanceStep(); },700);
  };});
}
function verdictOverlay(ok,because,autoReveal,onContinue){
  var d=document.getElementById("dossier");
  var stamp=ok?t("caseClosed"):t("coldCase"), btn=ok?"&#9656;":t("revealNow");
  d.innerHTML='<div class="verdict '+(ok?"ok":"cold")+'"><div class="vpaper"><div class="stamp">'+stamp+'</div>'
   +(because?'<p class="vbecause"><b>'+t("becauseLab")+':</b> '+because+'</p>':'')
   +'<button class="vbtn">'+btn+'</button></div></div>';
  d.onclick=null; d.classList.remove("hidden");
  d.querySelector(".vbtn").onclick=function(){ d.classList.add("hidden");
    if(ok){ if(onContinue) onContinue(); }
    else if(autoReveal){ softSolveAndReveal(); }
  };
}
function solveCase(){
  var c=activeCaseData, id=c.id, prev=state.cases.solved[id];
  var rating=ratingFromCost(caseCost.wrong,caseCost.hints); if(prev&&prev.rating>rating)rating=prev.rating;
  state.cases.solved[id]={rating:rating,wrong:caseCost.wrong,hints:caseCost.hints};
  state.cases.current=null; state.cases.justSolved=id; save();
  playReveal((c.revealSeq||[]).slice(), function(){ if(id==="c7-fog") go({screen:"ending",caseId:null,sceneId:null,sceneMode:null}); else exitToCasebook(); });
}
function softSolveAndReveal(){
  var c=activeCaseData, id=c.id, prev=state.cases.solved[id];
  var rating=prev?Math.max(prev.rating,1):1;
  state.cases.solved[id]={rating:rating,wrong:caseCost.wrong,hints:caseCost.hints};
  state.cases.current=null; save();
  playReveal((c.revealSeq||[]).slice(), function(){ if(id==="c7-fog") go({screen:"ending",caseId:null,sceneId:null,sceneMode:null}); else exitToCasebook(); });
}
function examineEvidence(sceneId){
  state.cases.examined[sceneId]=1; save();
  var sc=sceneById(sceneId); startAmbient(sc?sc.season:0); sfx("enter");
  go({screen:"scene", sceneId:sceneId, sceneMode:"scout"});
}
function backToCaseBoard(){ stopAmbient(); go({screen:"board", sceneId:null, sceneMode:null}); }
function useHunch(){
  var c=activeCaseData, st=c.steps[state.cases.step]; if(!st)return; caseCost.hints++;
  if(st.kind==="accuse"){
    var wrong=st.suspects.filter(function(p){return p!==st.answer;});
    if(wrong.length){ var victim=wrong[0]; st.suspects=st.suspects.filter(function(p){return p!==victim;});
      var dd=document.querySelector('.pin[data-pin="'+victim+'"]');
      /* Task 4 遗留:原来这里写 dd.onclick=null / dd.onkeydown=null —— 图钉的监听是
         pinEl() 用 addEventListener 挂的,置 on* 属性一个都摘不掉,排除掉的嫌疑人照样可点。
         改成克隆替换:复制出的节点不带任何监听,这才真的把它按灭。 */
      if(dd&&dd.parentNode){
        dd.className="pin "+pinById(victim).kind+" dim";
        dd.removeAttribute("tabindex"); dd.removeAttribute("role");
        dd.parentNode.replaceChild(dd.cloneNode(true),dd);
      } }
  } else if(st.kind==="connect"){ var next=st.links[stepProgress]; if(next) markPinSelected(next[0],true); }
  sfx("tick");
}
function renderCasebook(r){
  screenHostReset();
  var inst=state.instinct.total?(t("instinctLab")+" "+state.instinct.correct+"/"+state.instinct.total):"";
  var cards=CASES.map(function(c){
    var stt=caseStatus(c.id), sv=state.cases.solved[c.id];
    var stars=sv?("★★★".slice(0,sv.rating)+"☆☆☆".slice(0,3-sv.rating)):"";
    var fresh=(state.cases.justSolved===c.id)?" justsolved":"";
    var inner='<span class="fo-tab">'+c.no+'</span><span class="fo-ttl">'+L(c,"title")+'</span>';
    if(stt==="locked") inner+='<span class="fo-rope"></span><span class="fo-seal">SEALED</span>';
    else if(stt==="solved") inner+='<span class="fo-stamp">CASE CLOSED</span><span class="fo-stars">'+stars+(sv.wrong?'<i>✕'+sv.wrong+'</i>':'')+'</span>';
    else inner+='<span class="fo-open"></span><span class="fo-hint">'+t("openFile")+'</span>';
    return '<button class="ccard fo '+stt+fresh+'" data-c="'+c.id+'"'+(stt==="locked"?" disabled":"")+'>'+inner+'</button>';
  }).join("");
  var el=document.getElementById("casebook");
  el.innerHTML='<div class="cb-head"><button class="cb-back">&#9664; '+t("freeBrowse")+'</button><h2>'+t("casebook")+'</h2><div class="cb-inst">'+inst+'</div></div>'
   +'<div class="cb-grid">'+cards+'</div>';
  if(state.cases.justSolved){ state.cases.justSolved=null; save(); }
  el.querySelectorAll(".ccard:not(.locked)").forEach(function(b){ b.onclick=function(){ openCase(b.dataset.c); }; });
  /* Task 4 遗留:跳回自由板时要把案件运行时草稿与真相回放队列一起清掉,
     否则下一次 renderBoard 会误认为"还在案子里",回放队列也会串到别的流程上。 */
  el.querySelector(".cb-back").onclick=function(){
    activeCaseData=null; resetCaseScratch(); clearReveal(); stopAmbient();
    go({screen:"board", caseId:null, sceneId:null, sceneMode:null});
  };
}
function renderFinalVerdict(r){
  screenHostReset();
  var el=document.getElementById("casebook");
  var solved=Object.keys(state.cases.solved).length;
  var totRating=CASES.reduce(function(a,c){var s=state.cases.solved[c.id];return a+(s?s.rating:0);},0);
  el.innerHTML='<div class="final"><h2>'+t("finalVerdict")+'</h2>'
   +'<div class="final-stats">'+solved+'/7 · ★ '+totRating+'/21 · '+t("instinctLab")+' '+state.instinct.correct+'/'+state.instinct.total+'</div>'
   +'<p class="final-line">'+t("finalLine")+'</p><button class="vbtn" id="final-done">'+t("casebook")+'</button></div>';
  el.querySelector("#final-done").onclick=function(){ go({screen:"casebook"}); };
}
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
 el.querySelector(".t-start").onclick=function(){ enterSeats(); };
 var fb=el.querySelector(".t-free"); if(fb)fb.onclick=function(){ go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
 var rb=el.querySelector(".t-resume"); if(rb)rb.onclick=function(){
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
 q.forEach(function(m,i){
  noticeTimers.push(setTimeout(function(){ mktToast(host||document.body,m,4600); }, i*3600));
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
  bar.querySelector(".track-back").onclick=function(){ go({screen:"hall", caseId:null}); };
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
 b.querySelector(".hall-title").onclick=function(){ go({screen:"title", caseId:null, sceneId:null, sceneMode:null}); };
 b.querySelector(".hall-ledger").onclick=function(){ go({screen:"ledger", caseId:null}); };
 b.querySelector(".hall-archive").onclick=function(){ go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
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

/* ---------- 账页(浮在盘口板 / 席位厅之上) ---------- */
function renderLedgerScreen(r){
 if(r.caseId){ showSection("board"); renderBoard(r); }
 else { showSection("casebook"); renderHall(r); }
 var back=r.caseId?"board":"hall";
 document.getElementById("app").appendChild(
  ledgerPage(clerkSeat(), { onClose:function(){ go({screen:back}); } })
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
 d.onclick=null; d.classList.remove("hidden");
 var fin=function(fn){ d.classList.add("hidden"); d.innerHTML=""; if(typeof fn==="function") fn(); };
 d.querySelector('[data-a="ok"]').onclick=function(){ sfx("stamp"); fin(onOk); };
 d.querySelector('[data-a="no"]').onclick=function(){ sfx("tick"); fin(onCancel); };
}

/* ---------- 开盘夜:落注 ---------- */
/* m 可以是真盘口,也可以是 fateMarket() 包出来的命运签;两者走同一条路。 */
function openBetSlip(m,odds){
 var seat=clerkSeat(), pre=seat.wealth;
 document.body.appendChild(betSlip(m, odds, pre, function(choice,stake){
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
 }));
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
 el.querySelectorAll(".mkt-bet,.fate-bet,.evchip,.night-close,.night-errand,"
  +".night-back,.night-ledger,.mutebtn,.lang button").forEach(function(b){
  b.disabled=true; b.style.opacity=".4"; b.style.pointerEvents="none";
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
