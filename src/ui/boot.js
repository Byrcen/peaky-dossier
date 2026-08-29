function __selftest(){
  /* 轻量运行时冒烟测试。成套的数据完整性与纯逻辑断言在 node 侧(node test/all.mjs,
     9 套一万余条),这里只留一层"这个产物真的能跑起来吗"的开机自检 ——
     跑在真实浏览器里,构建期测不到的东西才归它管:
       · 四个容器 section 就位(shell.html 与 render.js 的 ROUTE_SECTIONS 对得上)
       · save/load 走一遍真 localStorage 往返(node 侧用的是内存 shim)
       · 几个跨文件全局在拼接 + minify 之后**按名字还在**(t/L/nextRoute/portraitSvg)——
         顶层名被压缩器改掉的话,这里最先炸,而不是等玩家点到某一屏才白屏。 */
  var fails=[];
  function ok(c,m){ if(!c){ fails.push(m); console.assert(c,m);} }
  ok(!!document.getElementById("title")&&!!document.getElementById("board")&&!!document.getElementById("scene")&&!!document.getElementById("casebook"),"容器(title/board/scene/casebook)应就位");
  ok(Array.isArray(SCENES)&&SCENES.length>0,"SCENES 非空");
  ok(Array.isArray(CASES)&&CASES.length>0,"CASES 非空");
  var _bk=localStorage.getItem("pbd"), _bs=JSON.stringify(state);
  state.lastBeat="s3-grace"; state.lang="en"; save();
  state.lastBeat=null; state.lang="zh"; load();
  ok(state.lastBeat==="s3-grace","load 应恢复 lastBeat");
  ok(state.lang==="en","load 应恢复 lang");
  var _o=JSON.parse(_bs); for(var _k in state) delete state[_k]; for(var _k2 in _o) state[_k2]=_o[_k2]; lang=state.lang;
  if(_bk===null) localStorage.removeItem("pbd"); else localStorage.setItem("pbd",_bk);
  ok(typeof portraitSvg("tommy")==="string"&&portraitSvg("tommy").length>0,"portraitSvg 可执行");
  ok(t("start")!=="start"&&t("start").length>0,"t(start) 应返回译文");
  ok(L({nameZh:"波莉",nameEn:"Polly"},"name").length>0,"L() 可执行");
  ok(nextRoute({screen:"title"},{screen:"board"}).screen==="board","nextRoute 合并");
  ok(nextRoute({screen:"board",caseId:"x"},{caseId:null}).caseId===undefined,"nextRoute null 删键");
  return fails.length? ("FAIL("+fails.length+"): "+fails.join(" | ")) : "PASS";
}
function boot(){
  load(); injectGDefs();
  console.assert(__selftest()==="PASS","selftest");
  go({screen:"title"});
  /* v1 存档迁移的首启说明:玩法换代,旧案件进度不迁移,但看过的幕都还在。
     只弹一次 —— 读完就把旗标落回存档。 */
  if(state.legacyNote){
    state.legacyNote=false; save();
    setTimeout(function(){
      mktToast(document.getElementById("title"),
        nT("玩法已换代:旧的案件进度没有迁移过来,你看过的幕都还记得。",
           "New rules at this table: your old case progress didn't carry over, but every scene you've seen is remembered."),
        7200);
    }, 700);
  }
}
boot();
