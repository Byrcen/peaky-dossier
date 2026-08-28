// Task 4: route state machine + i18n (L/t) — self-contained sandbox test.
// Does NOT import test/run.mjs. Loads the DOM-less bundle plus src/ui/render.js,
// which is the one ui file whose top level is pure declarations (no document access),
// so nextRoute/go/render can be defined in the sandbox without a DOM.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p,'utf8'), ctx, {filename:p});
  vm.runInContext(readFileSync('src/ui/render.js','utf8'), ctx, {filename:'src/ui/render.js'});
  return ctx;
}

let checks = 0, fails = 0;
const ok = (c,m)=>{ checks++; if(!c){ fails++; console.error('FAIL:',m); } };

const G = loadSandbox();

// === brief §Step 1 cases (verbatim) ===
ok(G.nextRoute({screen:"title"},{screen:"hall"}).screen==="hall", 'route merge');
G.lang = "zh"; ok(G.L({nameZh:"波莉",nameEn:"Polly"},"name")==="波莉", 'L() zh');
G.lang = "en"; ok(G.L({nameZh:"波莉",nameEn:"Polly"},"name")==="Polly", 'L() en');
G.lang = "en"; ok(G.L({nameZh:"只有中文"},"name")==="只有中文", 'L() falls back to Zh');
G.lang = "zh";

// === nextRoute: merge / delete / purity ===
{
  const cur = {screen:"board", caseId:"c1-mole", sceneId:"s1-guns"};
  const out = G.nextRoute(cur, {screen:"scene", sceneMode:"scout"});
  ok(out.screen==="scene" && out.sceneMode==="scout", 'nextRoute adds+overwrites keys');
  ok(out.caseId==="c1-mole" && out.sceneId==="s1-guns", 'nextRoute keeps untouched keys');
  ok(cur.screen==="board" && cur.sceneMode===undefined, 'nextRoute does not mutate cur (pure)');
  ok(out!==cur, 'nextRoute returns a new object');
}
{
  const out = G.nextRoute({screen:"board", caseId:"c1-mole", sceneId:"x"}, {caseId:null, sceneId:null});
  ok(!("caseId" in out) && !("sceneId" in out), 'null patch value deletes the key');
  ok(out.screen==="board", 'delete-patch leaves other keys alone');
}
{
  // null deletes; undefined-valued own key also assigns (documented: only null deletes)
  const out = G.nextRoute({screen:"board", caseId:"c1"}, {caseId:undefined});
  ok("caseId" in out && out.caseId===undefined, 'undefined assigns (does NOT delete) — only null deletes');
}
ok(G.nextRoute(null,{screen:"title"}).screen==="title", 'nextRoute tolerates null cur');
ok(G.nextRoute({screen:"title"},null).screen==="title", 'nextRoute tolerates null patch');
ok(Object.keys(G.nextRoute({},{})).length===0, 'nextRoute of empties is empty');
{
  // deleting a key that is not present is a no-op, not a crash
  const out = G.nextRoute({screen:"title"},{caseId:null});
  ok(out.screen==="title" && !("caseId" in out), 'deleting an absent key is a no-op');
}

// === route defaults + reserved screen ids ===
ok(G.route && G.route.screen==="title", 'initial route is the title screen');
["title","track","hall","board","scene","ledger","ending"]
  .forEach(s => ok(G.ROUTE_SCREENS.indexOf(s)>-1, 'ROUTE_SCREENS reserves "'+s+'"'));
// the retired deduction flow's two screens are GONE, not merely unreachable — if a
// stray go({screen:"casebook"}) ever comes back, this catches it at build time.
["casebook","archive"]
  .forEach(s => ok(G.ROUTE_SCREENS.indexOf(s)===-1, 'ROUTE_SCREENS no longer carries the retired "'+s+'" screen'));
ok(G.ROUTE_SCREENS.length===7, 'ROUTE_SCREENS is exactly the 7 live screens');
// #casebook stays in ROUTE_SECTIONS: it is a DOM container id (the host for the
// track / hall / ending full-page screens), not a route screen.
ok(G.ROUTE_SECTIONS.join(",")==="title,board,scene,casebook", 'ROUTE_SECTIONS matches shell.html sections');

