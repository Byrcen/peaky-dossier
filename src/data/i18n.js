var T={
 start:{zh:"按下开始",en:"Press start"},
 subtitle:{zh:"谢尔比家二十年 · 六季全剧情",en:"Twenty years of the Shelbys · all six series"},
 board:{zh:"卷宗",en:"The board"},
 allThreads:{zh:"全部线索",en:"All threads"},
 openScene:{zh:"翻开场景",en:"Open the scene"},
 backBoard:{zh:"返回红线板",en:"Back to the board"},
 caseFile:{zh:"案卷",en:"Case file"},
 prev:{zh:"上一幕",en:"Previous"},
 next:{zh:"下一幕",en:"Next"},
 appears:{zh:"出场",en:"Appears"},
 resume:{zh:"继续上次",en:"Resume"},
 propHint:{zh:"点击场景中发光的物件 · 进入下一幕",en:"Click the glowing object to go on"},
 investigate:{zh:"开始查案",en:"Open the casebook"},
 freeBrowse:{zh:"自由浏览",en:"Free browse"},
 casebook:{zh:"案卷夹",en:"Casebook"},
 evidenceLab:{zh:"证物",en:"Evidence"},
 accuseHint:{zh:"点一张照片,指认凶手",en:"Tap a photo to name them"},
 connectHintT:{zh:"按因果顺序点选图钉,连出红线",en:"Tap pins in causal order to draw the thread"},
 callIt:{zh:"押一个 · 督察的直觉",en:"Call it — Campbell's instinct"},
 caseClosed:{zh:"CASE CLOSED",en:"CASE CLOSED"},
 coldCase:{zh:"COLD CASE",en:"COLD CASE"},
 becauseLab:{zh:"为什么",en:"Why"},
 revealNow:{zh:"看真相",en:"See what happened"},
 hunch:{zh:"督察的直觉",en:"Campbell's hunch"},
 instinctLab:{zh:"直觉准星",en:"Instinct"},
 solvedLab:{zh:"已结案",en:"Closed"},
 lockedLab:{zh:"未解锁",en:"Locked"},
 finalVerdict:{zh:"对 Tommy Shelby 的最终裁定",en:"The verdict on Tommy Shelby"},
 /* --- Task 4: 原散落在 src/ui/* 里的内联 `lang==="zh"?:` 字面量,统一收进词表 --- */
 relMap:{zh:"关系图谱",en:"The web"},
 bySeries:{zh:"按季",en:"By series"},
 familyTree:{zh:"谢尔比家族树",en:"Shelby family tree"},
 shelbys:{zh:"谢尔比家",en:"The Shelbys"},
 factionsLab:{zh:"帮派势力",en:"Factions"},
 followThread:{zh:"追这条线 · {n} 幕",en:"Follow this thread · {n}"},
 watchSeries:{zh:"看 S{s} · {n} 幕",en:"Watch S{s} · {n}"},
 charScenes:{zh:"出现在 {n} 幕 · 已读 {seen}/{n}",en:"{n} scenes · {seen}/{n} seen"},
 followChar:{zh:"跟随 {name} 的故事",en:"Follow {name}"},
 openFile:{zh:"侦办中",en:"open file"},
 caseOnboard:{zh:"玩法:先点上方证物看线索,再在板上点照片指认 / 按顺序连线",en:"How to play: examine the evidence chips above, then tap photos to accuse / pins in order to connect"},
 evGate:{zh:"先查阅证物再下结论 · 还差 {n} 条",en:"Examine the evidence first · {n} to go"},
 notEnough:{zh:"线索不足以定案——看看到底发生了什么。",en:"Not enough to charge — see what actually happened."},
 wrongAccuse:{zh:"不对——再想想谁有动机",en:"Not them — think about the motive"},
 wrongOrder:{zh:"顺序不对——从最早的那一环连起",en:"Wrong order — start from the earliest link"},
 pickedPin:{zh:"已选「{n}」· 再点下一个图钉",en:"Picked “{n}” · tap the next pin"},
 backToCase:{zh:"返回案卷",en:"back to the case"},
 propDone:{zh:"读完 · 回到卷宗",en:"done — to the board"},
 goOn:{zh:"继续",en:"go on"},
 fileCase:{zh:"结案归档",en:"file the case"},
 finalLine:{zh:"卷宗已满,指控却终未落槌。Tommy Shelby——那个不朽之人——骑马遁入晨雾,逍遥法外。",en:"The file is full, yet the charge never lands. Tommy Shelby — the Immortal Man — rides into the mist, and walks free."}
};
/* === 纯逻辑 === */
var lang="zh";
/* t(key) / t(key,{n:3}) —— `{name}` 占位符按 vars 替换,无 vars 时行为与旧签名一致 */
function t(k,vars){
 var e=T[k], s=e? (e[lang]||e.zh) : k;
 if(vars) s=String(s).replace(/\{(\w+)\}/g,function(m,g){ return vars[g]!==undefined&&vars[g]!==null ? vars[g] : m; });
 return s;
}
/* L(obj,"name") —— 取 obj.nameZh / obj.nameEn 中当前语言那一支,英文缺失时回落中文。
   数据层双语字段统一走这里,取代散落各处的 `lang==="zh"?o.nameZh:o.nameEn`。 */
function L(obj,field){
 if(!obj) return "";
 var v=obj[field+(lang==="zh"?"Zh":"En")];
 return (v===undefined||v===null||v==="") ? (obj[field+"Zh"]!==undefined?obj[field+"Zh"]:"") : v;
}
/* LAlt —— 另一语种那一支(卷宗弹窗的副标题行要同时显示中/英标题) */
function LAlt(obj,field){
 if(!obj) return "";
 var v=obj[field+(lang==="zh"?"En":"Zh")];
 return (v===undefined||v===null||v==="") ? (obj[field+"Zh"]!==undefined?obj[field+"Zh"]:"") : v;
}
