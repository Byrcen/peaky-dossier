/* 真相回放的载荷(剩余幕 + 收尾回调)。route 只记 sceneMode:"reveal",
   队列本身是运行时数据,留在这里。 */
var revealQ={remaining:[],done:null};
function clearReveal(){ revealQ={remaining:[],done:null}; }
function playReveal(seq,done){
  if(!seq||!seq.length){ if(done)done(); return; }
  var id=seq.shift();
  revealQ={remaining:seq, done:done};
  /* T18:sfx 不再在 go() 这一帧打 —— 交给过渡层,让它落在画面真正开始的那一帧
     (灼烧的第 0 帧 / 闸门压到最深那一帧)。声音的默认值由过渡档次自己决定。 */
  state.visited[id]=1; var sc=sceneById(id); startAmbient(sc?sc.season:0); save();
  go({screen:"scene", sceneId:id, sceneMode:"reveal"});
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
/* 季名是定长中/英数组(不是 *Zh/*En 字段对),按 Task 4 决议原样保留 */
function seasonLabel(s){var z=["序幕","第一季","第二季","第三季","第四季","第五季","第六季","终幕"][s];
 var e=["Prologue","Series 1","Series 2","Series 3","Series 4","Series 5","Series 6","Finale"][s];
 return (lang==="zh"?z:e);}
function openScene(sceneId){
 clearReveal();
 state.lastBeat=sceneId; state.visited[sceneId]=1; save();
 var _sc=sceneById(sceneId); startAmbient(_sc?_sc.season:0);
 go({screen:"scene", sceneId:sceneId, sceneMode:"browse"});   /* 过片声由过渡层在 gate 帧上打 */
}
function renderScene(rt){
 rt=rt||route;
 var sceneId=rt.sceneId, mode=rt.sceneMode||"browse";
 var s=sceneById(sceneId),el=document.getElementById("scene");
 if(!s)return;
 /* PROP_MAP 的 lz/le 是逐幕手写的道具动词,不入 T 词表(Task 4 决议) */
 var pm=PROP_MAP[sceneId]||{kind:"cap",x:50,y:66,lz:"继续",le:"continue"};
 var o=currentOrder(),i=o.indexOf(sceneId),hasPrev=i>0,last=(i>=o.length-1);
 var prog=lens.label?(lens.label+' · '+(i+1)+'/'+o.length):s.no;
 var propLab=last?t("propDone"):(lang==="zh"?pm.lz:pm.le);
 /* 查证(scout)模式的字幕换成账房的批注 —— 场景原文是正史,会直接把答案写在脸上;
    tip 是"街面消息",tip2 是 Tommy/Polly 的私话,信誉够(tierUnlocked)才给看。 */
 var capHtml='<p class="sc-big">'+L(s,"title")+'</p><p class="sc-small">'+L(s,"tale")+'</p>';
 if(mode==="scout"){
  var ev=scoutEvidence(rt.caseId,sceneId);
  if(ev){
   capHtml='<p class="sc-big">'+L(s,"title")+'</p><p class="sc-small">'+L(ev,"tip")+'</p>';
   if(ev.tip2Zh){
    var seat=state.seats.clerk;
    if(tierUnlocked(seat, seat.caseIdx||0))
     capHtml+='<p class="sc-small" style="color:#e0c98a;font-style:italic">'
      +nT("私话——","In confidence — ")+L(ev,"tip2")+'</p>';
    else
     capHtml+='<p class="sc-small" style="color:#8a7f6a">'
      +nT("（还有一句私话,信誉不够,人家不跟你说。）",
          "(There's more said in confidence — your standing isn't good enough to hear it.)")+'</p>';
   }
  }
 }
 el.classList.remove("in");
 var fx='<div class="fx-dust">'+(function(){var r=idRand(sceneId),ds='';for(var k=0;k<12;k++){ds+='<i style="left:'+(r()*100).toFixed(1)+'%;top:'+(r()*100).toFixed(1)+'%;animation-delay:-'+(r()*14).toFixed(1)+'s;animation-duration:'+(11+r()*9).toFixed(1)+'s"></i>';}return ds;})()+'</div>'
  +(RAIN[sceneId]?'<div class="fx-rain"></div>':'');
 /* 胶片划痕:位置/时长/相位按 sceneId 确定性派生(同一幕每次刷新一致,不同幕互不雷同) */
 var scr=(function(){var r=idRand(sceneId+"|scr");
  return '--scr-x1:'+(7+r()*28).toFixed(1)+'%;--scr-x2:'+(37+r()*27).toFixed(1)+'%;--scr-x3:'+(66+r()*27).toFixed(1)
   +'%;--scr-t:'+(7.4+r()*5.2).toFixed(1)+'s;--scr-d:-'+(r()*7).toFixed(1)+'s;--scr-w:'+(r()>0.62?2:1)+'px';})();
 el.innerHTML='<div class="sc-art">'+s.art+'</div>'+fx+'<div class="fx-scratch" style="'+scr+'"></div><div class="fx-burn"></div><div class="sc-scrim"></div><div class="sc-lb t"></div><div class="sc-lb b"></div>'
  +'<div class="sc-tag">'+seasonLabel(s.season)+' · '+s.year+'</div><div class="sc-num">'+prog+'</div>'
  +'<div class="sc-cap">'+capHtml+'</div>'
  +'<button class="sc-back">&#9664; '+t("backBoard")+'</button>'
  +(hasPrev?'<button class="sc-prev2" aria-label="prev">&#8249;</button>':'')
  +'<div class="sc-prop" style="left:'+pm.x+'%;top:'+pm.y+'%"><div class="halo"></div><svg viewBox="0 0 44 44">'+propSvg(pm.kind)+'</svg><div class="lab">'+propLab+' &#8594;</div></div>'
  +'<div class="sc-hint">'+t("propHint")+'</div>';
 el.querySelector(".sc-back").onclick=function(){backToBoard();};
 var pv=el.querySelector(".sc-prev2"); if(pv)pv.onclick=function(){stepScene(-1);};
 /* 道具声(物件)先响,34ms 后过渡层补上过片的片门声 —— 一二拍,不是两个叠在一起的哔。
    trFrom:下一幕的光圈从**刚才点的那件道具**上张开(幕→幕的共享元素)。 */
 el.querySelector(".sc-prop").onclick=function(ev){sfx(pm.kind);trFrom(ev&&ev.currentTarget);stepScene(1);};
 if(mode!=="browse"){
   var _prop=el.querySelector(".sc-prop"), _lab=_prop?_prop.querySelector(".lab"):null, _back=el.querySelector(".sc-back"), _pv=el.querySelector(".sc-prev2");
   if(_pv) _pv.style.display="none";
   if(mode==="scout"){
     if(_lab)_lab.innerHTML=t("backToCase")+' &#8594;';
     if(_prop)_prop.onclick=function(){ backToCaseBoard(); };
     /* 查证模式下这颗按钮回的是盘口板,不是红线板 —— 标签跟着改,别骗人 */
     if(_back){ _back.innerHTML='&#9664; '+t("backToCase"); _back.onclick=function(){ backToCaseBoard(); }; }
   } else if(mode==="reveal"){
     var _more=revealQ.remaining&&revealQ.remaining.length;
     if(_lab)_lab.innerHTML=(_more?t("goOn"):t("fileCase"))+' &#8594;';
     /* 原来这里是 sfx("tick") 紧接着 playReveal 里的 sfx("enter") —— 两声叠在一起,
        而且都早于画面。现在只留过渡层在过片帧上的那一下。 */
     if(_prop)_prop.onclick=function(ev){ var rem=revealQ.remaining, dn=revealQ.done; clearReveal();
       trFrom(ev&&ev.currentTarget); playReveal(rem,dn); };
     if(_back)_back.onclick=function(){ var dn=revealQ.done; clearReveal(); if(dn)dn(); };
   }
 }
 if(window.matchMedia&&!window.matchMedia("(pointer:coarse)").matches){
   el.onmousemove=function(ev){ var r=el.getBoundingClientRect();
     el.style.setProperty("--px",((ev.clientX-r.left)/r.width-0.5).toFixed(3));
     el.style.setProperty("--py",((ev.clientY-r.top)/r.height-0.5).toFixed(3)); };
 }
 requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add("in");});});
}
/* 取本案 evidence 里对应这一幕的那一条批注(caseId 缺席时全案兜底扫一遍 ——
   自由板上点进来的幕没有 route.caseId) */
