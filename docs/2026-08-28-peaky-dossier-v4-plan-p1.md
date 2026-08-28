# 三席同桌 P1 实施计划（工程底盘 + 市场引擎 + 账房席 + 铜版统一与动效框架）

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把 peaky-dossier 从"带答题节点的导览"重构为"押注为主循环"的三席游戏之第一期：源码模块化（产物仍单 HTML）、市场引擎、账房席完整玩法、美术铜版统一与动效框架。

**Architecture:** 现有 204KB 单文件按"平铺脚本 + 清单顺序拼接"拆为 `src/` 模块（无 import/export，dev 用多 `<script>` 直跑、build 用 node 拼接回单 HTML，语义零转换）；数据/美术/音频层原样提取，状态/路由/案件流程层重写；新市场引擎为纯函数层，node vm 测试底座 + 千局经济仿真做验收门。

**Tech Stack:** 原生 JS（浏览器零依赖）、node ≥18（构建与测试，仅用内置模块 fs/vm，不引 npm 包）、内联 SVG、Web Audio、localStorage。

**设计稿：** `docs/2026-08-28-peaky-dossier-v4-three-seats-design.md`（本计划一切以它为准）

## Global Constraints

- 产物仍是单 `index.html`，双击即开（file:// 可用），运行时零依赖、零网络请求（Google Fonts 一条 stylesheet 例外，断网降级）
- ~~产物体积 ≤ 300KB~~ → **≤ 480KB**（T17 裁定：37 幕铜版重绘的 SVG 体量远超立项时的估算；同时引入构建期 esbuild minify，`build.mjs` 在超标时 exit 1。裸拼接回退（离线无 esbuild）不受此门约束，只警告）
- 正史 37 幕（`prologue`…`finale-end`）内容一字不改；结局只分支玩家角色命运
- 中英双语全覆盖：任何新增用户可见文本必须同时有 Zh/En
- 每个盘口 `supports` 必须非空且指向本案 evidence 场景（构建期测试强制）；明盘轨答案必须可从 supports 幕文本推出
- 后果层（家人评语/情报分层/债务线）为不可砍项——工期冲突时砍盘口数量
- `prefers-reduced-motion` 下所有新动效必须静止可用；移动端点击目标 ≥44px
- 现有场景 id 白名单（37 幕）：`prologue s1-guns s1-campbell s1-grace s1-freddie s1-kimber s1-showdown s2-garrison s2-alfie s2-sabini s2-michael s2-epsom s2-polly s3-wedding s3-russia s3-grace s3-tunnel s3-hughes s3-arrest s4-noose s4-luca s4-john s4-gold s4-mp s5-crash s5-mosley s5-bonnie s5-plot s5-traitor s5-fog s6-bodies s6-boston s6-curse s6-ruby s6-diagnosis s6-finale finale-end`
- 图钉 id 白名单（19 枚）：`pin-tommy pin-arthur pin-polly pin-john pin-ada pin-finn pin-michael pin-grace pin-campbell pin-alfie pin-luca pin-vicente pin-aberama pin-mosley pin-billygrade pin-swing pin-holford pin-ruby pin-sapphire`（无 pin-danny——Danny 相关选项用文本项）
- git：每任务至少一次 commit，信息前缀 `feat(v4):` / `refactor(v4):` / `art(v4):` / `test(v4):`

---

## 文件结构（本期定稿）

```
peaky-dossier/
  index.html            # 构建产物（提交进库，保持"克隆即玩"）
  dev.html              # 开发壳：按清单逐个 <script src> 加载 src/
  build.mjs             # node 构建：shell.html + styles.css + JS 拼接 → index.html
  build-manifest.mjs    # 唯一的加载顺序清单（dev/build/test 三方共用）
  src/
    shell.html          # HTML 骨架（head/字体/favicon/容器/<!--STYLES--><!--SCRIPTS-->标记）
    styles.css          # 现有 <style> 全量迁出 + 新增
    art/aged.js         # idRand/injectGDefs/agedPhoto（原 325-353 行）
    art/tableaus.js     # SVG_PROLOGUE..SVG_FINALE + SVG_COVER（原 356-360、2059-2077）
    art/scene-kit.js    # svgScene/bg/figS/fire…（原 363-381）+ engrave 注入
    art/portraits.js    # PORTRAITS/variantPortrait/hatch/shade（原 1020-1558）
    data/world.js       # FACTIONS/FAMILY/CHARACTERS（原 382-477）
    data/scenes.js      # SCENES（原 478-627）
    data/threads.js     # THREADS/BOARD_PINS（原 628-665）
    data/cases.js       # CASES + markets[]（原 666-816 + 新增）
    data/props.js       # PROP_MAP/RAIN（原 1948-2002）
    data/i18n.js        # T/t()/lang + 新增 L()（原 817-849）
    engine/save.js      # state v2/save/load/迁移（重写，替代原 850-860）
    engine/market.js    # 新：赔率/落注窗口/条件开盘/结算/串关/双轨
    engine/seats.js     # 新：账房经济/信誉分层/债务/结局判定
    engine/rules.js     # 保留的纯函数（threadLit 等，原 981-1013 中仍被引用者）
    audio/audio.js      # sfx/ambient（原 862-887）+ 新音色
    ui/fx.js            # 新：动效框架（fx() helper + reduced-motion 守卫）
    ui/render.js        # 新：route 状态机 + render(route) 分发 + 共享构件
    ui/scene-ui.js      # 场景播放器（原 renderScene 一族，改挂 route）
    ui/board.js         # 盘口板/自由板（原 renderBoard 一族重构去重）
    ui/market-ui.js     # 新：盘口卡/落注浮层/结算层
    ui/ledger.js        # 新：总账页
    ui/screens.js       # 新：标题/选轨/席位厅/结局信屏
    ui/boot.js          # boot() + 运行时轻量断言
  test/
    run.mjs             # node vm 测试底座（加载 DOM 无关模块 + 断言集）
    sim.mjs             # 千局经济仿真
  docs/ …               # 既有文档
  tools_gen_og.py       # 不动
```

