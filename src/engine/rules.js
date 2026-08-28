/* === 推理引擎 (Task B) === */
function caseById(id){for(var i=0;i<CASES.length;i++)if(CASES[i].id===id)return CASES[i];}
function caseIndex(id){for(var i=0;i<CASES.length;i++)if(CASES[i].id===id)return i;return -1;}
function caseStatus(id){
  if(state.cases.solved[id])return "solved";
  var i=caseIndex(id);
  if(i===0)return "current";
  return (i>0&&state.cases.solved[CASES[i-1].id])?"current":"locked";
}
function firstUnsolvedCase(){ for(var i=0;i<CASES.length;i++)if(!state.cases.solved[CASES[i].id])return CASES[i].id; return null; }
function accuseCorrect(step,pinId){ return step.kind==="accuse" && pinId===step.answer; }
function linkExpectedAt(step,n,from,to){ var L=step.links[n]; return !!L && L[0]===from && L[1]===to; }
function connectMatches(step,links){
  if(!links||links.length!==step.links.length)return false;
  for(var i=0;i<links.length;i++){ if(links[i][0]!==step.links[i][0]||links[i][1]!==step.links[i][1])return false; }
  return true;
}
function ratingFromCost(wrong,hints){ var r=3-wrong-hints; return r<1?1:r; }
function recordInstinct(okFlag){ state.instinct.total++; if(okFlag)state.instinct.correct++; save(); }
function casesCoveringScene(sceneId){
  return CASES.filter(function(c){
    var inEv=(c.evidence||[]).some(function(e){return e.scene===sceneId;});
    var inRev=(c.revealSeq||[]).indexOf(sceneId)>-1;
    return inEv||inRev;
  });
}
function threadLit(thId){
  var th=THREADS.filter(function(x){return x.id===thId;})[0]; if(!th)return false;
  return th.beatIds.every(function(bid){
    var cs=casesCoveringScene(bid);
    return cs.length>0 && cs.some(function(c){return state.cases.solved[c.id];});
  });
}
function litThreads(){ return THREADS.filter(function(t){return threadLit(t.id);}).map(function(t){return t.id;}); }
function charById(id){for(var i=0;i<CHARACTERS.length;i++)if(CHARACTERS[i].id===id)return CHARACTERS[i];}
function sceneById(id){for(var i=0;i<SCENES.length;i++)if(SCENES[i].id===id)return SCENES[i];}
function pinById(id){for(var i=0;i<BOARD_PINS.length;i++)if(BOARD_PINS[i].id===id)return BOARD_PINS[i];}
