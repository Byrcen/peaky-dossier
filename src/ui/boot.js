function __selftest(){
  /* 轻量运行时冒烟测试:数据完整性/纯逻辑断言已迁移到 test/run.mjs(node 构建期跑)。
     这里只保留必须在真实 DOM/浏览器环境里才能验证的部分:容器就位、存档往返、肖像可执行。 */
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
function boot(){ load(); injectGDefs(); console.assert(__selftest()==="PASS","selftest"); go({screen:"title"}); }
boot();
