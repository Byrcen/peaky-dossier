import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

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

const buildOut = execFileSync('node', ['build.mjs'], { encoding: 'utf8', cwd: new URL('..', import.meta.url) });
console.log(buildOut.trim());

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

console.log(`checks: ${checks}, failures: ${fails}`);
process.exit(fails ? 1 : 0);