// === L() / LAlt() ===
{
  G.lang = "zh";
  ok(G.L({titleZh:"枪",titleEn:"Guns"},"title")==="枪", 'L zh picks Zh');
  ok(G.LAlt({titleZh:"枪",titleEn:"Guns"},"title")==="Guns", 'LAlt zh picks En');
  G.lang = "en";
  ok(G.L({titleZh:"枪",titleEn:"Guns"},"title")==="Guns", 'L en picks En');
  ok(G.LAlt({titleZh:"枪",titleEn:"Guns"},"title")==="枪", 'LAlt en picks Zh');
  ok(G.L({titleZh:"枪",titleEn:""},"title")==="枪", 'L treats empty En as missing -> Zh');
  ok(G.LAlt({titleZh:"枪"},"title")==="枪", 'LAlt falls back to Zh');
  ok(G.L(null,"title")==="" && G.LAlt(null,"title")==="", 'L/LAlt on null obj => empty string');
  ok(G.L({},"nope")==="", 'L on missing field pair => empty string');
  G.lang = "zh";
}

// === L() over the real data layer (no *Zh/*En drift for the fields the UI reads) ===
{
  const sc = G.SCENES[0], ch = G.charById('tommy'), th = G.THREADS[0], cs = G.CASES[0];
  G.lang = "zh";
  ok(G.L(sc,"title")===sc.titleZh && G.L(sc,"tale")===sc.taleZh, 'L over SCENES (zh)');
  ok(G.L(ch,"name")===ch.nameZh && G.L(ch,"role")===ch.roleZh && G.L(ch,"bio")===ch.bioZh, 'L over CHARACTERS (zh)');
  G.lang = "en";
  ok(G.L(sc,"title")===sc.titleEn, 'L over SCENES (en)');
  ok(G.L(th,"name")===th.nameEn, 'L over THREADS (en)');
  ok(G.L(cs,"title")===cs.titleEn && G.L(cs,"brief")===cs.briefEn, 'L over CASES (en)');
  G.lang = "zh";
  // every scene/char field the UI renders through L must be non-empty in both languages
  let allFields = true;
  G.SCENES.forEach(s => { ["title","tale"].forEach(f => {
    G.lang="zh"; if(!G.L(s,f)) allFields=false;
    G.lang="en"; if(!G.L(s,f)) allFields=false; }); });
  G.CHARACTERS.forEach(c => { ["name","role","bio"].forEach(f => {
    G.lang="zh"; if(!G.L(c,f)) allFields=false;
    G.lang="en"; if(!G.L(c,f)) allFields=false; }); });
  ok(allFields, 'L() resolves non-empty for every SCENES/CHARACTERS field the UI renders, both langs');
  G.lang = "zh";
}
// case step fields the UI reads through L (prompt / because / option labels)
{
  let stepFields = true;
  G.CASES.forEach(c => (c.steps||[]).forEach(st => {
    ["zh","en"].forEach(l => {
      G.lang = l;
      if(!G.L(st,"prompt")) stepFields = false;
      if(st.kind!=="predict" && !G.L(st,"because")) stepFields = false;
      (st.options||[]).forEach(o => { if(!G.L(o,"label")) stepFields = false; });
    });
  }));
  ok(stepFields, 'L() resolves prompt/because/option labels for every case step, both langs');
  G.lang = "zh";
}

// === nT()/nZH(): the one inline-bilingual helper ===
// Was four byte-identical copies (nT / _mkT / _ssT / _lgT, each with its own *ZH
// predicate) across render/market-ui/seat-screens/ledger. Now one definition in the
// i18n layer — which also means it finally lands in the DOM-less sandbox and can be
// tested at all.
{
  G.lang = "zh";
  ok(G.nZH()===true, 'nZH() true under zh');
  ok(G.nT("中","EN")==="中", 'nT picks zh under zh');
  G.lang = "en";
  ok(G.nZH()===false, 'nZH() false under en');
  ok(G.nT("中","EN")==="EN", 'nT picks en under en');
  // the typeof guard: with no `lang` binding at all, fall back to Chinese (the
  // source language of the writing) rather than throwing ReferenceError. Probed by
  // loading i18n.js into a bare context with its own `var lang="zh"` line stripped —
  // `var` at a vm script's top level is non-configurable, so it can't just be deleted.
  const i18nSrc = readFileSync('src/data/i18n.js','utf8');
  const stripped = i18nSrc.replace(/^var lang="zh";$/m, '/* lang binding removed by the guard probe */');
  ok(stripped !== i18nSrc, 'probe found and stripped the `var lang="zh"` line');
  const bare = vm.runInNewContext(stripped + '\n;[typeof lang, nZH(), nT("中","EN")]', { console });
  ok(bare[0]==="undefined", 'probe context really has no lang binding');
  ok(bare[1]===true && bare[2]==="中", 'nZH()/nT() fall back to zh when lang is undefined (typeof guard holds)');
  G.lang = "zh";
  // an empty English string is still a deliberate value, not "missing" — nT does no
  // fallback of its own (unlike L()), because both halves are written at the call site.
  G.lang = "en";
  ok(G.nT("中","")==="", 'nT returns the en half verbatim, even when empty (no L()-style fallback)');
  G.lang = "zh";
}

