#!/usr/bin/env node
/* tools_gen_og.mjs — regenerate og.png (1200x630 share card) from the game's own v4 art.
   Replaces the old tools_gen_og.py, which hand-painted a v3-era silhouette skyline in
   PIL — none of that art exists in the shipped game any more. This version pulls REAL
   assets straight out of the data layer (scene copperplate art, Tier A hand portraits)
   through the same vm-sandbox loader pattern test/run.mjs uses to test them, composes
   them into an HTML card styled off styles.css's own tokens (paper/gold/halftone), and
   rasterizes that card with headless Chrome so the card is always in sync with whatever
   the game currently looks like — no more hand-drawn stand-ins to go stale.

   Usage: node tools_gen_og.mjs   (writes og.png in the repo root)
   Requires: Google Chrome (path below, override with CHROME_PATH env var) + network
   access for the Google Fonts the card borrows from src/shell.html. */
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { JS_ORDER } from './build-manifest.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT_PNG = path.join(ROOT, 'og.png');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

/* --- load the DOM-less data/art layer in a vm sandbox (same subset test/run.mjs uses:
   everything except src/ui/* and src/audio/audio.js, which need a real document/AudioContext).
   Unlike test/run.mjs's loadSandbox(), we hand in a minimal fake `document` so
   src/art/aged.js's injectGDefs() actually runs and we can capture the exact shared
   <defs> markup (halftone, pd-halftone, pd-vignette, the orn- ornaments, photofade,
   photosheen) it builds — the same defs every in-game inline SVG relies on via
   url(#...), captured here instead of hand-copied so this script can't drift from
   aged.js. */
const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
let sharedDefsHtml = '';
const fakeDocument = {
  getElementById(){ return null; },
  createElement(){ return { style: {}, setAttribute(){}, innerHTML: '' }; },
  body: { appendChild(el){ sharedDefsHtml = el.innerHTML; } },
};
const ctx = vm.createContext({ console, localStorage: undefined, document: fakeDocument });
for (const p of DOMLESS) vm.runInContext(readFileSync(path.join(ROOT, p), 'utf8'), ctx, { filename: p });
ctx.injectGDefs();
if (!sharedDefsHtml.includes('pd-halftone')) throw new Error('injectGDefs() capture failed — no pd-halftone in captured defs');

const G = ctx;

/* --- picks (per task brief: strongest redrawn scenes + Tier A portraits) --- */
const SCENE_PICKS = ['s1-showdown', 's2-garrison', 's3-grace', 's6-finale'];

function scene(id){
  const s = G.SCENES.find(x => x.id === id);
  if (!s) throw new Error('unknown scene id: ' + id);
  return s;
}
/* explicit x/y/rot per portrait (not CSS nth-child — the .string <svg> that shares
   .board as a sibling shifts child indices, which silently broke nth-child positioning
   in an earlier pass: Polly's frame matched no rule and fell back to static flow,
   landing on top of Tommy's slot. Inline positions sidestep that class of bug entirely). */
const PORTRAIT_LAYOUT = [
  { id: 'tommy', x: 0, y: 10, rot: -5 },
  { id: 'grace', x: 132, y: 0, rot: 4 },
  { id: 'polly', x: 264, y: 36, rot: -3 },
];
function portraitFrame({ id, x, y, rot }){
  const c = G.CHARACTERS.find(ch => ch.id === id);
  const svg = '<svg viewBox="0 0 86 84" preserveAspectRatio="xMidYMid slice">' + G.portraitSvg(id) + '</svg>';
  return `<div class="pf" style="left:${x}px;top:${y}px;--rot:${rot}deg"><div class="pf-photo">${svg}</div><div class="pf-cap">${c.nameZh}</div></div>`;
}
function pinDot({ x, y }){
  return `<div class="pin" style="left:${x + 46}px;top:${y - 8}px"></div>`;
}
function sceneStrip(id){
  const s = scene(id);
  return `<figure class="sf"><div class="sf-art">${s.art}</div><figcaption>${s.titleZh}</figcaption></figure>`;
}

const portraitsHtml = PORTRAIT_LAYOUT.map(portraitFrame).join('');
const pinsHtml = PORTRAIT_LAYOUT.map(pinDot).join('');
const scenesHtml = SCENE_PICKS.map(sceneStrip).join('');

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Special+Elite&family=Oswald:wght@500;600;700&family=Playfair+Display:wght@600;700;800&display=swap">
<style>
:root{--soot:#14110e;--board:#221c16;--paper:#ece0c0;--ink:#2a2017;--ember:#c2592a;--amber:#e0a64e;--blood:#a3231d;--string:#a3453a;--brass:#c2922f;--manila:#dac8a0;
 --serif:Georgia,'Times New Roman',serif;--type:'Special Elite',Courier,monospace;--disp:'Playfair Display',Georgia,serif;--stencil:'Oswald',sans-serif;}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden;background:var(--soot)}