function scoutEvidence(caseId,sceneId){
 var c=caseId?caseById(caseId):null, i, j;
 if(c){ for(i=0;i<(c.evidence||[]).length;i++) if(c.evidence[i].scene===sceneId) return c.evidence[i]; return null; }
 for(i=0;i<CASES.length;i++){ var ev=CASES[i].evidence||[];
  for(j=0;j<ev.length;j++) if(ev[j].scene===sceneId) return ev[j]; }
 return null;
}
function beatsInOrder(){ return SCENES.map(function(s){return s.id;}); }
function threadOrder(thId){ var th=THREADS.filter(function(x){return x.id===thId;})[0]; return th?th.beatIds.slice():[]; }
var lens={order:[],label:""};
function currentOrder(){ return lens.order.length? lens.order : beatsInOrder(); }
function playLens(order,label){ if(!order||!order.length)return; lens={order:order.slice(),label:label||""}; openScene(order[0]); }
function stepScene(d){
 var o=currentOrder(),i=o.indexOf(route.sceneId),n=i+d;
 if(n<0)return; if(n>=o.length){ backToBoard(); return; } openScene(o[n]);
}
/* T18:出幕回板是"把抽屉推回去"。声音挂在函数里而不是某个按钮上 ——
   .sc-back、翻过最后一幕、道具键回案,三条路都该是同一个动作(audit #25/#6/#7)。 */
function backToBoard(){ trSound("drawer"); stopAmbient(); clearReveal(); lens={order:[],label:""}; go({screen:"board", sceneId:null, sceneMode:null}); }
