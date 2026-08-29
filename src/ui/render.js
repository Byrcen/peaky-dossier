/* === v4 路由状态机 + render(route) 分发 + 共享构件 ===
   取代 v3 的三套并行切换机制(showOnly / setView / backToBoard)与九个流程全局
   (boardMode / activeCase / sceneCtx / view / curBeat …)。

   route 形状(所有键可选,除 screen):
     screen    "title" | "track" | "hall" | "board" | "scene" | "ledger" | "ending"
     seat      "clerk" | "inspector" | "seer"        —— Task 9/11 席位
     caseId    有值 = 开盘夜盘口板;无值 = 自由板
     marketId  Task 9 盘口
     sceneId   当前幕 id(旧 curBeat)
     sceneMode "browse"  自由/透镜播放(旧 sceneCtx===null)
               "scout"   开盘夜里查证一幕(旧 sceneCtx.mode==="evidence")
               "reveal"  封盘后真相回放(旧 sceneCtx.mode==="reveal")

   Task 9b 接线后:
     track   开局选轨(明盘/暗盘),全局一次
     hall    席位厅(账房可入,督察/看牌人 P2/P3)
     board   有 caseId = 开盘夜盘口板;无 caseId = 警方档案室(自由板,原样保留)
     ledger  账页(固定层浮在 board/hall 之上)
     ending  账房结局信(固定层浮在席位厅之上)
   旧推理流程的 "casebook" / "archive" 两个 screen 已随该流程一并删除(清理波)。
   注意 ROUTE_SECTIONS 里的 "casebook" 是 **DOM 容器 id**,不是 screen —— 它现在
   是选轨/席位厅/结局信这几个整页屏的通用宿主(见 screenHost)。 */

var ROUTE_SCREENS=["title","track","hall","board","scene","ledger","ending"];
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

/* ============================================================================
   === T18 过渡层 ===
   在这之前 showSection() 只有一个动词:切 .hidden(display:none!important)。
   于是全站每一次换屏都是**硬切**:离场的屏在第 0 帧就没了,进场的屏从
   opacity:0 起跳,中间那 ~30ms 露出的是 body 的 #0c0a08 —— 玩家读到的不是
   溶解,是一次闪黑。这就是"太塑料"的结构性来源。

   这里把它改成两相:
     相一(离场,120–180ms) 旧屏拿到 .sec-out —— 被提成 position:fixed 的"鬼影"
       (脱离文档流,不影响新屏布局),在新屏之上演自己的退场;
     相二(进场)          新屏在同一帧就位并开始 .sec-in-*,在鬼影底下显影。
   两条曲线是**交叠**的:进场的 opacity 在 ~80ms 就到 1,鬼影这时还有 .85,
   所以从头到尾没有一帧是黑的 —— 旧屏是被"揭走"的,不是被删掉的。

   四种过渡各有材质,不同的缝用不同的标点(见 transitionKind):
     paper 纸页揭走     换屏通用(选轨/席位厅/盘口板/自由板/标题页)
     gate  胶片过片     入幕(#5 板→查证幕 / #17 幕→幕 / #24 卷宗→幕)
     burn  灼烧显影     #16 结算→揭晓幕(全局最重的一刀)
     night 灼烧+夜牌    #18 揭晓链→下一夜(全游戏最大的结构断点,配日期字卡)
   reduced-motion 下四种一律退回 "none":一帧不播、无黑场、内容立刻到位。
   ========================================================================= */
var ROUTE_SECTIONS=["title","board","scene","casebook"];
/* 每一档的时长(ms)。改这里必须同步改 styles.css §12 的 animation-duration ——
   test/motion.test.mjs 会把两边逐条比对。 */
var TR_MS={
 paper:{out:170,in:300},
 gate: {out:100,in:420},
 burn: {out:520,in:560},
 /* night.card 是"字卡写完之后再多停多久"。第一版给了 660,量出来字卡从 620ms
    起有整整 500ms 一动不动 —— 那正是 audit 骂封盘章的那个毛病(800ms 死气)。
    收到 420:字卡 ~300ms 起可读,~1.24s 整条走完,是一拍,不是一段空白。 */
 night:{out:460,card:420,in:420}
};
function trReduced(){ return (typeof fxReduced==="function") ? fxReduced() : false; }

