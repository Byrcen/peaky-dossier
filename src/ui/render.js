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

   Task 9b 接线后:
     track   开局选轨(明盘/暗盘),全局一次
     hall    席位厅(账房可入,督察/看牌人 P2/P3)
     board   有 caseId = 开盘夜盘口板;无 caseId = 警方档案室(自由板,原样保留)
     ledger  账页(固定层浮在 board/hall 之上)
     ending  账房结局信(固定层浮在席位厅之上)
     casebook / archive 仍占位:旧推理案件流程已下线,没有 UI 入口通到它。 */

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
/* 席位级整页屏(选轨/席位厅)借 #casebook 当宿主 —— 旧案卷夹流程已下线,
   这个容器现在是"整页屏"的通用宿主。行内量补掉它自带的档案木纹底与内边距。 */
function screenHost(){
 var el=document.getElementById("casebook");
 if(!el) return null;
 el.innerHTML=""; el.style.padding="0"; el.style.background="var(--soot)";
 return el;
}
/* 旧案卷夹/终裁屏还原宿主样式(目前没有入口通到它们,留作兜底) */
function screenHostReset(){
 var el=document.getElementById("casebook");
 if(el){ el.style.padding=""; el.style.background=""; }
 return el;
}

/* 固定层(账页/结局信/落注浮层/封盘章/评语条)不属于任何 section,
   换屏时必须自己收干净,否则会跨屏残留。#dossier 是 shell 里的常驻容器,
   不能摘掉,只能藏起来并清空(卷宗弹窗/关系图谱/还债确认框都住在里面)。 */
var ROUTE_OVERLAYS=[".ledger-page",".ending-letter",".mkt-slip-ov",".mkt-gong",".mkt-remarks",".mkt-toast"];
function clearOverlays(){
 for(var i=0;i<ROUTE_OVERLAYS.length;i++){
  var ns=document.querySelectorAll(ROUTE_OVERLAYS[i]);
  for(var j=0;j<ns.length;j++){ if(ns[j].parentNode) ns[j].parentNode.removeChild(ns[j]); }
 }
 var d=document.getElementById("dossier");
 if(d && !d.classList.contains("hidden")){ d.classList.add("hidden"); d.onclick=null; d.innerHTML=""; }
}

