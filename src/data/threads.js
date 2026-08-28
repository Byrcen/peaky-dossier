var THREADS=[
 {id:"changretta",nameZh:"尚格莱特血仇",nameEn:"The Changretta vendetta",color:"#d6452f",
  pinIds:["pin-grace","pin-luca","pin-john"],beatIds:["s3-grace","s4-luca","s4-john","s4-mp"],
  noteZh:"John 弄瞎 Angel → Vicente 杀 Grace → Arthur 杀 Vicente → Luca 杀 John → Arthur 杀 Luca。",noteEn:"John blinds Angel → Vicente kills Grace → Arthur kills Vicente → Luca kills John → Arthur kills Luca."},
 {id:"sapphire",nameZh:"被诅咒的蓝宝石",nameEn:"The cursed sapphire",color:"#3e8bd0",
  pinIds:["pin-grace","pin-sapphire","pin-ruby"],beatIds:["s3-grace","s6-curse","s6-ruby"],
  noteZh:"Grace 的项链辗转克死七岁的康妮,诅咒应验在鲁比身上。",noteEn:"Grace's necklace kills seven-year-old Connie; the curse comes due on Ruby."},
 {id:"bullet",nameZh:"Polly 的子弹",nameEn:"Polly's bullet",color:"#e0a82f",
  pinIds:["pin-campbell","pin-polly"],beatIds:["s1-campbell","s2-polly"],
  noteZh:"Campbell 的觊觎与强暴 → Polly 的复仇枪。",noteEn:"Campbell's predation → Polly's revenge."},
 {id:"leak",nameZh:"Billy Grade 的电话",nameEn:"Billy Grade's phone call",color:"#9a6cd0",
  pinIds:["pin-billygrade","pin-swing","pin-aberama"],beatIds:["s5-plot","s5-fog","s6-bodies"],
  noteZh:"Finn 走漏 → Billy 告密 IRA → Polly/Aberama/Barney 之死。",noteEn:"Finn lets slip → Billy tips the IRA → the deaths of Polly, Aberama and Barney."},
 {id:"ghosts",nameZh:"汤米的两片雾",nameEn:"Tommy's two fogs",color:"#7aa0a8",
  pinIds:["pin-grace","pin-ruby"],beatIds:["s5-fog","s6-finale"],
  noteZh:"雾中幻见 Grace(崩溃)↔ 雾中 Ruby 鬼魂(重生)——首尾呼应的两场田野戏。",noteEn:"Hallucinating Grace in the fog (collapse) ↔ Ruby's ghost in the fog (rebirth)."}
];
var BOARD_PINS=[
 {id:"pin-tommy",kind:"photo",ref:"tommy",x:50,y:44,rot:-2,tack:"#c0352a"},
 {id:"pin-grace",kind:"photo",ref:"grace",x:32,y:20,rot:3,tack:"#d9cdb0"},
 {id:"pin-arthur",kind:"photo",ref:"arthur",x:46,y:24,rot:-3,tack:"#b8862b"},
 {id:"pin-polly",kind:"photo",ref:"polly",x:20,y:40,rot:2,tack:"#b8862b"},
 {id:"pin-john",kind:"photo",ref:"john",x:39,y:68,rot:-2,tack:"#c0352a"},
 {id:"pin-ada",kind:"photo",ref:"ada",x:19,y:66,rot:3,tack:"#b8862b"},
 {id:"pin-michael",kind:"photo",ref:"michael",x:59,y:67,rot:-3,tack:"#b8862b"},
 {id:"pin-campbell",kind:"photo",ref:"campbell",x:12,y:23,rot:2,tack:"#37475c"},
 {id:"pin-alfie",kind:"photo",ref:"alfie",x:80,y:21,rot:-3,tack:"#b8862b"},
 {id:"pin-luca",kind:"photo",ref:"luca",x:87,y:44,rot:3,tack:"#1c1c1c"},
 {id:"pin-mosley",kind:"photo",ref:"mosley",x:66,y:21,rot:-2,tack:"#1c1c1c"},
 {id:"pin-aberama",kind:"photo",ref:"aberama",x:85,y:67,rot:2,tack:"#b8862b"},
 {id:"pin-billygrade",kind:"photo",ref:"billygrade",x:62,y:46,rot:-3,tack:"#9a6cd0"},
 {id:"pin-swing",kind:"photo",ref:"swing",x:74,y:46,rot:3,tack:"#9a6cd0"},
 {id:"pin-ruby",kind:"photo",ref:"ruby",x:72,y:72,rot:-2,tack:"#cf6b86"},
 {id:"pin-sapphire",kind:"event",ref:"s6-curse",x:48,y:86,rot:2,tack:"#3e8bd0"},
 {id:"pin-vicente",kind:"photo",ref:"vicente",x:90,y:30,rot:3,tack:"#1c1c1c"},
 {id:"pin-finn",kind:"photo",ref:"finn",x:30,y:54,rot:-2,tack:"#b8862b"},
 {id:"pin-holford",kind:"photo",ref:"holford",x:54,y:34,rot:2,tack:"#9aa0a8"}
];
var THC={family:"#6e3b34",sapphire:"#3e8bd0"};
