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
if (kb > 480) { console.error('FAIL: >480KB budget'); process.exit(1); }
