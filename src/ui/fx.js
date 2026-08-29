/* === v4 Task 9a:动效框架 ===
   fx(el, name, ms) —— 给元素加一次性动画类 name,ms 后换成终态类 name+"-end"。
   prefers-reduced-motion: reduce 时一帧都不播,直接置终态类(styles.css 的
   `=== v4 market UI ===` 段里每个 keyframes 都配了对应的 reduced-motion 兜底)。

   动效清单(与 styles.css 一一对应):
     fx-chalk    赔率数字粉笔手写(左→右擦出 + 落笔轻抖)
     fx-coin     铜币落袋(弹跳 + 金光)
     fx-gong     封盘章砸下(复用 stampslam 曲线)
     fx-snip     红线剪断:两段分离 + 下坠
     fx-goldpin  金钉膨出 + 辉光
     fx-flip     盘口卡 rotateY 翻正/翻逆
     fx-page     账页翻页
     fx-leaves   茶叶旋落(命运签建仓专用,配 fxLeaves() 生成叶片层) */

/* 各动效默认时长(ms)。改这里必须同步改 styles.css 里的 animation-duration。 */
var FX_MS = {
  "fx-chalk": 560, "fx-coin": 720, "fx-gong": 660, "fx-snip": 920,
  "fx-goldpin": 900, "fx-flip": 720, "fx-page": 680, "fx-leaves": 2600
};

/* 每次实时读取而非模块加载期定值:预览页/系统设置可中途切换,且脚本在
   matchMedia 缺席的环境(node 冒烟)里也不会永久判错。 */
function fxReduced(){
  try { return !!(typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches); }
  catch(e){ return false; }
}

var _fxTimers = [];
function fx(el, name, ms){
  if (!el || !el.classList) return el;
  el.classList.remove(name); el.classList.remove(name + "-end");
  if (fxReduced()) { el.classList.add(name + "-end"); return el; }
  void el.offsetWidth;                       /* 强制回流:同一元素连播同一动效才能重新触发 */
  el.classList.add(name);
  var d = ms || FX_MS[name] || 600;
  var h = setTimeout(function(){
    el.classList.remove(name); el.classList.add(name + "-end");
    var i = _fxTimers.indexOf(h); if (i > -1) _fxTimers.splice(i, 1);
  }, d);
  _fxTimers.push(h);
  return el;
}

/* 挂在同一张定时器表上的延时器 —— 换屏时跟 fx 一起被 fxCancelAll 收掉。
   粉笔逐个写下来的错拍、结算节拍里的等待都走它,不走裸 setTimeout:
   裸的那种在切屏之后还会摸一次已经卸载的 DOM。 */
function fxLater(fn, ms){
  if (fxReduced()){ fn(); return null; }
  var h = setTimeout(function(){
    var i = _fxTimers.indexOf(h); if (i > -1) _fxTimers.splice(i, 1);
    fn();
  }, ms || 0);
  _fxTimers.push(h);
  return h;
}

/* 清掉某元素上的动效类(含终态),用于卡片复用前复位 */
function fxClear(el, name){
  if (!el || !el.classList) return el;
  el.classList.remove(name); el.classList.remove(name + "-end");
  return el;
}

/* 页面切走时把挂起的 fx 定时器一次性收掉,避免回调打到已卸载的 DOM 上 */
function fxCancelAll(){
  for (var i = 0; i < _fxTimers.length; i++) clearTimeout(_fxTimers[i]);
  _fxTimers.length = 0;
}

/* 茶叶旋落层:命运签建仓时挂到牌面上,2-3 片深色叶子旋转下坠后自毁。
   host 需要是 position:relative 的容器(命运签卡本身就是)。 */
function fxLeaves(host, n){
  if (!host || !host.appendChild) return null;
  var layer = document.createElement("span");
  layer.className = "fx-leaflayer"; layer.setAttribute("aria-hidden", "true");
  var count = Math.max(2, Math.min(4, n || 3)), i;
  for (i = 0; i < count; i++){
    var leaf = document.createElement("i");
    leaf.className = "fx-leaf";
    leaf.style.setProperty("--lx", (13 + i * 26 + Math.round(Math.random() * 11)) + "%");
    leaf.style.setProperty("--ld", (i * 0.34 + Math.random() * 0.16).toFixed(2) + "s");
    leaf.style.setProperty("--lr", ((Math.random() > 0.5 ? 1 : -1) * (300 + Math.round(Math.random() * 280))) + "deg");
    leaf.style.setProperty("--lt", (2.0 + Math.random() * 0.9).toFixed(2) + "s");
    leaf.style.setProperty("--lw", (15 + Math.round(Math.random() * 7)) + "px");
    leaf.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">'
      + '<path d="M12 2C7.2 6 4 11 4 15a8 8 0 0 0 16 0c0-4-3.2-9-8-13z"/>'
      + '<path class="rib" d="M12 3.4v17.2M12 9l4-3M12 13l-4-3"/></svg>';
    layer.appendChild(leaf);
  }
  host.appendChild(layer);
  fx(layer, "fx-leaves");
  /* reduced 下 fx() 已经立刻置终态类,没有 2.6s 的旋落可等 —— 之前仍套用满額 1400ms
     才收,是纯粹的延迟(review minor c)。改成短促的 200ms,只留够一帧收尾用。 */
  var life = fxReduced() ? 200 : (FX_MS["fx-leaves"] + 420);
  /* T18:落叶层也走统一的淡出(fadeOutAndRemove 排在 render.js,调用期一定在) */
  setTimeout(function(){
    if (typeof fadeOutAndRemove === 'function') fadeOutAndRemove(layer, 'fx-out', 260);
    else if (layer.parentNode) layer.parentNode.removeChild(layer);/*motion-ok:独立预览页没有过渡层时的兜底*/
  }, life);
  return layer;
}

/* 元素真正进入文档后再执行 fn(纯构造器返回的元素由调用方挂载,
   建仓音效/落叶必须等挂载完成才有意义)。最多等 ~10 帧,超时也执行一次。 */
function fxOnMount(el, fn){
  if (!el || typeof fn !== "function") return;
  var tries = 0;
  (function poll(){
    if (el.isConnected || tries++ >= 10) { fn(el); return; }
    setTimeout(poll, 16);
  })();
}
