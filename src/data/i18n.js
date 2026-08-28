/* 词表只收**复用**的短标签。开盘夜那一层的长文案走 nT(zh,en) 行内双语
   (见 src/ui/render.js)—— 那些句子每处只出现一次,进词表只会让阅读多绕一跳。
   注:旧推理流程(案卷夹/指认/连线/直觉准星/判决)的 25 个词条已随该流程一并删除。 */
var T={
 start:{zh:"按下开始",en:"Press start"},
 subtitle:{zh:"谢尔比家二十年 · 六季全剧情",en:"Twenty years of the Shelbys · all six series"},
 allThreads:{zh:"全部线索",en:"All threads"},
 openScene:{zh:"翻开场景",en:"Open the scene"},
 backBoard:{zh:"返回红线板",en:"Back to the board"},
 caseFile:{zh:"案卷",en:"Case file"},
 appears:{zh:"出场",en:"Appears"},
 resume:{zh:"继续上次",en:"Resume"},
 propHint:{zh:"点击场景中发光的物件 · 进入下一幕",en:"Click the glowing object to go on"},
 freeBrowse:{zh:"自由浏览",en:"Free browse"},
 evidenceLab:{zh:"证物",en:"Evidence"},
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
 backToCase:{zh:"返回案卷",en:"back to the case"},
 propDone:{zh:"读完 · 回到卷宗",en:"done — to the board"},
 goOn:{zh:"继续",en:"go on"},
 fileCase:{zh:"结案归档",en:"file the case"}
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
