/* === 存档 v2（schema-driven whitelist migration）===
   本文件排在 src/engine/seats.js 之后（见 build-manifest.mjs）——freshState() 要读
   CLERK_TUNING.startWealth，模块加载时 `var state=load()` 就会跑到它。seats.js 是纯
   声明（常量表 + 纯函数），不依赖本文件任何东西，所以这个顺序单向、无环。 */
function freshState(){
  return {
    v:2,
    lang:"zh",
    muted:false,
    track:null,                 // null=未选轨; "fresh"|"veteran"
    seat:null,                  // null=未入席; "clerk"|"inspector"|"seer"
    seats:{
      /* 开局家底的唯一出处是 CLERK_TUNING —— 桌子调数值只改那一张表，
         这里跟着走（原来这里硬编码 20，改 CLERK_TUNING 静默无效果）。 */
      clerk:     { unlocked:true,  done:false, wealth:CLERK_TUNING.startWealth, trust:0, debt:0, caseIdx:0, ledger:[], ending:null, errands:{}, loans:0, garrison:false },
      inspector: { unlocked:false, done:false, credit:0,  soul:0,           blots:[],  ledger:[], ending:null },
      seer:      { unlocked:false, done:false, obols:12,  fogdebt:0,        weave:[],  ledger:[], ending:null }
    },
    eye:{ correct:0, total:0 },
    visited:{},
    legacyNote:false,
    /* 开盘夜运行时。**这里面是真金白银**：night.bets 的每一笔在 placeBet 那一刻就已经
       从 seat.wealth 扣过款了，还没结算——丢一次就等于凭空烧掉玩家的本金；night.fees
       是"这一案的入场费已抽过"的标记，丢一次就会重载后二次扣费。examined 是本案已查证
       条数的来源（赔率梯度 + 落注窗口都吃它）。三者都是固定形状的 schema 键，不是
       "过渡期残留"——早先版本靠 _whitelistCopy 的 passthroughExtra 才勉强活下来，那是
       个意外，不是契约（见 test/save.test.mjs 的 night 往返用例）。
       night.fees/bets/settled 各自是自由映射（key 是 caseId / marketId），
       _whitelistCopy 对"自身无固定子键的对象"整体放行。 */
    cases:{ examined:{}, night:{ fees:{}, bets:{}, settled:{} } },
    lastBeat:null,
    lastThread:null,
    season:null
  };
}

function _isPlainObj(x){ return !!x && typeof x==="object" && !Array.isArray(x); }
function _shallowCopyObj(x){ var out={}; for(var k in x){ if(Object.prototype.hasOwnProperty.call(x,k)) out[k]=x[k]; } return out; }

/* Whitelist copy: walk `def`'s own shape, pull matching-typed values from `raw`,
   backfilling anything missing/mismatched from `def`. An object with no fixed
   subkeys of its own (visited, cases.examined, cases.night.fees/bets/settled,
   seats.clerk.errands) is a free-form map — passed through wholesale when raw
   supplies a plain object, else reset.
   There is no escape hatch: every key that must survive a reload is declared in
   freshState(). The old `passthroughExtra` flag (which let unknown siblings of
   the `cases` subtree ride along) is gone — it was carrying the live night
   runtime by accident, one comment away from being deleted with the dead keys
   it was actually written for. */
function _whitelistCopy(raw, def){
  if (Array.isArray(def)) return Array.isArray(raw) ? raw.slice() : def.slice();
  if (_isPlainObj(def)){
    var keys=[]; for(var k in def){ if(Object.prototype.hasOwnProperty.call(def,k)) keys.push(k); }
    if (keys.length===0) return _isPlainObj(raw) ? _shallowCopyObj(raw) : {};
    var out={}, src=_isPlainObj(raw)?raw:{};
    for (var i=0;i<keys.length;i++){ var kk=keys[i]; out[kk]=_whitelistCopy(src[kk], def[kk]); }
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
  /* v2 → v2: whitelist copy against freshState()'s shape. Keys that the retired
     deduction flow used to write (cases.solved/current/step/connected, instinct,
     and the ad-hoc cases.onboarded/justSolved flags) are simply absent from the
     schema now, so they drop here — nothing reads them any more. cases.examined
     and cases.night are *declared*, so they survive on the schema's terms. */
  var out={};
  for (var k in fresh){
    if (!Object.prototype.hasOwnProperty.call(fresh,k)) continue;
    out[k] = _whitelistCopy(raw[k], fresh[k]);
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
