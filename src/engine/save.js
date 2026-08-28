/* === 存档 v2（schema-driven whitelist migration）=== */
function freshState(){
  return {
    v:2,
    lang:"zh",
    muted:false,
    track:null,                 // null=未选轨; "fresh"|"veteran"
    seat:null,                  // null=未入席; "clerk"|"inspector"|"seer"
    seats:{
      clerk:     { unlocked:true,  done:false, wealth:20, trust:0, debt:0, caseIdx:0, ledger:[], ending:null, errands:{}, loans:0, garrison:false },
      inspector: { unlocked:false, done:false, credit:0,  soul:0,           blots:[],  ledger:[], ending:null },
      seer:      { unlocked:false, done:false, obols:12,  fogdebt:0,        weave:[],  ledger:[], ending:null }
    },
    eye:{ correct:0, total:0 },
    visited:{},
    legacyNote:false,
    /* transitional v1-compat — removed in Task 9 */
    cases:{ solved:{}, current:null, step:0, examined:{}, connected:{} },
    instinct:{ correct:0, total:0 },
    lastBeat:null,
    lastThread:null,
    season:null
  };
}

function _isPlainObj(x){ return !!x && typeof x==="object" && !Array.isArray(x); }
function _shallowCopyObj(x){ var out={}; for(var k in x){ if(Object.prototype.hasOwnProperty.call(x,k)) out[k]=x[k]; } return out; }

/* Whitelist copy: walk `def`'s own shape, pull matching-typed values from `raw`,
   backfilling anything missing/mismatched from `def`. An object with no fixed
   subkeys of its own (visited, cases.solved/examined/connected) is a free-form
   map — passed through wholesale when raw supplies a plain object, else reset.
   `passthroughExtra` additionally lets *unknown* sibling keys of a fixed-shape
   object survive verbatim alongside the known/backfilled ones — used only for
   the transitional `cases` subtree (see migrate() below), since live UI code
   stashes ad-hoc runtime flags (onboarded/justSolved) on it that aren't part
   of the v1-compat schema proper. */
function _whitelistCopy(raw, def, passthroughExtra){
  if (Array.isArray(def)) return Array.isArray(raw) ? raw.slice() : def.slice();
  if (_isPlainObj(def)){
    var keys=[]; for(var k in def){ if(Object.prototype.hasOwnProperty.call(def,k)) keys.push(k); }
    if (keys.length===0) return _isPlainObj(raw) ? _shallowCopyObj(raw) : {};
    var out={}, src=_isPlainObj(raw)?raw:{};
    for (var i=0;i<keys.length;i++){ var kk=keys[i]; out[kk]=_whitelistCopy(src[kk], def[kk]); }
    if (passthroughExtra && _isPlainObj(raw)){
      for (var pk in raw){
        if (Object.prototype.hasOwnProperty.call(raw,pk) && !Object.prototype.hasOwnProperty.call(out,pk)) out[pk]=raw[pk];
      }
    }
    return out;
  }
  if (raw===undefined) return def;
  if (def===null) return (typeof raw==="string"||typeof raw==="number"||typeof raw==="boolean") ? raw : def;
  return (typeof raw===typeof def) ? raw : def;
}

function migrate(raw){
  var fresh=freshState();
  if (!_isPlainObj(raw)) return fresh;
  if (raw.v===undefined){
    /* v1 legacy save: only lang/muted/visited survive, rest resets to v2 defaults */
    if (typeof raw.lang==="string") fresh.lang=raw.lang;
    if (typeof raw.muted==="boolean") fresh.muted=raw.muted;
    if (_isPlainObj(raw.visited)) fresh.visited=_shallowCopyObj(raw.visited);
    fresh.legacyNote=true;
    return fresh;
  }
  var out={};
  for (var k in fresh){
    if (!Object.prototype.hasOwnProperty.call(fresh,k)) continue;
    /* transitional v1-compat — removed in Task 9: `cases` carries ad-hoc runtime
       flags (onboarded/justSolved) that live outside the fixed schema; let them
       pass through untouched instead of being dropped as "junk". */
    out[k] = _whitelistCopy(raw[k], fresh[k], k==="cases");
  }
  out.v=2;
  return out;
}

function save(){ try{ localStorage.setItem("pbd", JSON.stringify(state)); }catch(e){} }
/* Returns the migrated state. When a global `state` object already exists
   (every call after the module's own initial `var state=load()`), the result
   is also merged into it IN PLACE so existing bare `load();` call sites (e.g.
   src/ui/boot.js's boot() and its save/load round-trip selftest) keep seeing
   their mutations reflected on the `state` they already hold a reference to. */
function load(){
  var m;
  try{
    var r=localStorage.getItem("pbd");
    m=migrate(r ? JSON.parse(r) : null);
  }catch(e){ m=freshState(); }
  if (typeof state!=="undefined" && state && typeof state==="object"){
    for (var k in state){ if(Object.prototype.hasOwnProperty.call(state,k)) delete state[k]; }
    for (var k2 in m){ if(Object.prototype.hasOwnProperty.call(m,k2)) state[k2]=m[k2]; }
    return state;
  }
  return m;
}

var state=load();
lang=state.lang;
