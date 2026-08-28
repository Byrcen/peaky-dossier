function __selftest(){
  var fails=[];
  function ok(c,m){ if(!c){ fails.push(m); console.assert(c,m);} }
  ok(Array.isArray(SCENES)&&SCENES.length>=5,"SCENES 至少 5 条");
  ok(Array.isArray(CHARACTERS)&&CHARACTERS.length>=5,"CHARACTERS 至少 5 条");
  ok(Array.isArray(THREADS)&&THREADS.length>=1,"THREADS 至少 1 条");
  ok(Array.isArray(BOARD_PINS)&&BOARD_PINS.length>=5,"BOARD_PINS 至少 5 条");
  var sids={}; SCENES.forEach(function(s){ok(!sids[s.id],"SCENE id 重复:"+s.id);sids[s.id]=1;});
  var cids={}; CHARACTERS.forEach(function(c){ok(!cids[c.id],"CHAR id 重复:"+c.id);cids[c.id]=1;});
  SCENES.forEach(function(s){(s.cast||[]).forEach(function(id){ok(cids[id],"scene "+s.id+" 引用了不存在的人物 "+id);});});
  var pids={}; BOARD_PINS.forEach(function(p){pids[p.id]=1;});
  THREADS.forEach(function(t){
    (t.beatIds||[]).forEach(function(id){ok(sids[id],"thread "+t.id+" beatId 无效:"+id);});
    (t.pinIds||[]).forEach(function(id){ok(pids[id],"thread "+t.id+" pinId 无效:"+id);});
  });
  BOARD_PINS.forEach(function(p){
    if(p.kind==="photo") ok(cids[p.ref],"pin "+p.id+" ref 人物无效:"+p.ref);
    else ok(sids[p.ref],"pin "+p.id+" ref 场景无效:"+p.ref);
  });
  SCENES.forEach(function(s){ok(s.titleZh&&s.titleEn&&s.taleZh&&s.taleEn,"scene "+s.id+" 双语字段缺失");});
  ok(t("start")!=="start"&&t("start").length>0,"t(start) 应返回译文");
  lang="en"; ok(t("start")==="Press start","英文 t(start) 应为 Press start");
  lang="zh"; ok(t("nope_key")==="nope_key","缺失 key 应回退为 key 本身");
  ok(typeof idRand==="function"&&idRand("x")()===idRand("x")(),"idRand 确定性");
  ok(agedPhoto("tommy").indexOf("halftone")>-1,"agedPhoto 引用共享 defs");
  ok(portraitSvg("tommy").indexOf("<rect")===0&&portraitSvg("nobody").length>0,"portraitSvg 有底色且未知 id 不炸");
  var _h1=shade("M0 0H86V84H0Z",30,3,"#000"),_h2=shade("M0 0H86V84H0Z",30,3,"#000");
  ok(_h1.indexOf("clipPath")>-1&&_h1.match(/id="hcl\d+"/)[0]!==_h2.match(/id="hcl\d+"/)[0],"shade clip id 唯一");
  var TIER_A=["tommy","grace","arthur","polly","john","ada","michael","campbell","alfie","luca","mosley","aberama","billygrade","swing","ruby","vicente","finn","holford"];
  TIER_A.forEach(function(id){ ok(typeof PORTRAITS[id]==="function","缺手绘肖像:"+id); });
  ok(variantPortrait(charById("lizzie"))!==variantPortrait(charById("gina")),"Tier B 变体应人人不同");
  var _bk=localStorage.getItem("pbd"), _bs=JSON.stringify(state);
  state.lastBeat="s3-grace"; state.lang="en"; save();
  state.lastBeat=null; state.lang="zh"; load();
  ok(state.lastBeat==="s3-grace","load 应恢复 lastBeat");
  ok(state.lang==="en","load 应恢复 lang");
  var _o=JSON.parse(_bs); for(var _k in state) delete state[_k]; for(var _k2 in _o) state[_k2]=_o[_k2]; lang=state.lang;
  if(_bk===null) localStorage.removeItem("pbd"); else localStorage.setItem("pbd",_bk);
  var ord=beatsInOrder();
  ok(ord[0]==="prologue"&&ord[ord.length-1]==="finale-end","时间序应 prologue→终幕");
  var to=threadOrder("sapphire");
  ok(to.length>=2&&to[0]==="s3-grace"&&to[to.length-1]==="s6-ruby","蓝宝石暗线序应 grace→ruby");
  /* --- 推理层 (Task A1/A2/A3) --- */
  ["pin-vicente","pin-finn","pin-holford"].forEach(function(id){ ok(pids[id],"应存在新图钉 "+id); });
  ok(state.cases&&typeof state.cases.solved==="object","state.cases.solved 应存在");
  ok(state.instinct&&typeof state.instinct.correct==="number","state.instinct 应存在");
  ok(Array.isArray(CASES)&&CASES.length===7,"CASES 应为 7 案");
  var caseIds={};
  CASES.forEach(function(c){
    ok(!caseIds[c.id],"CASE id 重复:"+c.id); caseIds[c.id]=1;
    ok(c.titleZh&&c.titleEn&&c.briefZh&&c.briefEn,"case "+c.id+" 双语标题/简介缺失");
    (c.evidence||[]).forEach(function(e){
      ok(sids[e.scene],"case "+c.id+" 证物场景无效:"+e.scene);
      ok(e.clueZh&&e.clueEn,"case "+c.id+" 证物 "+e.scene+" 批注双语缺失");
    });
    ok((c.steps||[]).length>=1,"case "+c.id+" 至少 1 步");
    (c.steps||[]).forEach(function(st,i){
      if(st.kind==="accuse"){
        ok(st.suspects.indexOf(st.answer)>-1,"case "+c.id+" step"+i+" answer 不在 suspects 内");
        st.suspects.forEach(function(p){ok(pids[p],"case "+c.id+" suspect 图钉无效:"+p);});
        ok(st.becauseZh&&st.becauseEn,"case "+c.id+" step"+i+" because 双语缺失");
      } else if(st.kind==="connect"){
        ok(st.links&&st.links.length>=1,"case "+c.id+" connect 应有 links");
        st.links.forEach(function(L){ok(pids[L[0]]&&pids[L[1]],"case "+c.id+" connect 图钉无效:"+L);});
        ok(st.becauseZh&&st.becauseEn,"case "+c.id+" step"+i+" because 双语缺失");
      } else if(st.kind==="predict"){
        ok(sids[st.beforeScene],"case "+c.id+" predict beforeScene 无效:"+st.beforeScene);
        ok(st.options.length>=2&&st.options[st.answer],"case "+c.id+" predict 选项/答案无效");
      } else ok(false,"case "+c.id+" step"+i+" 未知 kind:"+st.kind);
    });
    (c.revealSeq||[]).forEach(function(id){ok(sids[id],"case "+c.id+" revealSeq 场景无效:"+id);});
    (c.seeds||[]).concat(c.closes||[]).forEach(function(th){
      ok(THREADS.some(function(t){return t.id===th;}),"case "+c.id+" 暗线 id 无效:"+th);
    });
  });
  /* --- 推理引擎 (Task B) --- */
  ok(typeof caseById==="function"&&caseById("c5-leak").titleEn==="The informant","caseById 应能查到案");
  ok(caseStatus("c1-mole")==="current"||caseStatus("c1-mole")==="solved","首案应为 current(或已解)");
  ok(caseStatus("c7-fog")==="locked"||state.cases.solved["c6-curse"],"末案在前案未解时应 locked");
  var _c4=caseById("c4-vendetta").steps[0];
  ok(connectMatches(_c4,[["pin-vicente","pin-grace"],["pin-arthur","pin-vicente"],["pin-luca","pin-john"],["pin-arthur","pin-luca"]]),"正确链应判对");
  ok(!connectMatches(_c4,[["pin-arthur","pin-vicente"],["pin-vicente","pin-grace"]]),"乱序应判错");
  ok(linkExpectedAt(_c4,0,"pin-vicente","pin-grace"),"第0跳应接受 vicente→grace");
  ok(!linkExpectedAt(_c4,0,"pin-arthur","pin-vicente"),"第0跳不应接受 arthur→vicente");
  ok(ratingFromCost(0,0)===3&&ratingFromCost(1,0)===2&&ratingFromCost(0,2)===1,"成色:0错0提示=3,1错=2,2提示=1");
  var _sv=JSON.stringify(state.cases.solved);
  state.cases.solved={"c1-mole":{rating:3},"c2-bullet":{rating:3}};
  ok(threadLit("bullet")===true,"子弹线两案皆结应点亮");
  ok(threadLit("sapphire")===false,"蓝宝石线未结不应点亮");
  state.cases.solved=JSON.parse(_sv);
  return fails.length? ("FAIL("+fails.length+"): "+fails.join(" | ")) : "PASS";
}
function boot(){ load(); injectGDefs(); console.assert(__selftest()==="PASS","selftest"); renderTitle(); }
boot();