/* 过渡自己的定时器:换屏时不能像 fxCancelAll 那样一 clear 了事 —— 挂起的回调里
   有"把鬼影收回 .hidden"这一步,丢掉它屏幕上就会永久钉着一层 fixed 残影。
   所以这里存的是**待办**而不是句柄:flush 时立刻把它们跑完。 */
var _trJobs=[];
function trLater(fn,ms){
 var job={fn:fn,h:null};
 job.h=setTimeout(function(){ _trDrop(job); fn(); }, ms);
 _trJobs.push(job); return job;
}
function _trDrop(job){ var i=_trJobs.indexOf(job); if(i>-1) _trJobs.splice(i,1); }
function trFlush(){
 var q=_trJobs.slice(); _trJobs.length=0;
 for(var i=0;i<q.length;i++){ clearTimeout(q[i].h); try{ q[i].fn(); }catch(e){} }
}

/* 过渡覆盖层(闸门黑/灼烧环/夜牌)都挂在 #app 下,带 .trx 记号,统一收。
   命名要 namespaced:命运签卡角落装饰的顶右标记也叫 .tr(见 market-ui.js 的
   .fate-orn.tr),若这里仍用裸 .tr,trClearLayers() 的 querySelectorAll(".tr")
   会把它一并当过渡层删掉 —— 每次离开带命运签的板都会早一帧摘掉那枚角饰
   (review 报的 collision,可复现)。.trx 与站内任何既有类名都不重名。 */
function trLayer(cls,html){
 var host=document.getElementById("app")||document.body;
 var e=document.createElement("div");
 e.className="trx "+cls; e.setAttribute("aria-hidden","true");
 if(html) e.innerHTML=html;
 host.appendChild(e); return e;
}
function trClearLayers(){
 var ns=document.querySelectorAll(".trx");
 for(var i=0;i<ns.length;i++) if(ns[i].parentNode) ns[i].parentNode.removeChild(ns[i]);/*motion-ok:过渡层自身,不是内容*/
}

/* 被点的那个东西的位置 —— 光圈/落注单从它长出来(共享元素的最便宜版本)。
   调用方在 go() 之前调一次 trFrom(el),过渡层用完即清。 */
var _trFrom=null;
function trFrom(el){
 _trFrom=null;
 try{
  var r=el&&el.getBoundingClientRect?el.getBoundingClientRect():null;
  if(r&&r.width) _trFrom={x:r.left+r.width/2, y:r.top+r.height/2, w:r.width, h:r.height};
 }catch(e){}
}
function trTakeFrom(){ var f=_trFrom; _trFrom=null; return f; }

/* 声音落在**画面开始的那一帧**,不落在 go() 那一帧(旧行为早 1–2 帧)。
   调用方在 go() 之前 trSound("drawer"),过渡层在提交帧上把它打出去。 */
var _trSfx=null;
function trSound(k){ _trSfx=k; }
function _trFireSound(fallback){
 var k=_trSfx||fallback; _trSfx=null;
 if(k && typeof sfx==="function") sfx(k);
}

/* 正在退场的鬼影。新的过渡进来时先把它就地收干净(不能留两层)。 */
var _trGhost=null;
function _trCommitGhost(){
 if(!_trGhost) return;
 var g=_trGhost; _trGhost=null;
 g.classList.add("hidden");
 g.classList.remove("sec-out","sec-out-paper","sec-out-gate","sec-out-burn");
 if(g.id==="scene") g.classList.remove("in");
}
/* 进场的屏「真正露脸」还要等多久。夜界那一档在烧完之后压了一层不透明底片 + 字卡,
   板子是在它底下渲染出来的 —— 板上那几个粉笔数字若按自己的节奏写,就全写在
   底片背面了,玩家一个都看不见。渲染函数读这个值,把自己的节拍整体后推。 */
