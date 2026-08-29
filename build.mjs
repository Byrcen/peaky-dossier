import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { JS_ORDER } from './build-manifest.mjs';

/* --require-minify(亦认 CI 环境变量,任意非空值即视为"在 CI 里"):
   一次真实事故是 esbuild 偶发超时,build.mjs 按设计静默回退裸拼接 —— 产物依旧
   是合法、能跑的 576KB 单文件,唯一的信号是控制台一行 WARN 和检查数变化,结果
   在那次发布里被直接放过。这个开关把"回退本身"钉成硬失败:只要走到 catch 分支
   (esbuild 路径失败),不管产物实际多大,直接 exit 1 打印 fallbackReason。故意不按
   体积门槛判断 —— 裸拼接产物完全可能小于 480KB(比如某次改动本身就在瘦身),体积
   合格不代表 minify 没有静默失败,两件事必须分开判断。 */
const requireMinify = process.argv.includes('--require-minify') || !!process.env.CI;

const shell = readFileSync('src/shell.html','utf8');
const css = readFileSync('src/styles.css','utf8');
const jsRaw = JS_ORDER.map(p => `/* == ${p} == */\n` + readFileSync(p,'utf8')).join('\n');

const rawOut = shell
  .replace('<!--STYLES-->', () => `<style>\n${css}\n</style>`)
  .replace('<!--SCRIPTS-->', () => `<script>\n${jsRaw}\n</script>`);
const rawKb = Buffer.byteLength(rawOut)/1024;

/* 构建期 minify(T17):esbuild 只在 build 期通过 npx 调用,不进 runtime 依赖,
   package.json 保持不存在 —— 仓库对 npm 零依赖。
   --charset=utf8 是关键:esbuild 默认把非 ASCII(中文文案占本仓大头)转义成
   \uXXXX,单字符从 3 字节 UTF-8 膨胀到 ~6 字节转义串,足以吃掉大半 minify 收益。
   非 module/非 --bundle 的 stdin transform 视输入为"脚本"而非"模块":顶层
   function/var 声明保留原名(仓库靠这些顶层名跨文件共享 + 供 __selftest 用),
   仅函数体内的局部标识符被压缩器改名 —— 用一段探针脚本实测确认过这一行为,
   见 task-17 report。因此可以放心用完整 --minify(含 identifiers)而不必退让到
   只用 --minify-whitespace --minify-syntax。 */
function esbuildMinify(input, loader){
  return execFileSync('npx', ['--yes','esbuild','--minify','--target=es2017','--charset=utf8',`--loader=${loader}`], {
    input, encoding: 'utf8', maxBuffer: 128*1024*1024, timeout: 120000,
  });
}

let cssOut = css, jsOut = jsRaw, minified = true, fallbackReason = '';
try {
  jsOut = esbuildMinify(jsRaw, 'js');
  cssOut = esbuildMinify(css, 'css');
} catch (err) {
  minified = false;
  fallbackReason = (err && err.message) ? err.message.split('\n')[0] : String(err);
  cssOut = css; jsOut = jsRaw;
  if (requireMinify) {
    console.error(`FAIL: --require-minify set, esbuild minify unavailable, refusing raw-concat fallback (${fallbackReason})`);
    process.exit(1);
  }
  console.warn(`WARN: esbuild minify unavailable, falling back to raw concat (${fallbackReason})`);
}

const out = shell
  .replace('<!--STYLES-->', () => `<style>\n${cssOut}\n</style>`)
  .replace('<!--SCRIPTS-->', () => `<script>\n${jsOut}\n</script>`);
writeFileSync('index.html', out);
const kb = Buffer.byteLength(out)/1024;
console.log(`index.html: raw ${rawKb.toFixed(1)}KB -> ${minified ? 'minified' : 'RAW (fallback)'} ${kb.toFixed(1)}KB`);

/* 预算 300 → 480KB(裸拼接,历史记账,见 git blame)→ 480KB(minify 产物,T17 落地):
   构建期 minify(esbuild --minify --charset=utf8,JS+CSS)把裸 522.6KB 产物压到
   ~411KB,重新把预算收紧到 480KB。minify 失败时(离线等)回退裸拼接不受此预算
   约束 —— 只警告,不 fail,因为那种情况下体积超标是环境问题不是代码问题。 */
if (minified) {
  if (kb > 480) { console.error('FAIL: >480KB budget (minified product)'); process.exit(1); }
} else {
  console.warn(`WARN: raw-concat fallback is ${kb.toFixed(1)}KB — 480KB budget not enforced for this build (esbuild unavailable).`);
}