原 `__selftest`（888-979 行）数据断言全部迁入 `test/run.mjs`；运行时只留 `ui/boot.js` 里 ~10 条关键断言。原推理案件流程（1705-2059 行）在 Task 8-10 被市场玩法替代后删除。

---

### Task 1: 源码拆分 + 构建脚本（行为等价重构）

**Files:**
- Create: `build-manifest.mjs`, `build.mjs`, `dev.html`, `src/shell.html`, `src/styles.css`, 上表全部 `src/**（除新增引擎/UI 文件）`
- Modify: `index.html`（变为构建产物）
- Test: 手工回归 + Task 2 的 node 底座接管

**Interfaces:**
- Produces: `JS_ORDER`（数组，dev/build/test 共用的文件顺序）；`node build.mjs` → 生成 `index.html`
- 拆分期间**不改任何逻辑**——纯搬运，函数名/全局名全部保持

- [ ] **Step 1: 写清单与构建脚本**

```js
// build-manifest.mjs
export const JS_ORDER = [
  'src/art/aged.js','src/art/tableaus.js','src/art/scene-kit.js',
  'src/data/world.js','src/data/scenes.js','src/data/threads.js',
  'src/data/cases.js','src/data/props.js','src/data/i18n.js',
  'src/engine/save.js','src/audio/audio.js',
  'src/engine/market.js','src/engine/seats.js','src/engine/rules.js',
  'src/art/portraits.js',
  'src/ui/fx.js','src/ui/render.js','src/ui/scene-ui.js','src/ui/board.js',
  'src/ui/market-ui.js','src/ui/ledger.js','src/ui/screens.js','src/ui/boot.js',
];
```

```js
// build.mjs  — node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { JS_ORDER } from './build-manifest.mjs';
const shell = readFileSync('src/shell.html','utf8');
const css = readFileSync('src/styles.css','utf8');
const js = JS_ORDER.map(p => `/* == ${p} == */\n` + readFileSync(p,'utf8')).join('\n');
const out = shell
  .replace('<!--STYLES-->', () => `<style>\n${css}\n</style>`)
  .replace('<!--SCRIPTS-->', () => `<script>\n${js}\n</script>`);
writeFileSync('index.html', out);
const kb = Buffer.byteLength(out)/1024;
console.log(`index.html ${kb.toFixed(1)}KB`);
if (kb > 300) { console.error('FAIL: >300KB budget'); process.exit(1); }
```

`dev.html` = `src/shell.html` 的手工副本，`<!--STYLES-->` 处放 `<link rel="stylesheet" href="src/styles.css">`，`<!--SCRIPTS-->` 处放按 `JS_ORDER` 顺序的逐个 `<script src="src/...js"></script>`（顺序必须与清单一致，文件顶部注释注明"改清单必须同步改这里"）。

- [ ] **Step 2: 按行号搬运**——把现 `index.html` 各段复制进对应 src 文件（映射见"文件结构"注释）；`src/shell.html` 保留 `<head>`（字体 link、favicon、og meta）与 5 个空壳 section（`#title #board #scene #casebook #dossier`）。`injectGDefs`、`agedPhoto` 等触碰 `document` 的函数体首行加守卫 `if(typeof document==='undefined')return'';`（为 Task 2 的 node 加载铺路）。原 `__selftest` 与 `boot()` 尾段先原样放进 `ui/boot.js`。
- [ ] **Step 3: 构建并跑通**：`node build.mjs` → 打开 `index.html`（file:// 双击）与 `dev.html`（`npx serve`）各一遍：标题页→自由浏览→点人物→播一幕→查案第一案证物一条，console 无报错、原 selftest 全 PASS。
- [ ] **Step 4: Commit** `refactor(v4): split single file into src/ modules + manifest build (behavior-identical)`

### Task 2: node 测试底座（selftest 迁移 + 白名单校验）

**Files:**
- Create: `test/run.mjs`
- Modify: `ui/boot.js`（selftest 削减为轻量版）

**Interfaces:**
- Produces: `node test/run.mjs`（exit 0/1）；`loadSandbox()` 返回含全部数据与纯函数的 vm 上下文，供 `sim.mjs` 复用
- Consumes: `JS_ORDER` 前 14 项（art/data/engine/audio 之前——DOM 无关子集）

- [ ] **Step 1: 写底座与首批断言**

```js
// test/run.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';
const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
export function loadSandbox(){
  const ctx = vm.createContext({ console, localStorage: undefined });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p,'utf8'), ctx, {filename:p});
  return ctx;
}
let fails = 0;
export function ok(cond, msg){ if(!cond){ fails++; console.error('FAIL:', msg); } }
const G = loadSandbox();
// —— 迁移原 __selftest 数据断言（原 888-979 行逐条搬来改写为 ok()）——
ok(G.SCENES.length === 37, 'SCENES=37');
ok(G.CHARACTERS.length === 39, 'CHARACTERS=39');
const sceneIds = new Set(G.SCENES.map(s=>s.id));
const pinIds = new Set(G.BOARD_PINS.map(p=>p.id));
for (const s of G.SCENES) for (const c of s.cast) ok(G.CHARACTERS.some(x=>x.id===c), `cast ${c}@${s.id}`);
for (const t of G.THREADS) for (const b of t.beatIds) ok(sceneIds.has(b), `beat ${b}@${t.id}`);
// 双语齐全:凡有 *Zh 字段必有同名 *En（对 SCENES/CASES/THREADS/CHARACTERS 递归扫描）
// …(原 selftest 其余断言同法迁移;不再硬编码 CASES===7,改为 CASES.length>=7)
process.exit(fails ? 1 : 0);
```

- [ ] **Step 2: 跑红→搬完→跑绿**：先运行确认能加载（守卫生效），迁移全部原断言后 `node test/run.mjs` PASS。
- [ ] **Step 3: 削减运行时 selftest**：`ui/boot.js` 只保留 ~10 条（容器存在、SCENES/CASES 非空、save/load 往返、portraitSvg 可执行），其余删除。构建后浏览器回归一遍。
- [ ] **Step 4: Commit** `test(v4): node vm test harness; migrate selftest to build-time`

### Task 3: 存档 v2 + 迁移

**Files:**
- Create/Rewrite: `src/engine/save.js`
- Test: `test/run.mjs` 追加断言