var _trContentDelay=0;
function trContentDelay(){ return _trContentDelay||0; }
var SEC_IN_CLASSES=["sec-in-paper","sec-in-gate","sec-in-burn","sec-in-iris"];
function _trClearIn(e){
 for(var i=0;i<SEC_IN_CLASSES.length;i++) e.classList.remove(SEC_IN_CLASSES[i]);
 e.style.removeProperty("--tr-ox"); e.style.removeProperty("--tr-oy");
}

/* DOM 段落显隐:唯一入口(取代 showOnly / setView)。
   kind 缺省 "paper";同一段落原地重绘(账页浮层压在盘口板上那种)不播过渡。 */
function showSection(id,kind){
 var i,x,e,cur=null,inc=null;
 trFlush(); trClearLayers(); _trContentDelay=0;
 for(i=0;i<ROUTE_SECTIONS.length;i++){
  x=ROUTE_SECTIONS[i]; e=document.getElementById(x); if(!e) continue;
  if(x===id){ inc=e; continue; }
  if(!e.classList.contains("hidden") && e!==_trGhost) cur=e;
  else { e.classList.add("hidden"); if(x==="scene") e.classList.remove("in"); }
 }
 _trCommitGhost();
 if(!inc) return;
 _trClearIn(inc);
 var same=!inc.classList.contains("hidden");
 inc.classList.remove("hidden");
 if(trReduced()||!kind||kind==="none"){
  if(cur){ cur.classList.add("hidden"); if(cur.id==="scene") cur.classList.remove("in"); }
  _trFireSound(null); _trFrom=null;
  return;
 }
 /* 原地重绘(账页浮层压在盘口板上):段落没换,浮层自己有进出场,不该再闪一次。
    但**幕→幕**(audit #17)也是"同一个段落换内容":那一刀必须照样有过片,
    否则新画面会在第 0 帧硬盖在旧画面上 —— 那正是 audit 抓到的那一帧。
    所以 gate/burn/night 三档不吃这条捷径;它们各自负责把交接藏在自己的标点底下。 */
 if(same && !cur && kind!=="gate" && kind!=="burn" && kind!=="night"){
  _trFireSound(null); _trFrom=null;
  return;
 }
 if(kind==="burn"||kind==="night") _trBurn(cur,inc,kind);
 else if(kind==="gate")            _trGate(cur,inc);
 else                              _trPaper(cur,inc);
}

/* —— paper:旧的那张被揭走,新的那张已经在底下摊平了 —— */
function _trPaper(cur,inc){
 inc.classList.add("sec-in-paper");
 trLater(function(){ _trClearIn(inc); }, TR_MS.paper.in+40);
 _trFireSound(null);
 if(!cur) return;
 _trGhost=cur; cur.classList.add("sec-out","sec-out-paper");
 trLater(_trCommitGhost, TR_MS.paper.out);
}

/* —— gate:过片。2–3 帧的闸门黑 + 一道划痕 + 一帧亮度顶,接住 reelin 的 steps(3)。
   有 trFrom 时新屏从被点那个东西的位置开光圈(共享元素的最便宜版本)。 —— */
function _trGate(cur,inc){
 var from=trTakeFrom(), g=TR_MS.gate;
 if(cur){ _trGhost=cur; cur.classList.add("sec-out","sec-out-gate"); trLater(_trCommitGhost, g.out); }
 /* 幕→幕没有可离场的鬼影(同一个 #scene 直接换内容),换面就发生在**这一帧**。
    所以片门要在第 0 帧就已经合上(.hot),让换面整个发生在黑底下 —— 否则新画面
    先硬盖上去、片门才落,顺序正好是反的。 */
 var gate=trLayer("tr-gate"+(cur?"":" hot"),"<i></i><b></b>");
 trLater(function(){ if(gate.parentNode) gate.parentNode.removeChild(gate); }, 340);/*motion-ok:过渡层自身*/
 if(from){
  inc.style.setProperty("--tr-ox", Math.round(from.x)+"px");
  inc.style.setProperty("--tr-oy", Math.round(from.y)+"px");
  inc.classList.add("sec-in-iris");
 } else inc.classList.add("sec-in-gate");
 trLater(function(){ _trClearIn(inc); }, g.in+40);
 /* 闸门黑压到最深的那一帧才出声 —— 过片声与画面同帧 */
 trLater(function(){ _trFireSound("gate"); }, 34);
}