/* 分发器。overlay(dossier 弹窗/判决/预测)不是 screen,不走这里。 */
function render(r){
 r=r||route;
 if(typeof cancelSettle==="function") cancelSettle();
 if(typeof cancelNotices==="function") cancelNotices();
 clearOverlays();
 if(typeof fxCancelAll==="function") fxCancelAll();
 switch(r.screen){
  case "track":    showSection("casebook"); renderTrack(r);        break;
  case "hall":     showSection("casebook"); renderHall(r);         break;
  case "board":    showSection("board");    renderBoard(r);        break;
  case "scene":    showSection("scene");    renderScene(r);        break;
  case "ledger":                            renderLedgerScreen(r); break;
  case "ending":   showSection("casebook"); renderEnding(r);       break;
  /* 旧推理流程的两屏:保留分发分支,但已无 UI 入口可达(见 Task 9b 报告) */
  case "casebook": showSection("casebook"); renderCasebook(r);     break;
  case "archive":  showSection("board");    renderBoard(nextRoute(r,{caseId:null})); break;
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

/* === 账房席接线层的共享件(Task 9b) ===
   注:新增的 UI 文案走这里的行内双语,不进 T 词表 —— src/data/* 不在本任务的改动
   范围内(Task 9a 的组件层出于同样原因用了 _ssT/_mkT)。收敛进 T 词表见报告遗留项。 */
function nT(zh,en){ return lang==="zh"?zh:en; }

/* 开盘夜运行时:入场费已扣标记 / 未结算的注 / 已结算结果。
   挂在 state.cases 下 —— 存档 v2 只给这棵子树开了 passthroughExtra,
   挂在 state.seats.clerk 上的自定义键会被白名单迁移丢掉(见 engine/save.js)。 */
function nightRuntime(){
 if(!state.cases||typeof state.cases!=="object") state.cases={solved:{},current:null,step:0,examined:{},connected:{}};
 var rt=state.cases.night;
 if(!rt||typeof rt!=="object"){ rt={fees:{},bets:{},settled:{}}; state.cases.night=rt; }
 if(!rt.fees||typeof rt.fees!=="object") rt.fees={};
 if(!rt.bets||typeof rt.bets!=="object") rt.bets={};
 if(!rt.settled||typeof rt.settled!=="object") rt.settled={};
 return rt;
}
function clerkSeat(){ return state.seats.clerk; }
/* 本案已查证条数 —— 赔率梯度与落注窗口都吃它。沿用 state.cases.examined
   这张过渡期的自由映射(全局 sceneId→1,各案 evidence 幕互不重叠)。 */
function examinedCount(c){
 var m=state.cases.examined||{};
 return ((c&&c.evidence)||[]).filter(function(e){ return !!m[e.scene]; }).length;
}

/* 命运签(长线仓)倍率:全游戏最高的一档,且不随本夜查证递减 ——
   它押的是跨季的远期,不是今晚的情报。 */
var FATE_ODDS=8;
function fateSlipsFor(caseId){
 return THREADS.filter(function(th){
  var w=th.stakeWindow;
  return !!(w&&th.wagerOptions&&(w.openCase===caseId||w.closeCase===caseId));
 });
}
/* 建仓案与平仓案之间的那几夜:整张牌不出,但仓位得看得见 —— 否则一笔押出去的钱
   要隔两三个案子才再露面,玩家会以为它丢了。返回 [{th,bet}]。 */
function fateHoldingsFor(caseId){
 var rt=nightRuntime(), i=caseIndex(caseId), out=[];
 THREADS.forEach(function(th){
  var w=th.stakeWindow; if(!w||!th.wagerOptions) return;
  if(!(i>caseIndex(w.openCase) && i<caseIndex(w.closeCase))) return;
  var bet=rt.bets[th.id];
  if(bet && !rt.settled[th.id]) out.push({th:th, bet:bet});
 });
 return out;
}
/* 换轨门禁用的"未结算盘口注"。轨会改变一案开哪些盘(暗盘多出陷阱盘)——
   已经押下、还没结算的盘口注一旦被 marketsFor 过滤掉就永远结不了账:本金扣了、盘没了。
   命运签不参与统计:它不吃 marketsFor 的过滤,倍率也是常量,换轨动不到它,
   而它的仓位一压就是两三个案子,拿它拦换轨等于把这个开关焊死。 */
function openMarketStakes(){
 var rt=nightRuntime(), isThread={}, out=[], id;
 THREADS.forEach(function(th){ if(th.wagerOptions) isThread[th.id]=1; });
 for(id in rt.bets){
  if(!Object.prototype.hasOwnProperty.call(rt.bets,id)) continue;
  if(isThread[id]||rt.settled[id]) continue;
  out.push(id);
 }
 return out;
}
/* 把一条命运签包成盘口形状,好让 placeBet/settleBet/applyResult 一视同仁地处理。
   kind 取 "thread":既不进 applyResult 的信誉加成,也不进 clerkEnding 的代价盘统计。 */
function fateMarket(th){
 return { id:th.id, kind:"thread", big:false, window:null, oddsBase:FATE_ODDS,
          promptZh:th.wagerZh, promptEn:th.wagerEn,
          options:th.wagerOptions||[], answer:th.wagerAnswer,
          settleZh:th.omenHitZh, settleEn:th.omenHitEn };
}
/* 盘口/命运签统一回查(结局信、账页高亮都要按 id 反查题面) */
function marketById(id){
 var i,j;
 for(i=0;i<CASES.length;i++){ var ms=CASES[i].markets||[];
  for(j=0;j<ms.length;j++) if(ms[j].id===id) return ms[j]; }
 for(i=0;i<THREADS.length;i++) if(THREADS[i].id===id&&THREADS[i].wagerOptions) return fateMarket(THREADS[i]);
 return null;
}
/* 家人评语:代价盘按 marketId 直查;命运签的评语在数据里挂 "w-"+线索 id。 */
function familyRemark(m,won){
 if(!m) return null;
 var id=m.wagerOptions? ("w-"+m.id) : m.id;
 for(var i=0;i<FAMILY_REMARKS.length;i++){
  if(FAMILY_REMARKS[i].marketId===id) return L(FAMILY_REMARKS[i], won?"right":"wrong");
 }
 return null;
}