**Interfaces:**
- Produces: `state`（全局）、`freshState()`、`save()`、`load()`、`migrate(raw)->state`。schema：

```js
{ v:2, lang:"zh", muted:false, track:null,            // null=未选轨; "fresh"|"veteran"
  seat:null,                                          // null=未入席; "clerk"|"inspector"|"seer"
  seats:{ clerk:{unlocked:true,done:false,wealth:20,trust:0,debt:0,caseIdx:0,ledger:[],ending:null},
          inspector:{unlocked:false,done:false,credit:0,soul:0,blots:[],ledger:[],ending:null},
          seer:{unlocked:false,done:false,obols:12,fogdebt:0,weave:[],ledger:[],ending:null} },
  eye:{correct:0,total:0}, visited:{}, legacyNote:false }
```

- ledger 记录：`{t:分钟时间戳, caseId, marketId, choice, stake, odds, won, payout}`

- [ ] **Step 1: 测试先行**（test/run.mjs 内，vm 环境无 localStorage，直接测纯函数）：

```js
ok(G.migrate(null).v === 2, 'migrate null → fresh v2');
const v1 = { lang:"en", muted:true, visited:{prologue:1}, cases:{solved:{}}, instinct:{correct:3,total:4} };
const m = G.migrate(v1);
ok(m.v===2 && m.lang==="en" && m.muted===true && m.visited.prologue===1, 'v1 keeps lang/muted/visited');
ok(m.cases===undefined && m.instinct===undefined, 'v1 dead keys dropped (whitelist copy)');
ok(m.legacyNote===true, 'v1 migration flags first-boot note');
const w = G.migrate({ v:2, seats:{clerk:{wealth:99}}, junk:1 });
ok(w.seats.clerk.wealth===99 && w.junk===undefined && w.seats.clerk.trust===0, 'v2 whitelist + backfill');
```

- [ ] **Step 2: 实现** `freshState/migrate`（白名单逐键复制 + 子结构回填），`load()`=`migrate(JSON.parse(localStorage.pbd))` 包 try-catch；删除旧 for..in 合并与死字段。跑绿。
- [ ] **Step 3: Commit** `feat(v4): save schema v2 with whitelist migration`

### Task 4: 路由状态机 + i18n 收敛

**Files:**
- Create: `src/ui/render.js`
- Modify: `src/data/i18n.js`（加 `L()`、扩 T 表）、`src/ui/scene-ui.js`、`src/ui/board.js`、`src/ui/screens.js`（现有渲染函数挂到分发器）

**Interfaces:**
- Produces: `route`（全局对象）、`go(patch)`（合并 route 并 render）、`render(route)`、`L(obj,field)`（返回 `obj[field+(lang==="zh"?"Zh":"En")] ?? obj[field+"Zh"]`）、共享构件 `toolbar()/pinEl(p,opts)/paintStrings(lines,svg)`
- route schema：`{ screen:"title"|"track"|"hall"|"board"|"scene"|"ledger"|"ending"|"archive", seat, caseId, marketId, sceneId, sceneMode:"browse"|"scout"|"reveal" }`
- 废除：`showOnly/setView/backToBoard`、9 个流程全局变量（`boardMode/activeCase/…` 中仍需的信息全部并入 route 或 state）

- [ ] **Step 1: 纯函数测试**（合法迁移表）：

```js
ok(G.nextRoute({screen:"title"},{screen:"hall"}).screen==="hall", 'route merge');
G.lang = "zh"; ok(G.L({nameZh:"波莉",nameEn:"Polly"},"name")==="波莉", 'L() zh');
G.lang = "en"; ok(G.L({nameZh:"波莉",nameEn:"Polly"},"name")==="Polly", 'L() en');
G.lang = "en"; ok(G.L({nameZh:"只有中文"},"name")==="只有中文", 'L() falls back to Zh');
G.lang = "zh";
```

- [ ] **Step 2: 实现 `render(route)` 分发**：switch(screen) 调各 ui 模块的 `renderX(route)`；每个现有渲染函数改签名接 route、内部散落的 `lang==="zh"?:` 三元逐个换成 `L()` 或 T 词表键（新增键同步补双语，test/run.mjs 的双语扫描会兜底）。季筛选恢复 bug 顺手修：`renderBoard` 读 `state.season` 回放。
- [ ] **Step 3: 浏览器回归**（dev.html）：标题→自由板→透镜→场景→返回，三套旧切换机制的调用点全部换成 `go()` 后删除旧函数。构建、回归、无报错。
- [ ] **Step 4: Commit** `refactor(v4): single route state machine + L() i18n consolidation`

### Task 5: 市场引擎（纯函数 + 全量单测）

**Files:**
- Create: `src/engine/market.js`
- Test: `test/run.mjs` 追加

**Interfaces:**
- Produces（后续任务按此签名调用）：
  - `oddsFor(m, viewedCount, track) -> number`（梯度 `max(1.5, base - viewedCount)`；veteran 轨 outcome→固定 1.0；veteran 且 kind∈{cost,method,inverse}→base×2 后走梯度）
  - `windowOpen(m, viewedCount) -> bool`（`m.window==null || viewedCount < m.window`）
  - `marketOpen(m, visitedMap) -> bool`（`!m.requires || m.requires.every(id=>visitedMap[id])`）
  - `placeBet(seatState, m, choiceIdx, stake, odds) -> bet`（扣本金，返回 `{marketId,choice,stake,odds}`；余额不足抛错由 UI 拦）
  - `settleBet(bet, m) -> {won, payout}`（won=`choice===m.answer`；payout=`won? Math.round(stake*odds):0`）
  - `parlayOdds(legs) -> number`（各腿 odds 连乘，封顶 ×40）
  - `marketsFor(caseData, seat, track) -> m[]`（过滤 seat 可见 + veteran 轨陷阱盘并入）
- 盘口 schema 见设计稿 §2.1（`id/seat/kind/big/window/oddsBase/promptZh|En/options/answer/supports/requires/trap/settleZh|En`）

- [ ] **Step 1: 测试先行**：

