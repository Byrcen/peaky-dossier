var curBeat=null;
function playReveal(seq,done){
  if(!seq||!seq.length){ if(done)done(); return; }
  var id=seq.shift();
  sceneCtx={mode:"reveal", remaining:seq, done:done};
  curBeat=id; state.visited[id]=1; var sc=sceneById(id); startAmbient(sc?sc.season:0); sfx("enter"); save();
  showOnly("scene"); view="scene"; renderScene(id);
}
function propSvg(k){
 if(k=="cap") return '<polygon points="5,30 5,25 16,16 33,16 40,23 40,30" fill="#2e2620"/><rect x="3" y="30" width="38" height="4" fill="#15100a"/><rect x="29" y="20" width="9" height="3" fill="#e3bb50"/>';
 if(k=="gun") return '<rect x="5" y="19" width="27" height="7" fill="#33333a"/><rect x="25" y="24" width="8" height="13" fill="#2a2a30"/><rect x="30" y="16" width="7" height="4" fill="#e3bb50"/>';
 if(k=="bullet") return '<rect x="18" y="14" width="9" height="20" fill="#b8902e"/><polygon points="18,14 27,14 22.5,5" fill="#e8cc6a"/>';
 if(k=="gem") return '<polygon points="22,6 37,20 22,40 7,20" fill="#3e8bd0"/><polygon points="22,6 37,20 22,20" fill="#7ab4e8"/><polygon points="7,20 22,20 22,40" fill="#2c6aa6"/>';
 if(k=="match") return '<rect x="20" y="14" width="4" height="26" fill="#c8a884"/><circle cx="22" cy="11" r="7" fill="#e0651f"/><circle cx="22" cy="9" r="3" fill="#f2b134"/>';
 if(k=="bottle") return '<rect x="16" y="16" width="13" height="23" rx="2" fill="#3a5a3a"/><rect x="19" y="6" width="7" height="11" fill="#2e4a2e"/><rect x="18" y="22" width="9" height="11" fill="#caa64a" opacity="0.45"/>';
 if(k=="glass") return '<polygon points="12,14 32,14 27,28 17,28" fill="#caa64a" opacity="0.75"/><rect x="20" y="27" width="4" height="9" fill="#8a6a2a"/><rect x="13" y="36" width="18" height="3" fill="#8a6a2a"/>';
 if(k=="flag") return '<rect x="11" y="6" width="4" height="32" fill="#3a2a1e"/><polygon points="15,8 38,8 31,17 38,26 15,26" fill="#a3231d"/>';
 if(k=="key") return '<circle cx="14" cy="22" r="8" fill="none" stroke="#e3bb50" stroke-width="3"/><rect x="20" y="20" width="19" height="4" fill="#e3bb50"/><rect x="34" y="24" width="4" height="7" fill="#e3bb50"/>';
 if(k=="badge") return '<polygon points="22,5 27,16 39,16 29,24 33,37 22,29 11,37 15,24 5,16 17,16" fill="#aeb6bf"/><circle cx="22" cy="21" r="4" fill="#6a7078"/>';
 if(k=="horseshoe") return '<path d="M12,38 A13,13 0 1,1 32,38" fill="none" stroke="#e3bb50" stroke-width="6"/><circle cx="12" cy="38" r="2" fill="#2e2620"/><circle cx="32" cy="38" r="2" fill="#2e2620"/>';
 if(k=="glove") return '<rect x="12" y="18" width="20" height="19" rx="7" fill="#7a2420"/><rect x="27" y="15" width="9" height="11" rx="4" fill="#7a2420"/><rect x="12" y="33" width="20" height="4" fill="#5a1712"/>';
 if(k=="cross") return '<rect x="19" y="7" width="6" height="31" fill="#caa64a"/><rect x="11" y="16" width="22" height="6" fill="#caa64a"/>';
 if(k=="knife") return '<polygon points="7,33 29,11 33,15 11,37" fill="#cdd2d8"/><polygon points="29,11 38,17 33,22 26,16" fill="#3a2a1e"/>';
 if(k=="coin") return '<circle cx="22" cy="22" r="14" fill="#caa64a"/><circle cx="22" cy="22" r="10" fill="none" stroke="#8a6a2a" stroke-width="2"/><rect x="19" y="15" width="6" height="14" fill="#8a6a2a"/>';
 if(k=="phone") return '<rect x="18" y="26" width="8" height="12" fill="#2a2a30"/><rect x="20" y="12" width="4" height="16" fill="#2a2a30"/><circle cx="22" cy="11" r="5" fill="#2a2a30"/><rect x="27" y="14" width="11" height="4" rx="2" fill="#3a3a40"/>';
 return '<circle cx="22" cy="22" r="10" fill="#e3bb50"/>';
}
function seasonLabel(s){var z=["序幕","第一季","第二季","第三季","第四季","第五季","第六季","终幕"][s];
 var e=["Prologue","Series 1","Series 2","Series 3","Series 4","Series 5","Series 6","Finale"][s];
 return (lang==="zh"?z:e);}
function openScene(sceneId){ sceneCtx=null; curBeat=sceneId; state.lastBeat=sceneId; state.visited[sceneId]=1; save();
 var _sc=sceneById(sceneId); startAmbient(_sc?_sc.season:0); sfx("enter");
 setView("scene"); renderScene(sceneId); }
