function pinsForThread(thId){
 var m={}; if(thId==="all"){BOARD_PINS.forEach(function(p){m[p.id]=1;});return m;}
 var th=THREADS.filter(function(x){return x.id===thId;})[0];
 (th?th.pinIds:[]).forEach(function(id){m[id]=1;}); return m;
}
function pinInner(p){
 if(p.kind==="photo"){var c=charById(p.ref);
  return '<div class="frame"><svg viewBox="0 0 86 84">'+portraitSvg(c.id)+'</svg><div class="cap">'+L(c,"name")+'</div></div>';}
 var s=sceneById(p.ref);
 return '<div class="card"><div class="ev-k">'+s.year+' · '+t("caseFile")+' '+s.no+'</div><div class="ev-h">'+L(s,"title")+'</div></div>';
}
function pinRefScene(p){
 if(p.kind==="event")return p.ref;
 for(var i=0;i<SCENES.length;i++)if((SCENES[i].cast||[]).indexOf(p.ref)>-1)return SCENES[i].id;
 return SCENES[0].id;
}
function renderBoard(r){
 r=r||route;
 var el=document.getElementById("board");
 if(r.caseId&&activeCaseData){ renderCaseBoard(el,r); return; }
 var thbtns='<button class="thb" data-th="all">'+t("allThreads")+'</button>'+THREADS.map(function(th){
  var done=th.beatIds.every(function(x){return state.visited[x];});
  return '<button class="thb" data-th="'+th.id+'"><span class="dot" style="background:'+th.color+'"></span>'+L(th,"name")+(done?' <span class="seen">✓</span>':'')+'</button>';
 }).join("");
 var sgbtns=[1,2,3,4,5,6].map(function(n){return '<button class="sgb" data-s="'+n+'">S'+n+'</button>';}).join("");
 el.innerHTML='<div class="cb"><div class="threads">'+thbtns+'</div>'+toolbar({map:true})+'</div>'
  +'<div class="sb"><span class="sblab">'+t("bySeries")+'</span>'+sgbtns+'</div>'
  +'<div class="bwrap" id="bwrap"><div class="bframe"></div>'+boardDecor()+'<svg class="strings" id="strings"></svg><div id="pinlayer"></div><button class="lensplay hidden" id="lensplay"></button></div>';
 var pl=el.querySelector("#pinlayer");
 BOARD_PINS.forEach(function(p){
  var seenB=""; if(p.kind==="photo"){ var bb=beatsForChar(p.ref); if(bb.length&&bb.every(function(x){return state.visited[x];})) seenB='<span class="seen">✓</span>'; }
  pl.appendChild(pinEl(p,{badge:seenB,onTap:function(){ if(p.kind==="photo") openCharFile(p.ref); else openDossier(p.ref); }}));
 });
 el.querySelectorAll(".thb").forEach(function(b){b.addEventListener("click",function(){filterThread(b.dataset.th);});});
 el.querySelectorAll(".sgb").forEach(function(b){b.addEventListener("click",function(){filterSeason(parseInt(b.dataset.s,10));});});
 wireToolbar(el);
 wireResize();
 /* 存档回放:季筛选优先于暗线筛选(二者互斥,写入时互相清空)。
    两者都对存档值做有效性校验 —— 老存档里的暗线 id 可能已经不存在了。 */
 if(state.season>=1&&state.season<=6) filterSeason(state.season);
 else filterThread(THREADS.some(function(x){return x.id===state.lastThread;})?state.lastThread:"all");
}
function yarnPath(ax,ay,bx,by,color,sw,cls){ /* 毛线:阴影底线+主线+受光边 */
 var sag=Math.min(34,Math.hypot(bx-ax,by-ay)*0.09)+14, mx=(ax+bx)/2, my=(ay+by)/2+sag;
 var d='M'+ax+' '+ay+' Q'+mx+' '+my+' '+bx+' '+by, k=cls?' class="'+cls+'"':'';
 return '<path d="'+d+'" fill="none" stroke="#120806" stroke-width="'+(sw+1.8)+'" stroke-linecap="round" opacity="0.5" transform="translate(0,1.2)"'+k+'/>'
  +'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round"'+k+'/>'
  +'<path d="'+d+'" fill="none" stroke="#f4e0c0" stroke-width="0.7" stroke-linecap="round" opacity="0.3" transform="translate(0,-0.8)"'+k+'/>'
  +'<circle cx="'+ax+'" cy="'+ay+'" r="3" fill="'+color+'" stroke="#120806" stroke-width="1"/><circle cx="'+bx+'" cy="'+by+'" r="3" fill="'+color+'" stroke="#120806" stroke-width="1"/>';
}
function boardDecor(){ /* 板面侦探细节:咖啡渍/便签/胶带 */
 return '<div class="bd bd-stain" style="left:8%;top:12%"></div>'
  +'<div class="bd bd-stain sm" style="left:71%;top:80%"></div>'
  +'<div class="bd bd-note" style="left:3%;top:84%;transform:rotate(-5deg)">BSA · 1919-1934</div>'
  +'<div class="bd bd-note amber" style="left:88%;top:8%;transform:rotate(4deg)">NO.4826</div>'
  +'<div class="bd bd-tape" style="left:24%;top:6%;transform:rotate(-32deg)"></div>'
  +'<div class="bd bd-tape" style="left:58%;top:90%;transform:rotate(24deg)"></div>';
}
function renderStrings(thId){
 var w=document.getElementById("bwrap"),svg=document.getElementById("strings");
 if(!w||!svg)return;
 if(w.clientWidth===0){ requestAnimationFrame(function(){renderStrings(thId);}); return; }
 var lines=[];
 THREADS.forEach(function(th){ if(thId!=="all"&&th.id!==thId)return;
  for(var i=0;i<th.pinIds.length-1;i++)lines.push({a:th.pinIds[i],b:th.pinIds[i+1],color:th.color,sw:thId==="all"?1.8:2.6});
 });
 paintStrings(lines,svg,w);
}
var _resizeWired=false;
function wireResize(){ if(_resizeWired)return; _resizeWired=true; window.addEventListener("resize",function(){ if(!document.getElementById("bwrap"))return; if(route.caseId) paintCaseStrings(); else renderStrings(state.lastThread||"all"); }); }
function filterThread(thId){
 state.lastThread=thId; state.season=null; save();
 document.querySelectorAll(".thb").forEach(function(b){b.classList.toggle("active",b.dataset.th===thId);});
 document.querySelectorAll(".sgb").forEach(function(b){b.classList.remove("active");});
 var m=pinsForThread(thId);
 document.querySelectorAll(".pin").forEach(function(el){var on=thId==="all"||m[el.dataset.pin];
  el.classList.toggle("dim",thId!=="all"&&!on);el.classList.toggle("act",thId!=="all"&&!!on);});
 renderStrings(thId);
 var lp=document.getElementById("lensplay");
 if(lp){ if(thId==="all"){ lp.classList.add("hidden"); } else { var th=THREADS.filter(function(x){return x.id===thId;})[0]; lp.innerHTML="▶ "+t("followThread",{n:th.beatIds.length}); lp.onclick=function(){playLens(threadOrder(thId),L(th,"name"));}; lp.classList.remove("hidden"); } }
}
function filterSeason(sn){
 state.season=sn; state.lastThread=null; save();
 document.querySelectorAll(".sgb").forEach(function(b){b.classList.toggle("active",parseInt(b.dataset.s,10)===sn);});
 document.querySelectorAll(".thb").forEach(function(b){b.classList.remove("active");});
 BOARD_PINS.forEach(function(p){ var el=document.querySelector('.pin[data-pin="'+p.id+'"]'); if(!el)return;
  var inS=(p.kind==="photo")?(charById(p.ref).seasons.indexOf(sn)>-1):(sceneById(p.ref).season===sn);
  el.classList.toggle("dim",!inS); el.classList.remove("act"); });
 renderStrings("none");
 var lp=document.getElementById("lensplay");
 if(lp){ var n=beatsForSeason(sn).length; lp.innerHTML="▶ "+t("watchSeries",{s:sn,n:n}); lp.onclick=function(){playLens(beatsForSeason(sn),"S"+sn);}; lp.classList.remove("hidden"); }
}
function threadsForScene(id){ var r=[]; THREADS.forEach(function(t){ if(t.beatIds.indexOf(id)>-1) r.push(t.id); }); return r; }
function openCharFile(cid){
 var c=charById(cid); if(!c)return;
 var beats=beatsForChar(cid);
 var seen=beats.filter(function(b){return state.visited[b];}).length;
 var ths=THREADS.filter(function(th){ return th.beatIds.some(function(bid){ var sc=sceneById(bid); return sc&&(sc.cast||[]).indexOf(cid)>-1; }); });
 var thChips=ths.map(function(th){return '<span class="chip" style="background:'+th.color+';color:#fff;border-color:'+th.color+'">'+L(th,"name")+'</span>';}).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="cf"><div class="cf-top"><div class="cf-pic"><svg viewBox="0 0 86 84">'+portraitSvg(cid)+'</svg></div>'
  +'<div><p class="cf-nm">'+L(c,"name")+'</p><div class="cf-ro">'+L(c,"role")+'</div></div>'
  +'<button class="cf-x" aria-label="close">&times;</button></div>'
  +'<div class="cf-b"><p class="cf-bio">'+L(c,"bio")+'</p>'
  +'<div class="cf-meta"><span>'+t("charScenes",{n:beats.length,seen:seen})+'</span>'+thChips+'</div>'
  +'<button class="cf-go">'+t("followChar",{name:L(c,"name")})+' &#9656;</button></div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".cf-x").onclick=closeDossier;
 d.querySelector(".cf-go").onclick=function(){ var lb=L(c,"name"); closeDossier(); playLens(beats,lb); };
}
function openDossier(sceneId){
 var s=sceneById(sceneId); if(!s)return;
 var cast=(s.cast||[]).map(function(id){var c=charById(id);return '<span class="chip">'+L(c,"name")+'</span>';}).join("");
 var ths=threadsForScene(sceneId).map(function(id){var th=THREADS.filter(function(x){return x.id===id;})[0];
  return th? '<span class="chip" style="background:'+th.color+';color:#fff;border-color:'+th.color+'">'+L(th,"name")+'</span>':"";}).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="dz"><div class="dz-top"><span class="dz-no">'+t("caseFile")+' '+s.no+'</span>'
  +'<span class="dz-season">S'+s.season+' · '+s.year+'</span><button class="dz-x" aria-label="close">&times;</button></div>'
  +'<div class="dz-b"><div class="dz-y">'+s.year+'</div>'
  +'<p class="dz-tz">'+L(s,"title")+'</p>'
  +'<div class="dz-te">'+LAlt(s,"title")+'</div>'
  +'<p class="dz-tx">'+L(s,"tale")+'</p>'
  +'<div class="dz-meta"><span class="chip" style="background:none;border:none;color:#5a4326">'+t("appears")+':</span>'+cast+ths+'</div>'
  +'<button class="dz-go">'+t("openScene")+' &#9656;</button></div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".dz-x").onclick=closeDossier;
 d.querySelector(".dz-go").onclick=function(){closeDossier();playLens([sceneId],L(s,"title"));};
}
function closeDossier(){document.getElementById("dossier").classList.add("hidden");}
function renderCaseBoard(el,r){
  var c=activeCaseData, st=c.steps[state.cases.step]||c.steps[c.steps.length-1];
  var evChips=c.evidence.map(function(e){
    var seen=state.cases.examined[e.scene]?" seen":"";
    return '<button class="evchip'+seen+'" data-ev="'+e.scene+'">'+(state.cases.examined[e.scene]?"✓ ":"")+sceneById(e.scene).no+'</button>';
  }).join("");
  var stepHint = st.kind==="accuse"? t("accuseHint") : st.kind==="connect"? t("connectHintT") : t("callIt");
  el.innerHTML='<div class="cb"><button class="case-back">&#9664; '+t("casebook")+'</button>'+toolbar({})+'</div>'
   +'<div class="casehead"><div class="case-title">'+c.no+' · '+L(c,"title")+'</div>'
   +'<div class="case-brief">'+L(c,"brief")+'</div>'
   +'<div class="case-ev"><span class="lab">'+t("evidenceLab")+'</span>'+evChips+'</div>'
   +'<div class="case-prompt">'+L(st,"prompt")+'</div><div class="case-stephint">'+stepHint+'</div>'
   +'<button class="case-hunch">'+t("hunch")+' ✦</button></div>'
   +'<div class="bwrap" id="bwrap"><div class="bframe"></div>'+boardDecor()+'<svg class="strings" id="strings"></svg><div id="pinlayer"></div></div>';
  paintCasePins(c,st); paintCaseStrings();
  el.querySelector(".case-back").onclick=function(){ exitToCasebook(); };
  el.querySelectorAll(".evchip").forEach(function(b){ b.onclick=function(){ examineEvidence(b.dataset.ev); }; });
  el.querySelector(".case-hunch").onclick=function(){ useHunch(); };
  wireToolbar(el);
  wireResize();
}
function paintCasePins(c,st){
  var pl=document.getElementById("pinlayer"); if(!pl)return; pl.innerHTML="";
  var active={};
  if(st.kind==="accuse") st.suspects.forEach(function(p){active[p]=1;});
  else if(st.kind==="connect") st.links.forEach(function(Ln){active[Ln[0]]=1;active[Ln[1]]=1;});
  BOARD_PINS.forEach(function(p){
    pl.appendChild(pinEl(p,{
      cls: active[p.id]?"suspect":"dim",
      onTap: active[p.id]? function(){ onCasePinTap(p.id); } : null,
      keyboard: !!active[p.id]
    }));
  });
}
function paintCaseStrings(){
  var w=document.getElementById("bwrap"),svg=document.getElementById("strings");
  if(!w||!svg)return;
  if(w.clientWidth===0){ requestAnimationFrame(paintCaseStrings); return; }
  var lines=[];
  litThreads().forEach(function(thId){
    var th=THREADS.filter(function(x){return x.id===thId;})[0];
    for(var i=0;i<th.pinIds.length-1;i++) lines.push({a:th.pinIds[i],b:th.pinIds[i+1],color:th.color,sw:2.4,cls:"caseline"});
  });
  caseLinks.forEach(function(Ln){ lines.push({a:Ln[0],b:Ln[1],color:"#c0352a",sw:2.6,cls:"caseline"}); });
  paintStrings(lines,svg,w);
}
function onCasePinTap(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(!evidenceGateOK()){ caseToast(t("evGate",{n:evidenceNeed()-evidenceSeen()})); return; }
  if(st.kind==="accuse") doAccuse(pinId);
  else if(st.kind==="connect") doConnectTap(pinId);
}
function flashWrongPin(pinId){ var d=document.querySelector('.pin[data-pin="'+pinId+'"]'); if(d){d.classList.add("wrong");setTimeout(function(){d.classList.remove("wrong");},420);} }
function markPinSelected(pinId,on){ var d=document.querySelector('.pin[data-pin="'+pinId+'"]'); if(d)d.classList.toggle("selected",on); }
function caseToast(msg,ms){ var b=document.getElementById("board"); if(!b)return; var ex=b.querySelector(".case-toast"); if(ex&&ex.parentNode)ex.parentNode.removeChild(ex); var d=document.createElement("div"); d.className="case-toast"; d.textContent=msg; b.appendChild(d); setTimeout(function(){ if(d.parentNode)d.parentNode.removeChild(d); }, ms||2600); }
function clearPending(){ var p=document.getElementById("pendline"); if(p&&p.parentNode)p.parentNode.removeChild(p); var bw=document.getElementById("bwrap"); if(bw&&connMoveHandler)bw.removeEventListener("mousemove",connMoveHandler); connMoveHandler=null; }
function startPending(fromPin){ var bw=document.getElementById("bwrap"); if(!bw)return; connMoveHandler=function(ev){ drawPendingLine(fromPin,ev); }; bw.addEventListener("mousemove",connMoveHandler); }
function drawPendingLine(fromPin,ev){ var bw=document.getElementById("bwrap"),svg=document.getElementById("strings"); if(!bw||!svg)return; var A=pinById(fromPin); if(!A)return; var ax=A.x/100*bw.clientWidth,ay=A.y/100*bw.clientHeight; var r=bw.getBoundingClientRect(),mx=ev.clientX-r.left,my=ev.clientY-r.top; var p=document.getElementById("pendline"); if(!p){ p=document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("id","pendline"); p.setAttribute("stroke","#c0352a"); p.setAttribute("stroke-width","2"); p.setAttribute("stroke-dasharray","5 5"); p.setAttribute("fill","none"); p.setAttribute("opacity","0.75"); svg.appendChild(p); } p.setAttribute("d","M"+ax+" "+ay+" L"+mx+" "+my); }
function renderFamilyNode(node){
 var c=charById(node.c); var nm=c?L(c,"name"):node.c;
 var rel=node.rel?(' <span class="rel">'+(node.rel[lang]||node.rel.zh)+'</span>'):'';
 var subs=node.sub&&node.sub.length? '<ul>'+node.sub.map(renderFamilyNode).join("")+'</ul>':'';
 return '<li><span class="fnode">'+nm+rel+'</span>'+subs+'</li>';
}
function openRelMap(){
 var fam='<ul class="ftree"><li><span class="fnode froot">'+t("shelbys")+'</span><ul>'+FAMILY.map(renderFamilyNode).join("")+'</ul></li></ul>';
 var facs=FACTIONS.map(function(f){ var ms=CHARACTERS.filter(function(c){return c.faction===f.id;}); if(!ms.length)return"";
  return '<div class="facgrp"><div class="fachd" style="color:'+f.color+'">'+L(f,"name")+'</div><div class="facmem">'+ms.map(function(c){return '<span class="facm" style="border-color:'+f.color+'">'+L(c,"name")+'</span>';}).join("")+'</div></div>'; }).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="rm"><div class="rm-top"><span>'+t("relMap")+'</span><button class="rm-x" aria-label="close">&times;</button></div>'
  +'<div class="rm-b"><div class="rm-h">'+t("familyTree")+'</div>'+fam
  +'<div class="rm-h" style="margin-top:16px">'+t("factionsLab")+'</div>'+facs+'</div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".rm-x").onclick=closeDossier;
}
function beatsForChar(cid){ return SCENES.filter(function(s){return (s.cast||[]).indexOf(cid)>-1;}).map(function(s){return s.id;}); }
function beatsForSeason(n){ return SCENES.filter(function(s){return s.season===n;}).map(function(s){return s.id;}); }