```js
const M = { id:"x", kind:"cost", oddsBase:5, window:3, answer:1,
  options:[{labelZh:"甲",labelEn:"A"},{labelZh:"乙",labelEn:"B"}],
  supports:["prologue"], settleZh:"…", settleEn:"…" };
ok(G.oddsFor(M,0,"fresh")===5 && G.oddsFor(M,2,"fresh")===3, 'odds ladder');
ok(G.oddsFor(M,9,"fresh")===1.5, 'odds floor 1.5');
ok(G.oddsFor({...M,kind:"outcome"},0,"veteran")===1.0, 'veteran outcome frozen 1.0');
ok(G.oddsFor(M,0,"veteran")===10, 'veteran cost ×2');
ok(G.windowOpen(M,2) && !G.windowOpen(M,3), 'bet window closes at N');
ok(!G.marketOpen({...M,requires:["s1-grace"]},{}) , 'conditional market gated');
ok(G.settleBet({choice:1,stake:4,odds:3},M).payout===12, 'settle win');
ok(G.settleBet({choice:0,stake:4,odds:3},M).payout===0, 'settle lose');
ok(G.parlayOdds([3,4,5])===40, 'parlay capped ×40');
```

- [ ] **Step 2: 实现跑绿；Commit** `feat(v4): market engine (odds ladder, bet window, conditional open, parlay, dual-track)`

### Task 6: 账房经济 + 后果钩子

**Files:**
- Create: `src/engine/seats.js`
- Test: `test/run.mjs` 追加

**Interfaces:**
- Produces：
  - `entryFee(seat) -> £`（`max(3, round(wealth*0.10))`，开夜时扣）
  - `applyResult(seat, m, bet, res)`：入 ledger；`res.won && kind∈{cost,method}` → `trust+1`；梭哈（stake≥wealth 落注前值）失败 → `trust-1`
  - `errandPay(seat) -> 3`（跑腿差事：重放已结算幕小盘口的保底回血，每案上限 2 次）
  - `checkLoan(seat)`：`wealth<=0 && !debt` → `debt=12`（含息），`wealth+=10`；第二次破产 → `seat.garrison=true`（触发 Garrison 插曲幕后 `wealth=8`）
  - `tierUnlocked(seat, caseIdx) -> bool`（tier-2 门槛：`trust >= TRUST_GATE[caseIdx]`，表 `[0,1,2,3,4,5,6]`）
  - `repayDebt(seat, amt)`；`clerkEnding(seat, eye) -> endingId`：判定矩阵——`debt>0`→`"red-ink"`；`trust>=8`→`"family"`；`wealth>=120&&trust<8`→`"america"`；`wealth<30&&trust<4`→`"garrison"`；全部 cost 盘命中（ledger 扫描）→ 覆盖为 `"gypsy-eye"`
- 数值以上为初值，Task 7 仿真可调，但**接口与判定轴不变**

- [ ] **Step 1: 测试先行**（entryFee 下限、trust 涨跌、两次破产路径、五结局矩阵各至少 1 条构造用例、gypsy-eye 覆盖优先级）
- [ ] **Step 2: 实现跑绿；Commit** `feat(v4): clerk seat economy (wealth/trust/debt, tier gate, ending judge)`

### Task 7: 千局经济仿真（验收门）

**Files:**
- Create: `test/sim.mjs`（复用 `run.mjs` 的 `loadSandbox`）

**Interfaces:**
- Produces: `node test/sim.mjs` 输出三策略统计并按验收门 exit 0/1

- [ ] **Step 1: 实现三策略机器人**：盲押流（开夜即押最高赔率，命中率=1/选项数）、全查流（看完全部证物再押，命中率 0.9）、均衡流（看到窗口关前一条押，命中率 0.7）；各 1000 局跑完 7 案。**本任务阶段真实盘口数据尚不存在（Task 8/10 才写入）：sim.mjs 内置一组合成盘口夹具（7 案 × 3 盘，覆盖三种 kind/big/window 组合）跑通管线与验收门；Task 10 Step 2 换 `CASES[].markets` 真数据重跑。** 伪随机用带种子 LCG（禁 Math.random——保证可复现）。
- [ ] **Step 2: 验收门断言**：`|EV盲押-EV全查|/EV全查 < 0.15`；破产率 20–35%；三策略终局家底中位数单调不塌缩。不过门就调 Task 6 数值常量（oddsBase/entryFee 比例/errand 上限）直至过门，调整值回写 seats.js 常量表。
- [ ] **Step 3: Commit** `test(v4): monte-carlo economy sim as acceptance gate`

### Task 8: 账房席 c1 样板案数据（含验收门）

**Files:**
- Modify: `src/data/cases.js`（c1 增 `markets[]` 与 tier 批注）、`test/run.mjs`（盘口校验断言）

**Interfaces:**
- Produces: c1 完整账房盘口数据（下方直接采用）；盘口校验断言（对全部 markets 通用）：`answer∈options 下标`、`supports⊆本案 evidence.scene∪revealSeq`、`options 内 ref 必在图钉白名单`、`kind∈六种`、双语齐全

- [ ] **Step 1: 写校验断言（先红）**，然后写入 c1 数据：