/* —— burn:灼烧显影。旧帧被 clip-path 的椭圆从暗角往里吃掉,火口(--noise-fine
   蒙版的余烬环)骑在边界上,新帧在它背后显影。night 档在烧完之后加一拍黑 +
   日期/案号字卡,再把下一夜的盘口板放出来。 —— */
function _trBurn(cur,inc,kind){
 var night=(kind==="night"), M=night?TR_MS.night:TR_MS.burn;
 _trFrom=null;
 var burn=trLayer("tr-burn"+(night?" night":""),"<b></b><u></u><i></i>");
 trLater(function(){ if(burn.parentNode) burn.parentNode.removeChild(burn); }, M.out+120);/*motion-ok:过渡层自身*/
 if(cur){ _trGhost=cur; cur.classList.add("sec-out","sec-out-burn"); trLater(_trCommitGhost, M.out); }
 _trFireSound(night?"night":"scorch");
 if(!night){
  inc.classList.add("sec-in-burn");
  trLater(function(){ _trClearIn(inc); }, M.in+60);
  return;
 }
 /* 夜界:烧完落一层不透明底片,字卡在上面写完这一夜的号码,再一起化开。 */
 _trContentDelay=M.out+M.card;                 /* 底片开始化开的那一刻,板子才算露脸 */
 var plate=trLayer("tr-plate", _trNightCardHtml());
 inc.classList.add("sec-in-burn");
 trLater(function(){
  plate.classList.add("out");
  trLater(function(){ if(plate.parentNode) plate.parentNode.removeChild(plate); }, 360);/*motion-ok:过渡层自身*/
  _trClearIn(inc);
 }, M.out+M.card);
}
/* 字卡文案:案号 + 年份 + 这是第几夜。数据缺席时整块不出(宁可少一层,不出空框)。 */
function _trNightCardHtml(){
 var c=(typeof caseById==="function")?caseById(route.caseId):null;
 if(!c) return "";
 var idx=(typeof caseIndex==="function")?caseIndex(c.id):-1;
 var ev=(c.evidence||[])[0], sc=(ev&&typeof sceneById==="function")?sceneById(ev.scene):null;
 var yr=sc?sc.year:"";
 return '<div class="tr-card">'
  +'<span class="tr-card-no">'+nT("开盘夜","NIGHT")+" "+(idx+1)+" / "+CASES.length+'</span>'
  +'<span class="tr-card-rule"></span>'
  +'<span class="tr-card-t">'+_mkEsc(L(c,"title"))+'</span>'
  +'<span class="tr-card-y">'+_mkEsc(c.no)+(yr?" · "+yr:"")+'</span></div>';
}

/* —— 共用的"淡出再摘除":全站禁止对可见节点裸 removeChild ——
   故意用裸 setTimeout 而不是 trLater:这条计时器只干"把自己摘掉"这一件事,没有
   被打断的风险,更不能被下一次 showSection 的 trFlush 提前跑掉 —— clearOverlays()
   就发生在 showSection() 前一行,用 trLater 的话每一次换屏都会把刚起头的退场掐掉,
   等于什么都没改。reduced-motion 是唯一的即时摘除例外(spec 明写)。 */
function fadeOutAndRemove(el,cls,ms,done){
 if(!el||!el.parentNode){ if(done)done(); return; }
 if(trReduced()){ el.parentNode.removeChild(el);/*motion-ok:reduced-motion 唯一例外*/ if(done)done(); return; }
 if(el._trGoing){ if(done)done(); return; }
 el._trGoing=1;
 el.style.pointerEvents="none";
 el.classList.add(cls||"fx-out");
 setTimeout(function(){
  if(el.parentNode) el.parentNode.removeChild(el);/*motion-ok:fadeOutAndRemove 的收尾*/
  if(done)done();
 }, ms||280);
}
/* 席位级整页屏(选轨/席位厅/结局信)借 #casebook 容器当宿主 —— 旧案卷夹流程已删除,
   这个容器现在是"整页屏"的通用宿主。行内量补掉它自带的档案木纹底与内边距。 */
