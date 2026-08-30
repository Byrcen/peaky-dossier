/* 铜版重绘(Task 14)的守门测试:自带 loader,不依赖 run.mjs。
   守三件事 —— 每幕 art 不超预算、每幕 ≤1 个 filter、hotspots 与 PROP_MAP 对得上且落在
   移动端竖屏的安全带里(x∈[211,469],由 680x560 + preserveAspectRatio=slice 推出)。 */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { JS_ORDER } from '../build-manifest.mjs';

const DOMLESS = JS_ORDER.filter(p => !p.startsWith('src/ui/') && p !== 'src/audio/audio.js');
function loadSandbox(){
  const ctx = vm.createContext({ console, localStorage: undefined });
  for (const p of DOMLESS) vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p });
  return ctx;
}

/* 重绘完成的判据 = 该幕带了 hotspots 字段。新幕一落地就自动进入全套体检,不必手工登记。 */
const MIN_REDRAWN = 3;       /* 样板三幕保底,防止 loader 出错时整组检查静默跳过 */
const ART_MAX = 9216;        /* 每幕 art 字符串预算 9KB */
const VB_W = 680, VB_H = 560;
const BAND_L = 211, BAND_R = 469;   /* 375x812 竖屏 slice 裁切后仍然可见的横向区间 */

let checks = 0, fails = 0;
function ok(cond, msg){ checks++; if (!cond) { fails++; console.error('FAIL:', msg); } }

