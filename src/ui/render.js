/* === v4 路由状态机 + render(route) 分发 + 共享构件 ===
   取代 v3 的三套并行切换机制(showOnly / setView / backToBoard)与九个流程全局
   (boardMode / activeCase / sceneCtx / view / curBeat …)。

   route 形状(所有键可选,除 screen):
     screen    "title" | "track" | "hall" | "board" | "scene" | "casebook"
               | "ledger" | "ending" | "archive"
     seat      "clerk" | "inspector" | "seer"        —— Task 9/11 席位
     caseId    有值 = 案件板(旧 boardMode==="case");无值 = 自由板
     marketId  Task 9 盘口
     sceneId   当前幕 id(旧 curBeat)
     sceneMode "browse"  自由/透镜播放(旧 sceneCtx===null)
               "scout"   案件里查阅证物(旧 sceneCtx.mode==="evidence")
               "reveal"  结案真相回放(旧 sceneCtx.mode==="reveal")

   尚未落地的屏(track/hall/ledger/archive)只占位 id,分发器兜底回 title;
   ending 目前接旧的 renderFinalVerdict(),Task 11 会重做。 */

var ROUTE_SCREENS=["title","track","hall","board","scene","casebook","ledger","ending","archive"];
var route={screen:"title"};

/* 纯函数:把 patch 合并进 cur,返回新对象。patch 中值为 null 的键表示删除该键。
   不改动 cur —— 便于测试与将来做前进/后退栈。 */
function nextRoute(cur,patch){
 var out={},k;
 if(cur) for(k in cur){ if(Object.prototype.hasOwnProperty.call(cur,k)) out[k]=cur[k]; }
 if(patch) for(k in patch){
  if(!Object.prototype.hasOwnProperty.call(patch,k)) continue;
  if(patch[k]===null) delete out[k]; else out[k]=patch[k];
 }
 return out;
}
/* 唯一的导航入口:全站不再直接调 renderX(),一律 go({...})。 */
function go(patch){ route=nextRoute(route,patch); render(route); }

/* DOM 段落显隐:唯一入口(取代 showOnly / setView) */
var ROUTE_SECTIONS=["title","board","scene","casebook"];
function showSection(id){
 for(var i=0;i<ROUTE_SECTIONS.length;i++){
  var x=ROUTE_SECTIONS[i], e=document.getElementById(x);
  if(!e) continue;
  if(x===id) e.classList.remove("hidden");
  else { e.classList.add("hidden"); if(x==="scene") e.classList.remove("in"); }
 }
}
/* 分发器。overlay(dossier 弹窗/判决/预测)不是 screen,不走这里。 */
function render(r){
 r=r||route;
 switch(r.screen){
  case "board":    showSection("board");    renderBoard(r);        break;
  case "scene":    showSection("scene");    renderScene(r);        break;
  case "casebook": showSection("casebook"); renderCasebook(r);     break;
  case "ending":   showSection("casebook"); renderFinalVerdict(r); break;
  /* track / hall / ledger / archive:Task 9/11 落地前兜底回标题页 */
  case "title":
  default:         showSection("title");    renderTitle(r);        break;
 }
}

/* === 共享构件 === */

/* toolbar({map:true}) —— 静音 / 关系图谱 / 中英切换 这一簇,自由板与案件板共用。
   注:`lang==="zh"?' class="active"':''` 是按钮选中态(UI 状态),不是文案,故保留。 */
function toolbar(opts){
 opts=opts||{};
 return '<div style="display:flex;gap:8px;align-items:center">'
  +'<button class="mutebtn" aria-label="mute">'+(state.muted?"🔇":"🔊")+'</button>'
  +(opts.map?'<button class="mapbtn">'+t("relMap")+'</button>':'')
  +'<div class="lang"><button data-l="zh"'+(lang==="zh"?' class="active"':'')+'>中</button>'
  +'<button data-l="en"'+(lang==="en"?' class="active"':'')+'>EN</button></div></div>';
}
function wireToolbar(el){
 var m=el.querySelector(".mutebtn"); if(m) m.addEventListener("click",function(){ setMuted(!state.muted); });
 var mp=el.querySelector(".mapbtn"); if(mp) mp.addEventListener("click",openRelMap);
 el.querySelectorAll(".lang button").forEach(function(b){ b.addEventListener("click",function(){ setLang(b.dataset.l); }); });
}

/* pinEl(p,opts) —— 板上一枚图钉。opts:{cls, badge, onTap, keyboard} */
function pinEl(p,opts){
 opts=opts||{};
 var d=document.createElement("div");
 d.className="pin "+p.kind+(opts.cls?" "+opts.cls:"");
 d.dataset.pin=p.id;
 d.style.left=p.x+"%"; d.style.top=p.y+"%";
 d.style.transform="translate(-50%,-50%) rotate("+p.rot+"deg)";
 d.innerHTML='<span class="tack" style="background:'+p.tack+'"></span>'+(opts.badge||"")+pinInner(p);
 if(opts.onTap){
  d.addEventListener("click",opts.onTap);
  if(opts.keyboard){
   d.tabIndex=0; d.setAttribute("role","button");
   d.addEventListener("keydown",function(e){ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); opts.onTap(); } });
  }
 }
 return d;
}

/* paintStrings(lines,svg,w) —— 把 [{a,b,color,sw,cls}](a/b 为图钉 id)画成毛线。
   自由板的暗线与案件板的连线都收敛到这一条路径。 */
function paintStrings(lines,svg,w){
 if(!svg||!w) return;
 svg.setAttribute("viewBox","0 0 "+w.clientWidth+" "+w.clientHeight);
 svg.innerHTML=lines.map(function(Ln){
  var A=pinById(Ln.a),B=pinById(Ln.b); if(!A||!B) return "";
  return yarnPath(A.x/100*w.clientWidth, A.y/100*w.clientHeight,
                  B.x/100*w.clientWidth, B.y/100*w.clientHeight,
                  Ln.color, Ln.sw, Ln.cls);
 }).join("");
}

/* 语言切换:改语言 → 重绘当前 route。不再按可见段落分支。 */
function setLang(l){ lang=l; state.lang=l; save(); render(route); }