```js
// c1 追加: markets:[
{ id:"m-c1-shield", seat:"clerk", kind:"cost", big:true, window:3, oddsBase:5,
  promptZh:"赛道摊牌在即,Kimber 不会空手来。枪响那一刻,替 Tommy 挡下子弹的会是谁?",
  promptEn:"The showdown at the races is coming, and Kimber won't come empty-handed. When the shot rings out — who takes the bullet meant for Tommy?",
  options:[{ref:"pin-tommy"},{labelZh:"Danny 替他挡枪",labelEn:"Danny shields him"},{labelZh:"无人中枪",labelEn:"No one is hit"}],
  answer:1, supports:["prologue","s1-kimber"],
  settleZh:"替 Tommy 挡枪的是 Danny——家里最欠他一条命的人,还了这条命。",
  settleEn:"It's Danny who takes the bullet — the man the family owed a life, paying it back." },
{ id:"m-c1-guns", seat:"clerk", kind:"method", big:false, window:null, oddsBase:4,
  promptZh:"那箱本不该碰的机枪,Tommy 会怎么出手?",
  promptEn:"That crate of guns they never should have touched — how will Tommy play it?",
  options:[{labelZh:"卖给出价最高的人",labelEn:"Sell to the highest bidder"},
           {labelZh:"当筹码换王权让步",labelEn:"Trade them for leverage with the Crown"},
           {labelZh:"沉进运河",labelEn:"Sink them in the cut"}],
  answer:1, supports:["s1-guns","s1-campbell"], requires:["s1-guns"],
  settleZh:"Tommy 从不卖能换权的东西——机枪是他和王权谈判的第一张牌。",
  settleEn:"Tommy never sells what buys power — the guns are his first card against the Crown." },
{ id:"m-c1-eyes", seat:"clerk", kind:"who", big:false, window:null, oddsBase:4, trap:true,
  promptZh:"家里进了一双眼睛。替坎贝尔看着这个家的,是谁?",
  promptEn:"There's a pair of eyes inside the family. Who is watching for Campbell?",
  options:[{ref:"pin-grace"},{ref:"pin-ada"},{ref:"pin-polly"}],
  answer:0, supports:["s1-campbell","s1-grace"], requires:["s1-grace"],
  settleZh:"血亲不会替王权当眼线,外来的歌女才会——Grace 在警方最需要内线时'恰好'出现。",
  settleEn:"Blood doesn't inform for the Crown; the newcomer does — Grace appears just when the police need eyes." } ]
```

同时给 c1 的 5 条 evidence 各补 tier 批注字段（账房口吻，tier2 为私话）：

```js
// evidence[i] 追加: tipZh/tipEn (tier-1 街面) + tip2Zh/tip2En (tier-2 私话,可缺省)
// 例 s1-grace 条:
tipZh:"加里森新来的歌女,唱得太好,问得太多。", tipEn:"The Garrison's new singer sings too well and asks too much.",
tip2Zh:"Polly 说:她进出过警局。这家酒馆里,只有外人的鞋底沾着警局的灰。",
tip2En:"Polly says she's been seen at the station. In this pub, only an outsider's boots carry that dust."
```

- [ ] **Step 2: 跑绿**（校验断言过）；**验收门：把 c1 三个盘口 + 5 条批注文本贴给用户过口吻关**，通过后才进 Task 9/10。
- [ ] **Step 3: Commit** `feat(v4): clerk seat c1 sample case (markets + tiered tips)`

### Task 9: 盘口 UI + 结算管线 + 动效框架

**Files:**
- Create: `src/ui/fx.js`、`src/ui/market-ui.js`、`src/ui/ledger.js`
- Modify: `src/ui/board.js`（案件板→盘口板）、`src/ui/scene-ui.js`（scout/reveal 模式接市场）、`src/styles.css`、`src/audio/audio.js`（新音色）
- 删除: 原推理案件流程代码（旧 1705-2059 行对应部分）

**Interfaces:**
- Consumes: Task 5/6 全部引擎函数、Task 4 的 `go()/L()`
- Produces: `fx(el, name)`（加 class 播放动效，`prefers-reduced-motion` 时直接置终态）；盘口卡 DOM 结构 `.mkt-card[data-mid]`；结算层 `runSettle(caseData, bets, done)`
- 开夜流程：入场费扣除 toast → 盘口卡列（黑板底+铜版肖像圆窗+粉笔赔率，赔率随查证实时刷新，窗口关闭的大盘卡片盖"封盘"章）→ 查证=点证物幕（scout 模式：字幕区渲染 `tipZh`，trust 够则追加 `tip2Zh` 私话行）→ 落注浮层（选项 + 注码三档 平注£2/重注£5/梭哈，串关沿红线拖）→ 全部大盘落注或弃权后"敲锣封盘"按钮 → `runSettle`：播 revealSeq 幕 → 逐盘翻正/翻逆（金钉/剪线动效+音）→ 账页翻页 → 家人评语 toast（cost 盘错，文本取 Task 10 数据）→ 回席位厅或下一夜

- [ ] **Step 1: fx 框架**（CSS keyframes + helper）：

```js
// ui/fx.js
var REDUCED = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
function fx(el, name, ms){ if(!el) return; if(REDUCED){ el.classList.add(name+'-end'); return; }
  el.classList.add(name); setTimeout(function(){ el.classList.remove(name); el.classList.add(name+'-end'); }, ms||600); }
```

新 keyframes（styles.css）：`fx-chalk`（赔率数字 stroke-dashoffset 手写感）、`fx-coin`（铜币落袋弹跳）、`fx-gong`（封盘章缩放砸下，复用 stampslam 曲线）、`fx-snip`（红线被剪：clip-path 两段分离+下坠）、`fx-goldpin`（金钉膨出+辉光）、`fx-flip`（盘口卡 rotateY 翻正/翻逆）、`fx-page`（账页翻页）、`fx-leaves`（茶叶旋落——长线仓建仓专用，2-3 片深色叶形 SVG 旋转下坠）。每个都有 `-end` 终态类。
- [ ] **Step 2: 新音色**（audio.js 的 tone/noise 拼装）：`chalk`（短白噪+高通）、`coin`（双三角波短音上行）、`gong`（低频正弦+衰减长尾）、`snip`（双短噪声脆响）、`flip`（中频快扫）、`fate`（命运 pad：正弦+慢速 LFO 揉弦颤音 5Hz、长衰减，长线仓建仓/平仓与暗线点亮时播）。
- [ ] **Step 3: 盘口卡与落注浮层**（market-ui.js）：竖屏≤720px 时卡列纵排、点击目标≥44px；落注扣款走 `placeBet`，余额不足 toast"家底不够,先去跑趟腿"。
- [ ] **Step 4: 结算管线**（runSettle）+ 账页（ledger.js：全注表格 + 盈亏合计 + 债务行）。
- [ ] **Step 5: 浏览器全流程走查**（dev.html + 移动视口）：c1 开夜→查证降赔率可见→窗口封盘→落注→结算→账页；reduced-motion 模式再走一遍全部可用。构建后 file:// 再走一遍。
- [ ] **Step 6: Commit** `feat(v4): market UI + settle pipeline + fx framework (replaces v2 case flow)`

### Task 10: 账房席内容铺量（c2–c7 盘口 + 家人评语 + 结局信）

