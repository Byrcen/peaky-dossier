/* === 推理玩法:案件流程 (Task C/D) === */
var boardMode="free", activeCase=null, activeCaseData=null, sceneCtx=null;
var connTap=null, caseLinks=[], stepProgress=0, caseCost={wrong:0,hints:0}, connMoveHandler=null;
function showOnly(id){ ["title","casebook","board","scene"].forEach(function(x){ var e=document.getElementById(x); if(!e)return; if(x===id){ e.classList.remove("hidden"); } else { e.classList.add("hidden"); if(x==="scene") e.classList.remove("in"); } }); }
function openCase(id){
  if(caseStatus(id)==="locked")return;
  activeCase=id; activeCaseData=JSON.parse(JSON.stringify(caseById(id)));
  boardMode="case"; state.cases.current=id; state.cases.step=0;
  connTap=null; caseLinks=[]; stepProgress=0; caseCost={wrong:0,hints:0}; save();
  showOnly("board"); view="board"; enterStep();
  if(!state.cases.onboarded){ state.cases.onboarded=1; save(); caseToast(lang==="zh"?"玩法:先点上方证物看线索,再在板上点照片指认 / 按顺序连线":"How to play: examine the evidence chips above, then tap photos to accuse / pins in order to connect", 5200); }
}
function exitToCasebook(){ stopAmbient(); boardMode="free"; activeCase=null; activeCaseData=null; sceneCtx=null; lens={order:[],label:""}; renderCasebook(); }
function enterStep(){
  var c=activeCaseData; if(!c)return;
  if(state.cases.step>=c.steps.length){ solveCase(); return; }
  var st=c.steps[state.cases.step]; connTap=null; connMoveHandler=null; stepProgress=0;
  showOnly("board"); renderBoard();
  if(st.kind==="predict"){ doPredict(st); }
}
function advanceStep(){ state.cases.step++; save(); enterStep(); }
function caseLabel(pinId){ var p=pinById(pinId); if(!p)return""; if(p.kind==="photo"){ var c=charById(p.ref); return c?(lang==="zh"?c.nameZh:c.nameEn):""; } var s=sceneById(p.ref); return s?(lang==="zh"?s.titleZh:s.titleEn):""; }
function evidenceNeed(){ return Math.ceil(activeCaseData.evidence.length/2); }
function evidenceSeen(){ return activeCaseData.evidence.filter(function(e){return state.cases.examined[e.scene];}).length; }
function evidenceGateOK(){ return !!state.cases.solved[activeCaseData.id] || evidenceSeen()>=evidenceNeed(); }
function registerWrong(){ caseCost.wrong++; sfx("buzz");
  if(caseCost.wrong>=3){ verdictOverlay(false,(lang==="zh"?"线索不足以定案——看看到底发生了什么。":"Not enough to charge — see what actually happened."),true,null); return true; }
  return false;
}
function doAccuse(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(accuseCorrect(st,pinId)){ sfx("stamp"); verdictOverlay(true,(lang==="zh"?st.becauseZh:st.becauseEn),false,advanceStep); }
  else { flashWrongPin(pinId); if(!registerWrong()) caseToast(lang==="zh"?"不对——再想想谁有动机":"Not them — think about the motive"); }
}
function doConnectTap(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(connTap===null){ connTap=pinId; markPinSelected(pinId,true); startPending(pinId); caseToast(lang==="zh"?("已选「"+caseLabel(pinId)+"」· 再点下一个图钉"):("Picked “"+caseLabel(pinId)+"” · tap the next pin")); return; }
  if(connTap===pinId){ markPinSelected(pinId,false); connTap=null; clearPending(); return; }
  var from=connTap,to=pinId; markPinSelected(from,false); connTap=null; clearPending();
  if(linkExpectedAt(st,stepProgress,from,to)){
    caseLinks.push([from,to]); stepProgress++; sfx("pluck"); paintCaseStrings();
    if(stepProgress>=st.links.length){ verdictOverlay(true,(lang==="zh"?st.becauseZh:st.becauseEn),false,advanceStep); }
  } else { flashWrongPin(from); flashWrongPin(to); if(!registerWrong()) caseToast(lang==="zh"?"顺序不对——从最早的那一环连起":"Wrong order — start from the earliest link"); }
}
function doPredict(st){
  var d=document.getElementById("dossier");
  var opts=st.options.map(function(o,i){return '<button class="predopt" data-i="'+i+'">'+(lang==="zh"?o.labelZh:o.labelEn)+'</button>';}).join("");
  d.innerHTML='<div class="predict"><div class="predq">'+(lang==="zh"?st.promptZh:st.promptEn)+'</div><div class="predopts">'+opts+'</div><div class="predtag">'+t("callIt")+'</div></div>';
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
  playReveal((c.revealSeq||[]).slice(), function(){ if(id==="c7-fog") renderFinalVerdict(); else exitToCasebook(); });
}
function softSolveAndReveal(){
  var c=activeCaseData, id=c.id, prev=state.cases.solved[id];
  var rating=prev?Math.max(prev.rating,1):1;
  state.cases.solved[id]={rating:rating,wrong:caseCost.wrong,hints:caseCost.hints};
  state.cases.current=null; save();
  playReveal((c.revealSeq||[]).slice(), function(){ if(id==="c7-fog") renderFinalVerdict(); else exitToCasebook(); });
}
function examineEvidence(sceneId){
  state.cases.examined[sceneId]=1; save();
  sceneCtx={mode:"evidence"};
  curBeat=sceneId; var sc=sceneById(sceneId); startAmbient(sc?sc.season:0); sfx("enter");
  showOnly("scene"); view="scene"; renderScene(sceneId);
}
function backToCaseBoard(){ stopAmbient(); sceneCtx=null; showOnly("board"); view="board"; renderBoard(); }
function useHunch(){
  var c=activeCaseData, st=c.steps[state.cases.step]; if(!st)return; caseCost.hints++;
  if(st.kind==="accuse"){
    var wrong=st.suspects.filter(function(p){return p!==st.answer;});
    if(wrong.length){ var victim=wrong[0]; st.suspects=st.suspects.filter(function(p){return p!==victim;});
      var dd=document.querySelector('.pin[data-pin="'+victim+'"]'); if(dd){dd.className="pin "+pinById(victim).kind+" dim"; dd.onclick=null; dd.onkeydown=null;} }
  } else if(st.kind==="connect"){ var next=st.links[stepProgress]; if(next) markPinSelected(next[0],true); }
  sfx("tick");
}
function renderCasebook(){
  showOnly("casebook");
  var inst=state.instinct.total?(t("instinctLab")+" "+state.instinct.correct+"/"+state.instinct.total):"";
  var cards=CASES.map(function(c){
    var stt=caseStatus(c.id), sv=state.cases.solved[c.id];
    var stars=sv?("★★★".slice(0,sv.rating)+"☆☆☆".slice(0,3-sv.rating)):"";
    var fresh=(state.cases.justSolved===c.id)?" justsolved":"";
    var inner='<span class="fo-tab">'+c.no+'</span><span class="fo-ttl">'+(lang==="zh"?c.titleZh:c.titleEn)+'</span>';
    if(stt==="locked") inner+='<span class="fo-rope"></span><span class="fo-seal">SEALED</span>';
    else if(stt==="solved") inner+='<span class="fo-stamp">CASE CLOSED</span><span class="fo-stars">'+stars+(sv.wrong?'<i>✕'+sv.wrong+'</i>':'')+'</span>';
    else inner+='<span class="fo-open"></span><span class="fo-hint">'+(lang==="zh"?"侦办中":"open file")+'</span>';
    return '<button class="ccard fo '+stt+fresh+'" data-c="'+c.id+'"'+(stt==="locked"?" disabled":"")+'>'+inner+'</button>';
  }).join("");
  var el=document.getElementById("casebook");
  el.innerHTML='<div class="cb-head"><button class="cb-back">&#9664; '+t("freeBrowse")+'</button><h2>'+t("casebook")+'</h2><div class="cb-inst">'+inst+'</div></div>'
   +'<div class="cb-grid">'+cards+'</div>';
  if(state.cases.justSolved){ state.cases.justSolved=null; save(); }
  el.querySelectorAll(".ccard:not(.locked)").forEach(function(b){ b.onclick=function(){ openCase(b.dataset.c); }; });
  el.querySelector(".cb-back").onclick=function(){ enterBoard(); };
}
function renderFinalVerdict(){
  showOnly("casebook"); var el=document.getElementById("casebook");
  var solved=Object.keys(state.cases.solved).length;
  var totRating=CASES.reduce(function(a,c){var s=state.cases.solved[c.id];return a+(s?s.rating:0);},0);
  var line=lang==="zh"?"卷宗已满,指控却终未落槌。Tommy Shelby——那个不朽之人——骑马遁入晨雾,逍遥法外。":"The file is full, yet the charge never lands. Tommy Shelby — the Immortal Man — rides into the mist, and walks free.";
  el.innerHTML='<div class="final"><h2>'+t("finalVerdict")+'</h2>'
   +'<div class="final-stats">'+solved+'/7 · ★ '+totRating+'/21 · '+t("instinctLab")+' '+state.instinct.correct+'/'+state.instinct.total+'</div>'
   +'<p class="final-line">'+line+'</p><button class="vbtn" id="final-done">'+t("casebook")+'</button></div>';
  el.querySelector("#final-done").onclick=function(){ renderCasebook(); };
}
function renderTitle(){
 var el=document.getElementById("title");
 var canResume=state.cases.current||state.lastBeat;
 var resume=canResume? '<button class="t-resume">'+t("resume")+' &#8250;</button>':'';
 el.innerHTML='<div class="t-bg">'+SVG_COVER()+'</div><div class="t-fg"><div class="t-plate">'
  +'<div class="t-strip">'+["tommy","polly","alfie","campbell"].map(function(id,i){
     return '<span class="t-ph" style="transform:rotate('+((i%2?1:-1)*(3+i))+'deg)"><svg viewBox="0 0 86 84">'+portraitSvg(id)+'</svg></span>';
   }).join("")+'</div>'
  +'<h1 class="t-h">浴血黑帮 · 卷宗</h1><div class="t-sub">'+t("subtitle")+'</div></div>'
  +'<button class="t-start">'+t("investigate")+' &#9656;</button>'
  +'<button class="t-free">'+t("freeBrowse")+'</button>'+resume
  +'<div class="lang" style="margin-top:22px"><button data-l="zh"'+(lang==="zh"?' class="active"':'')+'>中</button><button data-l="en"'+(lang==="en"?' class="active"':'')+'>EN</button></div></div>';
 el.querySelector(".t-start").onclick=function(){renderCasebook();};
 var fb=el.querySelector(".t-free"); if(fb)fb.onclick=function(){enterBoard();};
 var rb=el.querySelector(".t-resume"); if(rb)rb.onclick=function(){ if(state.cases.current) openCase(state.cases.current); else { enterBoard(); openScene(state.lastBeat); } };
 el.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){lang=b.dataset.l;state.lang=lang;save();renderTitle();});});
}
function enterBoard(){ boardMode="free"; activeCase=null; activeCaseData=null; sceneCtx=null; showOnly("board"); renderBoard(); view="board"; }
