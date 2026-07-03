# 视觉重塑「1920s 档案质感」实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 依据 [2026-07-03-peaky-dossier-visual-redesign-design.md](2026-07-03-peaky-dossier-visual-redesign-design.md),把 index.html 的视觉层升级为老照片档案风(铜版雕刻肖像 / 牛皮纸档案系统 / 场景电影化),玩法逻辑零改动。

**Architecture:** 一切改动都发生在唯一的 `index.html`(单文件零依赖不变)。三条改造线:①全局 SVG defs + JS 做旧/排线 helper(新);②肖像管线 `portraitSvg()` 替换 `fig()` 的三个调用点;③CSS 层(案卷夹/盖章/转场/场景动效)+ 场景 helper 函数注入图层类名。**玩法 JS(CASES/steps/state)一行不改。**

**Tech Stack:** vanilla JS (ES5 风格,与现有代码一致)、inline SVG、CSS animation。字体沿用已有 Google Fonts(Special Elite/Oswald/Playfair)。验证方式:preview 服务器(`.claude/launch.json` 的 `peaky`,npx serve 端口 4790)+ 截图/inspect + `__selftest()` 扩展断言(本项目无单测框架,浏览器验证即测试)。

**验证环境启动(每个任务通用,不再重复):**
1. `preview_start` name=`peaky` → 打开 `http://localhost:4790`
2. 改完 `index.html` 后 `preview_eval: window.location.reload()`
3. `preview_console_logs level=error` 必须为空(`__selftest` 失败会 console.assert)
4. 按任务各自的"验证"步骤截图/inspect

**通用规则:**
- 所有新 JS 写在 `/* === 视觉层(2026-07 重塑) === */` 注释块内,风格与现有代码一致(var、单引号拼接字符串)
- 所有新 CSS 追加在 `</style>` 前,以 `/* === 档案质感(2026-07) === */` 起头
- 每个任务一次 commit;commit 后视为该任务完成

---

### Task 1: 做旧资产库 — 全局 defs + 确定性伪随机 + 相纸做旧

**Files:**
- Modify: `index.html`(`<script>` 顶部数据区之前插入 JS;`</style>` 前插入 CSS;`boot()` 里加一行)

- [ ] **Step 1: 在 `"use strict";` 之后、`SVG_PROLOGUE` 之前插入全局资产 JS**

```js
/* === 视觉层(2026-07 重塑):做旧资产库 === */
function idRand(seed){ /* 确定性伪随机:同一 id 每次刷新产生同一序列 */
 var h=2166136261;
 for(var i=0;i<seed.length;i++){ h^=seed.charCodeAt(i); h=Math.imul(h,16777619); }
 return function(){ h^=h<<13; h^=h>>>17; h^=h<<5; return ((h>>>0)%1000)/1000; };
}
function injectGDefs(){ /* 文档级共享 SVG defs:所有 inline SVG 可用 url(#...) 引用 */
 if(document.getElementById('gdefs'))return;
 var d=document.createElement('div'); d.id='gdefs'; d.setAttribute('aria-hidden','true');
 d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
 d.innerHTML='<svg width="0" height="0"><defs>'
  +'<pattern id="halftone" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="0.55" fill="#3a2a18"/></pattern>'
  +'<radialGradient id="photofade" cx="0.5" cy="0.42" r="0.75"><stop offset="0.5" stop-color="#b08c46" stop-opacity="0"/><stop offset="0.86" stop-color="#9a7838" stop-opacity="0.28"/><stop offset="1" stop-color="#6e5426" stop-opacity="0.55"/></radialGradient>'
  +'<linearGradient id="photosheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e8c8" stop-opacity="0.22"/><stop offset="0.3" stop-color="#f4e8c8" stop-opacity="0"/></linearGradient>'
  +'</defs></svg>';
 document.body.appendChild(d);
}
function agedPhoto(id){ /* 86x84 相纸做旧覆盖层:泛黄+网点+划痕+污渍+磨角,参数由 id 派生 */
 var r=idRand(id), s='';
 s+='<rect width="86" height="84" fill="url(#halftone)" opacity="0.13"/>';
 s+='<rect width="86" height="84" fill="url(#photofade)"/>';
 s+='<rect width="86" height="84" fill="url(#photosheen)"/>';
 var n=1+Math.floor(r()*2);
 for(var i=0;i<n;i++){ var x=8+r()*70, dx=(r()-0.5)*12, ln=16+r()*44, y0=r()*26;
  s+='<line x1="'+x.toFixed(1)+'" y1="'+y0.toFixed(1)+'" x2="'+(x+dx).toFixed(1)+'" y2="'+(y0+ln).toFixed(1)+'" stroke="#f4ecd8" stroke-width="0.7" opacity="'+(0.22+r()*0.3).toFixed(2)+'"/>'; }
 for(var i=0;i<3;i++){ s+='<circle cx="'+(r()*86).toFixed(1)+'" cy="'+(r()*84).toFixed(1)+'" r="'+(0.6+r()*1.3).toFixed(1)+'" fill="#5a4426" opacity="'+(0.1+r()*0.16).toFixed(2)+'"/>'; }
 if(r()>0.38){ var cw=(5+r()*7).toFixed(1); s+='<path d="M0 '+cw+' L'+cw+' 0 L0 0 Z" fill="#cdbb92" opacity="0.85"/>'; }
 if(r()>0.55){ var cw2=(4+r()*6).toFixed(1); s+='<path d="M86 '+(84-cw2)+' L'+(86-cw2)+' 84 L86 84 Z" fill="#cdbb92" opacity="0.8"/>'; }
 return s;
}
```

- [ ] **Step 2: `boot()` 里、`renderTitle()` 之前调用 `injectGDefs()`**

```js
function boot(){ load(); injectGDefs(); console.assert(__selftest()==="PASS","selftest"); renderTitle(); }
```

- [ ] **Step 3: 给 `__selftest()` 尾部(`return` 前)加断言**

在 `__selftest` 中已有断言之后追加:

```js
  ok(typeof idRand==="function"&&idRand("x")()===idRand("x")(),"idRand 确定性");
  ok(agedPhoto("tommy").indexOf("halftone")>-1,"agedPhoto 引用共享 defs");
```

注意 `idRand("x")()===idRand("x")()` 验证的是"两个同种子生成器的首值相等"。

- [ ] **Step 4: 临时接线验证做旧层**——把 `pinInner` 的 photo 分支改为(此时还没有新肖像,先叠在旧剪影上):

```js
 if(p.kind==="photo"){var c=charById(p.ref);
  return '<div class="frame"><svg viewBox="0 0 86 84"><rect width="86" height="84" fill="#d8c69c"/>'+fig(c.portrait)+agedPhoto(c.id)+'</svg><div class="cap">'+(lang==="zh"?c.nameZh:c.nameEn)+'</div></div>';}
```

- [ ] **Step 5: 浏览器验证**