**Files:**
- Modify: `src/data/cases.js`、新增 `src/data/clerk-voice.js`（家人评语 + 结局信）
- Test: 既有盘口校验断言自动覆盖新数据

**Interfaces:**
- Produces: c2–c7 每案 2–3 盘（合计约 18 盘），全部过校验断言；`FAMILY_REMARKS`（约 40 组双语：`{marketId, wrongZh/En, rightZh/En}`，cost 盘专用）；`CLERK_LETTERS`（5 封结局信模板，含 `{bestBet}/{worstBet}` 占位由 ledger 填充）
- 盘口分配表（执行时逐条考据校准，supports 由构建测试强制合法；kind/答案方向按此表）：

| 案 | 大盘（big, window=3） | 小盘 1 | 小盘 2 |
|---|---|---|---|
| c2 | cost：替家里清掉坎贝尔这笔账的是谁（答 pin-polly；supports: s2-michael 等本案 evidence） | outcome 快盘：赛马日行刺后 Tommy 能否活着走出赛场（答 能） | method：IRA 的胁迫 Tommy 怎么破（答 将计就计借刀） |
| c3 | cost：晚宴那颗子弹最终打中谁（答 Grace，文本项） | who(trap)：'For Angel' 的血债记在谁头上（答 pin-vicente 一族——障眼 pin-luca） | chain 串关：婚礼奸细→俄国设局→隧道（3 腿） |
| c4 | chain 串关：血仇四环（维森特→Grace、亚瑟→维森特、卢卡→John、亚瑟→卢卡，4 腿招牌局） | cost：血仇里家里先倒下的是谁（答 pin-john） | method：Tommy 反杀卢卡借谁的手（答 pin-aberama/Al Capone 文本项，考据定） |
| c5 | who：泄密链的第一环是谁的嘴（答 pin-finn；障眼 pin-michael 设 trap） | chain：Finn→Billy Grade→IRA（3 腿） | cost：这通电话最终要谁的命（答 pin-aberama？执行时考据——若为 Ben Younger 用文本项） |
| c6 | cost：蓝宝石的诅咒落在谁身上（答 pin-ruby） | who(trap)：给 Tommy 下"绝症"局的是谁（答 pin-mosley 买通 pin-holford，双钉串） | outcome 快盘：Tommy 会不会扣下扳机对自己（答 不会） |
| c7 | inverse 预演盘：终幕剧本最想让你以为 Tommy 会怎样（答 死于自己人之手——实际骑马入雾，文本项） | cost：烧掉大宅这一步烧掉的是什么（答 旧身份，文本项） | 长线仓平仓：c3 若建仓"蓝宝石还会带走一人"在此结算 |

另：长线仓 2 条（P1 只开 bullet：S1 建仓"坎贝尔的觊觎最终由谁清算"→c2 平仓；sapphire：c3 建仓→c6 平仓），数据挂 `THREADS` 追加 `wagerZh/En + answer + stakeWindow:{openCase,closeCase}`。**长线仓即「命运签」（吉普赛质感注入点）**：UI 用塔罗式牌面（Task 9 的盘口卡加 `.mkt-fate` 变体：牌框角饰马蹄铁/车轮、深蓝底金线），建仓时播 `fx-leaves`+`fate` 音并出 Polly 谶语，数据字段 `omenZh/En`（建仓谶语）+ `omenHitZh/En / omenMissZh/En`（平仓应验/落空）。示例（bullet 线）：

```js
omenZh:"帕姨把茶杯一转:'有颗子弹在这家人头上悬着。它认得回家的路。'",
omenEn:"Polly turns the cup: 'There's a bullet hanging over this family. It knows its way home.'",
omenHitZh:"茶渣没骗人。那颗子弹回了家。", omenHitEn:"The leaves told true. The bullet found its way home.",
omenMissZh:"这一次,茶渣也看错了。", omenMissEn:"This once, even the leaves misread."
```
- 家人评语示例（写入 clerk-voice.js，其余同格式铺满）：

```js
{ marketId:"m-c2-big", wrongZh:"Polly 把账本摔在你桌上:'你连这个家谁在流血都看不见。'",
  wrongEn:"Polly slams the ledger on your desk: 'You can't even see who in this family is bleeding.'",
  rightZh:"Polly 没说话,往你抽屉里放了一支新钢笔。",
  rightEn:"Polly says nothing — but leaves a new pen in your drawer." }
```

- [ ] **Step 1: 逐案写数据**（每案写完跑 `node test/run.mjs`，supports 引用错立刻红）；c5 样板案文本一并贴用户过第二道口吻关。
- [ ] **Step 2: 重跑仿真**（Task 7 换真数据）过门，必要时微调注码档/entryFee 常量。
- [ ] **Step 3: 结局信 5 封**（clerk-voice.js，双语各 ~150 字，含 bestBet/worstBet 占位）+ 结局屏（screens.js：铜版署名肖像 + 信纸材质 + 永不结算的"押 Tommy Shelby 的结局"尾注盘）。
- [ ] **Step 4: Commit** `feat(v4): clerk seat full content (c2-c7 markets, family remarks, ending letters)`

### Task 11: 席位厅 / 选轨 / 首启说明

**Files:**
- Modify: `src/ui/screens.js`、`src/styles.css`

**Interfaces:**
- Produces: `renderTrack()`（开局一问："这二十年,你看过吗?"→ fresh/veteran 入 `state.track`）；`renderHall()`（三把椅子：账房可入，督察/看牌人上锁卡显示"P2/P3 上桌"）；v1 迁移首启说明（`state.legacyNote` 时一条 toast："玩法已换代,旧案件进度未迁移;你看过的幕都还记得。"）；标题页三入口：入席 / 警方档案室（原自由浏览，原封不动）/ 继续
- [ ] 实现 + 浏览器走查（新档/旧档/换轨三条路径）+ Commit `feat(v4): seat hall, track select, legacy note`

### Task 12: 美术铜版统一

**Files:**
- Modify: `src/art/scene-kit.js`、`src/art/aged.js`（gdefs 补 pattern）、`src/art/tableaus.js`、`src/styles.css`

