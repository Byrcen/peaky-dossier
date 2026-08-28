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
 finalVerdict:{zh:"对 Tommy Shelby 的最终裁定",en:"The verdict on Tommy Shelby"}
};
/* === 纯逻辑 === */
var lang="zh";
function t(k){ var e=T[k]; return e? (e[lang]||e.zh) : k; }