Reload → 进「自由浏览」。预期:console 无错;截图中每张照片有泛黄暗角、可见细划痕,且各张划痕位置不同;反复刷新划痕位置不变。

- [ ] **Step 6: Commit**

```bash
git add index.html && git commit -m "feat(v1): aging asset library — shared SVG defs + deterministic per-id photo wear"
```

---

### Task 2: 肖像管线 — portraitSvg() 注册表 + 三个调用点接线

**Files:**
- Modify: `index.html`(`fig()` 附近加 JS;改 `pinInner`、`openCharFile`;扩展 `__selftest`)

- [ ] **Step 1: 在 `fig()` 函数之后加注册表与入口**

```js
/* 肖像管线:PORTRAITS[cid] 有手绘肖像则用之,否则回退变体引擎(Task 6 前 = 旧剪影) */
var PORTRAITS={};
function variantPortrait(c){ return fig(c.portrait); } /* Task 6 会重写此函数 */
function portraitSvg(cid){
 var c=charById(cid)||{id:cid,portrait:""};
 var inner=PORTRAITS[cid]? PORTRAITS[cid]() : variantPortrait(c);
 return '<rect width="86" height="84" fill="#d8c69c"/>'+inner+agedPhoto(cid);
}
```

- [ ] **Step 2: 三个调用点统一走 portraitSvg**

`pinInner` photo 分支(覆盖 Task 1 Step 4 的临时版):

```js
 if(p.kind==="photo"){var c=charById(p.ref);
  return '<div class="frame"><svg viewBox="0 0 86 84">'+portraitSvg(c.id)+'</svg><div class="cap">'+(lang==="zh"?c.nameZh:c.nameEn)+'</div></div>';}
```

`openCharFile` 的 `.cf-pic`:

```js
 d.innerHTML='<div class="cf"><div class="cf-top"><div class="cf-pic"><svg viewBox="0 0 86 84">'+portraitSvg(cid)+'</svg></div>'
```

(第三处即 `paintCasePins`,它经由 `pinInner`,无需单改。全文搜索 `fig(` 确认仅剩 `variantPortrait` 内一处调用。)

- [ ] **Step 3: `__selftest` 追加**

```js
  ok(portraitSvg("tommy").indexOf("<rect")===0&&portraitSvg("nobody").length>0,"portraitSvg 有底色且未知 id 不炸");
```

- [ ] **Step 4: 浏览器验证** — Reload,自由浏览板、点开任一人物卡、进案子(开始查案→案 1):三处照片均正常显示旧剪影+做旧层,console 无错。

- [ ] **Step 5: Commit**

```bash
git add index.html && git commit -m "feat(v1): portrait pipeline — PORTRAITS registry + portraitSvg wired into pins/char-file"
```

---

### Task 3: 铜版排线引擎

**Files:**
- Modify: `index.html`(`portraitSvg` 之后追加)

- [ ] **Step 1: 加排线与阴影 helper**

```js
/* 铜版排线:在 86x84 画布上生成整幅平行线,再用 clipPath 裁进指定形状 */
function hatch(ang,gap,col,sw,op){
 var L=130,n=Math.ceil(L/gap),s='';
 for(var i=-n;i<=n;i++){ var off=i*gap; s+='<line x1="-65" y1="'+off+'" x2="65" y2="'+off+'"/>'; }
 return '<g transform="translate(43,42) rotate('+ang+')" stroke="'+col+'" stroke-width="'+(sw||0.55)+'" opacity="'+(op||0.5)+'" stroke-linecap="round">'+s+'</g>';
}
var _clipSeq=0;
function shade(pathD,ang,gap,col,sw,op){ /* pathD 内的区域打排线 */
 var uid='hcl'+(_clipSeq++);
 return '<clipPath id="'+uid+'"><path d="'+pathD+'"/></clipPath><g clip-path="url(#'+uid+')">'+hatch(ang,gap,col,sw,op)+'</g>';
}
function xshade(pathD,ang,gap,col,sw,op){ /* 交叉排线 = 更深的阴影 */
 return shade(pathD,ang,gap,col,sw,op)+shade(pathD,ang+70,gap*1.3,col,sw,(op||0.5)*0.7);
}
```

说明:`_clipSeq` 全局自增保证 clipPath id 文档内不重复(同一肖像在板/案卷同屏多次渲染也各有 id)。

- [ ] **Step 2: `__selftest` 追加**

```js
  var _h1=shade("M0 0H86V84H0Z",30,3,"#000"),_h2=shade("M0 0H86V84H0Z",30,3,"#000");
  ok(_h1.indexOf("clipPath")>-1&&_h1.match(/id="hcl\d+"/)[0]!==_h2.match(/id="hcl\d+"/)[0],"shade clip id 唯一");
```

- [ ] **Step 3: 浏览器快速目检** — 在 preview console 里执行
`document.querySelector('.photo svg').insertAdjacentHTML('beforeend', shade('M10 10 H76 V74 H10 Z',35,2.6,'#3a2a18',0.55,0.6))`
预期:第一张照片上出现一块均匀斜排线。确认后 reload 清掉。

- [ ] **Step 4: Commit**

```bash
git add index.html && git commit -m "feat(v1): engraving hatch engine — hatch/shade/xshade with unique clip ids"
```

---

### Task 4: 打样肖像 ×3(tommy / polly / alfie)【★用户验收门】

**Files:**
- Modify: `index.html`(`PORTRAITS` 定义之后)

肖像画布约定(所有肖像统一):viewBox `0 0 86 84`;胸像构图——肩线约 y=66,下巴约 y=52,头顶(含帽)约 y=8;背景已由 portraitSvg 铺 `#d8c69c`;主色墨 `#2b2015`,肤色排线 `#8a6a42`,用 shade/xshade 做面部侧影和衣料。**每张肖像 = 底形(实色块) + 排线(明暗) + 特征细节(设计文档 §3.3 特征表)。**

- [ ] **Step 1: 写 tommy(参考实现,其余肖像照此结构)**

