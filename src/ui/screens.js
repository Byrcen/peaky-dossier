/* === 推理玩法:案件流程 (Task C/D) ===
   v4:流程屏切换全部走 go({...})/render(route)。这里只剩「案件运行时草稿」——
   activeCaseData 是 caseById() 的可变深拷贝(useHunch 会删 suspects),
   connTap/caseLinks/stepProgress/caseCost/connMoveHandler 是单步内的临时量,
   都不是路由的一部分,所以留作模块级变量。当前案件 id 看 route.caseId。 */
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
      var dd=document.querySelector('.pin[data-pin="'+victim+'"]'); if(dd){dd.className="pin "+pinById(victim).kind+" dim"; dd.onclick=null; dd.onkeydown=null;} }
  } else if(st.kind==="connect"){ var next=st.links[stepProgress]; if(next) markPinSelected(next[0],true); }
  sfx("tick");
}
function renderCasebook(r){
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
  el.querySelector(".cb-back").onclick=function(){ go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
}
function renderFinalVerdict(r){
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
 el.querySelector(".t-start").onclick=function(){ go({screen:"casebook", caseId:null, sceneId:null, sceneMode:null}); };
 var fb=el.querySelector(".t-free"); if(fb)fb.onclick=function(){ go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); };
 var rb=el.querySelector(".t-resume"); if(rb)rb.onclick=function(){
   if(state.cases.current) openCase(state.cases.current);
   else { go({screen:"board", caseId:null, sceneId:null, sceneMode:null}); openScene(state.lastBeat); }
 };
 el.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){ setLang(b.dataset.l); });});
}