function screenHost(){
 var el=document.getElementById("casebook");
 if(!el) return null;
 el.innerHTML=""; el.style.padding="0"; el.style.background="var(--soot)";
 return el;
}

/* 固定层(账页/结局信/落注浮层/封盘章/评语条)不属于任何 section,
   换屏时必须自己收干净,否则会跨屏残留。#dossier 是 shell 里的常驻容器,
   不能摘掉,只能藏起来并清空(卷宗弹窗/关系图谱/还债确认框都住在里面)。 */
/* 每一类固定层配一条**自己的**退场:账页/结局信按页面反着荡回去,落注单飘回牌上,
   封盘章化进锣声的尾巴里。全站不再有裸 removeChild(见 test/motion.test.mjs)。
   .mkt-remarks(家人评语)故意不在这张表里 —— 它是 position:fixed,挂在 body 上,
   换屏不该把玩家正在读的一句话拦腰砍掉;它靠自己的 5s 计时器淡出。 */
var ROUTE_OVERLAYS=[
 {sel:".ledger-page", cls:"lg-out", ms:400},
 {sel:".ending-letter",cls:"el-out", ms:400},
 {sel:".mkt-slip-ov", cls:"slip-out",ms:240},
 {sel:".mkt-gong",    cls:"gong-out",ms:480},
 {sel:".mkt-toast",   cls:"toast-out",ms:240}
];
function clearOverlays(){
 for(var i=0;i<ROUTE_OVERLAYS.length;i++){
  var o=ROUTE_OVERLAYS[i], ns=document.querySelectorAll(o.sel);
  for(var j=0;j<ns.length;j++) fadeOutAndRemove(ns[j], o.cls, o.ms);
 }
 var d=document.getElementById("dossier");
 if(d && !d.classList.contains("hidden")) closeDossier();
}

/* 上一条 route —— 过渡档次是从"从哪来 / 到哪去"推的,不是每个调用点各写一份。 */
var _trPrev=null;
function transitionKind(prev,next){
 if(!prev) return "none";                                   /* 首帧:没有可离场的屏 */
 /* 原地重绘(中英切换 / 落注确认后刷新板 / 跑腿)不是一次换屏 —— 它不该有标点。
    少了这道守卫,切一次语言会在幕上放一次过片闪光。 */
 if(prev.screen===next.screen && prev.caseId===next.caseId
    && prev.sceneId===next.sceneId && prev.sceneMode===next.sceneMode) return "none";
 if(next.screen==="scene"){
  /* 结算完 → 揭晓幕(#16):全局最重的一刀,给灼烧 */
  if(prev.screen==="board" && next.sceneMode==="reveal") return "burn";
  return "gate";                                            /* #5 / #17 / #24 一律过片 */
 }
 /* 揭晓链结束 → 下一夜盘口板(#18):夜界,灼烧 + 日期字卡 */
 if(next.screen==="board" && next.caseId && prev.screen==="scene"
    && prev.sceneMode==="reveal" && prev.caseId!==next.caseId) return "night";
 return "paper";
}