**Interfaces:**
- Produces: `svgScene(inner, opts)` 注入 `pd-halftone`（斜排线 pattern，`opts.tone` 默认 0.10）+ `pd-vignette`（径向渐变晕影）两层顶置 rect；`gdefs` 新增两个 def；全部 37 幕自动获得铜版罩面
- [ ] **Step 1: gdefs + 注入**（3 幕样张：s1-guns / s3-grace / s6-ruby 截图对比，**先测帧率**：dev 模式下 `requestAnimationFrame` 计数 10s，基线 ≥30fps 才全量）。
- [ ] **Step 2: 老 5 幕迁移**：`SVG_PROLOGUE/GUNS/GRACE/RUBY/FINALE` 用 scene-kit 重拼（保持原构图，逐幕并排截图验收），加 `.ly` 分层吃视差；`SVG_FINALE` 火焰改 `fire()` 组件获得舔动动画。
- [ ] **Step 3: 细节修缮**：`fx-scratch` 划痕位置改 `idRand(sceneId)` 派生（渲染时写入 CSS 变量 `--scr-x1/--scr-d1…`）；`.sc-scrim` 改 `linear-gradient(transparent, rgba(8,6,5,.72))`；6 处 `feTurbulence` data-URI 收敛为 `:root` 三档变量 `--noise-fine/--noise-paper/--noise-wood`。
- [ ] **Step 3b: 吉普赛氛围与角饰**：gdefs 新增角饰 defs（马蹄铁/车轮/蓝珠/黑猫剪影，铜版线稿风，各 ≤400B path）供账页页脚、席位厅、命运签牌角引用；scene-kit 新增 `caravan(x,by,sc,col)`（大蓬车剪影件：弧顶棚+双轮）与 `bonfire()`（篝火=fire()+围坐剪影），注入 s6-curse（篝火+大蓬车）与 s3-wedding（营地大蓬车远景）氛围层——正史文本零改动，只加 `.ly-mid` 层元素；s5-fog 雾密度微调。逐幕截图验收。
- [ ] **Step 4: 桌面/移动/reduced-motion 三态走查 + Commit** `art(v4): copperplate unification (halftone+vignette, tableau migration, deterministic scratches)`

### Task 13: 回归收尾 + README

**Files:**
- Modify: `README.md`、`.claude/launch.json`（dev.html 入口说明）
- Test: 全量

**Steps:**
- [x] 全套件绿；体积 ≤480KB（见 Global Constraints 的修订）。**单一入口已建**：`node test/all.mjs` 一条命令跑全部 9 套 + 千局仿真，按总失败数 exit（`--fast` 跳过构建与仿真）。
- [x] 全流程走查矩阵：新档明盘通关账房 7 案 / veteran 轨抽查（outcome 折 ×1.0、陷阱盘可点）/ 破产→Polly 借债→Garrison 插曲 / 夜中重载续上 / 换轨门禁 / 旧存档迁移 / 警方档案室三透镜 / 移动竖屏 375。
- [x] README 更新：玩法段重写（三席同桌 P1：账房席上线）、路线图勾选与 P2/P3 预告、开发方式段（`node build.mjs` / `dev.html` / `node test/all.mjs`）、「已知取舍」段（承接下方偏差记录）。
- [ ] **发布门：找 3–5 真人试玩收反馈（首案不看攻略解出率 >60%），反馈进 P2 排期**。

---

## Self-Review 记录

1. **Spec 覆盖**：设计稿 §2 共享底盘→Task 3/4/5；§3.1 账房→Task 6/8/10/11；§2.1 市场→Task 5/8；§4.1/4.3(部分)→Task 12（管线化 dev 预览已由 dev.html+manifest 覆盖最小版，画布规范校验与变体肖像激活**移入 P2**——P1 无盘口用到配角肖像，YAGNI）；§5 工程→Task 1-4；§7 验收门→Task 7/8/13。督察/看牌人席、figS v2、构图去重为 P2/P3，不在本计划。
2. **占位符扫描**：c4 method 盘与 c5 cost 盘答案标"执行时考据"——保留为显式考据步骤（Task 10 Step 1），非 TBD；其余无。
3. **类型一致性**：`oddsFor/windowOpen/marketOpen/placeBet/settleBet/parlayOdds/marketsFor` 签名在 Task 5 定义、Task 7/9/10 引用一致；`state.seats.clerk` 字段在 Task 3 定义、Task 6/9/10/11 引用一致；`L()/go()/fx()` 在 Task 4/9 定义后各处一致。

---

## 追加任务（画风拍板后，2026-08-28）

### Task 14: 场景重绘底盘（铜版插画级）
用户从三方向打样中选定 A 铜版版画插画级（打样存档 scratchpad/scene-styles/）。本任务：新建 `src/art/engrave-kit.js` 共享库——3 款排线 pattern（细/中/交叉）、烟/雾 filter 各 1、8-10 个有姿态的人物剪影组件（立/持枪/奔/倒/坐/骑/裙装/回头，铜版排线塑体积、受光边缘线）；用它把三幕样张（s1-showdown/s2-garrison/s5-fog）重绘到量产终稿质量（修正打样已知缺陷：s1 姿态硬、排线 tone 不可感知）；场景数据规格升级：每幕 `hotspots:[{kind:"advance"|"intel"|"egg", x,y, prop}]`（1 主推进 + 0-2 情报点，多热点交互）。三幕终稿 + 组件库总览页过用户视觉门后才准 T15 铺量。产物体积纪律：每幕 5-8KB、37 幕总增量 ≤120KB（在 300KB 预算内重新核算，超则回报）。

### Task 15: 批量重绘 34 幕
消费 engrave-kit，按季分包并行重绘其余 34 幕（含 5 幕老 tableau 的重构图重绘——T12 的 Step 2 已裁定跳过）；每幕逐张截图自查 + 跨包一致性审查（构图语言/明暗纪律/锚点齐全）；分季合并、每季跑全套件 + 真机帧率抽查。

### Task 16（待办，用户 2026-08-28 提出）: 全局 UI 协调统一 pass
现状各屏视觉不够协调。排期在首版试玩反馈 + T15 全量重绘落地之后执行（新美术语言定型后统一才有基准）。做法：截图走查全部界面 → 列不一致清单（间距/字阶/圆角/材质/色彩/图标语言）→ 收敛为设计 token → 逐屏套用 → 桌面与移动双端复查。与用户首版反馈意见合并处理。