.card{position:relative;width:1200px;height:630px;background:radial-gradient(120% 100% at 78% 8%,#3a2412 0%,#221c16 38%,#14110e 78%);overflow:hidden;font-family:var(--serif)}
.tex{position:absolute;inset:0;z-index:5;pointer-events:none}
.top{position:relative;z-index:2;padding:46px 56px 0 58px}
.kicker{display:flex;align-items:center;gap:12px;font-family:var(--stencil);font-size:15px;letter-spacing:.32em;color:var(--amber);text-transform:uppercase}
.kicker .rule{width:56px;height:2px;background:var(--blood)}
h1{font-family:var(--disp);font-weight:800;font-size:76px;line-height:1.05;color:#f7ecd4;margin:18px 0 10px;text-shadow:0 3px 18px rgba(0,0,0,.55)}
.sub-en{font-family:var(--stencil);font-weight:600;font-size:23px;letter-spacing:.16em;color:var(--brass);text-transform:uppercase}
.sub-zh{font-family:var(--type);font-size:16px;color:#c9b98f;margin-top:10px;letter-spacing:.04em}
.years{position:absolute;right:58px;top:52px;text-align:right;font-family:var(--type);font-size:14px;color:#a89670;letter-spacing:.08em}
.years b{display:block;font-family:var(--stencil);font-size:13px;color:var(--amber);letter-spacing:.22em;margin-bottom:4px}

/* pinned photo cluster, upper right — corkboard motif in miniature */
.board{position:absolute;right:64px;top:150px;width:400px;height:230px;z-index:3}
.string{position:absolute;inset:0;overflow:visible}
.pf{position:absolute;width:110px;transform:rotate(var(--rot));filter:drop-shadow(0 10px 16px rgba(0,0,0,.55))}
.pf-photo{background:var(--paper);padding:6px 6px 0;border:1px solid #b6a47a}
.pf-photo svg{display:block;width:100%;height:auto;aspect-ratio:86/84}
.pf-cap{font-family:var(--type);font-size:12px;color:var(--ink);text-align:center;padding:5px 2px 7px;background:var(--paper)}
.pin{position:absolute;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 32% 30%,#e6bf6a,var(--brass) 60%,#7a5a1c);box-shadow:0 2px 3px rgba(0,0,0,.6);z-index:4}

/* film-strip of scene stills along the bottom edge */
.strip{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;gap:9px;padding:0 40px 32px;background:linear-gradient(180deg,rgba(20,17,14,0) 0%,rgba(20,17,14,.7) 30%,rgba(10,8,6,.97) 100%)}
.strip{padding-top:150px}
.sf{flex:1;background:#0c0a07;border:1px solid #4a3a24;box-shadow:0 8px 20px rgba(0,0,0,.5)}
.sf-art{width:100%;height:158px;overflow:hidden;position:relative}
.sf-art svg{display:block;width:100%;height:100%}
.sf-art::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 22px rgba(0,0,0,.7)}
.sf figcaption{font-family:var(--stencil);font-size:12px;letter-spacing:.08em;color:var(--amber);background:#1a140c;padding:7px 10px;border-top:1px solid #4a3a24}

.frame{position:absolute;inset:14px;border:1px solid rgba(224,166,78,.5);pointer-events:none;z-index:6}
.frame2{position:absolute;inset:20px;border:1px solid rgba(224,166,78,.22);pointer-events:none;z-index:6}
</style></head>
<body>
<div class="card">
  <svg class="tex" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    ${sharedDefsHtml}
    <rect width="1200" height="630" fill="url(#pd-halftone)" opacity="0.05"/>
    <rect width="1200" height="630" fill="url(#pd-vignette)" opacity="0.9"/>
  </svg>
  <div class="top">
    <div class="kicker"><span class="rule"></span>案卷 · CASE FILE</div>
    <h1>浴血黑帮 &middot; 卷宗</h1>
    <div class="sub-en">Peaky Blinders Dossier</div>
    <div class="sub-zh">谢尔比家二十年 &middot; 六季全剧情 &middot; 铜版画互动叙事</div>
  </div>
  <div class="years"><b>1919&ndash;1934</b>S1&ndash;S6 &middot; 七宗案卷</div>
  <div class="board">
    <svg class="string" viewBox="0 0 400 230"><path d="M55 92 L187 66 L319 118" fill="none" stroke="#a3453a" stroke-width="2" opacity="0.75"/></svg>
    ${portraitsHtml}
    ${pinsHtml}
  </div>
  <div class="strip">${scenesHtml}</div>
  <div class="frame"></div><div class="frame2"></div>
</div>
</body></html>`;

const workdir = mkdtempSync(path.join(tmpdir(), 'peaky-og-'));
const htmlPath = path.join(workdir, 'card.html');
writeFileSync(htmlPath, html);

execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--default-background-color=00000000',
  '--window-size=1200,630',
  '--screenshot=' + OUT_PNG,
  '--virtual-time-budget=3000',
  'file://' + htmlPath,
], { stdio: 'inherit' });

rmSync(workdir, { recursive: true, force: true });
console.log('wrote', OUT_PNG);
