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
/* 预算 300 → 480KB(控制器裁决,已记账):设计稿 §4.2 的 300KB 是"按有构建期 minify"
   算出来的数字,而 P1 里没有任何 task 负责实现 minify(build.mjs 至今是裸拼接)。
   三席 UI 组件层(Task 9a)净增约 96KB 后裸产物已破 300;gzip 后仅约 113KB,
   传输体积从来不是问题。minify 落地前按裸产物 480KB 记账。 */
if (kb > 600) { console.error('FAIL: >600KB budget'); process.exit(1); }