function renderScene(sceneId){
 var s=sceneById(sceneId),el=document.getElementById("scene");
 var pm=PROP_MAP[sceneId]||{kind:"cap",x:50,y:66,lz:"继续",le:"continue"};
 var o=currentOrder(),i=o.indexOf(curBeat),hasPrev=i>0,last=(i>=o.length-1);
 var prog=lens.label?(lens.label+' · '+(i+1)+'/'+o.length):s.no;
 var propLab=last?(lang==="zh"?"读完 · 回到卷宗":"done — to the board"):(lang==="zh"?pm.lz:pm.le);
 el.classList.remove("in");
 var fx='<div class="fx-dust">'+(function(){var r=idRand(sceneId),ds='';for(var k=0;k<12;k++){ds+='<i style="left:'+(r()*100).toFixed(1)+'%;top:'+(r()*100).toFixed(1)+'%;animation-delay:-'+(r()*14).toFixed(1)+'s;animation-duration:'+(11+r()*9).toFixed(1)+'s"></i>';}return ds;})()+'</div>'
  +(RAIN[sceneId]?'<div class="fx-rain"></div>':'');
 /* 胶片划痕:位置/时长/相位按 sceneId 确定性派生(同一幕每次刷新一致,不同幕互不雷同) */
 var scr=(function(){var r=idRand(sceneId+"|scr");
  return '--scr-x1:'+(7+r()*28).toFixed(1)+'%;--scr-x2:'+(37+r()*27).toFixed(1)+'%;--scr-x3:'+(66+r()*27).toFixed(1)
   +'%;--scr-t:'+(7.4+r()*5.2).toFixed(1)+'s;--scr-d:-'+(r()*7).toFixed(1)+'s;--scr-w:'+(r()>0.62?2:1)+'px';})();
 el.innerHTML='<div class="sc-art">'+s.art+'</div>'+fx+'<div class="fx-scratch" style="'+scr+'"></div><div class="fx-burn"></div><div class="sc-scrim"></div><div class="sc-lb t"></div><div class="sc-lb b"></div>'
  +'<div class="sc-tag">'+seasonLabel(s.season)+' · '+s.year+'</div><div class="sc-num">'+prog+'</div>'
  +'<div class="sc-cap"><p class="sc-big">'+(lang==="zh"?s.titleZh:s.titleEn)+'</p><p class="sc-small">'+(lang==="zh"?s.taleZh:s.taleEn)+'</p></div>'
  +'<button class="sc-back">&#9664; '+t("backBoard")+'</button>'
  +(hasPrev?'<button class="sc-prev2" aria-label="prev">&#8249;</button>':'')
  +'<div class="sc-prop" style="left:'+pm.x+'%;top:'+pm.y+'%"><div class="halo"></div><svg viewBox="0 0 44 44">'+propSvg(pm.kind)+'</svg><div class="lab">'+propLab+' &#8594;</div></div>'
  +'<div class="sc-hint">'+t("propHint")+'</div>';
 el.querySelector(".sc-back").onclick=function(){backToBoard();};
 var pv=el.querySelector(".sc-prev2"); if(pv)pv.onclick=function(){stepScene(-1);};
 el.querySelector(".sc-prop").onclick=function(){sfx(pm.kind);stepScene(1);};
 if(sceneCtx){
   var _prop=el.querySelector(".sc-prop"), _lab=_prop?_prop.querySelector(".lab"):null, _back=el.querySelector(".sc-back"), _pv=el.querySelector(".sc-prev2");
   if(_pv) _pv.style.display="none";
   if(sceneCtx.mode==="evidence"){
     if(_lab)_lab.innerHTML=(lang==="zh"?"返回案卷":"back to the case")+' &#8594;';
     if(_prop)_prop.onclick=function(){ sfx("tick"); backToCaseBoard(); };
     if(_back)_back.onclick=function(){ backToCaseBoard(); };
   } else if(sceneCtx.mode==="reveal"){
     var _more=sceneCtx.remaining&&sceneCtx.remaining.length;
     if(_lab)_lab.innerHTML=(lang==="zh"?(_more?"继续":"结案归档"):(_more?"go on":"file the case"))+' &#8594;';
     if(_prop)_prop.onclick=function(){ var rem=sceneCtx.remaining, dn=sceneCtx.done; sceneCtx=null; sfx("tick"); playReveal(rem,dn); };
     if(_back)_back.onclick=function(){ var dn=sceneCtx?sceneCtx.done:null; sceneCtx=null; if(dn)dn(); };
   }
 }
 if(window.matchMedia&&!window.matchMedia("(pointer:coarse)").matches){
   el.onmousemove=function(ev){ var r=el.getBoundingClientRect();
     el.style.setProperty("--px",((ev.clientX-r.left)/r.width-0.5).toFixed(3));
     el.style.setProperty("--py",((ev.clientY-r.top)/r.height-0.5).toFixed(3)); };
 }
 requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add("in");});});
}
var view="board";
function setView(v){
 view=v;
 var b=document.getElementById("board"),s=document.getElementById("scene");
 if(v==="scene"){ b.classList.add("hidden"); s.classList.remove("hidden"); }
 else { s.classList.add("hidden"); s.classList.remove("in"); b.classList.remove("hidden"); }
}
function beatsInOrder(){ return SCENES.map(function(s){return s.id;}); }
function threadOrder(thId){ var th=THREADS.filter(function(x){return x.id===thId;})[0]; return th?th.beatIds.slice():[]; }
var lens={order:[],label:""};
function currentOrder(){ return lens.order.length? lens.order : beatsInOrder(); }
function playLens(order,label){ if(!order||!order.length)return; lens={order:order.slice(),label:label||""}; openScene(order[0]); }
function stepScene(d){
 var o=lens.order.length?lens.order:beatsInOrder(),i=o.indexOf(curBeat),n=i+d;
 if(n<0)return; if(n>=o.length){ backToBoard(); return; } openScene(o[n]);
}
function backToBoard(){ stopAmbient(); var sc=document.getElementById("scene"); sc.classList.add("hidden"); sc.classList.remove("in"); lens={order:[],label:""}; renderBoard(); document.getElementById("board").classList.remove("hidden"); view="board"; }