function runSuite(){
  const G = loadSandbox();

  /* kit 已注册且关键件都在 */
  ['ePat','eXPat','ePats','eShade','eMass','eLine','eSmokeF','eFogF','eGlowDef','eDefs',
   'eHat','eHead','eFig','eHorse','eProp','eReset'].forEach(function(fn){
    ok(typeof G[fn] === 'function', 'engrave-kit 缺函数:' + fn);
  });
  const POSES = ['stand','stand-gun-raised','run','fall','kneel-fallen','sit','woman-dress','turn-back','ride'];
  POSES.forEach(function(p){ ok(typeof G.E_POSES[p] === 'function', '缺姿态:' + p); });
  ok(POSES.length >= 8, 'eFig 至少 8 个姿态');

  /* 姿态输出健全:有形、有排线、fill 值没被拼坏(曾经的路径合并 bug 就是从这里漏出去的) */
  POSES.forEach(function(p){
    G.eReset();
    const s = G.eFig(p, 100, 100, 2, { col:'#0d0a07', hat:'cap', pid:'kf', pid2:'km', rim:'#d8c69c' });
    ok(s.indexOf('<path') > -1, p + ' 应画出路径');
    ok(s.indexOf('url(#kf)') > -1, p + ' 应有排线层');
    (s.match(/fill="([^"]*)"/g) || []).forEach(function(f){
      const v = f.slice(6, -1);
      ok(/^(#[0-9a-fA-F]{3,8}|url\(#[\w-]+\)|none)$/.test(v), p + ' fill 值不合法:' + f);
    });
    /* 路径必须以命令字母开头,且 Z 后面不能直接跟坐标(会让整条路径在此中断) */
    (s.match(/ d="([^"]*)"/g) || []).forEach(function(d){
      const v = d.slice(4, -1);
      ok(/^[Mm]/.test(v), p + ' 路径未以 M 开头:' + v.slice(0, 24));
      ok(!/[Zz]\s*-?[.\d]/.test(v), p + ' 路径 Z 之后直接跟了坐标(缺 M):' + v.slice(0, 40));
    });
  });

  /* 逐幕:预算 / filter 数 / hotspots —— 对象为「所有带 hotspots 的幕」 */
  const REDRAWN = G.SCENES.filter(function(s){ return s.hotspots !== undefined; });
  ok(REDRAWN.length >= MIN_REDRAWN,
    '带 hotspots 的幕只有 ' + REDRAWN.length + ' 个,少于保底 ' + MIN_REDRAWN);

  REDRAWN.forEach(function(sc){
    const id = sc.id;
    ok(typeof sc.art === 'string' && sc.art.length > 0, id + ' art 应为非空字符串');
    if (typeof sc.art !== 'string') return;

    const bytes = Buffer.byteLength(sc.art, 'utf8');
    ok(bytes <= ART_MAX, id + ' art ' + bytes + 'B 超出 ' + ART_MAX + 'B 预算');

    const filters = (sc.art.match(/<filter\b/g) || []).length;
    ok(filters <= 1, id + ' filter 数 ' + filters + ' > 1');

    /* 视差三层都在(渲染层靠它做景深) */
    ['ly-sky','ly-mid','ly-fg'].forEach(function(cls){
      ok(sc.art.indexOf('ly ' + cls) > -1, id + ' 缺分层 ' + cls);
    });

    /* 画幅:必须是 svgScene 的 680x560,否则热点坐标与安全带全部失准 */
    ok(sc.art.indexOf('viewBox="0 0 ' + VB_W + ' ' + VB_H + '"') > -1,
      id + ' 缺 viewBox="0 0 ' + VB_W + ' ' + VB_H + '"');

    /* 路径健全:每条 d 以 M 开头,Z 之后不许直接跟坐标(会让整条路径断在这里) */
    (sc.art.match(/ d="([^"]*)"/g) || []).forEach(function(d){
      const v = d.slice(4, -1);
      ok(/^[Mm]/.test(v), id + ' 路径未以 M 开头:' + v.slice(0, 24));
      ok(!/[Zz]\s*-?[.\d]/.test(v), id + ' 路径 Z 之后直接跟了坐标(缺 M):' + v.slice(0, 40));
    });
    /* fill 值没被拼坏 */
    (sc.art.match(/fill="([^"]*)"/g) || []).forEach(function(f){
      const v = f.slice(6, -1);
      ok(/^(#[0-9a-fA-F]{3,8}|url\(#[\w-]+\)|none|currentColor)$/.test(v),
        id + ' fill 值不合法:' + f);
    });

    const hs = sc.hotspots;
    ok(Array.isArray(hs) && hs.length >= 2, id + ' 应有 hotspots(advance + intel)');
    if (!Array.isArray(hs)) return;

    const adv = hs.filter(function(h){ return h.kind === 'advance'; });
    const intel = hs.filter(function(h){ return h.kind === 'intel'; });
    ok(adv.length === 1, id + ' 应恰好 1 个 advance,实为 ' + adv.length);
    ok(intel.length === 1, id + ' 应恰好 1 个 intel,实为 ' + intel.length);

    const pm = G.PROP_MAP[id];
    ok(!!pm, id + ' 在 PROP_MAP 里应有条目');
    if (adv.length && pm) ok(adv[0].prop === pm.kind,
      id + ' advance.prop=' + adv[0].prop + ' 与 PROP_MAP.kind=' + pm.kind + ' 不一致');

    hs.forEach(function(h, i){
      ok(typeof h.x === 'number' && typeof h.y === 'number', id + ' hotspot#' + i + ' 坐标应为数字');
      ok(h.x >= 0 && h.x <= VB_W && h.y >= 0 && h.y <= VB_H,
        id + ' hotspot#' + i + ' (' + h.x + ',' + h.y + ') 超出 viewBox');
      ok(h.x >= BAND_L && h.x <= BAND_R,
        id + ' hotspot#' + i + ' x=' + h.x + ' 掉出移动端安全带 [' + BAND_L + ',' + BAND_R + ']');
    });
  });

  /* 正史文本零改动:这三幕只该多出 hotspots,叙事字段一个字都不许动 */
  const FROZEN = {
    's1-showdown': { no:'06', year:'1919', titleZh:'赛道摊牌', titleEn:'The racecourse showdown' },
    's2-garrison': { no:'07', year:'1921', titleZh:'炸毁的加里森酒馆', titleEn:'The Garrison bombed' },
    's5-fog':      { no:'29', year:'1929', titleZh:'雾中枪口', titleEn:'Gun in the fog' },
  };
  Object.keys(FROZEN).forEach(function(id){
    const sc = G.SCENES.filter(function(s){ return s.id === id; })[0];
    Object.keys(FROZEN[id]).forEach(function(k){
      ok(sc && sc[k] === FROZEN[id][k], id + '.' + k + ' 被改动了(应为 ' + FROZEN[id][k] + ')');
    });
  });

  /* ===== 封面「卷宗桌面」(T19) =====
     封面和 37 幕吃同一套纪律,所以在同一套体检里过一遍:一个 filter、四张脸来自
     portraitSvg、两套构图的排布表键名对齐(往一边加了道具却忘了另一边,这里就炸)、
     coverFit 要读的四个字段都在、SVG 里的印刷文字跟着语言走。 */
  const COVERS = [['桌面', G.SVG_COVER(), G.CV_LAY.d], ['竖屏', G.SVG_COVER(1), G.CV_LAY.m]];
  COVERS.forEach(function(pair){
    const tag = pair[0], s = pair[1], P = pair[2];
    ok(/^<svg class="bg" viewBox="0 0 \d+ \d+"/.test(s), tag + '封面:输出是一个带 viewBox 的 <svg>');
    ok(s.indexOf('viewBox="0 0 ' + P.w + ' ' + P.h + '"') === 0 + s.indexOf('viewBox'),
       tag + '封面:viewBox 与 CV_LAY 对得上(' + P.w + 'x' + P.h + ')');
    ok(s.indexOf('preserveAspectRatio="xMidYMid slice"') > -1, tag + '封面:slice 铺满(coverFit 的换算按这个来)');
    ok((s.match(/<filter /g) || []).length === 1, tag + '封面:整幅只许一个 filter(烟)');
    ok((s.match(/<svg x="-43"/g) || []).length === 4, tag + '封面:四张脸都来自 portraitSvg,不是另画的一套');
    ['cv-lamp', 'cv-ember', 'cv-smoke', 'cv-dust'].forEach(function(c){
      ok(s.indexOf('class="' + c + '"') > -1, tag + '封面:常驻动效钩子 .' + c + ' 在(styles.css §封面 挂动画)');
    });
    ok((s.match(/class="cv-s"/g) || []).length >= 6, tag + '封面:落桌入场的 .cv-s 至少 6 处(夹子+四张照片+火漆封)');
    ok(s.indexOf('class="cv-f"') > -1, tag + '封面:淡入层 .cv-f 在');
    ok(s.indexOf('--cdy:') > -1, tag + '封面:落桌位移 --cdy 随幅面下发');
    ok(/--do:/.test(s), tag + '封面:浮尘的 --do 在(reduced-motion 停下来时靠它保住亮度)');
    ['uy', 'uh', 'top', 'tx'].forEach(function(k){
      ok(typeof P.ov[k] === 'number', tag + '构图:coverFit 要读的 ov.' + k + ' 得是数');
    });
    ok(P.ov.top < P.ph[0][1] && P.ov.uy > P.fold[1], tag + '构图:保护上沿在照片之上、纸签块在夹子之下');
  });
  /* 两张排布表必须同构 —— 少一个键就是某个道具只在一种屏上有 */
  const kd = Object.keys(G.CV_LAY.d).sort().join(','), km = Object.keys(G.CV_LAY.m).sort().join(',');
  ok(kd === km, 'CV_LAY 两套构图的键名一致(缺:' + kd.split(',').filter(function(k){ return km.indexOf(k) < 0; }).join('|') + ')');
  ok(Object.keys(G.CV_LAY.d.ov).sort().join(',').replace(/,?ssEn/, '') === Object.keys(G.CV_LAY.m.ov).sort().join(',').replace(/,?ssEn/, ''),
     'CV_LAY.ov 两套一致(ssEn 只竖屏有,允许)');
  ok(G.CV_CAST.length === 4 && G.CV_CAST.every(function(c){ return G.charById(c[0]); }),
     'CV_CAST 四个人都在 CHARACTERS 里(封面认得的脸,点进去还是同一个人)');
  /* SVG 里的印刷文字跟着语言走(HTML 层的纸签由 route.test/i18n 管) */
  const wasLang = G.lang;
  G.lang = 'zh'; const zh = G.SVG_COVER();
  G.lang = 'en'; const en = G.SVG_COVER();
  G.lang = wasLang;
  ok(zh.indexOf('赔 率 单') > -1 && zh.indexOf('机 密') > -1, '封面中文:赔率单 / 机密');
  ok(en.indexOf('ODDS SHEET') > -1 && en.indexOf('CONFIDENTIAL') > -1, '封面英文:ODDS SHEET / CONFIDENTIAL');
  ok(en.indexOf('机 密') < 0 && en.indexOf('赔 率 单') < 0, '封面英文里没有漏译的中文印刷体');
  /* 同一种语言两次调用应当逐字相同(木纹/污渍走 idRand 定种子;
     只有 clipPath 的自增序号会变 —— eShade 的 ecl# 与 portraits.js 的 hcl#) */
  const norm = function(x){ return x.replace(/ecl\d+/g, 'ecl').replace(/hcl\d+/g, 'hcl'); };
  ok(norm(G.SVG_COVER()) === norm(zh), '封面是确定性的 —— 同一把种子,每次刷新同一张桌子');

  return { checks, fails };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  const r = runSuite();
  console.log('checks: ' + r.checks + ', failures: ' + r.fails);
  process.exit(r.fails ? 1 : 0);
}
export { runSuite };
