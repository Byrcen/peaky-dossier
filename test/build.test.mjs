import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { JS_ORDER } from '../build-manifest.mjs';

/* T17 minify 安全回归:build.mjs 用 esbuild 在非 module/非 --bundle 的 stdin
   transform 模式下 --minify 整个仓库,这套仓库的所有跨文件共享全靠顶层
   function/var 声明的"隐式全局"(sloppy-mode script,无 import/export)。
   esbuild 在这个模式下只重命名函数体内的局部标识符,不动顶层声明名 ——
   但这是从 esbuild 行为里"实测"出来的事实,不是文档保证的契约,版本升级
   有可能改变默认行为。这个测试把"跑完 build.mjs 后,产物里这些全局名还在"
   钉成断言,minify 配置一旦跑偏(比如手滑加了 --bundle 或换了模块模式)就会
   在这里先炸,而不是等到浏览器里静默变砖。*/

let checks = 0, fails = 0;
function ok(cond, msg){
  checks++;
  if (!cond) { fails++; console.error('FAIL:', msg); }
}

/* build.mjs 内部对 esbuild 的调用是 execFileSync('npx', [...])(见 build.mjs),
   不带 stdio 覆盖 —— 这类调用默认把子进程 stderr 原样透传给自己的 stderr,
   而不是塞进返回值。execFileSync 只返回 stdout,拿不到这层透传的 stderr;
   换成 spawnSync 才能把这条"孙进程 stderr → build.mjs stderr → 这里"的链路
   接住,实测校验见 task 报告(嵌套 execFileSync 的 stderr 会被外层 spawnSync
   的 result.stderr 完整捕获)。用它来给 esbuild 的 duplicate-object-key 之类
   警告钉一道"零警告"门槛:任何未来在 src/data 里手滑复制粘贴出重复 key 的
   回归,都会在这里直接炸,而不是被 build.mjs 悄悄放过又在浏览器里出岔子。 */
/* dev.html 是 build-manifest 的手工副本(dev 用逐个 <script src> 直跑,不经构建)。
   两边不同步是静默 bug:build 出来的产物好好的,dev.html 里却因为顺序不对而
   ReferenceError —— 而且只在加载期求值的那几个文件上才炸(engine/save.js 的
   `var state=load()` 要 seats.js 的 CLERK_TUNING 先就位)。逐项比对钉死。 */
{
  const devHtml = readFileSync(new URL('../dev.html', import.meta.url), 'utf8');
  const devOrder = [...devHtml.matchAll(/<script\s+src="([^"]+)"><\/script>/g)].map(m => m[1]);
  ok(devOrder.join('|') === JS_ORDER.join('|'),
    `dev.html 的 <script src> 顺序须与 build-manifest.mjs 的 JS_ORDER 完全一致\n  manifest: ${JS_ORDER.join(', ')}\n  dev.html: ${devOrder.join(', ')}`);
}

const buildProc = spawnSync('node', ['build.mjs'], { encoding: 'utf8', cwd: new URL('..', import.meta.url) });
const buildOut = buildProc.stdout || '';
const buildErr = buildProc.stderr || '';
console.log(buildOut.trim());
if (buildErr.trim()) console.error(buildErr.trim());

ok(buildProc.status === 0, `build.mjs 应以退出码 0 结束(实际 ${buildProc.status})`);
ok(!/\[WARNING\]/.test(buildErr), `esbuild 阶段不应产出任何 [WARNING](实测 stderr:\n${buildErr})`);
ok(!/duplicate-object-key/.test(buildErr), 'esbuild stderr 不应包含 duplicate-object-key(scenes.js 里应无重复的对象字面量 key)');

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const wasMinified = /minified/.test(buildOut);

/* 顶层全局按名存在(即便被 esbuild 合并进同一条逗号分隔的 var 声明,子串仍在):
   跨文件依赖(engine/ui 读 data 层的 CASES/SCENES,__selftest 从 console 里点名调) */
for (const name of ['boot(', 'route=', 'CASES=', 'SCENES=', 'CHARACTERS=', 'oddsFor(', 'clerkEnding(', 'portraitSvg(', '__selftest(']) {
  ok(html.includes(name), `产物里应保留全局名 ${name}`);
}

/* 单文件产物:一次 fetch 即完整,没有被拆成外链 <script src> / <link href> */
ok(!/<script\s+src=/.test(html), '不应出现外链 <script src=>(仍须是单文件)');
ok(!/<link\s+rel=["']stylesheet["']\s+href=(?!"https:\/\/fonts)/.test(html), '不应出现本地外链样式表(Google Fonts 除外)');

/* shell.html 本就没有内联事件属性,minify 不应凭空造出一个 */
ok(!/<[a-z][^>]*\son[a-z]+=/i.test(html.split('<script>')[0]), 'HTML 骨架部分不应出现内联 on*= 事件属性');

const kb = Buffer.byteLength(html) / 1024;
if (wasMinified) {
  ok(kb <= 480, `minified 产物应 ≤480KB budget(实测 ${kb.toFixed(1)}KB)`);
} else {
  console.warn(`WARN: 本次跑的是 raw-concat 回退(esbuild 不可用),跳过 480KB 断言,实测 ${kb.toFixed(1)}KB`);
}

/* --require-minify(终审复审建议追加,见 plan-p1.md「P2 待办追加」):
   T17 的自动回退是把双刃剑 —— 离线/无 npm 网络时保住"仍能出个能跑的 index.html",
   但也意味着 esbuild 偶发超时之类的瞬时故障会被静默吞掉,直到有人碰巧盯着检查数
   变化才发现。本轮真实发生过一次:esbuild 超时 → 裸拼接 576KB 产物悄悄发布。
   这里直接用真实 flag 再跑一次 build.mjs,断言 stdout 里出现 "-> minified "
   (注意尾随空格,把它和 "RAW (fallback)" 分支的文案在字符串层面隔开) —— 这样
   往后不管谁改了这行日志文案,只要断言的检查数一并跟着掉,就不会静默失效。 */
{
  const flagProc = spawnSync('node', ['build.mjs', '--require-minify'], { encoding: 'utf8', cwd: new URL('..', import.meta.url) });
  const flagOut = flagProc.stdout || '';
  const flagErr = flagProc.stderr || '';
  if (flagOut.trim()) console.log(flagOut.trim());
  if (flagErr.trim()) console.error(flagErr.trim());
  ok(flagProc.status === 0, `build.mjs --require-minify 应以退出码 0 结束(实际 ${flagProc.status})`);
  ok(flagOut.includes('-> minified '), `build.mjs --require-minify 的 stdout 应包含 "-> minified "(实际:\n${flagOut})`);
}

console.log(`checks: ${checks}, failures: ${fails}`);
process.exit(fails ? 1 : 0);
