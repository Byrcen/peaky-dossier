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

/* nZH() / nT(zh,en) —— 行内双语。写法上与 t(key) 是两种分工,不是两套体系:
     t(key)     复用的短标签(按钮/表头/状态词),值住在上面那张 T 表里
     nT(zh,en)  只出现一次的长文案(开盘夜的旁白、评语、提示条、结局信框架)
   把只用一次的整句塞进 T 表,读代码时要为每一句多跳一次;把复用的短词写成行内,
   改一处漏三处。分界线就是"这句话出现几次"。

   曾经这一个函数在四个文件里各有一份逐字节相同的副本(nT/_mkT/_ssT/_lgT,
   各自还带一份 *ZH 谓词),共 145 处调用 —— 组件层当初想保留"脱离主程序单跑预览页"
   的能力,代价是四份会各自漂移的真理。现在收敛成这一份,住在 i18n 层:它排在所有
   ui/* 之前,谁都看得见,而且落在 DOM 无关子集里,test/route.test.mjs 直接测得到。

   typeof 守卫保留:i18n.js 之外的加载顺序意外(或往后有人在 lang 赋值前调用)时,
   退回中文而不是抛 ReferenceError —— 中文是本作的原文语种。 */
function nZH(){ return (typeof lang==="undefined") || lang==="zh"; }
function nT(zh,en){ return nZH() ? zh : en; }
