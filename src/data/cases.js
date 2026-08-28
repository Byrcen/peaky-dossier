var CASES=[
 {id:"c1-mole",season:1,no:"01",
  titleZh:"加里森的眼线",titleEn:"The mole in the Garrison",
  briefZh:"丘吉尔要追回失窃的机枪,坎贝尔在谢尔比家里安插了一双眼睛。是谁?",
  briefEn:"Churchill wants the stolen guns back; Campbell has planted a pair of eyes in the Shelby home. Whose?",
  evidence:[
   {scene:"prologue",clueZh:"战后小希思,谢尔比靠帽檐里的剃刀立威——血亲抱团,外人难入。",clueEn:"Post-war Small Heath: the Shelbys rule with razors in their caps — blood sticks together, outsiders don't get in.",
    tipZh:"赌坊、当铺、酒馆——三本账全记在谢尔比家名下,一个子儿都不肯外流。",tipEn:"The betting shop, the pawnshop, the pub — three ledgers, all under the Shelby name; not a penny leaks out."},
   {scene:"s1-guns",clueZh:"一箱本不该碰的机枪惊动了丘吉尔,警方急于在帮派内部安一个人。",clueEn:"A crate of guns they never should have touched reaches Churchill — the police badly need someone on the inside.",
    tipZh:"军火掮客出价想收那箱货,账房却没见过一张成交单。",tipEn:"An arms dealer offered top coin for that crate, but the ledger never recorded a sale."},
   {scene:"s1-campbell",clueZh:"坎贝尔从贝尔法斯特赴任,放话要在帮派里'安一双眼睛'。",clueEn:"Campbell arrives from Belfast, vowing to plant 'a pair of eyes' inside the gang.",
    tipZh:"坎贝尔从贝尔法斯特带来一笔特别经费,没有一分记在警局的账上。",tipEn:"Campbell brought a special fund from Belfast — not a penny of it appears on the station's books.",
    tip2Zh:"Tommy 私下说:钱来得这么巧,家里必有人在替他们收。",tip2En:"Tommy says privately: the money arrives too neatly — someone in the house must be collecting it for them."},
   {scene:"s1-grace",clueZh:"加里森新来一名歌女,逢人便打听谢尔比家的事;有人见她进出过警局。",clueEn:"A new singer turns up at the Garrison, asking about the family — and has been seen coming and going at the police station.",
    tipZh:"加里森新来的歌女,唱得太好,问得太多。",tipEn:"The Garrison's new singer sings too well and asks too much.",
    tip2Zh:"Polly 说:她进出过警局。这家酒馆里,只有外人的鞋底沾着警局的灰。",tip2En:"Polly says she's been seen at the station. In this pub, only an outsider's boots carry that dust."},
   {scene:"s1-freddie",clueZh:"共产党人 Freddie 与艾达秘密成婚——这家人自己也藏着秘密。",clueEn:"The communist Freddie has secretly married Ada — this family keeps secrets of its own.",
    tipZh:"艾达和那赤色分子的婚事,账房也是从巷子里听来的,不是谢尔比家自己漏的。",tipEn:"Word of Ada's marriage to that Red reached the counting house through the alley, not from the Shelbys themselves."}
  ],
  markets:[
   {id:"m-c1-shield",seat:"clerk",kind:"cost",big:true,window:3,oddsBase:5,
    promptZh:"赛道摊牌在即,Kimber 不会空手来。枪响那一刻,替 Tommy 挡下子弹的会是谁?",
    promptEn:"The showdown at the races is coming, and Kimber won't come empty-handed. When the shot rings out — who takes the bullet meant for Tommy?",
    options:[{ref:"pin-tommy"},{labelZh:"Danny 替他挡枪",labelEn:"Danny shields him"},{labelZh:"无人中枪",labelEn:"No one is hit"}],
    answer:1,supports:["prologue","s1-guns"],
    settleZh:"替 Tommy 挡枪的是 Danny——家里最欠他一条命的人,还了这条命。",
    settleEn:"It's Danny who takes the bullet — the man the family owed a life, paying it back."},
   {id:"m-c1-guns",seat:"clerk",kind:"method",big:false,window:null,oddsBase:4,
    promptZh:"那箱本不该碰的机枪,Tommy 会怎么出手?",
    promptEn:"That crate of guns they never should have touched — how will Tommy play it?",
    options:[{labelZh:"卖给出价最高的人",labelEn:"Sell to the highest bidder"},
             {labelZh:"当筹码换王权让步",labelEn:"Trade them for leverage with the Crown"},
             {labelZh:"沉进运河",labelEn:"Sink them in the cut"}],
    answer:1,supports:["s1-guns","s1-campbell"],requires:["s1-guns"],
    settleZh:"Tommy 从不卖能换权的东西——机枪是他和王权谈判的第一张牌。",
    settleEn:"Tommy never sells what buys power — the guns are his first card against the Crown."},
   {id:"m-c1-eyes",seat:"clerk",kind:"who",big:false,window:null,oddsBase:4,trap:true,
    promptZh:"家里进了一双眼睛。替坎贝尔看着这个家的,是谁?",
    promptEn:"There's a pair of eyes inside the family. Who is watching for Campbell?",
    options:[{ref:"pin-grace"},{ref:"pin-ada"},{ref:"pin-polly"}],
    answer:0,supports:["s1-campbell","s1-grace"],requires:["s1-grace"],
    settleZh:"血亲不会替王权当眼线,外来的歌女才会——Grace 在警方最需要内线时'恰好'出现。",
    settleEn:"Blood doesn't inform for the Crown; the newcomer does — Grace appears just when the police need eyes."}
  ],
  steps:[
   {kind:"accuse",
    promptZh:"坎贝尔安插在谢尔比家的眼线是谁?",promptEn:"Who is Campbell's informant inside the Shelby world?",
    suspects:["pin-grace","pin-ada","pin-polly","pin-john"],answer:"pin-grace",
    becauseZh:"Grace 在警方正需要内线时'恰好'出现,打听家事、又被见进出警局——血亲不会替王权当眼线,外来者才会。",
    becauseEn:"Grace appears just as the police need eyes, asks about the family, and is seen at the station. Blood wouldn't inform for the Crown — the newcomer would."},
   {kind:"predict",beforeScene:"s1-showdown",
    promptZh:"赛道摊牌,Kimber 开枪——谁替 Tommy 挡下这一枪?",promptEn:"At the showdown Kimber fires — who takes the bullet meant for Tommy?",
    options:[{labelZh:"Tommy 自己中枪",labelEn:"Tommy is hit"},{labelZh:"Danny 替他挡枪",labelEn:"Danny shields him"},{labelZh:"无人中枪",labelEn:"No one is hit"}],answer:1}
  ],
  seeds:["bullet"],closes:[],revealSeq:["s1-showdown"]},

 {id:"c2-bullet",season:2,no:"02",
  titleZh:"坟前那一枪",titleEn:"The bullet at the grave",
  briefZh:"假处决之后,坎贝尔倒在血泊里。谁扣了扳机?",
  briefEn:"After the mock execution, Campbell lies dead. Who pulled the trigger?",
  evidence:[
   {scene:"s2-garrison",clueZh:"IRA 炸了加里森,胁迫 Tommy 替他们杀人——四面皆敌。",clueEn:"The IRA bomb the Garrison and blackmail Tommy into killing for them — enemies on every side."},
   {scene:"s2-epsom",clueZh:"坎贝尔与丘吉尔逼 Tommy 在赛马日行刺元帅;坎贝尔握着全家的命门。",clueEn:"Campbell and Churchill force Tommy to assassinate a Field Marshal; Campbell holds the whole family's leash."},
   {scene:"s2-michael",clueZh:"波莉失散多年的儿子刚归来;而坎贝尔曾对她下过手——这笔私账,谢尔比家里没人比当事人记得更清。",clueEn:"Polly's long-lost son has just returned; and Campbell once laid hands on her — a private debt no one remembers more sharply than the one it was done to."}
  ],
  steps:[
   {kind:"accuse",
    promptZh:"坟边枪杀坎贝尔的是谁?",promptEn:"Who shoots Campbell dead at the graveside?",
    suspects:["pin-polly","pin-tommy","pin-arthur","pin-michael"],answer:"pin-polly",
    becauseZh:"动机最私人的人是波莉——坎贝尔施暴于她;Tommy 此刻正被丘吉尔的人放过、留作他用,亚瑟与迈克尔虽也恨坎贝尔,却没有这般切肤之仇。",
    becauseEn:"The most personal motive is Polly's — Campbell assaulted her. Tommy is being spared by Churchill's man for a later use; Arthur and Michael hate Campbell too, but none carries a wound this personal."}
  ],
  seeds:[],closes:["bullet"],revealSeq:["s2-polly"]},

 {id:"c3-gala",season:3,no:"03",
  titleZh:"晚宴上的子弹",titleEn:"The bullet at the gala",
  briefZh:"募捐晚宴上一声'For Angel!',一枪射向 Tommy。这一夜将牵出两条要命的线。",
  briefEn:"At the charity gala — a cry of 'For Angel!', a shot at Tommy. This night sets two deadly threads in motion.",
  evidence:[
   {scene:"s3-wedding",clueZh:"庄园婚礼上一名俄国奸细对错暗号被当场处决——俄国人很危险,但他们是被你杀的。",clueEn:"At the Arrow House wedding a Russian agent gives the wrong code and is executed — the Russians are dangerous, but it's you killing them."},
   {scene:"s3-russia",clueZh:"白俄一家与神父休斯设局;另有传闻:伦敦一户意大利人记着仇——儿子 Angel 被 John 弄瞎了眼。",clueEn:"The White Russians and Father Hughes are plotting; and word is an Italian family in London nurses a grudge — a son, Angel, was blinded by John Shelby."},
   {scene:"s3-tunnel",clueZh:"Tommy 掘隧道劫走俄国人的珍宝——可这是抢劫,不是当众喊'For Angel'的血亲复仇。",clueEn:"Tommy tunnels in and robs the Russians' treasure — but that's theft, not a public 'For Angel' blood-cry."}
  ],
  steps:[
   {kind:"predict",beforeScene:"s3-grace",
    promptZh:"枪声响起,射向 Tommy 的子弹会打中谁?",promptEn:"A shot rings out. Who does the bullet meant for Tommy hit?",
    options:[{labelZh:"Tommy",labelEn:"Tommy"},{labelZh:"Grace",labelEn:"Grace"},{labelZh:"Arthur",labelEn:"Arthur"}],answer:1},
   {kind:"connect",
    promptZh:"把今晚的线索钉进案卷:Grace 当晚戴着那条会要命的项链——连出这条因果。",promptEn:"Pin tonight's clue: Grace was wearing the necklace that will kill — draw the link.",
    links:[["pin-grace","pin-sapphire"]],
    becauseZh:"Grace 戴着那条蓝宝石。这条'被诅咒'的线从今夜起,会一路走到鲁比。",
    becauseEn:"Grace wears the sapphire. From tonight, this 'cursed' thread runs all the way to Ruby."}
  ],
  seeds:["sapphire"],closes:[],revealSeq:["s3-grace"]},

 {id:"c4-vendetta",season:4,no:"04",
  titleZh:"血仇之链",titleEn:"The vendetta chain",
  briefZh:"西西里人渡海而来。把这场血亲复仇按因果顺序排成一条链。",
  briefEn:"The Sicilians cross the ocean. Reconstruct the blood vendetta, link by link, in order.",
  evidence:[
   {scene:"s4-noose",clueZh:"全家险些上绞架,平安夜被 Tommy 最后一刻赎回——元气大伤。",clueEn:"The family nearly hangs; Tommy buys their pardons on Christmas Eve — badly weakened."},
   {scene:"s4-luca",clueZh:"纽约黑手党卢卡·尚格莱特登门,为死去的父亲维森特与兄弟安吉尔索命。",clueEn:"New York mafioso Luca Changretta arrives to avenge his dead father Vicente and brother Angel."},
   {scene:"s4-john",clueZh:"门廊外机枪齐射,John Shelby 当场殒命。",clueEn:"Machine guns rake the doorstep; John Shelby dies where he stands."},
   {scene:"s4-gold",clueZh:"Tommy 引入吉普赛枪手与拳手金家父子助阵。",clueEn:"Tommy brings in the Romani Golds — gunman and boxer — to even the odds."},
   {scene:"s4-mp",clueZh:"诈死的亚瑟出手了结卢卡;血仇收场。",clueEn:"A faked-dead Arthur finishes Luca; the vendetta ends."}
  ],
  steps:[
   {kind:"connect",
    promptZh:"按因果顺序依次连线,排出整条血仇(起因:John 弄瞎了 Angel):维森特→Grace、亚瑟→维森特、卢卡→John、亚瑟→卢卡。",
    promptEn:"Connect the pins in causal order (origin: John blinded Angel): Vicente→Grace, Arthur→Vicente, Luca→John, Arthur→Luca.",
    links:[["pin-vicente","pin-grace"],["pin-arthur","pin-vicente"],["pin-luca","pin-john"],["pin-arthur","pin-luca"]],
    becauseZh:"John 弄瞎 Angel → 维森特派人杀了 Grace → 亚瑟杀维森特 → 卢卡为父杀 John → 诈死的亚瑟终结卢卡。一报还一报。",
    becauseEn:"John blinds Angel → Vicente's men kill Grace → Arthur kills Vicente → Luca kills John for his father → a faked-dead Arthur ends Luca. Blood for blood."}
  ],
  seeds:["changretta"],closes:["changretta"],revealSeq:["s4-mp"]},

 {id:"c5-leak",season:5,no:"05",
  titleZh:"内鬼是谁",titleEn:"The informant",
  briefZh:"刺杀莫斯利的计划崩了——有人把它捅给了 IRA。顺着泄密的链子连下去。",
  briefEn:"The plot to kill Mosley collapses — someone tipped the IRA. Trace the leak, link by link.",
  evidence:[
   {scene:"s5-crash",clueZh:"华尔街崩盘,迈克尔抗命未套现、害家族巨亏——他与 Tommy 早生嫌隙。",clueEn:"The Crash wipes out the fortune after Michael defies orders — he and Tommy are already at odds."},
   {scene:"s5-mosley",clueZh:"议员 Tommy 周旋于法西斯莫斯利——这是要除掉的目标。",clueEn:"MP Tommy circles the fascist Mosley — the target to be removed."},
   {scene:"s5-bonnie",clueZh:"Billy Boys 钉死 Bonnie,逼反阿贝拉马——刺杀计划随之定下。",clueEn:"The Billy Boys crucify Bonnie, turning Aberama — the assassination plan is set."},
   {scene:"s5-plot",clueZh:"计划部署完毕,却走漏了风声:有人多嘴,把它说给了爱嚼舌的 Billy Grade。",clueEn:"The plan is in place — but it leaks: someone talks, letting it slip to the loose-lipped Billy Grade."},
   {scene:"s5-traitor",clueZh:"迈克尔和美籍妻子吉娜暗中要夺家族权柄——他们盯着的是钱和位子,那是另一本账。",clueEn:"Michael and his American wife Gina are scheming to seize the family — but their eyes are on money and position; that's a separate ledger."}
  ],
  steps:[
   {kind:"connect",
    promptZh:"连出泄密的链子:谁先走漏 → 谁告密 IRA。(别被迈克尔的夺权带偏。)",promptEn:"Draw the leak: who lets it slip → who tips the IRA. (Don't be misled by Michael's power grab.)",
    links:[["pin-finn","pin-billygrade"],["pin-billygrade","pin-swing"]],
    becauseZh:"芬恩嘴快,把计划说给了 Billy Grade;Billy Grade 转手告密 IRA(斯温)。迈克尔的背叛是商业夺权,与这次泄密无关——他是障眼法。",
    becauseEn:"Finn lets it slip to Billy Grade; Billy Grade tips the IRA (Swing). Michael's betrayal is a commercial power grab — a red herring, not this leak."},
   {kind:"predict",beforeScene:"s5-fog",
    promptZh:"行刺崩盘,Tommy 独立雾中,枪口抵住自己太阳穴——他开枪了吗?",promptEn:"The plot collapses; alone in the fog, Tommy lifts the pistol to his own temple — does he fire?",
    options:[{labelZh:"开枪了",labelEn:"He fires"},{labelZh:"没有(黑屏,四年后)",labelEn:"No — cut to black, four years on"}],answer:1}
  ],
  seeds:["leak"],closes:[],revealSeq:["s5-fog"]},

 {id:"c6-curse",season:6,no:"06",
  titleZh:"诅咒与假死",titleEn:"The curse and the false death",
  briefZh:"被诅咒的蓝宝石终于应验;而有人正告诉 Tommy:你快死了。",
  briefEn:"The cursed sapphire comes due at last; and someone is telling Tommy he is dying.",
  evidence:[
   {scene:"s6-bodies",clueZh:"IRA 把波莉、阿贝拉马、Barney 的尸体送回——S5 那通告密的电话,代价在此。",clueEn:"The IRA return the bodies of Polly, Aberama and Barney — the price of that S5 phone call comes due."},
   {scene:"s6-boston",clueZh:"戒酒的 Tommy 做着波士顿鸦片生意;迈克尔记恨波莉之死,起了弑兄之心。",clueEn:"Sober Tommy works the Boston opium trade; Michael, blaming him for Polly, wants him dead."},
   {scene:"s6-curse",clueZh:"Grace 的蓝宝石辗转克死了七岁的康妮;Evadne 以此诅咒 Tommy——也将失去七岁的女儿。",clueEn:"Grace's sapphire passes on and kills seven-year-old Connie; Evadne curses Tommy to lose his own daughter at seven."},
   {scene:"s6-diagnosis",clueZh:"霍尔福德医生诊断 Tommy 患'结核瘤',时日无多。诊断来得太巧——谁最希望这位议员'自己'安静地消失?",clueEn:"Dr. Holford diagnoses a fatal 'tuberculoma' — not long to live. The timing is too convenient: who most wants this MP to quietly remove himself?"}
  ],
  steps:[
   {kind:"predict",beforeScene:"s6-ruby",
    promptZh:"诅咒点名一个七岁的孩子。它会带走谁?",promptEn:"The curse names a child of seven. Who does it take?",
    options:[{labelZh:"查理",labelEn:"Charlie"},{labelZh:"鲁比",labelEn:"Ruby"},{labelZh:"无人,只是迷信",labelEn:"No one — just superstition"}],answer:1},
   {kind:"connect",
    promptZh:"把诅咒的最后一环连上:蓝宝石→鲁比。",promptEn:"Draw the curse's final link: the sapphire → Ruby.",
    links:[["pin-sapphire","pin-ruby"]],
    becauseZh:"那条从 Grace 起的蓝宝石,辗转克死康妮,终于应验在七岁的鲁比身上。诅咒收口。",
    becauseEn:"The sapphire that began with Grace, having killed Connie, comes due at last on seven-year-old Ruby. The curse closes."},
   {kind:"accuse",
    promptZh:"有人在 Tommy 的'死讯'背后操盘。是谁?",promptEn:"Someone is behind Tommy's 'death sentence'. Who?",
    suspects:["pin-mosley","pin-holford","pin-michael","pin-tommy"],answer:"pin-mosley",
    becauseZh:"诊断对莫斯利太'方便'了——他买通霍尔福德谎称 Tommy 将死,诱他自尽。霍尔福德只是工具,迈克尔的恨另有出口,Tommy 并非真病。",
    becauseEn:"The diagnosis is far too convenient for Mosley — he bought Holford to tell Tommy he's dying and nudge him to end himself. Holford is the tool; Michael's hate runs elsewhere; Tommy isn't truly ill."}
  ],
  seeds:[],closes:["sapphire","leak"],revealSeq:["s6-ruby","s6-diagnosis"]},

 {id:"c7-fog",season:7,no:"07",
  titleZh:"两片雾",titleEn:"Two fogs",
  briefZh:"Tommy 两次独立雾中。把崩溃的那一片,与重生的那一片,连成首尾呼应。",
  briefEn:"Twice Tommy stands alone in the fog. Link the fog of collapse to the fog of rebirth.",
  evidence:[
   {scene:"s5-fog",clueZh:"第一片雾:他幻见亡妻 Grace,枪口抵住太阳穴——崩溃。",clueEn:"The first fog: he hallucinates his dead wife Grace and lifts the pistol to his temple — collapse."},
   {scene:"s6-finale",clueZh:"第二片雾:鲁比的鬼魂点醒他'你没病,去点火'——重生。",clueEn:"The second fog: Ruby's ghost wakes him — 'you're not ill, go light the fire' — rebirth."}
  ],
  steps:[
   {kind:"connect",
    promptZh:"把两片雾连成镜像:Grace 的幻影(崩溃)↔ 鲁比的鬼魂(重生)。",promptEn:"Mirror the two fogs: Grace's phantom (collapse) ↔ Ruby's ghost (rebirth).",
    links:[["pin-grace","pin-ruby"]],
    becauseZh:"同一片田野,同一场雾。一次让他想死,一次让他活下去——首尾呼应,Tommy·Shelby 还活着。",
    becauseEn:"The same field, the same fog. One nearly kills him, one keeps him alive — bookends. Tommy Shelby is still alive."}
  ],
  seeds:[],closes:["ghosts"],revealSeq:["s6-finale","finale-end"]}
];
