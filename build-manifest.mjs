/* 唯一的加载顺序清单：dev.html（逐个 <script src>）、build.mjs（拼接）、
   test/*（vm sandbox）三方共用。改这里必须同步改 dev.html ——
   test/build.test.mjs 会把两边逐项比对，不同步直接红。

   顺序只有一条硬约束：**声明必须先于加载期求值**。除 engine/save.js 外，
   所有文件的顶层都只是声明（函数 / 常量字面量），谁先谁后都行；save.js 的顶层
   有一句 `var state=load()`，会立刻跑进 freshState()，而 freshState() 读
   CLERK_TUNING.startWealth，所以 engine/seats.js 必须排在它前面。 */
export const JS_ORDER = [
  'src/art/aged.js','src/art/tableaus.js','src/art/scene-kit.js','src/art/engrave-kit.js',
  'src/data/world.js','src/data/scenes.js','src/data/threads.js',
  'src/data/cases.js','src/data/props.js','src/data/clerk-voice.js','src/data/i18n.js',
  'src/engine/seats.js','src/engine/save.js','src/audio/audio.js',
  'src/engine/market.js','src/engine/rules.js',
  'src/art/portraits.js',
  'src/ui/fx.js','src/ui/render.js','src/ui/scene-ui.js','src/ui/board.js',
  'src/ui/market-ui.js','src/ui/ledger.js','src/ui/screens.js','src/ui/seat-screens.js','src/ui/boot.js',
];
