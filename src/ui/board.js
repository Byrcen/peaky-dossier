function pinsForThread(thId){
 var m={}; if(thId==="all"){BOARD_PINS.forEach(function(p){m[p.id]=1;});return m;}
 var th=THREADS.filter(function(x){return x.id===thId;})[0];
 (th?th.pinIds:[]).forEach(function(id){m[id]=1;}); return m;
}
function pinInner(p){
 if(p.kind==="photo"){var c=charById(p.ref);
  return '<div class="frame"><svg viewBox="0 0 86 84">'+portraitSvg(c.id)+'</svg><div class="cap">'+(lang==="zh"?c.nameZh:c.nameEn)+'</div></div>';}
 var s=sceneById(p.ref);
 return '<div class="card"><div class="ev-k">'+s.year+' · '+t("caseFile")+' '+s.no+'</div><div class="ev-h">'+(lang==="zh"?s.titleZh:s.titleEn)+'</div></div>';
}
function pinRefScene(p){
 if(p.kind==="event")return p.ref;
 for(var i=0;i<SCENES.length;i++)if((SCENES[i].cast||[]).indexOf(p.ref)>-1)return SCENES[i].id;
 return SCENES[0].id;
}
function renderBoard(){
 var el=document.getElementById("board");
 if(boardMode==="case"&&activeCaseData){ renderCaseBoard(el); return; }
 var thbtns='<button class="thb" data-th="all">'+t("allThreads")+'</button>'+THREADS.map(function(th){
  var done=th.beatIds.every(function(x){return state.visited[x];});
  return '<button class="thb" data-th="'+th.id+'"><span class="dot" style="background:'+th.color+'"></span>'+(lang==="zh"?th.nameZh:th.nameEn)+(done?' <span class="seen">✓</span>':'')+'</button>';
 }).join("");
 var sgbtns=[1,2,3,4,5,6].map(function(n){return '<button class="sgb" data-s="'+n+'">S'+n+'</button>';}).join("");
 el.innerHTML='<div class="cb"><div class="threads">'+thbtns+'</div>'
  +'<div style="display:flex;gap:8px;align-items:center"><button class="mutebtn" aria-label="mute">'+(state.muted?"🔇":"🔊")+'</button><button class="mapbtn">'+(lang==="zh"?"关系图谱":"The web")+'</button><div class="lang"><button data-l="zh"'+(lang==="zh"?' class="active"':'')+'>中</button><button data-l="en"'+(lang==="en"?' class="active"':'')+'>EN</button></div></div></div>'
  +'<div class="sb"><span class="sblab">'+(lang==="zh"?"按季":"By series")+'</span>'+sgbtns+'</div>'
  +'<div class="bwrap" id="bwrap"><div class="bframe"></div>'+boardDecor()+'<svg class="strings" id="strings"></svg><div id="pinlayer"></div><button class="lensplay hidden" id="lensplay"></button></div>';
 var pl=el.querySelector("#pinlayer");
 BOARD_PINS.forEach(function(p){
  var d=document.createElement("div");d.className="pin "+p.kind;d.dataset.pin=p.id;
  d.style.left=p.x+"%";d.style.top=p.y+"%";d.style.transform="translate(-50%,-50%) rotate("+p.rot+"deg)";
  var seenB=""; if(p.kind==="photo"){ var bb=beatsForChar(p.ref); if(bb.length&&bb.every(function(x){return state.visited[x];})) seenB='<span class="seen">✓</span>'; }
  d.innerHTML='<span class="tack" style="background:'+p.tack+'"></span>'+seenB+pinInner(p);
  d.addEventListener("click",function(){ if(p.kind==="photo") openCharFile(p.ref); else openDossier(p.ref); });
  pl.appendChild(d);
 });
 el.querySelectorAll(".thb").forEach(function(b){b.addEventListener("click",function(){filterThread(b.dataset.th);});});
 el.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.l);});});
 el.querySelector(".mapbtn").addEventListener("click",openRelMap);
 el.querySelector(".mutebtn").addEventListener("click",function(){setMuted(!state.muted);});
 el.querySelectorAll(".sgb").forEach(function(b){b.addEventListener("click",function(){filterSeason(parseInt(b.dataset.s,10));});});
 wireResize();
 filterThread(state.lastThread||"all");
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
 svg.setAttribute("viewBox","0 0 "+w.clientWidth+" "+w.clientHeight);
 var lines=[];
 THREADS.forEach(function(th){ if(thId!=="all"&&th.id!==thId)return;
  for(var i=0;i<th.pinIds.length-1;i++)lines.push({a:th.pinIds[i],b:th.pinIds[i+1],c:th.color});
 });
 var h=lines.map(function(L){var A=pinById(L.a),B=pinById(L.b);if(!A||!B)return"";
  var ax=A.x/100*w.clientWidth,ay=A.y/100*w.clientHeight,bx=B.x/100*w.clientWidth,by=B.y/100*w.clientHeight;
  var sw=thId==="all"?1.8:2.6;
  return yarnPath(ax,ay,bx,by,L.c,sw);
 }).join("");
 svg.innerHTML=h;
}
var _resizeWired=false;
function wireResize(){ if(_resizeWired)return; _resizeWired=true; window.addEventListener("resize",function(){ if(!document.getElementById("bwrap"))return; if(boardMode==="case") paintCaseStrings(); else renderStrings(state.lastThread||"all"); }); }
function filterThread(thId){
 state.lastThread=thId; state.season=null; save();
 document.querySelectorAll(".thb").forEach(function(b){b.classList.toggle("active",b.dataset.th===thId);});
 document.querySelectorAll(".sgb").forEach(function(b){b.classList.remove("active");});
 var m=pinsForThread(thId);
 document.querySelectorAll(".pin").forEach(function(el){var on=thId==="all"||m[el.dataset.pin];
  el.classList.toggle("dim",thId!=="all"&&!on);el.classList.toggle("act",thId!=="all"&&!!on);});
 renderStrings(thId);
 var lp=document.getElementById("lensplay");
 if(lp){ if(thId==="all"){ lp.classList.add("hidden"); } else { var th=THREADS.filter(function(x){return x.id===thId;})[0]; var n=th.beatIds.length; lp.innerHTML="▶ "+(lang==="zh"?("追这条线 · "+n+" 幕"):("Follow this thread · "+n)); lp.onclick=function(){playLens(threadOrder(thId),(lang==="zh"?th.nameZh:th.nameEn));}; lp.classList.remove("hidden"); } }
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
 if(lp){ var n=beatsForSeason(sn).length; lp.innerHTML="▶ "+(lang==="zh"?("看 S"+sn+" · "+n+" 幕"):("Watch S"+sn+" · "+n)); lp.onclick=function(){playLens(beatsForSeason(sn),"S"+sn);}; lp.classList.remove("hidden"); }
}
function setLang(l){lang=l;state.lang=l;save();
 var cb=document.getElementById("casebook");
 if(cb&&!cb.classList.contains("hidden")){ if(state.cases.solved["c7-fog"]&&!state.cases.current) renderFinalVerdict(); else renderCasebook(); }
 else renderBoard();
}
function threadsForScene(id){ var r=[]; THREADS.forEach(function(t){ if(t.beatIds.indexOf(id)>-1) r.push(t.id); }); return r; }
function openCharFile(cid){
 var c=charById(cid); if(!c)return;
 var beats=beatsForChar(cid);
 var seen=beats.filter(function(b){return state.visited[b];}).length;
 var ths=THREADS.filter(function(th){ return th.beatIds.some(function(bid){ var sc=sceneById(bid); return sc&&(sc.cast||[]).indexOf(cid)>-1; }); });
 var thChips=ths.map(function(th){return '<span class="chip" style="background:'+th.color+';color:#fff;border-color:'+th.color+'">'+(lang==="zh"?th.nameZh:th.nameEn)+'</span>';}).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="cf"><div class="cf-top"><div class="cf-pic"><svg viewBox="0 0 86 84">'+portraitSvg(cid)+'</svg></div>'
  +'<div><p class="cf-nm">'+(lang==="zh"?c.nameZh:c.nameEn)+'</p><div class="cf-ro">'+(lang==="zh"?c.roleZh:c.roleEn)+'</div></div>'
  +'<button class="cf-x" aria-label="close">&times;</button></div>'
  +'<div class="cf-b"><p class="cf-bio">'+(lang==="zh"?c.bioZh:c.bioEn)+'</p>'
  +'<div class="cf-meta"><span>'+(lang==="zh"?("出现在 "+beats.length+" 幕 · 已读 "+seen+"/"+beats.length):(beats.length+" scenes · "+seen+"/"+beats.length+" seen"))+'</span>'+thChips+'</div>'
  +'<button class="cf-go">'+(lang==="zh"?("跟随 "+c.nameZh+" 的故事"):("Follow "+c.nameEn))+' &#9656;</button></div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".cf-x").onclick=closeDossier;
 d.querySelector(".cf-go").onclick=function(){ var lb=(lang==="zh"?c.nameZh:c.nameEn); closeDossier(); playLens(beats,lb); };
}
function openDossier(sceneId){
 var s=sceneById(sceneId); if(!s)return; curBeat=sceneId;
 var cast=(s.cast||[]).map(function(id){var c=charById(id);return '<span class="chip">'+(lang==="zh"?c.nameZh:c.nameEn)+'</span>';}).join("");
 var ths=threadsForScene(sceneId).map(function(id){var th=THREADS.filter(function(x){return x.id===id;})[0];
  return th? '<span class="chip" style="background:'+th.color+';color:#fff;border-color:'+th.color+'">'+(lang==="zh"?th.nameZh:th.nameEn)+'</span>':"";}).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="dz"><div class="dz-top"><span class="dz-no">'+t("caseFile")+' '+s.no+'</span>'
  +'<span class="dz-season">S'+s.season+' · '+s.year+'</span><button class="dz-x" aria-label="close">&times;</button></div>'
  +'<div class="dz-b"><div class="dz-y">'+s.year+'</div>'
  +'<p class="dz-tz">'+(lang==="zh"?s.titleZh:s.titleEn)+'</p>'
  +'<div class="dz-te">'+(lang==="zh"?s.titleEn:s.titleZh)+'</div>'
  +'<p class="dz-tx">'+(lang==="zh"?s.taleZh:s.taleEn)+'</p>'
  +'<div class="dz-meta"><span class="chip" style="background:none;border:none;color:#5a4326">'+t("appears")+':</span>'+cast+ths+'</div>'
  +'<button class="dz-go">'+t("openScene")+' &#9656;</button></div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".dz-x").onclick=closeDossier;
 d.querySelector(".dz-go").onclick=function(){closeDossier();playLens([curBeat],(lang==="zh"?s.titleZh:s.titleEn));};
}
function closeDossier(){document.getElementById("dossier").classList.add("hidden");}
function renderCaseBoard(el){
  var c=activeCaseData, st=c.steps[state.cases.step]||c.steps[c.steps.length-1];
  var evChips=c.evidence.map(function(e){
    var seen=state.cases.examined[e.scene]?" seen":"";
    return '<button class="evchip'+seen+'" data-ev="'+e.scene+'">'+(state.cases.examined[e.scene]?"✓ ":"")+sceneById(e.scene).no+'</button>';
  }).join("");
  var stepHint = st.kind==="accuse"? t("accuseHint") : st.kind==="connect"? t("connectHintT") : t("callIt");
  var prompt = lang==="zh"? st.promptZh : st.promptEn;
  el.innerHTML='<div class="cb"><button class="case-back">&#9664; '+t("casebook")+'</button>'
   +'<div style="display:flex;gap:8px;align-items:center"><button class="mutebtn" aria-label="mute">'+(state.muted?"🔇":"🔊")+'</button><div class="lang"><button data-l="zh"'+(lang==="zh"?' class="active"':'')+'>中</button><button data-l="en"'+(lang==="en"?' class="active"':'')+'>EN</button></div></div></div>'
   +'<div class="casehead"><div class="case-title">'+c.no+' · '+(lang==="zh"?c.titleZh:c.titleEn)+'</div>'
   +'<div class="case-brief">'+(lang==="zh"?c.briefZh:c.briefEn)+'</div>'
   +'<div class="case-ev"><span class="lab">'+t("evidenceLab")+'</span>'+evChips+'</div>'
   +'<div class="case-prompt">'+prompt+'</div><div class="case-stephint">'+stepHint+'</div>'
   +'<button class="case-hunch">'+t("hunch")+' ✦</button></div>'
   +'<div class="bwrap" id="bwrap"><div class="bframe"></div>'+boardDecor()+'<svg class="strings" id="strings"></svg><div id="pinlayer"></div></div>';
  paintCasePins(c,st); paintCaseStrings();
  el.querySelector(".case-back").onclick=function(){ exitToCasebook(); };
  el.querySelectorAll(".evchip").forEach(function(b){ b.onclick=function(){ examineEvidence(b.dataset.ev); }; });
  el.querySelector(".case-hunch").onclick=function(){ useHunch(); };
  el.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setLang(b.dataset.l);});});
  el.querySelector(".mutebtn").addEventListener("click",function(){setMuted(!state.muted);});
  wireResize();
}
function paintCasePins(c,st){
  var pl=document.getElementById("pinlayer"); if(!pl)return; pl.innerHTML="";
  var active={};
  if(st.kind==="accuse") st.suspects.forEach(function(p){active[p]=1;});
  else if(st.kind==="connect") st.links.forEach(function(L){active[L[0]]=1;active[L[1]]=1;});
  BOARD_PINS.forEach(function(p){
    var d=document.createElement("div");
    d.className="pin "+p.kind+(active[p.id]?" suspect":" dim");
    d.dataset.pin=p.id; d.style.left=p.x+"%"; d.style.top=p.y+"%";
    d.style.transform="translate(-50%,-50%) rotate("+p.rot+"deg)";
    d.innerHTML='<span class="tack" style="background:'+p.tack+'"></span>'+pinInner(p);
    if(active[p.id]){ d.tabIndex=0; d.setAttribute("role","button");
      d.addEventListener("click",function(){ onCasePinTap(p.id); });
      d.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); onCasePinTap(p.id); } });
    }
    pl.appendChild(d);
  });
}
function linkPath(aId,bId,color,sw,w){
  var A=pinById(aId),B=pinById(bId); if(!A||!B)return"";
  var ax=A.x/100*w.clientWidth,ay=A.y/100*w.clientHeight,bx=B.x/100*w.clientWidth,by=B.y/100*w.clientHeight;
  return yarnPath(ax,ay,bx,by,color,sw,"caseline");
}
function paintCaseStrings(){
  var w=document.getElementById("bwrap"),svg=document.getElementById("strings");
  if(!w||!svg)return;
  if(w.clientWidth===0){ requestAnimationFrame(paintCaseStrings); return; }
  svg.setAttribute("viewBox","0 0 "+w.clientWidth+" "+w.clientHeight);
  var html="";
  litThreads().forEach(function(thId){
    var th=THREADS.filter(function(x){return x.id===thId;})[0];
    for(var i=0;i<th.pinIds.length-1;i++) html+=linkPath(th.pinIds[i],th.pinIds[i+1],th.color,2.4,w);
  });
  caseLinks.forEach(function(L){ html+=linkPath(L[0],L[1],"#c0352a",2.6,w); });
  svg.innerHTML=html;
}
function onCasePinTap(pinId){
  var st=activeCaseData.steps[state.cases.step];
  if(!evidenceGateOK()){ caseToast(lang==="zh"?("先查阅证物再下结论 · 还差 "+(evidenceNeed()-evidenceSeen())+" 条"):("Examine the evidence first · "+(evidenceNeed()-evidenceSeen())+" to go")); return; }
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
 var c=charById(node.c); var nm=c?(lang==="zh"?c.nameZh:c.nameEn):node.c;
 var rel=node.rel?(' <span class="rel">'+(lang==="zh"?node.rel.zh:node.rel.en)+'</span>'):'';
 var subs=node.sub&&node.sub.length? '<ul>'+node.sub.map(renderFamilyNode).join("")+'</ul>':'';
 return '<li><span class="fnode">'+nm+rel+'</span>'+subs+'</li>';
}
function openRelMap(){
 var fam='<ul class="ftree"><li><span class="fnode froot">'+(lang==="zh"?"谢尔比家":"The Shelbys")+'</span><ul>'+FAMILY.map(renderFamilyNode).join("")+'</ul></li></ul>';
 var facs=FACTIONS.map(function(f){ var ms=CHARACTERS.filter(function(c){return c.faction===f.id;}); if(!ms.length)return"";
  return '<div class="facgrp"><div class="fachd" style="color:'+f.color+'">'+(lang==="zh"?f.nameZh:f.nameEn)+'</div><div class="facmem">'+ms.map(function(c){return '<span class="facm" style="border-color:'+f.color+'">'+(lang==="zh"?c.nameZh:c.nameEn)+'</span>';}).join("")+'</div></div>'; }).join("");
 var d=document.getElementById("dossier");
 d.innerHTML='<div class="rm"><div class="rm-top"><span>'+(lang==="zh"?"关系图谱":"The web")+'</span><button class="rm-x" aria-label="close">&times;</button></div>'
  +'<div class="rm-b"><div class="rm-h">'+(lang==="zh"?"谢尔比家族树":"Shelby family tree")+'</div>'+fam
  +'<div class="rm-h" style="margin-top:16px">'+(lang==="zh"?"帮派势力":"Factions")+'</div>'+facs+'</div></div>';
 d.classList.remove("hidden");
 d.onclick=function(e){if(e.target===d)closeDossier();};
 d.querySelector(".rm-x").onclick=closeDossier;
}
function beatsForChar(cid){ return SCENES.filter(function(s){return (s.cast||[]).indexOf(cid)>-1;}).map(function(s){return s.id;}); }
function beatsForSeason(n){ return SCENES.filter(function(s){return s.season===n;}).map(function(s){return s.id;}); }
