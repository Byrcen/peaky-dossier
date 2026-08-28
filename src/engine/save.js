var state={lang:"zh",muted:false,lastBeat:null,lastThread:"all",visited:{},
  cases:{solved:{},current:null,step:0,examined:{},connected:{}},
  instinct:{correct:0,total:0}};
function save(){ try{ localStorage.setItem("pbd",JSON.stringify(state)); }catch(e){} }
function load(){ try{ var r=localStorage.getItem("pbd"); if(r){ var o=JSON.parse(r); for(var k in o) state[k]=o[k]; lang=state.lang; }
  if(!state.cases) state.cases={solved:{},current:null,step:0,examined:{},connected:{}};
  if(!state.cases.solved) state.cases.solved={};
  if(!state.cases.examined) state.cases.examined={};
  if(!state.cases.connected) state.cases.connected={};
  if(!state.instinct) state.instinct={correct:0,total:0};
 }catch(e){} }
