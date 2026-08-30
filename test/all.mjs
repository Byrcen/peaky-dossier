/* 全套件单一入口 —— `node test/all.mjs`
 *
 * 在这之前,跑全绿要记住八个文件名:run.mjs 跑掉一大半断言,另外七套只有知道名字的人
 * 才跑得到。少跑一套等于没跑 —— 这个入口把"跑全"变成默认动作。
 *
 * 每套仍是独立进程(各自 vm sandbox、各自 process.exit),这里只负责挨个 spawn、
 * 收集退出码与 "checks: N, failures: M" 汇总行,最后按总失败数决定自己的退出码。
 *
 * 用法:
 *   node test/all.mjs            全套(含 build 与 sim,较慢:sim 跑 4 seed × 1000 局)
 *   node test/all.mjs --fast     跳过 build(会重写 index.html)与 sim(数十秒)
 *   node test/all.mjs --list     只列出套件,不跑
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

/* slow:build 会真的跑一次 build.mjs 并重写 index.html;sim 是千局蒙特卡洛经济门。
   两者都属于"发版前必须跑",但改一行数据时不想每次等,所以给 --fast 一条路。 */
const SUITES = [
  { file: 'test/run.mjs',             label: '数据完整性 / 回查',        slow: false },
  { file: 'test/save.test.mjs',       label: '存档 v2 + 迁移 + 开盘夜',  slow: false },
  { file: 'test/market.test.mjs',     label: '市场引擎',                slow: false },
  { file: 'test/seats.test.mjs',      label: '账房经济 + 结局判定',      slow: false },
  { file: 'test/route.test.mjs',      label: '路由状态机 + i18n',       slow: false },
  { file: 'test/cases-data.test.mjs', label: '盘口 / 命运签 / 结局信数据', slow: false },
  { file: 'test/engrave.test.mjs',    label: '铜版场景 + 热点 schema',   slow: false },
  { file: 'test/motion.test.mjs',     label: '过渡材质 / reduced-motion', slow: false },
  { file: 'test/a11y.test.mjs',       label: '焦点陷阱 / Esc 关闭接线',   slow: false },
  { file: 'test/build.test.mjs',      label: '构建 + minify 安全 + 体积', slow: true  },
  { file: 'test/sim.mjs',             label: '千局经济仿真(验收门)',     slow: true  },
];

const argv = process.argv.slice(2);
const fast = argv.includes('--fast');
const suites = SUITES.filter(s => !(fast && s.slow));

if (argv.includes('--list')) {
  SUITES.forEach(s => console.log(`${s.slow ? 'slow' : 'fast'}  ${s.file.padEnd(26)} ${s.label}`));
  process.exit(0);
}

/* "checks: 785, failures: 0" / "route.test: 77 checks, 0 failures" —— 两种格式都出现过,
   两条都认。认不出来就只报退出码,不假装知道数量。 */
function parseCounts(out) {
  let m = out.match(/checks:\s*(\d+),\s*failures:\s*(\d+)/);
  if (m) return { checks: +m[1], failures: +m[2] };
  m = out.match(/(\d+)\s*checks,\s*(\d+)\s*failures/);
  if (m) return { checks: +m[1], failures: +m[2] };
  return null;
}

const results = [];
let totalChecks = 0, totalFailures = 0, hardFails = 0;

for (const s of suites) {
  const started = Date.now();
  const p = spawnSync('node', [s.file], { cwd: ROOT, encoding: 'utf8' });
  const out = (p.stdout || '') + (p.stderr || '');
  const counts = parseCounts(out);
  const ms = Date.now() - started;
  const bad = p.status !== 0;

  if (counts) { totalChecks += counts.checks; totalFailures += counts.failures; }
  if (bad) hardFails++;

  results.push({ ...s, status: p.status, counts, ms, out });

  const tally = counts ? `${String(counts.checks).padStart(5)} checks, ${counts.failures} failures` : '(no tally line)';
  console.log(`${bad ? 'FAIL' : ' ok '}  ${s.file.padEnd(26)} ${tally}  ${String(ms).padStart(6)}ms  ${s.label}`);

  /* 失败的套件才把它自己的输出摊开 —— 全绿时这个入口应该只有九行。 */
  if (bad) {
    console.log('\n----- ' + s.file + ' output -----');
    console.log(out.trimEnd());
    console.log('----- end ' + s.file + ' -----\n');
  }
}

console.log('');
console.log(`suites: ${results.length}${fast ? ` (--fast: skipped ${SUITES.length - suites.length} slow)` : ''}`);
console.log(`checks: ${totalChecks}, failures: ${totalFailures}`);
if (hardFails) console.log(`suites failing: ${results.filter(r => r.status !== 0).map(r => r.file).join(', ')}`);
console.log(hardFails ? 'RESULT: FAIL' : 'RESULT: PASS');

process.exit(hardFails ? 1 : 0);