/* 分发器。overlay(dossier 弹窗/判决/预测)不是 screen,不走这里。 */
function render(r){
 r=r||route;
 if(typeof cancelSettle==="function") cancelSettle();
 if(typeof cancelNotices==="function") cancelNotices();
 clearOverlays();
 if(typeof fxCancelAll==="function") fxCancelAll();
 var k=transitionKind(_trPrev,r);
 _trPrev=nextRoute(r,null);
 switch(r.screen){
  case "track":    showSection("casebook",k); renderTrack(r);        break;
  case "hall":     showSection("casebook",k); renderHall(r);         break;
  case "board":    showSection("board",k);    renderBoard(r);        break;
  case "scene":    showSection("scene",k);    renderScene(r);        break;
  case "ledger":                              renderLedgerScreen(r,k); break;
  case "ending":   showSection("casebook",k); renderEnding(r);       break;
  case "title":
  default:         showSection("title",k);    renderTitle(r);        break;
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
/* T18 #27:红线是这个游戏的招牌物件,原来 `svg.innerHTML=…` 一句换掉 —— 它是**瞬移**的。
   现在按自己的路径抽出来/收回去(stroke-dashoffset,唯一动的属性,不触发布局):
   先把在场的线收回图钉(220ms),再换一批,逐条抽出来(每条错 26ms)。
   _paintTok 挡住连点:上一次收线还没收完就又点了一个暗线,直接改画新的。 */
var _paintTok=0;
function paintStrings(lines,svg,w){
 if(!svg||!w) return;
 var tok=++_paintTok;
 var draw=function(){
  if(tok!==_paintTok) return;
  svg.setAttribute("viewBox","0 0 "+w.clientWidth+" "+w.clientHeight);
  svg.classList.remove("pulling");
  svg.innerHTML=lines.map(function(Ln){
   var A=pinById(Ln.a),B=pinById(Ln.b); if(!A||!B) return "";
   return yarnPath(A.x/100*w.clientWidth, A.y/100*w.clientHeight,
                   B.x/100*w.clientWidth, B.y/100*w.clientHeight,
                   Ln.color, Ln.sw, Ln.cls);
  }).join("");
  yarnMeasure(svg);
  if(trReduced()||!lines.length) return;
  svg.classList.remove("drawing"); void svg.offsetWidth; svg.classList.add("drawing");
  setTimeout(function(){ svg.classList.remove("drawing"); }, 460+lines.length*26+60);
 };
 var had=svg.querySelector("path");
 if(!had||trReduced()){ draw(); return; }
 yarnMeasure(svg);
 svg.classList.remove("drawing"); svg.classList.add("pulling");
 setTimeout(draw, 220);
}
/* 每条 path 自己的长度写进 --yl:dasharray/dashoffset 都吃它。每条线三笔
   (阴影/主线/受光边)共用同一段路径,长度一样,所以逐个量就行,不用配对。 */
function yarnMeasure(svg){
 var ps=svg.querySelectorAll("path"), i, L;
 for(i=0;i<ps.length;i++){
  try{ L=Math.ceil(ps[i].getTotalLength()); }catch(e){ L=0; }
  ps[i].style.setProperty("--yl", L+"px");
  ps[i].style.setProperty("--yd", (Math.floor(i/3)*0.026).toFixed(3)+"s");
 }
}

/* 语言切换:改语言 → 重绘当前 route。不再按可见段落分支。 */
function setLang(l){ lang=l; state.lang=l; save(); render(route); }

/* === 账房席接线层的共享件(Task 9b) ===
   行内双语的 nT(zh,en) 已收敛进 src/data/i18n.js(原来这里、market-ui、ledger、
   seat-screens 各有一份逐字节相同的副本)。 */

/* 开盘夜运行时:入场费已扣标记 / 未结算的注 / 已结算结果。
   state.cases.night 是存档 v2 的**固定形状 schema 键**(见 engine/save.js 的
   freshState),迁移后形状有保证 —— 下面这几道守卫只兜底"玩家手改了 localStorage"
   这一种情形,不是迁移的补丁。 */
function nightRuntime(){
 if(!state.cases||typeof state.cases!=="object") state.cases={examined:{},night:{fees:{},bets:{},settled:{}}};
 var rt=state.cases.night;
 if(!rt||typeof rt!=="object"){ rt={fees:{},bets:{},settled:{}}; state.cases.night=rt; }
 if(!rt.fees||typeof rt.fees!=="object") rt.fees={};
 if(!rt.bets||typeof rt.bets!=="object") rt.bets={};
 if(!rt.settled||typeof rt.settled!=="object") rt.settled={};
 return rt;
}
function clerkSeat(){ return state.seats.clerk; }
/* 本案已查证条数 —— 赔率梯度与落注窗口都吃它。state.cases.examined 是一张全局
   自由映射(sceneId→1);它能替各案独立计数,靠的是「各案 evidence 幕互不重叠」——
   由 test/cases-data.test.mjs 的跨案重叠断言钉住,不是口头约定。 */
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