```js
PORTRAITS.tommy=function(){
 var INK='#2b2015',SKIN='#c9a878';
 return ''
  /* 大衣双肩+高领 */
  +'<path d="M12 84 L15 64 Q24 54 34 52 L52 52 Q62 54 71 64 L74 84 Z" fill="#241c12"/>'
  +'<path d="M34 52 L43 64 L52 52 L48 50 L38 50 Z" fill="#15100a"/>'
  +shade("M12 84 L15 64 Q24 54 34 52 L52 52 Q62 54 71 64 L74 84 Z",18,2.2,"#0d0a06",0.6,0.5)
  /* 颈 */
  +'<rect x="38" y="44" width="10" height="10" fill="'+SKIN+'"/>'
  +shade("M38 44 H48 V54 H38 Z",100,1.8,"#7a5a34",0.5,0.55)
  /* 脸:窄长,高颧 */
  +'<path d="M32 20 Q30 34 33 42 Q36 50 43 50 Q50 50 53 42 Q56 34 54 20 Z" fill="'+SKIN+'"/>'
  /* 左侧面颊+眼窝排线(铜版明暗) */
  +xshade("M32 20 Q30 34 33 42 Q36 48 41 49 L40 20 Z",75,1.7,"#6e4e2c",0.5,0.5)
  +shade("M45 34 Q50 33 53 35 L53 40 Q49 42 45 40 Z",20,1.4,"#6e4e2c",0.45,0.5)
  /* 锐利眼:平直上睑 */
  +'<path d="M35 31 L41 30.4 L41 32.4 L35 32.6 Z" fill="'+INK+'"/><path d="M46 30.4 L52 31 L52 32.6 L46 32.4 Z" fill="'+INK+'"/>'
  +'<circle cx="38.5" cy="31.6" r="1.1" fill="#120c06"/><circle cx="48.6" cy="31.6" r="1.1" fill="#120c06"/>'
  +'<path d="M34.5 28.6 L41.5 27.8 L41.5 29 L34.5 29.6 Z" fill="#3a2a16"/><path d="M45.5 27.8 L52.5 28.6 L52.5 29.6 L45.5 29 Z" fill="#3a2a16"/>'
  /* 鼻+薄唇+颧影 */
  +'<path d="M43 32 L42 40.5 L45 40.5 Z" fill="none" stroke="#6e4e2c" stroke-width="0.8"/>'
  +'<path d="M39.5 44.5 L47.5 44.5 L47 46 L40 46 Z" fill="#7a4e34"/>'
  /* 叼烟 */
  +'<rect x="47" y="44.6" width="12" height="1.6" fill="#e8dcc2"/><rect x="58" y="44.4" width="2" height="2" fill="#d2702f"/>'
  /* 平顶帽:低压,帽檐斜切出刘海阴影 */
  +'<path d="M28 22 L30 12 Q43 7 56 12 L58 22 Z" fill="'+INK+'"/>'
  +'<path d="M25 22 L61 22 L63 25 L23 25 Z" fill="#1a130c"/>'
  +shade("M28 22 L30 12 Q43 7 56 12 L58 22 Z",8,1.8,"#0d0a06",0.5,0.65)
  /* 刘海:从帽檐斜压左额 */
  +'<path d="M33 25 L44 25 L37 31 L33 28 Z" fill="#241a0e"/>';
};
```

- [ ] **Step 2: 写 polly**(同结构,按特征表:盘发、垂坠耳环、高领+胸针、挑眉侧视。构图:头部微侧 8°,盘发轮廓高于帽线,耳环用两粒椭圆+高光,衣领 V 形深色+中央胸针圆形浮雕,眉一高一低。)代码结构与 tommy 完全一致:底形 path → shade/xshade 明暗 → 特征细节。

- [ ] **Step 3: 写 alfie**(特征表:宽檐圆帽、落腮大胡、眯眼。构图:帽檐全宽 x∈[20,66],胡子占下半脸 y∈[38,58] 的大块 path,胡子上用密排线 gap≈1.4 做毛发质感,眼画成两条窄缝+下弯眉。)

- [ ] **Step 4: 浏览器验证** — Reload → 自由浏览。预期:tommy/polly/alfie 三张与其余剪影照片肉眼立判;三张相互不可混淆;`preview_resize` mobile(375×812)下 48px 缩小后特征仍可辨(帽形/胡子/盘发轮廓层面)。截图给用户。

- [ ] **Step 5:【打样门】暂停,把三张打样截图交用户验收。** 用户提出的风格修改在此任务内迭代;**未获认可不进入 Task 5**。

- [ ] **Step 6: Commit**

```bash
git add index.html && git commit -m "art(v1): engraved portrait proofs — tommy/polly/alfie (style gate approved)"
```

---

### Task 5: 批量 15 张 Tier A 肖像

**Files:**
- Modify: `index.html`(`PORTRAITS.alfie` 之后)

- [ ] **Step 1-15: 按打样定稿的风格逐张实现**,顺序与特征(设计文档 §3.3 特征表为准绳,每张完成即 reload 目检一次):

