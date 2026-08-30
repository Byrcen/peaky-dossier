// T16 a11y 收尾(plan-p1「P2 待办」第 3 条)的结构断言。
//
// 键盘走查是"跑起来才试得出"的事,但走查当天绿了,半年后有人重写关闭路径、
// 忘了摘 keydown 监听或忘了 Esc,肉眼未必再走一遍。这一套把三处修复的接线
// 钉成文本层面的检查:
//
//   1. 四个 aria-modal 遮罩(betSlip / ledgerPage / endingLetter / clerkConfirm)
//      都走共用的 _modalFocus 焦点陷阱;
//   2. betSlip 的初始焦点给第一个选项(.slip-opt),不给 header 里的 ×;
//   3. ledgerPage / endingLetter / clerkConfirm 都听 Esc,且每个 document 级
//      keydown 监听都有对应的摘除 —— 挂了不摘,下一屏还会被上一屏的 Esc 关掉。
//
// 全部是文本检查,不需要浏览器。
import { readFileSync } from 'node:fs';

let checks = 0, fails = 0;
const ok = (c, m) => { checks++; if (!c) { fails++; console.error('FAIL:', m); } };

/* 注释里提到 addEventListener / Escape 的句子不算调用点 —— 剃掉块注释,行号不变。 */
function stripBlockComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '));
}
const MARKET = stripBlockComments(readFileSync('src/ui/market-ui.js', 'utf8'));
const LEDGER = stripBlockComments(readFileSync('src/ui/ledger.js', 'utf8'));
const SEAT   = stripBlockComments(readFileSync('src/ui/seat-screens.js', 'utf8'));
const SCREENS= stripBlockComments(readFileSync('src/ui/screens.js', 'utf8'));

/* ---------- 1. 共用焦点陷阱:一处定义,四处调用 ---------- */
ok(/function _modalFocus\(dlg, onTeardown, initialSel\)/.test(MARKET),
  '_modalFocus 应接受 initialSel 第三参(betSlip 初始焦点靠它)');
ok(/dlg\.querySelector\(initialSel\)/.test(MARKET),
  '_modalFocus 应优先聚焦 initialSel 命中的控件');
ok(/_modalFocus\(ov,/.test(MARKET),   'betSlip 应挂 _modalFocus');
ok(/_modalFocus\(el,/.test(LEDGER),   'ledgerPage 应挂 _modalFocus');
ok(/_modalFocus\(el,/.test(SEAT),     'endingLetter 应挂 _modalFocus');
ok(/_modalFocus\(d,/.test(SCREENS),   'clerkConfirm 应挂 _modalFocus(借 #dossier 的确认框也要陷阱)');

/* ---------- 2. betSlip 初始焦点 = 第一个选项 ---------- */
ok(/_modalFocus\(ov,[\s\S]{0,600}?\}, '\.slip-opt'\)/.test(MARKET),
  "betSlip 的 _modalFocus 应传 '.slip-opt' 作初始焦点(键盘用户进来是为了押,不是为了关)");

/* ---------- 3. Esc 关闭 + 监听对称 ---------- */
[['ledgerPage', LEDGER], ['endingLetter', SEAT], ['clerkConfirm', SCREENS]].forEach(([name, src]) => {
  ok(/e\.key\s*===?\s*['"]Escape['"]/.test(src), name + ' 应听 Escape');
});
/* clerkConfirm 的 Esc 语义 = 「算了」:走 onCancel,不走 onOk(Esc 确认掉一笔还债是事故) */
ok(/Escape[\s\S]{0,120}?fin\(onCancel\)/.test(SCREENS),
  'clerkConfirm 的 Esc 应走 onCancel');
/* 每个 document 级 keydown 监听都要有摘除。数量必须相等 —— 只挂不摘,
   遮罩关掉后残留的监听会把后面无关屏幕的 Esc 也吃掉。 */
[['market-ui', MARKET], ['ledger', LEDGER], ['seat-screens', SEAT], ['screens', SCREENS]].forEach(([name, src]) => {
  const adds    = (src.match(/document\.addEventListener\(\s*["']keydown["']/g) || []).length;
  const removes = (src.match(/document\.removeEventListener\(\s*["']keydown["']/g) || []).length;
  ok(adds === removes, name + '.js 的 document keydown 挂/摘应成对(挂 ' + adds + ' 摘 ' + removes + ')');
});

/* ---------- 4. clerkConfirm 的对话框语义 ---------- */
ok(/class="verdict cold" role="dialog" aria-modal="true"/.test(SCREENS),
  'clerkConfirm 的判决纸应带 role="dialog" aria-modal(写在临时 innerHTML 上,不污染常驻 #dossier)');

console.log(`a11y.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