// === t(): back-compat + {placeholder} interpolation ===
{
  G.lang = "zh";
  ok(G.t("start")==="按下开始", 't(key) unchanged for plain keys (zh)');
  G.lang = "en";
  ok(G.t("start")==="Press start", 't(key) unchanged for plain keys (en)');
  G.lang = "zh";
  ok(G.t("nope_key")==="nope_key", 'missing key still falls back to the key itself');
  ok(G.t("followThread",{n:7})==="追这条线 · 7 幕", 't() interpolates {n}');
  G.lang = "en";
  ok(G.t("followThread",{n:7})==="Follow this thread · 7", 't() interpolates {n} (en)');
  G.lang = "zh";
  ok(G.t("watchSeries",{s:6,n:4})==="看 S6 · 4 幕", 't() interpolates two vars');
  ok(G.t("charScenes",{n:9,seen:3})==="出现在 9 幕 · 已读 3/9", 't() reuses the same var twice');
  ok(G.t("followChar",{name:"波莉"})==="跟随 波莉 的故事", 't() interpolates a string var');
  ok(G.t("followThread").indexOf("{n}")>-1, 't() with no vars leaves placeholders verbatim');
  ok(G.t("followThread",{})==="追这条线 · {n} 幕", 't() with empty vars leaves placeholders verbatim');
  ok(G.t("followThread",{other:1})==="追这条线 · {n} 幕", 't() leaves unknown placeholders alone');
  ok(G.t("charScenes",{n:9,seen:0})==="出现在 9 幕 · 已读 0/9", 't() interpolates 0 (not treated as missing)');
}

// === every T key is bilingual and non-empty (the run.mjs *Zh/*En scan does not cover T) ===
{
  const keys = Object.keys(G.T);
  ok(keys.length>0, 'T is non-empty');
  let bilingual = true, badPlaceholders = [];
  keys.forEach(k => {
    const e = G.T[k];
    if (typeof e?.zh !== 'string' || !e.zh.length) { bilingual = false; console.error('  T.'+k+'.zh missing'); }
    if (typeof e?.en !== 'string' || !e.en.length) { bilingual = false; console.error('  T.'+k+'.en missing'); }
    // both languages of a key must declare the same placeholder set
    const ph = s => (String(s).match(/\{(\w+)\}/g)||[]).slice().sort().join(",");
    if (ph(e?.zh) !== ph(e?.en)) badPlaceholders.push(k);
  });
  ok(bilingual, 'every T key has non-empty zh + en');
  ok(badPlaceholders.length===0, 'zh/en of a T key declare the same placeholders'+(badPlaceholders.length?': '+badPlaceholders.join(","):''));
}

// === keys added by Task 4 are actually present (guards against a half-applied sweep) ===
[
  "relMap","bySeries","familyTree","shelbys","factionsLab","followThread","watchSeries",
  "charScenes","followChar","backToCase","propDone","goOn","fileCase"
].forEach(k => ok(typeof G.T[k]==="object", 'Task 4 T key present: '+k));

// === the retired deduction flow's词条 are gone, not just unused ===
// (they cost bytes in every build and read as live copy to anyone grepping T)
[
  "board","prev","next","investigate","casebook","accuseHint","connectHintT","callIt",
  "caseClosed","coldCase","becauseLab","revealNow","hunch","instinctLab","solvedLab",
  "lockedLab","finalVerdict","openFile","caseOnboard","evGate","notEnough","wrongAccuse",
  "wrongOrder","pickedPin","finalLine"
].forEach(k => ok(G.T[k]===undefined, 'retired T key removed: '+k));

console.log(`route.test: ${checks} checks, ${fails} failures`);
process.exit(fails ? 1 : 0);