| # | id | 抓手(构图要点) |
|---|---|---|
| 1 | grace | 齐颈浅色卷发(#b89858 排线打亮)、柔和圆眼、珍珠耳饰 |
| 2 | arthur | 浓八字胡 path 盖住上唇、下颌加宽 3px、帽檐上推露前额、眼下 xshade 眼袋 |
| 3 | campbell | 圆顶礼帽(半圆顶)、络腮胡连鬓(两颊大块密排线)、粗眉压眼 |
| 4 | john | 平顶帽、嘴角斜叼牙签(细白 rect 旋转 -12°)、方下巴 |
| 5 | ada | 波波头齐耳弧+钟形帽扣到眉上、圆脸 |
| 6 | michael | 无帽!背头(顶部亮排线)、高领西装白领口、直视冷眼 |
| 7 | luca | 黑礼帽、上唇细髭一条、叼火柴(尖端红点)、长脸颧骨 xshade |
| 8 | mosley | 背头、方块小髭、白领结 V、下巴上抬 5°(脸整体 rotate) |
| 9 | aberama | 宽檐帽微卷边、颈巾结、单耳环、满脸风霜(全脸低密度 xshade) |
| 10 | billygrade | 无帽微秃(头顶亮、两鬓深)、圆脸、鼻头加红调 #9a4e34、歪领带 |
| 11 | swing | 女性、贝雷帽斜扣、短发齐耳、直线薄唇冷面 |
| 12 | ruby | 儿童比例(头大脸圆、肩窄 x∈[26,60])、齐刘海+双辫垂肩 |
| 13 | vicente | 白发(#d8ccb0)后梳、垂眉、旧式蝶形领结 |
| 14 | finn | 少年:脸窄、帽大一号盖到眼上沿、领口松 |
| 15 | holford | 圆框眼镜(两个 circle stroke)、灰发侧分、医生立领白 |

- [ ] **Step 16: `__selftest` 追加**

```js
  var TIER_A=["tommy","grace","arthur","polly","john","ada","michael","campbell","alfie","luca","mosley","aberama","billygrade","swing","ruby","vicente","finn","holford"];
  TIER_A.forEach(function(id){ ok(typeof PORTRAITS[id]==="function","缺手绘肖像:"+id); });
```

- [ ] **Step 17: 浏览器验证** — 自由浏览板全景截图:18 张肖像一屏可辨、无串脸;进案 5(内鬼是谁)确认案内 suspects 高亮下肖像正常;mobile 尺寸复查。

- [ ] **Step 18: Commit**

```bash
git add index.html && git commit -m "art(v1): full Tier A portrait set — 18 engraved likenesses on the board"
```

---

### Task 6: Tier B 变体引擎(21 名配角)+ 删除旧 fig()

**Files:**
- Modify: `index.html`(重写 `variantPortrait`;删除 `fig()`)

- [ ] **Step 1: 重写 `variantPortrait(c)`** —— 由 `idRand(c.id)` 派生脸型/发型/胡型,由 `c.portrait` 决定帽型与性别系,复用 shade:

```js
function variantPortrait(c){
 var r=idRand(c.id||"x"),INK='#2b2015',SKIN='#c9a878';
 var faceW=20+Math.floor(r()*3)*3;                 /* 脸宽 20/23/26 */
 var jaw=r()>0.5? 'Q43 52 ':'L43 51 L';            /* 圆颌/方颌 */
 var fx=43-faceW/2;
 var s='<path d="M12 84 L16 64 Q26 54 34 52 L52 52 Q60 54 70 64 L74 84 Z" fill="#241c12"/>'
  +shade("M12 84 L16 64 Q26 54 34 52 L52 52 Q60 54 70 64 L74 84 Z",14+r()*20,2.2,"#0d0a06",0.55,0.45)
  +'<rect x="38" y="44" width="10" height="10" fill="'+SKIN+'"/>'
  +'<path d="M'+fx+' 20 Q'+(fx-2)+' 34 '+(fx+1)+' 42 Q'+(fx+3)+' 50 '+jaw+(fx+faceW-3)+' 42 Q'+(fx+faceW+2)+' 34 '+(fx+faceW)+' 20 Z" fill="'+SKIN+'"/>'
  +xshade('M'+fx+' 20 Q'+(fx-2)+' 34 '+(fx+1)+' 42 L'+(fx+8)+' 48 L'+(fx+7)+' 20 Z',70+r()*20,1.8,"#6e4e2c",0.5,0.45)
  +'<circle cx="'+(38.5-((26-faceW)/4))+'" cy="31.6" r="1.1" fill="#120c06"/><circle cx="'+(48.6+((26-faceW)/4))+'" cy="31.6" r="1.1" fill="#120c06"/>'
  +'<path d="M43 32 L42 40 L45 40 Z" fill="none" stroke="#6e4e2c" stroke-width="0.8"/>'
  +'<path d="M40 45 L47 45 L46.5 46.4 L40.5 46.4 Z" fill="#7a4e34"/>';
 if(c.portrait!=="woman"&&c.portrait!=="child"&&r()>0.45){ /* 胡型三选一 */
  var m=r(); if(m<0.33) s+='<path d="M38 42.5 Q43 41 48 42.5 L48 44.5 Q43 43.5 38 44.5 Z" fill="'+INK+'"/>';
  else if(m<0.66) s+='<path d="M36 44 Q43 40 50 44 L50 47 L36 47 Z" fill="'+INK+'"/>';
  else s+='<path d="M33 40 Q43 56 53 40 L53 56 Q43 62 33 56 Z" fill="'+INK+'"/>'+shade("M33 40 Q43 56 53 40 L53 56 Q43 62 33 56 Z",85,1.4,"#120c06",0.4,0.5);
 }
 if(c.portrait==="woman"){ /* 发+钟形帽或盘发 */
  s+= r()>0.5? '<path d="M28 30 Q26 12 43 10 Q60 12 58 30 L54 22 Q43 16 32 22 Z" fill="#2c2018"/><path d="M28 30 L32 22 L32 40 L28 38 Z" fill="#2c2018"/><path d="M58 30 L54 22 L54 40 L58 38 Z" fill="#2c2018"/>'
   : '<path d="M30 22 Q30 8 43 8 Q56 8 56 22 L56 26 L30 26 Z" fill="#2c2018"/><circle cx="43" cy="10" r="4" fill="#2c2018"/>';
 } else if(c.portrait==="child"){
  s+='<path d="M30 24 Q30 12 43 12 Q56 12 56 24 L56 27 L30 27 Z" fill="#3a2a1a"/>';
 } else if(c.portrait==="police"){
  s+='<rect x="31" y="8" width="24" height="15" fill="#15181e"/><rect x="29" y="21" width="28" height="3" fill="#0f1217"/><rect x="41" y="4" width="4" height="5" fill="#15181e"/>';
 } else if(c.portrait==="fedora"){
  s+='<path d="M30 20 L32 9 Q43 5 54 9 L56 20 Z" fill="'+INK+'"/><rect x="22" y="19" width="42" height="4" rx="2" fill="#19140f"/>';
 } else { /* cap / flatcap */
  s+='<path d="M28 22 L30 12 Q43 7 56 12 L58 22 Z" fill="'+INK+'"/><path d="M25 22 L61 22 L63 25 L23 25 Z" fill="#1a130c"/>';
 }
 return s;
}
```

- [ ] **Step 2: 删除 `fig()` 函数整体**(它已无调用方;全文搜索 `fig(` 确认 0 处)。

- [ ] **Step 3: `__selftest` 追加**

```js
  ok(variantPortrait(charById("lizzie"))!==variantPortrait(charById("gina")),"Tier B 变体应人人不同");
```

- [ ] **Step 4: 浏览器验证** — 打开「关系图谱」弹窗与几张卷宗卡(lizzie/gina/hughes/kimber 等 Tier B 人物的 char-file):各配角照片风格与 Tier A 一致、彼此有别;console 无错。

- [ ] **Step 5: Commit**

```bash
git add index.html && git commit -m "feat(v1): Tier B variant portrait engine for 21 supporting cast; retire fig()"
```

---

### Task 7: 案卷夹重做 — 木纹桌面 + 牛皮纸档案袋

**Files:**
- Modify: `index.html`(`renderCasebook` HTML;`#casebook`/`.ccard` 系列 CSS)

- [ ] **Step 1: 替换 `renderCasebook` 的 cards 生成**(数据/事件逻辑不动,只换 DOM 结构):

```js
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
```

- [ ] **Step 2: 追加 CSS**(`/* === 档案质感(2026-07) === */` 块;`.ccard` 旧规则保留兜底,新 `.fo` 覆盖):

```css
#casebook{background:
 radial-gradient(ellipse 90% 70% at 50% 8%, rgba(224,166,78,.13), transparent 60%),
 repeating-linear-gradient(93deg,#241a10 0 90px,#281d12 90px 180px,#221810 180px 270px),
 linear-gradient(#1c1409,#150f07)}
#casebook::after{content:"";position:fixed;inset:0;pointer-events:none;opacity:.06;mix-blend-mode:overlay;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='w'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.28' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23w)'/%3E%3C/svg%3E")}
.ccard.fo{position:relative;min-height:120px;background:linear-gradient(168deg,#c8ae7e,#b89a68 70%,#a8895a);border:1px solid #8a7048;border-radius:3px 8px 3px 3px;
 box-shadow:0 1px 0 #d8c294 inset,0 6px 14px rgba(0,0,0,.55);padding:26px 14px 12px;overflow:hidden;transition:transform .18s,box-shadow .18s}
.ccard.fo::before{content:"";position:absolute;inset:0;opacity:.1;mix-blend-mode:multiply;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E")}
.ccard.fo:not(.locked):hover{transform:translateY(-4px) rotate(-.4deg);box-shadow:0 1px 0 #d8c294 inset,0 12px 22px rgba(0,0,0,.6)}
.fo-tab{position:absolute;top:0;left:12px;background:#b89a68;border:1px solid #8a7048;border-bottom:none;border-radius:4px 4px 0 0;
 padding:2px 12px;font-family:var(--type);font-size:12px;color:#4a3418;transform:translateY(-72%);box-shadow:0 -2px 4px rgba(0,0,0,.2)}
.cb-grid{padding-top:14px;row-gap:26px}
.fo-ttl{display:block;font-family:var(--disp);font-weight:700;font-size:17px;color:#33240f;text-align:left;line-height:1.25}
.fo-hint{position:absolute;bottom:10px;left:14px;font-family:var(--type);font-size:11px;color:#7c5a2c;letter-spacing:.08em}
.fo-open{position:absolute;bottom:0;left:0;right:0;height:7px;background:linear-gradient(#efe2bd,#d8c294);border-top:1px solid #8a7048}
.fo-rope{position:absolute;inset:0;background:
 repeating-linear-gradient(115deg,transparent 0 46px,rgba(58,40,20,.5) 46px 50px),
 repeating-linear-gradient(65deg,transparent 0 46px,rgba(58,40,20,.5) 46px 50px)}
.fo-seal{position:absolute;top:38%;left:50%;transform:translate(-50%,-50%) rotate(-9deg);font-family:var(--stencil);font-size:15px;letter-spacing:.2em;
 color:#7c1f17;border:2.5px solid #7c1f17;padding:2px 10px;opacity:.8;mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0.28'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E");-webkit-mask-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='40'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.4' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.9 0.28'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")}
.ccard.locked{opacity:.75;filter:saturate(.6) brightness(.75)}
.fo-stamp{position:absolute;top:34%;left:50%;transform:translate(-50%,-50%) rotate(-8deg);font-family:var(--stencil);font-size:14px;letter-spacing:.14em;
 color:#8a2318;border:2.5px solid #8a2318;padding:1px 8px;opacity:.85}
.fo-stars{position:absolute;bottom:8px;right:12px;font-size:13px;color:#8a5a1c;letter-spacing:.1em}
.fo-stars i{font-style:normal;font-family:var(--type);font-size:10px;color:#7c1f17;margin-left:6px}
.ccard.fo.current{border-color:var(--brass);box-shadow:0 1px 0 #d8c294 inset,0 0 0 2px rgba(202,146,47,.5),0 8px 18px rgba(0,0,0,.6)}
@media (max-width:640px){.ccard.fo{min-height:96px;padding:20px 10px 10px}.fo-ttl{font-size:14px}}
```

- [ ] **Step 3: `.cb-head h2` 与说明行同步换纸质语言**(标题旁加打字机风副题即可,结构不动)。

- [ ] **Step 4: 浏览器验证** — 开始查案:桌面有木纹与灯光;案 1 是掀盖档案袋、案 2-7 缠绳+SEALED 噪点章;用 localStorage 里造一个 solved(preview console: `state.cases.solved["c1-mole"]={rating:2,wrong:1,hints:0};save();renderCasebook()`)确认 CASE CLOSED 章+★★☆+✕1 印在袋面。截图对比旧版。

- [ ] **Step 5: Commit**

```bash
git add index.html && git commit -m "feat(v2): casebook as kraft dossier folders on a lamplit desk — rating printed on the sleeve"
```

---

### Task 8: 判决纸质化 + 盖章动效强化

**Files:**
- Modify: `index.html`(`verdictOverlay` HTML 微调;`.stamp`/`.verdict` CSS)

- [ ] **Step 1: `verdictOverlay` 内容包一层纸**(逻辑/回调不动):

```js
  d.innerHTML='<div class="verdict '+(ok?"ok":"cold")+'"><div class="vpaper"><div class="stamp">'+stamp+'</div>'
   +(because?'<p class="vbecause"><b>'+t("becauseLab")+':</b> '+because+'</p>':'')
   +'<button class="vbtn">'+btn+'</button></div></div>';
```

- [ ] **Step 2: CSS**

```css
.vpaper{background:linear-gradient(172deg,#eee2c2,#dccba2);border:1px solid #9a865d;border-radius:2px;padding:34px 38px 26px;
 box-shadow:0 18px 40px rgba(0,0,0,.6);position:relative;display:flex;flex-direction:column;align-items:center;max-width:560px}
.vpaper::before{content:"";position:absolute;inset:0;opacity:.09;mix-blend-mode:multiply;border-radius:2px;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E")}
.vbecause{color:#3a2c16}
.verdict .stamp{position:relative;animation:stampslam .55s cubic-bezier(.5,0,.6,1) forwards}
.verdict.ok .stamp{color:#2e6e3c}.verdict.cold .stamp{color:#8a2318}
.stamp::after{content:"";position:absolute;inset:-14px;border-radius:50%;opacity:0;
 background:radial-gradient(circle,currentColor 0 2px,transparent 3px) 12% 80%/9px 9px no-repeat,
 radial-gradient(circle,currentColor 0 1.5px,transparent 2px) 88% 16%/7px 7px no-repeat,
 radial-gradient(circle,currentColor 0 1px,transparent 2px) 94% 78%/5px 5px no-repeat;
 animation:inksplat .3s .34s forwards}
@keyframes stampslam{0%{opacity:0;transform:rotate(-18deg) scale(3)}55%{opacity:1;transform:rotate(-7deg) scale(.92)}
 62%{transform:rotate(-7deg) scale(.92)}100%{opacity:1;transform:rotate(-7deg) scale(1)}}
@keyframes inksplat{to{opacity:.5}}
@media (prefers-reduced-motion: reduce){.verdict .stamp{animation:none;opacity:1;transform:rotate(-7deg)}.stamp::after{animation:none;opacity:.5}}
```

(旧 `stampin` keyframes 与 `.stamp` 旧 animation 行删除,避免双动画。)

- [ ] **Step 3: 浏览器验证** — 进案 1 故意答对(证物看满后点 grace):CASE CLOSED 砸下、有一瞬顿帧、周围浮出墨点;判决文字在纸面上,可读性 OK。答错 3 次路径也看一遍 COLD CASE。

- [ ] **Step 4: Commit**

```bash
git add index.html && git commit -m "feat(v2): verdict on paper + stamp slam (freeze frame + ink splatter)"
```

---

### Task 9: 毛线红线 + 板面侦探细节

**Files:**
- Modify: `index.html`(`renderStrings`/`linkPath` 重构出 `yarnPath`;`renderBoard`/`renderCaseBoard` 的 bwrap 内加装饰;CSS)

- [ ] **Step 1: 新增 `yarnPath` 并让两处画线共用**

```js
function yarnPath(ax,ay,bx,by,color,sw,cls){ /* 毛线:阴影底线+主线+受光边 */
 var sag=Math.min(34,Math.hypot(bx-ax,by-ay)*0.09)+14, mx=(ax+bx)/2, my=(ay+by)/2+sag;
 var d='M'+ax+' '+ay+' Q'+mx+' '+my+' '+bx+' '+by, k=cls?' class="'+cls+'"':'';
 return '<path d="'+d+'" fill="none" stroke="#120806" stroke-width="'+(sw+1.8)+'" stroke-linecap="round" opacity="0.5" transform="translate(0,1.2)"'+k+'/>'
  +'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+sw+'" stroke-linecap="round"'+k+'/>'
  +'<path d="'+d+'" fill="none" stroke="#f4e0c0" stroke-width="0.7" stroke-linecap="round" opacity="0.3" transform="translate(0,-0.8)"'+k+'/>'
  +'<circle cx="'+ax+'" cy="'+ay+'" r="3" fill="'+color+'" stroke="#120806" stroke-width="1"/><circle cx="'+bx+'" cy="'+by+'" r="3" fill="'+color+'" stroke="#120806" stroke-width="1"/>';
}
```

`renderStrings` 内的模板串替换为 `yarnPath(ax,ay,bx,by,L.c,sw)`;`linkPath` 函数体替换为坐标换算后 `return yarnPath(ax,ay,bx,by,color,sw,"caseline")`(caseline 划线动画类保留)。

- [ ] **Step 2: 板面装饰 `boardDecor()`**,在 `renderBoard` 与 `renderCaseBoard` 两处 `<div class="bframe"></div>` 之后插入 `+boardDecor()`:

```js
function boardDecor(){
 return '<div class="bd bd-stain" style="left:8%;top:12%"></div>'
  +'<div class="bd bd-stain sm" style="left:71%;top:80%"></div>'
  +'<div class="bd bd-note" style="left:3%;top:84%;transform:rotate(-5deg)">BSA · 1919-1934</div>'
  +'<div class="bd bd-note amber" style="left:88%;top:8%;transform:rotate(4deg)">NO.4826</div>'
  +'<div class="bd bd-tape" style="left:24%;top:6%;transform:rotate(-32deg)"></div>'
  +'<div class="bd bd-tape" style="left:58%;top:90%;transform:rotate(24deg)"></div>';
}
```

```css
.bd{position:absolute;z-index:1;pointer-events:none}
.bd-stain{width:74px;height:66px;border-radius:50%;border:9px solid rgba(92,58,24,.16);filter:blur(.4px)}
.bd-stain.sm{width:44px;height:40px;border-width:6px}
.bd-note{font-family:var(--type);font-size:11px;color:#3a2c16;background:#e6d7ac;padding:5px 9px;box-shadow:0 3px 7px rgba(0,0,0,.45);letter-spacing:.06em}
.bd-note.amber{background:#d9b96a}
.bd-tape{width:54px;height:16px;background:rgba(214,192,140,.4);border-left:1px dashed rgba(120,90,40,.4);border-right:1px dashed rgba(120,90,40,.4)}
.tack{box-shadow:0 2px 3px rgba(0,0,0,.6) inset,0 1px 2px rgba(255,255,255,.25)}
@media (max-width:640px){.bd{display:none}}
```

- [ ] **Step 3: 浏览器验证** — 自由浏览:点一条暗线,红线有阴影/受光双层、垂坠感;板角有便签/胶带/渍。进案 4(血仇之链)连一跳:连线动画照常、双层毛线。mobile 下装饰隐藏、不遮照片。

- [ ] **Step 4: Commit**

```bash
git add index.html && git commit -m "feat(v2): yarn-textured strings + detective-board dressing (notes/tape/stains)"
```

---

### Task 10: 纸质转场

**Files:**
- Modify: `index.html`(替换 `vfade` 系 CSS)

- [ ] **Step 1: 替换视图入场动画**(原 `#title:not(.hidden),#board...{animation:vfade}` 一行删除):

```css
#board:not(.hidden),#casebook:not(.hidden){animation:paperin .38s cubic-bezier(.2,.7,.3,1)}
#title:not(.hidden){animation:vfade .3s ease}
#dossier:not(.hidden){animation:sheetin .3s cubic-bezier(.2,.7,.3,1)}
#scene:not(.hidden){animation:vfade .3s ease}
@keyframes paperin{from{opacity:0;transform:translateY(14px) rotate(.4deg)}to{opacity:1;transform:none}}
@keyframes sheetin{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
@keyframes vfade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){#board:not(.hidden),#casebook:not(.hidden),#dossier:not(.hidden),#title:not(.hidden),#scene:not(.hidden){animation:none}}
```

- [ ] **Step 2: 浏览器验证** — 案卷夹↔案board↔证物场景↔判决,各切换有轻微纸页起落感、无闪烁;reduced-motion 模拟(`preview_resize` 不覆盖,直接目检 CSS 即可)。

- [ ] **Step 3: Commit**

```bash
git add index.html && git commit -m "feat(v2): paper-language view transitions"
```

---

### Task 11: 场景分层视差 + Ken Burns 运镜

**Files:**
- Modify: `index.html`(场景 helper 加图层类;`renderScene` 加 mousemove;CSS)

- [ ] **Step 1: helper 输出包图层组**(数据在脚本载入时调用这些函数拼 art,改函数=全部场景生效;5 个 SVG_* 种子场景保持单层,可接受):

```js
function bg(bands){ var y=0,h=''; for(var i=0;i<bands.length;i++){ h+='<rect x="-30" y="'+y+'" width="740" height="'+(bands[i][1]+2)+'" fill="'+bands[i][0]+'"/>'; y+=bands[i][1]; } return '<g class="ly ly-sky">'+h+'</g>'; }
function ground(y,col){ return '<g class="ly ly-fg"><rect x="-30" y="'+y+'" width="740" height="'+(560-y)+'" fill="'+col+'"/></g>'; }
```

`figS`/`horse` 返回值外层包 `'<g class="ly ly-fg">'+...+'</g>'`;`chimney`/`moon`/`windowsRow` 包 `'<g class="ly ly-mid">'+...+'</g>'`。(`fire`/`smoke` 在 Task 12 处理。)注意 bg/ground 加宽 x 出血 ±30,视差平移才不露底。

- [ ] **Step 2: CSS 运镜与视差**

```css
.sc-art svg{animation:kenburns 26s ease-in-out infinite alternate}
@keyframes kenburns{from{transform:scale(1.02)}to{transform:scale(1.09) translate(-7px,-5px)}}
.sc-art .ly{transition:transform .25s ease-out}
.sc-art .ly-sky{transform:translate(calc(var(--px,0)*6px),calc(var(--py,0)*3px))}
.sc-art .ly-mid{transform:translate(calc(var(--px,0)*13px),calc(var(--py,0)*6px))}
.sc-art .ly-fg{transform:translate(calc(var(--px,0)*22px),calc(var(--py,0)*10px))}
@media (max-width:640px),(prefers-reduced-motion: reduce){.sc-art svg{animation:none}.sc-art .ly{transform:none!important}}
```

- [ ] **Step 3: `renderScene` 末尾(`requestAnimationFrame` 之前)加视差驱动**

```js
 if(window.matchMedia&&!window.matchMedia("(pointer:coarse)").matches){
   el.onmousemove=function(ev){ var r=el.getBoundingClientRect();
     el.style.setProperty("--px",((ev.clientX-r.left)/r.width-0.5).toFixed(3));
     el.style.setProperty("--py",((ev.clientY-r.top)/r.height-0.5).toFixed(3)); };
 }
```

- [ ] **Step 4: 浏览器验证** — 打开 s0-1(序幕后第一个 helper 拼的场景,如「小酒馆的王」s1 系):画面持续极缓推近;`preview_eval` 模拟 mousemove 或直接目检 CSS 变量注入(`preview_inspect` .sc-art .ly-fg 的 transform);层间位移量 fg>mid>sky。轮播 5 幕确认无露底黑边。

- [ ] **Step 5: Commit**

```bash
git add index.html && git commit -m "feat(v3): scene depth — layered parallax via helper classes + ken burns drift"
```

---

### Task 12: 环境动效 — 烟 / 火 / 尘 / 雨

**Files:**
- Modify: `index.html`(`fire`/`smoke` helper;`renderScene` 加尘埃与雨层;CSS)

- [ ] **Step 1: helper 加动效类**

```js
function fire(x,y,sc){ sc=sc||1; return '<g class="fx-fire" transform="translate('+x+','+y+') scale('+sc+')"><polygon points="-22,0 0,-72 22,0" fill="#b3231a"/><polygon class="fx-fi2" points="-14,0 2,-54 18,0" fill="#e0651f"/><polygon class="fx-fi3" points="-7,0 2,-34 12,0" fill="#f2b134"/></g>'; }
function smoke(x,y,sc){ sc=sc||1; return '<g class="fx-smoke" transform="translate('+x+','+y+') scale('+sc+')" fill="#2a2620" opacity="0.7"><ellipse cx="0" cy="0" rx="26" ry="13"/><ellipse cx="14" cy="-22" rx="22" ry="11"/></g>'; }
```

```css
.fx-fire{transform-origin:center bottom;animation:firelick 1.15s ease-in-out infinite alternate}
.fx-fire .fx-fi2{transform-origin:center bottom;animation:firelick .7s .2s ease-in-out infinite alternate}
.fx-fire .fx-fi3{transform-origin:center bottom;animation:firelick .5s .1s ease-in-out infinite alternate}
@keyframes firelick{from{transform:scaleY(1)}to{transform:scaleY(1.12) scaleX(.96)}}
.fx-smoke{animation:smokedrift 7s ease-in-out infinite alternate}
@keyframes smokedrift{from{transform:translate(0,0)}to{transform:translate(14px,-9px);opacity:.45}}
```

注意:SVG 内 `transform` attribute 与 CSS animation 的 transform 会相互覆盖——所以 `fire`/`smoke` 的 `<g>` 定位 translate 保留在 attribute 上,CSS 动画作用于**内层多边形**(fi2/fi3)与整组的 translate 叠加冲突时,把外层组的 attribute transform 换成 `style="translate:'+x+'px '+y+'px;scale:'+sc+'"` 的独立属性写法(translate/scale CSS 属性与 transform 动画互不覆盖)。实施时以浏览器实测为准,两种写法择一。

- [ ] **Step 2: `renderScene` 加尘埃层与按场景的雨**,在 `el.innerHTML=` 的 `sc-art` 之后拼:

```js
 var RAIN={"s5-fog":1,"s6-ruby":1,"s2-polly":1};
 var fx='<div class="fx-dust">'+(function(){var r=idRand(sceneId),s='';for(var i=0;i<12;i++){s+='<i style="left:'+(r()*100).toFixed(1)+'%;top:'+(r()*100).toFixed(1)+'%;animation-delay:-'+(r()*14).toFixed(1)+'s;animation-duration:'+(11+r()*9).toFixed(1)+'s"></i>';}return s;})()+'</div>'
  +(RAIN[sceneId]?'<div class="fx-rain"></div>':'');
```

```css
.fx-dust{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}
.fx-dust i{position:absolute;width:2px;height:2px;border-radius:50%;background:rgba(232,214,170,.35);animation:dustfloat 14s linear infinite}
@keyframes dustfloat{0%{transform:translate(0,0);opacity:0}12%{opacity:.5}88%{opacity:.4}100%{transform:translate(-46px,-72px);opacity:0}}
.fx-rain{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:.5;
 background:repeating-linear-gradient(78deg,transparent 0 13px,rgba(208,216,224,.12) 13px 14px);
 animation:rainfall .42s linear infinite}
@keyframes rainfall{from{background-position:0 0}to{background-position:-14px 52px}}
@media (prefers-reduced-motion: reduce){.fx-fire,.fx-fire .fx-fi2,.fx-fire .fx-fi3,.fx-smoke,.fx-dust i,.fx-rain{animation:none!important}}
@media (max-width:640px){.fx-dust i:nth-child(n+7){display:none}}
```

- [ ] **Step 3: 浏览器验证** — 打开含火的场景(s1「小酒馆的王」序列里 `fire()` 出现的 7 处之一,如 s1-showdown 前后):火苗分层舔动、烟缓漂;任意场景有尘埃浮动;s2-polly / s5-fog / s6-ruby 有雨。检查 CPU:`preview_eval` 连续截图无卡顿即可。

- [ ] **Step 4: Commit**

```bash
git add index.html && git commit -m "feat(v3): ambient fx — licking fire, drifting smoke, dust motes, rain on the grim scenes"
```

---

### Task 13: 胶片语言 — 起播抖动 / 划痕 / 烧灼边缘

**Files:**
- Modify: `index.html`(`renderScene` 模板加两个元素;CSS)

- [ ] **Step 1: `renderScene` 的 `sc-lb b` 之后追加**

```js
 +'<div class="fx-scratch"></div><div class="fx-burn"></div>'
```

- [ ] **Step 2: CSS**

```css
#scene.in .sc-art{animation:reelin .45s steps(3) 1}
@keyframes reelin{0%{opacity:.4;transform:scale(1.004) translateY(2px)}60%{opacity:.85;transform:scale(1) translateY(-1px)}100%{opacity:1;transform:none}}
.fx-scratch{position:absolute;top:0;bottom:0;width:1px;z-index:6;pointer-events:none;background:rgba(240,230,208,.14);opacity:0;animation:scratchpop 9s steps(1) infinite}
@keyframes scratchpop{0%,88%{opacity:0;left:22%}89%,91%{opacity:1;left:22%}92%,95%{opacity:0}96%,98%{opacity:1;left:71%}99%,100%{opacity:0}}
.fx-burn{position:absolute;inset:0;z-index:6;pointer-events:none;background:radial-gradient(ellipse 120% 105% at 50% 46%,transparent 62%,rgba(122,42,10,.14) 88%,rgba(150,60,14,.2) 100%)}
@media (prefers-reduced-motion: reduce){#scene.in .sc-art{animation:none}.fx-scratch{animation:none;opacity:0}}
```

- [ ] **Step 3: 浏览器验证** — 进任一场景:入场 0.5s 内有一次胶片跳帧感;边缘有极淡的暖烧灼色;等 ~9s 见一次竖划痕闪现;与暗角/颗粒(已有 #scene::before/::after)叠加不过曝。

- [ ] **Step 4: Commit**

```bash
git add index.html && git commit -m "feat(v3): film language — reel-in jitter, passing scratches, burned edges"
```

---

### Task 14: 封面纸质标题 + 肖像条 + README/meta/og 同步

**Files:**
- Modify: `index.html`(`renderTitle`;meta description ×2;CSS)
- Modify: `README.md`
- Regenerate: `og.png`

- [ ] **Step 1: `renderTitle` 的标题区包进纸面卡,并加肖像条**

```js
 el.innerHTML='<div class="t-bg">'+SVG_COVER()+'</div><div class="t-fg"><div class="t-plate">'
  +'<div class="t-strip">'+["tommy","polly","alfie","campbell"].map(function(id,i){
     return '<span class="t-ph" style="transform:rotate('+((i%2?1:-1)*(3+i))+'deg)"><svg viewBox="0 0 86 84">'+portraitSvg(id)+'</svg></span>';
   }).join("")+'</div>'
  +'<h1 class="t-h">浴血黑帮 · 卷宗</h1><div class="t-sub">'+t("subtitle")+'</div></div>'
  +'<button class="t-start">'+t("investigate")+' &#9656;</button>'
  +'<button class="t-free">'+t("freeBrowse")+'</button>'+resume
  +'<div class="lang" style="margin-top:22px">...(原样)...</div></div>';
```

```css
.t-plate{background:linear-gradient(170deg,rgba(236,224,192,.95),rgba(214,196,152,.95));border:1px solid #9a865d;padding:22px 34px 18px;margin-bottom:24px;
 box-shadow:0 16px 38px rgba(0,0,0,.55);position:relative;clip-path:polygon(0 3px,4% 0,96% 1px,100% 5px,100% 96%,97% 100%,3% 99%,0 95%)}
.t-plate .t-h{color:#2b2015;margin-top:6px}
.t-plate .t-sub{color:#7c5a2c;margin-bottom:2px}
.t-strip{display:flex;justify-content:center;gap:10px;margin:-40px 0 8px}
.t-ph{width:52px;background:var(--paper);padding:3px 3px 8px;border:1px solid #b6a47a;box-shadow:0 4px 9px rgba(0,0,0,.5);display:block}
.t-ph svg{display:block;width:100%;height:auto}
@media (max-width:640px){.t-plate{padding:16px 20px 12px}.t-strip{margin-top:-30px}.t-ph{width:40px}}
```

- [ ] **Step 2: 文案措辞同步**——index.html 两处 meta(`description`、`og:description`)与 README 中所有 “像素风/像素互动叙事” 改为 “老照片档案风 · 铜版画互动叙事”(README 徽章 `场景-37` 等不动;README 「电影质感」一节可补一句肖像/档案系统)。

- [ ] **Step 3: 重新生成 og.png**(preview 服务器已在 4790 端口):

```bash
npx -y playwright install chromium
npx -y playwright screenshot --viewport-size=1200,630 --wait-for-timeout=3000 "http://localhost:4790/" og.png
```

预期:og.png 为新封面(纸质标题卡+四张铜版肖像)。`tools_gen_og.py` 保留不删(历史工具),README 若提及生成方式则更新为上述命令。

- [ ] **Step 4: 浏览器验证** — 标题屏截图:纸卡撕边、四张打样肖像斜插在标题上方;移动端不溢出。`git status` 确认 og.png 已变更。

- [ ] **Step 5: Commit**

```bash
git add index.html README.md og.png && git commit -m "feat(v5): paper title plate + portrait strip; recut og.png; wording pixel→archive"
```

---

### Task 15: 全量回归(桌面 / 移动 / reduced-motion / 存档兼容)

**Files:** 无新改动(发现问题则修)

- [ ] **Step 1: 完整跑一遍主循环**(桌面 1380×860):开始查案→案 1 全流程(查证物→指认→盖章→揭晓→归档)→案卷夹见 CASE CLOSED 袋→自由浏览→暗线/按季/图谱/人物卡→回标题。console 全程无错。
- [ ] **Step 2: `preview_resize` mobile(375×812)**:案卷夹两列档案袋、板上 48px 肖像可辨、场景动效不卡、装饰隐藏。
- [ ] **Step 3: 旧存档兼容**:`preview_eval` 注入一份 Task 7 之前格式的 `localStorage.pbd`(带 visited/solved),reload 确认读档正常(视觉重塑未动 state 结构,应天然通过)。
- [ ] **Step 4: 体积核对**:`wc -c index.html` ≤ 250KB。
- [ ] **Step 5: 发现的问题就地修复后统一 commit**

```bash
git add -A && git commit -m "chore: visual-redesign regression pass (desktop/mobile/reduced-motion/save-compat)"
```

---

## Self-Review 记录

- **Spec 覆盖**:设计 §2(材质总纲)→Task 1;§3.1-3.5(肖像分级/引擎/特征表/装裱/打样门)→Task 2-6;§4(案卷夹/盖章/红线便签/转场)→Task 7-10;§5(视差运镜/环境动效/胶片)→Task 11-13;§6(og/README/封面)→Task 14;§8 性能与移动端→各任务 reduced-motion/媒体查询 + Task 15。无缺口。
- **占位符**:Task 4 Step 2/3 与 Task 5 的批量肖像不含逐字 SVG——这是**美术工序**:唯一权威结构已由 tommy 参考实现完整给出(底形→shade→特征),特征约束由表格锁定,且每张有独立目检验收;属"按定稿风格作画",非代码占位。其余步骤代码完整。
- **类型/命名一致性**:`portraitSvg/agedPhoto/idRand/shade/xshade/yarnPath/boardDecor` 各任务间引用一致;`fig()` 在 Task 6 才删除,Task 2-5 期间 `variantPortrait` 仍代理到它,顺序安全。CSS 类名(`.fo-*`/`.fx-*`/`.bd-*`/`.t-plate`)无冲突,已避开现有前缀。