---

## 收官记录（清理波，2026-08-29）

全分支终审（`final-review-report.md`）的 Critical 为 0；Important #1–#7 与"清理波购物清单"已在本波执行完毕。以下三段是终审明确要求"写进计划文档、让债务在 `.superpowers/` 之外也看得见"的部分。

### A. 交付状态补记：`hotspots` 是数据先行，不是失效功能

T14 把场景规格升级成每幕 `hotspots:[{kind:"advance"|"intel"|"egg", x,y, prop}]`，T15 给全部 37 幕写齐了（共 **74 个锚点，其中 37 个 `intel`**），`test/engrave.test.mjs` 在构建期校验 schema 与坐标范围。

**但运行时（`src/ui/scene-ui.js`）目前只渲染 `PROP_MAP` 里那一个推进物件，`intel` 热点没有入口可点。**

这是刻意分期，不是漏接线：多热点交互（点情报点 → 出一条不推进剧情的批注）本质上是在问"开盘夜的查证层要不要更细"，应当等真人试玩反馈回来再定形状；而数据写在前面，是为了美术那一轮不必回头返工。

⚠️ **后来者注意**：看到 74 个"没有调用方"的锚点时，不要当作死数据删掉。README 的「已知取舍」也记了这一条。

### B. 设计偏差记录（相对设计稿，P1 有意为之）

| # | 设计稿说的 | P1 实际 | 为什么 / 何时收 |
|---|---|---|---|
| 1 | §2.4 眼力计"直接喂结局判定" | `clerkEnding(seat, eye)` 收下 `eye` 参数但**不读**；五结局判定轴是 债务 / 代价盘连中 / 信誉 / 家底 | 判定矩阵已有四条轴，再叠一条命中率会让"押得准"和"押得狠"这两种玩法互相抵消，且 T7 仿真无法同时校准五条轴。板上仍忠实显示 `眼力 N/M`。参数位保留，等试玩数据决定它该进哪一条轴。`test/seats.test.mjs` 有一条断言明写"eye 参数被接受但不参与判定"，防止误读成 bug |
| 2 | §2.1 S4「血仇四跳链招牌局」= 沿红线拖出 4 腿吃赔率连乘 | `m-c4-chain` 落成**单选盘**（押"链子的哪一环"）；`parlayOdds` 已实现且有单测，但**无调用方** | 拖线交互（触屏 + 桌面两套手势）与多腿结算是一整块 UI 工作，不是数据问题。见下方 P2 待办第 1 条。`src/engine/market.js` 的函数注释、README 的「已知取舍」各钉了一处，避免被当成"忘了接" |
| 3 | §3.1 注码"数值随季通胀" | 三档固定 £2 / £5 / 梭哈 | 入场费已经是按家底百分比抽的（`max(£3, 10%)`），通胀压力由这条负担；再让注码也随季浮动，会让 T7 仿真的固定注码策略失去可比性，验收门就没有基线了。试玩后若发现后期注码太轻，优先调 `entryFeeRate` 而不是加档 |
| 4 | §3.1 买消息（Charlie / Curly） | 未实现 | 情报分层已由 tier-1 街面消息 / tier-2 家人私话（信誉门）承担；再加一条付费买情报会与"查证降赔率"这条主张力抢同一个决策位 |

### C. P2 待办（从本波派生的具名任务）

1. **串关拖线**（承接偏差 #2，终审 Important #5）。范围：盘口卡上的多腿选择交互（桌面拖拽 + 触屏逐点，复用自由板的 `paintStrings` 毛线渲染）、`placeBet` 的多腿凭据形状、结算时按 `parlayOdds(legs)` 连乘、账页与结局信里多腿行的展示。数据侧无需改动（`kind:"chain"` 的盘已按"链子的哪一环"写好选项，改多腿要重写这两盘的 options）。先做 c4，验证手感后再决定 c3/c5 的 chain 盘跟不跟。
2. **场景多热点交互**（承接上面 A 段）。与串关同属"交互深度"一类，建议同一轮排期，共用一次移动端手势走查。
3. **T16 a11y 收尾**（终审 Minor，已在 `progress.md` L84 立项）：`ledgerPage` / `endingLetter` 补 Esc 关闭（照抄 `betSlip` 的 `onKey` 写法）；`betSlip` 初始焦点从 × 移到第一个选项；`clerkConfirm`（借 `#dossier` 的还债 / 换轨确认框）补焦点陷阱。三处都是小改，一起做一次键盘全程走查。
4. **数值重调**（`progress.md` L62 / L87）：`loanPrincipal/loanOwed/garrisonRefill = 18/21/16` 是 T7 仿真的"Fix 轮"值，标记为临时。`test/seats.test.mjs` 已加一条**字面量快照断言**把这三个数钉住——重调时那条断言会红，这是设计意图（让重调成为一次可见、可复审的改动），不是测试写死了。一并复核"还债 → 再进夜被抽入场费 → 触发 garrison 回血"这条链路是否被玩家当成刷钱路子。
5. **P2×5 美术修饰 + 节奏建议**（`progress.md` L96）：与用户的全家福 review 反馈合并处理。
6. **入场费不进账本**：入场费扣的是家底，但不写 ledger 行，所以账页的「盈亏合计」永远对不上家底的实际变化。P1 可接受（账页记的是"下注这门生意"的盈亏），但试玩者大概率会问；考虑每夜补一行费用记账。

> 本波**不做**的事，均为上表已记录的有意延期：串关本体、T16 a11y、P2×5 美术修饰、贷款数值重调。

### P2 待办追加（终审复审建议，2026-08-29）
- build.mjs 增加 `--require-minify`（CI 亦然）：esbuild 回退裸拼接时 exit 1 报原因（本轮实测发生过一次静默回退，仅靠检查数变化才被发现）；build.test 断言 stdout 含 "-> minified"
- 删除 `CASES[].steps` 死数据（6KB，零运行时读者）及 run.mjs:95 / route.test:110 两处把死数据钉成活内容的断言
