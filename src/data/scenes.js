var SCENES=[
 {id:"prologue",season:0,no:"00",year:"1919",titleZh:"凭浴血黑帮之名",titleEn:"By order of the Peaky Blinders",
  taleZh:"战后的小希思,煤烟与马蹄。汤米从战壕归来,帽檐缝着剃刀,眼里是一整座城市的野心。",
  taleEn:"Post-war Small Heath — smoke and hooves. Tommy rides back from the trenches with razors in his cap and a whole city in his eyes.",
  cast:["tommy","polly"],threads:[],art:SVG_PROLOGUE()},
 {id:"s1-guns",season:1,no:"01",year:"1919",titleZh:"失窃的机枪",titleEn:"The stolen guns",
  taleZh:"一只本不该拿的板条箱。运往利比亚的刘易斯机枪落进帮派手里,惊动了丘吉尔。",
  taleEn:"One crate they were never meant to take. A consignment of Lewis guns bound for Libya falls into gang hands — and reaches Churchill's desk.",
  cast:["tommy","campbell"],threads:[],art:SVG_GUNS()},
 {id:"s1-campbell",season:1,no:"02",year:"1919",titleZh:"镇压者 Chester Campbell",titleEn:"Inspector Chester Campbell",
  taleZh:"丘吉尔从贝尔法斯特调来北爱督察坎贝尔,奉命追回失窃军火、清剿帮派——他错把大哥亚瑟当头目,一顿毒打。",
  taleEn:"Churchill brings the Ulster detective Campbell from Belfast to recover the guns and crush the gangs — he wrongly takes Arthur for the boss and beats him.",
  cast:["campbell","arthur","tommy"],threads:[],art:svgScene(bg([['#1a1712',230],['#2a2218',130],['#0e0b08',200]])+chimney(80,195,20)+chimney(150,165,18)+chimney(545,200,22)+smoke(160,165,0.9)+'<line x1="430" y1="120" x2="430" y2="252" stroke="#3a3526" stroke-width="3"/>'+moon(430,264,12,'#e0a64e')+figS(355,452,'police',2.5,'#080706'))},
 {id:"s1-grace",season:1,no:"03",year:"1919",titleZh:"卧底歌女 Grace",titleEn:"Grace, the undercover singer",
  taleZh:"Grace Burgess 进驻加里森酒馆当歌女,歌声迷人,却是坎贝尔安插的眼线。",
  taleEn:"Grace Burgess arrives to sing at the Garrison — a beautiful voice, and Campbell's planted informant.",
  cast:["grace","tommy","campbell"],threads:[],art:svgScene(bg([['#2a1a12',360],['#1a0f0a',200]])+windowsRow(90,170,[50,180,470,600],62,'#43301c')+'<rect y="360" width="680" height="200" fill="#241610"/>'+'<g fill="#caa64a" opacity="0.4"><circle cx="150" cy="70" r="7"/><circle cx="530" cy="70" r="7"/></g>'+figS(340,360,'woman',3,'#e9ddc4')+'<ellipse cx="340" cy="362" rx="66" ry="16" fill="#caa64a" opacity="0.12"/>')},
 {id:"s1-freddie",season:1,no:"04",year:"1919",titleZh:"Freddie 与 Ada",titleEn:"Freddie and Ada",
  taleZh:"共产党人 Freddie Thorne 与汤米的妹妹艾达暗结连理,艾达有了身孕;汤米与坎贝尔同时在追捕 Freddie。",
  taleEn:"Communist agitator Freddie Thorne secretly weds Tommy's sister Ada, now pregnant — hunted by both Tommy and Campbell.",
  cast:["freddie","ada"],threads:[],art:svgScene(bg([['#181c20',250],['#221a18',110],['#0e0b09',200]])+chimney(545,205,22)+'<rect x="120" y="120" width="84" height="48" fill="#7a1f18"/><polygon points="204,120 204,168 218,148" fill="#5a1712"/>'+figS(305,452,'cap',2.4,'#0a0807')+figS(372,452,'woman',2.3,'#0a0807'))},
 {id:"s1-kimber",season:1,no:"05",year:"1919",titleZh:"对决 Billy Kimber",titleEn:"Taking on Billy Kimber",
  taleZh:"汤米谋夺赛马场的博彩盘口,与赛道大佬 Billy Kimber 从结盟走向翻脸。",
  taleEn:"Tommy moves on the racecourse betting rackets, turning from ally to rival of course boss Billy Kimber.",
  cast:["tommy","kimber"],threads:[],art:svgScene(bg([['#3a4a4a',180],['#54604a',120]])+ground(300,'#26261c')+'<rect y="296" width="680" height="6" fill="#b8a878"/>'+'<g fill="#16160f" opacity="0.55">'+figS(110,300,'cap',1.0,'#16160f')+figS(140,300,'cap',0.95,'#16160f')+figS(560,300,'cap',1.0,'#16160f')+figS(590,300,'cap',0.9,'#16160f')+'</g>'+figS(285,470,'cap',2.6,'#0a0807')+figS(415,470,'fedora',2.6,'#0a0807'))},
 {id:"s1-showdown",season:1,no:"06",year:"1919",titleZh:"赛道摊牌",titleEn:"The racecourse showdown",
  taleZh:"Kimber 枪杀替汤米挡子弹的丹尼;汤米一枪爆头 Kimber,拿下赛道。Grace 身份败露,远走伦敦。",
  taleEn:"Kimber guns down Danny, who shields Tommy — and Tommy puts a bullet in Kimber's head, taking the track. Grace, exposed, flees to London.",
  cast:["tommy","kimber","danny","grace"],threads:[],hotspots:[{kind:"advance",x:372,y:270,prop:"bullet"},{kind:"intel",x:236,y:208}],
  art:(function(){eReset();
   var F=function(h,o,so,p2){return{col:"#080503",hat:h,pid:"q1bf",pid2:(p2===undefined?"q1bm":p2),rim:"#a08b5c",ro:o,rw:1.1,so:so};};
   return svgScene(
    eDefs('<linearGradient id="q1s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3a2b"/><stop offset="0.6" stop-color="#8d8158"/><stop offset="1" stop-color="#d8bf8d"/></linearGradient>'
     +ePats("q1a","#2b1e10",0.5,1,2,"f")+ePats("q1b","#f2dfb2",0.32,1,-58,"fm")+eSmokeF("q1m",5))
    /* 天:暮色。刻线水平走,越靠天顶越密 */
    +ly("sky",'<path d="M0 0h680v258H0Z" fill="url(#q1s)"/><path d="M0 0h680v258H0Z" fill="url(#q1af)" opacity=".55"/>'
     +'<path d="M40 92Q168 68 300 88Q206 110 58 108Z" fill="#6d6446" opacity=".4"/>'
     /* 看台:雨棚 + 台体 + 立柱 + 观众头浪 + 一面旗 */
     +'<path d="M-30 146L246 128L246 256L-30 256Z" fill="#241c0e"/><path d="M-30 146L246 128L246 256L-30 256Z" fill="url(#q1bf)" opacity=".26"/>'
     +'<path d="M-30 128L252 110L252 132L-30 150Z" fill="#160f06"/>'
     +'<path d="M-30 152q17-12 30 0 16-13 28-1 17-12 30 0 16-13 28-1 16-11 28 0 15-12 27-1 16-11 28 0v20L-30 166Z" fill="#0e0a04"/>'
     +'<path d="M20 150h5v106h-5zM120 142h5v114h-5zM246 134h5v122h-5z" fill="#0d0904"/>'
     +'<path d="M52 62h3v62h-3zM55 66l40 9-40 10Z" fill="#33280f"/>'
     /* 赔率黑板(intel 锚):只画粉笔杠,不带字 */
     +'<g transform="rotate(-4 236 208)"><path d="M204 186h64v44h-64z" fill="#140e05"/><path d="M212 201h11M228 201h12M212 214h11" stroke="#e2bd74" stroke-width="1.8" opacity=".85" fill="none"/></g>'
     /* 远处围观的人头 */
     +'<path d="M246 244q9-9 17 0 8-11 15-1 10-9 18 0 8-11 15-1 10-9 18 0 8-11 15-1 10-9 18 0 8-11 15-1 10-9 18 0 8-11 15-1q26-7 52 0 26-6 54 0 12-4 24 0v31H246Z" fill="#100b05"/>')
    /* 中景:草皮 + 围栏 + 三个身体 + 枪口 */
    +ly("mid",'<path d="M-30 250H710V562H-30Z" fill="#171208"/><path d="M-30 250H710V562H-30Z" fill="url(#q1bf)" opacity=".18"/><path d="M-30 250H710V257H-30Z" fill="#a9925d" opacity=".42"/>'
     +'<path d="M-30 236H710V241H-30ZM64 228h6v30h-6zM214 228h6v30h-6zM364 228h6v30h-6zM514 228h6v30h-6z" fill="#0d0904"/>'
     +'<g fill="#090603" opacity=".5"><ellipse cx="244" cy="456" rx="64" ry="9"/><ellipse cx="414" cy="450" rx="68" ry="9"/></g>'
     +eFig("fall",410,448,1.92,F("fedora",0.4,0.85,""))
     +eFig("stand-gun-raised",230,456,2.18,F("cap",0.5,0.95))
     +eFig("kneel-fallen",300,516,1.7,{col:"#080503",hat:"cap",pid:"q1bf",pid2:"",so:0.8})
     /* 枪口:火舌 + 白心 + 放射光条。全幅唯一的纯白就在这里,别处一律压住 */
     +'<g filter="url(#q1m)"><ellipse cx="356" cy="297" rx="40" ry="21" fill="#ffe0a0" opacity=".62"/></g>'
     +'<path d="M333 298Q340 288 348 289Q351 278 358 287Q366 277 368 289Q380 283 378 295Q397 291 384 301Q401 307 383 307Q392 319 376 311Q378 325 366 313Q361 325 356 311Q347 315 346 305Q334 307 333 298Z" fill="#ffeec4"/>'
     +'<path d="M372 291L428 277L376 299Z" fill="#ffe7ae" opacity=".5"/>'
     +'<path d="M336 296L350 291L344 297L358 299L342 301Z" fill="#fff"/>'
     +eLine("M302 292L336 294","#f0dda6",1.5,0.6)
     +'<g transform="rotate(-24 486 470)" fill="#0a0704"><path d="M470 466h26v6h-26zM492 470h8v11h-8zM466 464h6v5h-6z"/></g>'
     /* 抛出的弹壳(advance 锚) */
     +'<g transform="rotate(42 372 272)"><path d="M369.4 266h5.2v11h-5.2z" fill="#d7b163"/><path d="M369.4 266h5.2l-2.6-4.6Z" fill="#f3dda2"/></g>'
     +eProp("bullet",372,270,{r:8,star:0,cr:1.6,co:0.5}))
    /* 前景:一个背对我们的看客(肩→颈→头→帽檐)+ 右侧栏柱。两侧最黑,把中央夹出来 */
    +ly("fg",eMass("M-30 562L-30 468Q-14 428 18 410Q42 398 52 390Q46 374 50 358Q26 344 24 316Q22 282 54 268Q90 258 116 278Q128 288 128 300L158 292L130 308Q126 336 104 352Q108 370 104 386Q142 396 168 424Q200 462 210 526L214 562Z",[["#050301"],["url(#q1bf)",0.26]])
     +eLine("M24 314Q22 282 54 268Q90 258 116 278Q128 288 128 300M158 292L130 308M26 306Q76 292 128 302","#a89058",1.4,0.42)
     +'<path d="M590 282h17v280h-17zM654 264h18v298h-18zM584 402L680 380L680 394L584 416Z" fill="#050301"/>'
     +eLine("M590 284V556M654 266V556","#8a7146",1,0.28)
     +'<path d="M0 528Q340 512 680 528L680 562L0 562Z" fill="#050301" opacity=".85"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s2-garrison",season:2,no:"07",year:"1921",titleZh:"炸毁的加里森酒馆",titleEn:"The Garrison bombed",
  taleZh:"IRA 炸毁加里森酒馆,胁迫汤米替他们杀一名爱尔兰异见者;浴血黑帮趁势北上伦敦抢赛道。",
  taleEn:"The IRA bomb the Garrison to blackmail Tommy into killing an Irish dissident — and the Peaky Blinders push north into London's racetracks.",
  cast:["tommy","arthur"],threads:[],hotspots:[{kind:"advance",x:286,y:400,prop:"match"},{kind:"intel",x:256,y:172}],
  art:(function(){eReset();
   var H="M240 402L232 300L248 268L236 220L260 178L252 128L286 96L340 82L400 96L428 74L462 100L456 156L472 204L458 258L470 310L454 402Z";
   var B1="M-40 318L-40 350L716 612L716 574Z",B2="M724 286L724 322L-20 642L-20 606Z";
   return svgScene(
    eDefs('<radialGradient id="q2g" cx="0.5" cy="0.6" r="0.58"><stop offset="0" stop-color="#ffd489"/><stop offset="0.38" stop-color="#d67420"/><stop offset="1" stop-color="#3d180a"/></radialGradient>'
     +ePats("q2a","#1d1107",0.6,1,-30,"fm")+ePats("q2b","#fbd79a",0.34,1,-64,"fm")
     +ePat("q2t",8,4.6,0.66,"#efb268",0.24)+eGlowDef("q2h","#ffb455",0.55)+eSmokeF("q2m",6))
    /* 室内不是纯黑 —— 抬到 #131009 再压满暗刻线,否则里面的东西全部同值消失(Task 12 的教训) */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#131009"/><path d="M0 0h680v560H0Z" fill="url(#q2af)" opacity=".72"/>'
     +eMass(H,[["url(#q2g)"]])
     /* 洞外:两层屋脊 + 电线杆,给这一片光一点纵深 */
     +'<path d="M240 322L264 306L292 314L318 302L346 312L378 300L410 310L438 300L462 312L462 340L240 340Z" fill="#8a4718" opacity=".5"/>'
     +'<path d="M312 296h16v20h-16z" fill="#8a4718" opacity=".5"/>'
     +'<path d="M266 250v58M254 258h24" stroke="#2a1409" stroke-width="2.2" fill="none" opacity=".7"/>'
     +fire(292,348,0.92)+fire(396,352,0.7)
     +'<path d="M240 344L258 326L286 318L308 330L336 320L364 334L398 324L430 336L458 328L462 402L240 402Z" fill="#4a2110"/>'
     +'<path d="M282 292h26v28h-26zM370 284h22v36h-22z" fill="#26120a"/>'
     /* 把整片洞口罩进刻线,火苗才不会读成卡通三角 */
     +eMass(H,[["url(#q2af)",0.44],["url(#q2t)"]])
     +'<g filter="url(#q2m)" opacity=".45">'+smoke(300,196,1.9)+'</g>'
     +'<g fill="#ffdb92"><circle cx="286" cy="214" r="1.8"/><circle cx="342" cy="166" r="1.4"/><circle cx="392" cy="234" r="1.6"/><circle cx="312" cy="140" r="1.2"/></g>'
     /* 洞沿:一圈黑砖 + 热边 + 崩出来的砖齿 */
     +'<path d="M236 158L474 128L476 146L238 176Z" fill="#1c1008"/>'
     +eLine("M237 159L474 129","#e09a4c",1.6,.5)
     +'<path d="'+H+'" fill="none" stroke="#0a0705" stroke-width="9"/>'
     +eLine(H,"#c67a2e",1.6,0.5)
     +'<path d="M236 224L204 214L214 250L242 252ZM456 158L492 146L484 184L458 188ZM340 82L324 54L366 60L374 90ZM454 300L482 296L476 322L456 320Z" fill="#0e0a06"/>')
    /* 中景:逆光的托米 + 歪挂的酒馆牌 + 吧台、酒瓶、掀翻的凳子 */
    +ly("mid",eFig("stand",348,398,2.06,{col:"#040302",hat:"cap",pid:"q2bf",pid2:"q2bm",rim:"#ffc76e",ro:0.85,rw:1.9,so:0.4})
     /* 吧台:台面比背景亮一档 + 一条热边,不然和黑底同值 */
     +'<path d="M110 396L338 388L342 434L104 442Z" fill="#1c150b"/><path d="M110 396L338 388L342 434L104 442Z" fill="url(#q2bf)" opacity=".32"/>'
     +'<path d="M104 442L342 434L340 478L98 486Z" fill="#0a0705"/>'
     +eLine("M111 396L338 389","#efa855",2.2,0.75)
     +'<path d="M148 356h13v34h-13zM174 362h11v28h-11zM300 358h12v32h-12z" fill="#181008"/>'
     +eLine("M149 357V388M175 363V388M301 359V388","#e09a4e",1,0.55)
     /* 炸碎的镜框:只剩一角挂在墙上 */
     +'<path d="M92 268h72v96h-72z" fill="#0e0a06"/><path d="M100 276h56v80h-56z" fill="#1a1209"/><path d="M100 276h56v80h-56z" fill="url(#q2bf)" opacity=".3"/>'
     +'<path d="M100 276L156 356M156 276L100 356" stroke="#0a0705" stroke-width="2.4" fill="none"/>'
     +eLine("M92 268h72M92 268v96","#c98a44",1.2,0.4)
     /* 掀翻的凳子 */
     +'<path d="M126 458L166 448L172 462L132 472ZM130 470L136 500L144 498L140 468ZM162 460L176 488L184 484L170 456ZM486 424L586 408L594 424L492 442ZM496 440L504 476L514 474L506 438ZM574 422L586 458L596 454L584 418Z" fill="#0b0806"/>'
     +eLine("M127 458L166 449M487 424L586 409","#b8813c",1,0.36)
     /* 划着的火柴(advance 锚):第二个光源,把吧台一角照出来 */
     +'<ellipse cx="286" cy="404" rx="48" ry="19" fill="url(#q2h)" opacity=".55"/>'
     +'<path d="M284 406L308 412L307 416L283 410Z" fill="#c9a472"/>'
     +'<path d="M285 404Q290 388 285 380Q298 388 296 401Q302 395 301 388Q310 400 296 412Z" fill="#e0651f"/>'
     +'<path d="M287 403Q291 393 288 386Q296 393 291 404Z" fill="#ffeab4"/>'
     +eProp("match",286,400,{g:"q2h",r:14,star:0.22})
     /* 歪挂的酒馆招牌(intel 锚):一条链断了,只剩一边吊着 */
     +'<path d="M250 96L256 148" stroke="#33210e" stroke-width="2.6" fill="none"/>'
     +'<g transform="rotate(-11 256 172)"><path d="M212 150h88v42h-88z" fill="#170e07"/><path d="M212 150h88v42h-88z" fill="url(#q2bf)" opacity=".32"/><path d="M215.5 153.5h81v35h-81z" fill="none" stroke="#b8843c" stroke-width="1.4"/><path d="M222 172h8M234 172h9M247 172h8M260 172h9M273 172h8M286 172h7" stroke="#e0a95c" stroke-width="2.2" opacity=".8" fill="none"/></g>'
     +'<g filter="url(#q2m)" fill="#dcb387" opacity=".17"><ellipse cx="362" cy="240" rx="74" ry="34"/><ellipse cx="268" cy="184" rx="52" ry="26"/></g>')
    /* 前景:两根交叉的塌梁。顶面吃光、底面全黑 —— 这一组明暗才让梁"有厚度" */
    +ly("fg",'<path d="'+B1+'" fill="#191308"/><path d="'+B2+'" fill="#171207"/>'
     +'<path d="'+B1+'" fill="url(#q2bf)" opacity=".4"/><path d="'+B2+'" fill="url(#q2bf)" opacity=".34"/>'
     +'<path d="M-40 318L716 574L716 584L-40 328Z" fill="#e39a4c" opacity=".42"/><path d="M724 286L724 296L-20 616L-20 606Z" fill="#d98f44" opacity=".34"/>'
     +'<path d="M-40 342L716 598L716 612L-40 350Z" fill="#020101" opacity=".65"/><path d="M724 314L724 322L-20 642L-20 630Z" fill="#020101" opacity=".6"/>'
     /* 梁头劈裂的木刺 */
     +'<path d="M320 452L352 464L336 470L366 480L328 476L344 490L310 470Z" fill="#050403"/>'
     /* 瓦砾:成堆的砖,不是散落的三角 */
     +'<path d="M96 488L162 470L214 486L152 504ZM438 500L516 478L580 496L500 518ZM236 516L296 502L330 516L272 530Z" fill="#050403"/>'
     +eLine("M97 488L162 471L214 486M439 500L516 479L580 496","#a06f30",1,0.3)
     +'<path d="M0 502Q340 484 680 502L680 562L0 562Z" fill="#040302" opacity=".88"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s2-alfie",season:2,no:"08",year:"1921",titleZh:"朗姆酒贩 Alfie Solomons",titleEn:"Alfie Solomons",
  taleZh:"汤米与 Camden 的犹太帮老大 Alfie Solomons(面包房幌子的朗姆酒坊)结盟,又彼此算计。",
  taleEn:"Tommy allies with — and schemes against — Alfie Solomons, the Camden boss whose bakery fronts a rum distillery.",
  cast:["tommy","alfie"],threads:[],art:svgScene(bg([['#241c12',360],['#140f09',200]])+windowsRow(110,120,[60,200,470,600],58,'#3a2a18')+ground(360,'#1a130b')+'<g fill="#4a3420"><rect x="150" y="296" width="54" height="74" rx="8"/><rect x="214" y="306" width="54" height="64" rx="8"/><rect x="92" y="306" width="54" height="64" rx="8"/></g>'+figS(440,452,'fedora',2.6,'#0a0807'))},
 {id:"s2-sabini",season:2,no:"09",year:"1921",titleZh:"教父 Darby Sabini",titleEn:"Darby Sabini",
  taleZh:"汤米与控制伦敦赛道的意大利人 Darby Sabini 开战;拳台上,战争创伤的亚瑟失手打死少年 Ross。",
  taleEn:"Tommy goes to war with Darby Sabini for London's tracks; in the ring, war-broken Arthur beats the young fighter Ross to death.",
  cast:["sabini","arthur","tommy"],threads:[],art:svgScene(bg([['#1c1814',200],['#0e0b08',360]])+'<g stroke="#6a5a3a" stroke-width="3"><line x1="80" y1="300" x2="600" y2="300"/><line x1="80" y1="340" x2="600" y2="340"/><line x1="80" y1="260" x2="80" y2="360"/><line x1="600" y1="260" x2="600" y2="360"/></g><rect y="356" width="680" height="204" fill="#16120c"/>'+'<g fill="#caa64a" opacity="0.3"><circle cx="200" cy="80" r="8"/><circle cx="480" cy="80" r="8"/></g>'+figS(300,356,'cap',2.4,'#0a0807')+'<g fill="#0a0807" transform="translate(410,348)"><rect x="-24" y="-6" width="48" height="13" rx="3"/><rect x="20" y="-18" width="13" height="13"/></g>')},
 {id:"s2-michael",season:2,no:"10",year:"1922",titleZh:"Michael 归来",titleEn:"Michael returns",
  taleZh:"波莉失散多年的儿子 Michael 找上门来,被卷入谢尔比家的生意。",
  taleEn:"Polly's long-lost son Michael turns up on the doorstep and is pulled into the Shelby business.",
  cast:["michael","polly"],threads:[],art:svgScene(bg([['#241a14',360],['#140e09',200]])+'<rect x="240" y="120" width="200" height="280" fill="#1a120b"/><rect x="300" y="170" width="80" height="200" fill="#2a1d12"/><rect x="330" y="180" width="20" height="180" fill="#e0a64e" opacity="0.25"/>'+figS(280,452,'woman',2.4,'#0a0807')+figS(420,452,'cap',2.3,'#0a0807'))},
 {id:"s2-epsom",season:2,no:"11",year:"1922",titleZh:"Epsom 的刺杀",titleEn:"The Epsom assassination",
  taleZh:"坎贝尔与丘吉尔逼汤米在德比赛马日刺杀陆军元帅 Henry Russell;Lizzie 设饵,汤米扣下扳机。",
  taleEn:"Campbell and Churchill force Tommy to assassinate Field Marshal Henry Russell on Derby Day; Lizzie lures him, and Tommy pulls the trigger.",
  cast:["tommy","russell","lizzie","campbell"],threads:[],art:svgScene(bg([['#3a4a5a',160],['#5a6a5a',120]])+ground(280,'#2a2a1e')+'<rect y="276" width="680" height="6" fill="#b8a878"/>'+'<g fill="#16160f" opacity="0.5">'+figS(110,280,'cap',1,'#16160f')+figS(140,280,'fedora',0.95,'#16160f')+figS(560,280,'woman',1,'#16160f')+'</g>'+figS(300,470,'cap',2.6,'#0a0807')+figS(440,470,'fedora',2.6,'#0a0807')+'<circle cx="332" cy="405" r="10" fill="#f2d27a"/><circle cx="332" cy="405" r="4" fill="#fff"/>')},
 {id:"s2-polly",season:2,no:"12",year:"1922",titleZh:"坟前缓刑 + Polly 的子弹",titleEn:"The reprieve & Polly's bullet",
  taleZh:"墓坑边的假处决,丘吉尔的人反杀同伙放过汤米;波莉一枪结果坎贝尔,为被强暴复仇。Grace 怀着汤米的孩子归来。",
  taleEn:"At a dug grave a turncoat spares Tommy for Churchill; Polly shoots Campbell dead in revenge for her assault. Grace returns, pregnant with Tommy's child.",
  cast:["polly","campbell","tommy","grace"],threads:["bullet"],art:svgScene(bg([['#1a1814',360],['#0e0b08',200]])+'<rect x="280" y="120" width="120" height="280" fill="#15120c"/><rect x="288" y="130" width="104" height="180" fill="#2a2418"/>'+figS(250,452,'woman',2.5,'#0a0807')+figS(420,452,'police',2.4,'#0a0807')+'<circle cx="300" cy="400" r="10" fill="#cf3a2a"/><circle cx="300" cy="400" r="4" fill="#f2d27a"/>')},
 {id:"s3-wedding",season:3,no:"13",year:"1924",titleZh:"庄园婚礼",titleEn:"The Arrow House wedding",
  taleZh:"汤米娶了 Grace,入住庄园 Arrow House;婚礼上一名俄国奸细对错了暗号,被当场处决——血溅婚日。",
  taleEn:"Tommy marries Grace and moves into Arrow House; at the wedding a Russian agent gives the wrong code word and is executed on the spot — blood on the wedding day.",
  cast:["tommy","grace","arthur"],threads:[],art:svgScene(bg([['#2a2018',360],['#160f0a',200]])+windowsRow(80,190,[70,250,440],90,'#3a2c1a')+ground(360,'#1c140d')+ly('mid','<g opacity="0.5">'+caravan(112,250,0.34,'#241a10','#3a2c1c')+'</g>'+orn('horseshoe',395,124,0.72,'#8a6a2a',0.5))+'<g fill="#caa64a" opacity="0.4"><circle cx="200" cy="80" r="6"/><circle cx="480" cy="80" r="6"/></g>'+figS(300,452,'cap',2.5,'#0a0807')+figS(372,452,'woman',2.4,'#e9ddc4')+'<rect x="190" y="432" width="40" height="11" fill="#5a1712"/>')},
 {id:"s3-russia",season:3,no:"14",year:"1924",titleZh:"白俄阴谋",titleEn:"The White Russian conspiracy",
  taleZh:"汤米卷入流亡白俄 Petrovna 一家(大公爵夫人 Izabella 主谋、公主 Tatiana 接头)与经济联盟神父 John Hughes 的阴谋。",
  taleEn:"Tommy is drawn into the plot of the exiled Petrovnas — Grand Duchess Izabella and Princess Tatiana — and the Economic League's Father John Hughes.",
  cast:["tommy","tatiana","izabella","hughes"],threads:[],art:svgScene(bg([['#1a1620',360],['#0e0a10',200]])+windowsRow(90,180,[80,470],80,'#241c2a')+ground(360,'#120e16')+'<g fill="#caa64a" opacity="0.35"><circle cx="340" cy="60" r="8"/></g>'+'<ellipse cx="340" cy="300" rx="14" ry="20" fill="#caa64a" opacity="0.4"/>'+figS(290,452,'woman',2.4,'#0a0807')+figS(400,452,'fedora',2.5,'#0a0807'))},
 {id:"s3-grace",season:3,no:"15",year:"1924",titleZh:"慈善晚宴的子弹",titleEn:"The bullet at the gala",
  taleZh:"『For Angel!』枪声响起。射向汤米的子弹,击中了格蕾丝。她正戴着那条被诅咒的蓝宝石。",
  taleEn:"'For Angel!' — a single shot. The bullet meant for Tommy finds Grace instead. She is wearing the cursed sapphire.",
  cast:["tommy","grace"],threads:["sapphire"],art:SVG_GRACE()},
 {id:"s3-tunnel",season:3,no:"16",year:"1924",titleZh:"隧道劫宝",titleEn:"The tunnel heist",
  taleZh:"汤米掘穿河底隧道盗走 Petrovna 家的珍宝(法贝热彩蛋),又搅黄了俄国装甲列车的军火交易——列车在终幕爆炸。",
  taleEn:"Tommy tunnels under the river to rob the Petrovnas' treasures (a Fabergé egg) and wrecks the Russian armoured-train arms deal — the train explodes.",
  cast:["tommy","arthur","tatiana"],threads:[],art:svgScene(bg([['#14110e',240],['#2a1810',120],['#0a0806',200]])+'<rect y="300" width="680" height="40" fill="#1a1610"/>'+'<g fill="#0a0807"><rect x="120" y="240" width="440" height="60" rx="8"/><rect x="150" y="220" width="60" height="24"/></g>'+fire(280,300,2.4)+fire(400,300,2)+smoke(340,140,2)+'<g fill="#f2b134"><rect x="250" y="160" width="5" height="5"/><rect x="420" y="130" width="5" height="5"/></g>')},
 {id:"s3-hughes",season:3,no:"17",year:"1924",titleZh:"神父的下场",titleEn:"The priest's reckoning",
  taleZh:"为童年被侵犯复仇,迈克尔割喉处决了休斯神父(汤米授意),救回被绑架的幼子查理。",
  taleEn:"Avenging his abuse as a boy, Michael cuts Father Hughes's throat with Tommy's blessing — and they recover the kidnapped infant Charlie.",
  cast:["michael","hughes","tommy","charlie"],threads:[],art:svgScene(bg([['#161218',360],['#0a070c',200]])+'<rect x="240" y="120" width="200" height="280" fill="#120d14"/>'+ground(360,'#0e0a10')+figS(290,452,'cap',2.5,'#0a0807')+figS(400,452,'fedora',2.4,'#0a0807')+'<rect x="332" y="380" width="30" height="6" fill="#a3231d"/>')},
 {id:"s3-arrest",season:3,no:"18",year:"1924",titleZh:"出卖全家",titleEn:"Betraying the family",
  taleZh:"为换一桩更高层的交易,汤米设局让亚瑟、约翰、波莉、迈克尔悉数被捕,自己独留庄园。",
  taleEn:"For a deal with people above his enemies, Tommy lets Arthur, John, Polly and Michael all be arrested — and stands alone in the mansion.",
  cast:["tommy","arthur","john","polly","michael"],threads:[],art:svgScene(bg([['#1a1814',300],['#0e0b08',260]])+ground(380,'#100d0a')+'<line x1="80" y1="200" x2="80" y2="320" stroke="#3a3526" stroke-width="3"/><circle cx="80" cy="332" r="10" fill="#e0a64e"/>'+'<g opacity="0.9">'+figS(200,470,'police',2.1,'#0a0807')+figS(280,470,'cap',2.1,'#0a0807')+figS(360,470,'woman',2.05,'#0a0807')+figS(440,470,'cap',2.05,'#0a0807')+figS(520,470,'police',2.1,'#0a0807')+'</g>')},
 {id:"s4-noose",season:4,no:"19",year:"1925",titleZh:"绞架下的圣诞",titleEn:"Christmas under the gallows",
  taleZh:"被捕的全家面临绞刑;平安夜,汤米在最后一刻换来赦免。",
  taleEn:"The arrested family faces the noose; on Christmas Eve, Tommy buys their pardons at the last moment.",
  cast:["tommy","arthur","polly","michael"],threads:[],art:svgScene(bg([['#1c1a16',360],['#0e0b08',200]])+ground(360,'#100d0a')+'<g fill="#caa64a" opacity="0.3"><circle cx="120" cy="64" r="20"/></g>'+'<g fill="#2a2418"><rect x="196" y="98" width="288" height="14"/><rect x="196" y="98" width="14" height="120"/><rect x="470" y="98" width="14" height="120"/></g>'+'<line x1="300" y1="112" x2="300" y2="210" stroke="#15100a" stroke-width="4"/><line x1="380" y1="112" x2="380" y2="210" stroke="#15100a" stroke-width="4"/>'+figS(300,470,'cap',2.2,'#0a0807')+figS(380,470,'cap',2.2,'#0a0807'))},
 {id:"s4-luca",season:4,no:"20",year:"1925",titleZh:"西西里复仇 卢卡·尚格莱特",titleEn:"The Changretta vendetta",
  taleZh:"纽约黑手党卢卡·尚格莱特渡海而来,为死去的父亲维森特与兄弟安吉尔向谢尔比一家索命。",
  taleEn:"New York mafioso Luca Changretta crosses the ocean to avenge his father Vicente and brother Angel against the whole Shelby family.",
  cast:["luca","tommy","vicente"],threads:[],art:svgScene(bg([['#181410',360],['#0a0806',200]])+'<rect x="60" y="120" width="560" height="240" fill="#120e0a"/>'+windowsRow(150,90,[100,260,420],54,'#241a12')+ground(360,'#100b08')+'<rect x="300" y="300" width="80" height="56" fill="#1a1208"/>'+figS(340,470,'fedora',2.9,'#0a0807'))},
 {id:"s4-john",season:4,no:"21",year:"1925",titleZh:"门廊伏击 · John 之死",titleEn:"John's death",
  taleZh:"血仇的第一刀。门廊外机枪齐射,John Shelby 当场殒命,Michael 重伤。",
  taleEn:"The first blow of the vendetta — machine guns rake the doorstep; John Shelby dies where he stands, Michael gravely wounded.",
  cast:["john","michael","luca"],threads:[],art:svgScene(bg([['#1a1620',300],['#0e0a08',260]])+'<rect x="120" y="160" width="440" height="200" fill="#15110c"/>'+windowsRow(190,80,[160,300,440],50,'#241a12')+ground(360,'#0e0a08')+figS(330,452,'cap',2.4,'#0a0807')+'<g fill="#0a0807" transform="translate(430,448)"><rect x="-26" y="-6" width="52" height="13" rx="3"/></g>'+'<g fill="#f2d27a"><circle cx="118" cy="320" r="9"/><circle cx="562" cy="320" r="9"/></g>')},
 {id:"s4-gold",season:4,no:"22",year:"1926",titleZh:"金家父子与拳赛",titleEn:"The Golds and the fight",
  taleZh:"汤米引入吉普赛枪手 Aberama 与拳手 Bonnie;Bonnie 在终局拳台击败 Goliath;另一头是 Jessie Eden 的工运。",
  taleEn:"Tommy brings in the Romani gunman Aberama and the boxer Bonnie, who beats Goliath in the ring — while Jessie Eden's strike simmers.",
  cast:["aberama","bonnie","tommy","jessie"],threads:[],art:svgScene(bg([['#1c1814',200],['#0e0b08',360]])+'<g stroke="#6a5a3a" stroke-width="3"><line x1="80" y1="300" x2="600" y2="300"/><line x1="80" y1="340" x2="600" y2="340"/><line x1="80" y1="260" x2="80" y2="360"/><line x1="600" y1="260" x2="600" y2="360"/></g><rect y="356" width="680" height="204" fill="#16120c"/>'+'<g fill="#caa64a" opacity="0.3"><circle cx="200" cy="80" r="8"/><circle cx="480" cy="80" r="8"/></g>'+figS(290,356,'cap',2.4,'#0a0807')+'<g fill="#0a0807" transform="translate(410,348)"><rect x="-26" y="-6" width="52" height="13" rx="3"/><rect x="22" y="-18" width="13" height="13"/></g>')},
 {id:"s4-mp",season:4,no:"23",year:"1926",titleZh:"复仇终局 + 当选议员",titleEn:"Vendetta's end & elected MP",
  taleZh:"诈死的亚瑟枪杀 Luca;汤米在海滩枪击身患癌症的 Alfie;并靠出卖共产党名单当选下议院议员。",
  taleEn:"A faked-dead Arthur shoots Luca; Tommy guns down the cancer-ridden Alfie on the beach; and wins a seat in Parliament by selling out the communists.",
  cast:["tommy","arthur","luca","alfie"],threads:[],art:svgScene(bg([['#3a4452',180],['#5a6470',120]])+'<rect y="300" width="680" height="40" fill="#6a7480"/>'+ground(340,'#9aa0a8')+figS(300,470,'cap',2.6,'#0a0807')+figS(420,470,'fedora',2.5,'#0a0807')+'<circle cx="332" cy="404" r="10" fill="#f2d27a"/><circle cx="332" cy="404" r="4" fill="#fff"/>')},
 {id:"s5-crash",season:5,no:"24",year:"1929",titleZh:"华尔街股灾",titleEn:"The Wall Street Crash",
  taleZh:"黑色星期二,迈克尔抗命未及时套现,谢尔比家的财富一夜蒸发大半。",
  taleEn:"On Black Tuesday, Michael's defiance keeps the money in — and much of the Shelby fortune vanishes overnight.",
  cast:["tommy","michael"],threads:[],hotspots:[{kind:"advance",x:340,y:168,prop:"coin"},{kind:"intel",x:250,y:300}],
  art:(function(){eReset();
   var CRV="M162 194L206 170L250 182L296 138L334 130L352 200L378 258L420 244L470 272L520 260L578 278L644 292";
   return svgScene(
    eDefs('<linearGradient id="kaS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0906"/><stop offset="0.6" stop-color="#181208"/><stop offset="1" stop-color="#2e2210"/></linearGradient>'
     +ePats("kaa","#070502",0.55,1,4,"fm")+ePats("kab","#f2dda8",0.3,1,-58,"fm")
     +eGlowDef("kag","#ffe0a0",0.62)+eSmokeF("kam",5))
    /* 后墙:高窗一扇 + 一整面暴跌走势板。折线的断崖正压在两个人头顶 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#kaS)"/><path d="M0 0h680v560H0Z" fill="url(#kaaf)" opacity=".62"/>'
     +'<path d="M40 30h84v148h-84z" fill="#2c3038"/><path d="M40 30h84v148h-84z" fill="url(#kaam)" opacity=".5"/>'
     +'<path d="M78 30v148M40 100h84" stroke="#0c0a06" stroke-width="4" fill="none"/>'
     +'<path d="M34 24h96v8h-96zM34 176h96v8h-96z" fill="#100c07"/>'
     /* 走势板:板体 + 淡格线 + 双色折线(深红压边、朱红提亮) */
     +'<path d="M150 60h498v250H150Z" fill="#100c06"/><path d="M150 60h498v250H150Z" fill="url(#kaaf)" opacity=".42"/>'
     +'<path d="M150 60h498v250H150Z" fill="none" stroke="#3c2d13" stroke-width="3.4"/>'
     +'<path d="M150 110h498M150 160h498M150 210h498M150 260h498M250 60v250M450 60v250" stroke="#57431f" stroke-width="1" opacity=".3" fill="none"/>'
     +'<path d="'+CRV+'" fill="none" stroke="#4e120d" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>'
     +'<path d="'+CRV+'" fill="none" stroke="#a3231d" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>'
     +'<path d="M340 160v20M350 174v24" stroke="#7d1c14" stroke-width="1.6" opacity=".55" fill="none"/>')
    /* 中景:两人 → 桌 → 行情机 → 纸带 → 绿罩灯 */
    +ly("mid",eFig("turn-back",272,522,2.52,{col:"#0a0705",hat:"cap",pid:"kaaf",pid2:"kaam",rim:"#d8b06c",ro:0.4,rw:1.2,so:0.85})
     +eFig("stand",470,602,3.05,{col:"#080503",hat:"cap",pid:"kaaf",pid2:"kaam",rim:"#f0c880",ro:0.6,rw:1.8,so:0.9,flip:true})
     /* 桌:台面吃光、立面全黑。汤米前倾拄桌的那条小臂压在台面上 */
     +'<path d="M104 424L586 406L624 462L80 484Z" fill="#2c2010"/><path d="M104 424L586 406L624 462L80 484Z" fill="url(#kabf)" opacity=".32"/>'
     +'<path d="M80 484L624 462L628 530L76 550Z" fill="#0a0705"/>'
     +eLine("M105 424L586 407","#f6cb80",2.8,0.75)
     +'<path d="M444 380q-64 14-100 40l14 22q38-26 96-36Z" fill="#080503"/>'
     +'<circle cx="326" cy="428" r="13" fill="#080503"/>'
     +eLine("M446 381q-66 14-101 40","#efc57c",1.8,0.62)
     /* 行情机:柱脚 + 机身 + 玻璃罩,罩口就是纸带的出处 */
     +'<path d="M164 416h28v78h-28z" fill="#0a0705"/>'
     +'<path d="M142 352h72v66h-72z" fill="#171009"/><path d="M142 352h72v66h-72z" fill="url(#kabf)" opacity=".28"/>'
     +'<path d="M140 322q38-32 76 0v32h-76z" fill="#1f1609"/><path d="M140 322q38-32 76 0v32h-76z" fill="url(#kabf)" opacity=".36"/>'
     +eLine("M141 323q38-31 75 0M143 353h70","#f0c479",1.5,0.6)
     +'<path d="M156 366h44v26h-44z" fill="#0a0705"/><path d="M162 378h11M178 378h13M162 372h30" stroke="#e8c17e" stroke-width="1.7" opacity=".8" fill="none"/>'
     /* 纸带:自罩口甩出的一条细带,翻一个高弧(弧顶 250,300 即 intel 锚)再折落成堆 */
     +'<path d="M200 320q20-26 46-20 14 4 4 16-26 22-42 44-16 22-12 46 2 16 10 28" fill="none" stroke="#7a6a4a" stroke-width="6" stroke-linecap="round"/>'
     +eLine("M202 318q20-24 44-18","#e6d19e",1.4,0.42)
     +'<path d="M238 384q20 10 14 28" fill="none" stroke="#6d5f42" stroke-width="4.4" stroke-linecap="round"/>'
     +'<path d="M154 500q26-18 60-14 32 4 52 16 14 8 2 14-42 10-84 2-36-6-30-18Z" fill="#6d5f42"/>'
     +eLine("M166 500q30-8 66-1","#cfbd90",1.1,0.34)
     /* 绿罩台灯:全幕唯一光源 */
     +'<ellipse cx="368" cy="420" rx="146" ry="40" fill="url(#kag)" opacity=".52"/>'
     +'<path d="M362 372h10v34h-10zM342 406h50v10h-50z" fill="#0d0a06"/>'
     +'<path d="M328 372q40-30 80 0v10h-80z" fill="#20361f"/><path d="M328 372q40-30 80 0v10h-80z" fill="url(#kaaf)" opacity=".4"/>'
     +eLine("M329 373q40-29 79 0","#7fa05c",1.7,0.6)
     +'<path d="M332 382h72q-14 20-36 20t-36-20Z" fill="#ffdf9e" opacity=".85"/>'
     /* 汤米的烟:一缕直上 */
     +'<path d="M512 398h16v4h-16z" fill="#1c1409"/><circle cx="512" cy="400" r="2.4" fill="#ffcf7a"/>'
     +'<g filter="url(#kam)" fill="#c4b190" opacity=".14"><ellipse cx="518" cy="330" rx="10" ry="58"/></g>'
     /* 断崖处坠落的硬币(advance 锚) */
     +'<ellipse cx="340" cy="168" rx="24" ry="19" fill="url(#kag)" opacity=".5"/>'
     +'<ellipse cx="340" cy="168" rx="5.4" ry="8.6" fill="#e8c274"/><ellipse cx="340" cy="168" rx="2" ry="6.4" fill="#fff0c6"/>'
     +eProp("coin",340,168,{r:9,star:0.24,cr:1.5,co:0.6}))
    /* 前景:左侧档案柜 + 右侧账本垛,把画面夹成"洞窥" */
    +ly("fg",eMass("M-30 560V206h116v354Z",[["#040302"],["url(#kaaf)",0.4]])
     +'<path d="M-30 258h116v6H-30ZM-30 320h116v6H-30ZM-30 382h116v6H-30Z" fill="#181108"/>'
     +'<path d="M24 232h34v8H24ZM24 294h34v8H24ZM24 356h34v8H24Z" fill="#241a0c"/>'
     +eLine("M-30 208H86M86 208V556","#a4884e",1.2,0.3)
     +eMass("M612 560V196h98v364ZM588 430h122v130H588Z",[["#040302"],["url(#kaaf)",0.36]])
     +eLine("M613 198v358M589 432q54-14 121-2","#a4884e",1.1,0.26)
     +'<path d="M0 520q340-18 680 0v42H0Z" fill="#050302" opacity=".86"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s5-mosley",season:5,no:"25",year:"1929",titleZh:"法西斯 Mosley",titleEn:"Mosley appears",
  taleZh:"议员汤米遭遇组建英国法西斯联盟的奥斯瓦尔德·莫斯利,被迫与之虚与委蛇。",
  taleEn:"MP Tommy comes up against Oswald Mosley, founder of the British Union of Fascists, and must play along.",
  cast:["tommy","mosley"],threads:[],hotspots:[{kind:"advance",x:340,y:146,prop:"flag"},{kind:"intel",x:430,y:330}],
  art:(function(){eReset();
   var ARCH="M250 336V158Q250 46 338 22Q426 46 426 158V336Z";
   var BAN="M288 24H394L390 176L340 190L290 174Z";
   return svgScene(
    eDefs('<linearGradient id="kbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d2d4bc"/><stop offset="0.62" stop-color="#9ba189"/><stop offset="1" stop-color="#666b58"/></linearGradient>'
     +ePats("kba","#07060a",0.55,1,6,"fm")+ePats("kbb","#e8e2c8",0.3,1,-56,"fm")
     +eGlowDef("kbg","#eceacf",0.5)+eSmokeF("kbm",8))
    /* 尽头墙:一扇尖拱高窗把走廊尽头凿穿;黑衫党旗垂在窗前,徽记逆光透出 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1a1811"/><path d="M0 0h680v560H0Z" fill="url(#kbaf)" opacity=".6"/>'
     +eMass(ARCH,[["url(#kbS)"],["url(#kbam)",0.3]])
     +'<path d="M338 22V336M250 214h176M250 278h176" stroke="#100f0b" stroke-width="4.5" fill="none"/>'
     +'<path d="M296 130q42-16 84 0v10q-42-15-84 0Z" fill="#100f0b"/>'
     +'<path d="'+ARCH+'" fill="none" stroke="#0d0c09" stroke-width="9"/>'
     +eLine("M250 336V158Q250 46 338 22","#b6b49a",1.6,0.34)
     /* 旗:布面全黑,只在左缘挑一条光边;中央闪电徽逆光透亮(advance 锚) */
     +'<path d="'+BAN+'" fill="#08070a"/><path d="'+BAN+'" fill="url(#kbbf)" opacity=".12"/>'
     +eLine("M289 25L291 174M394 25L390 176M291 174L340 189L390 176","#d6d2b4",2,0.6)
     +'<path d="M282 16h116v12H282Z" fill="#0a0908"/>'
     +'<circle cx="340" cy="146" r="24" fill="none" stroke="#ded6bc" stroke-width="3.2" opacity=".82"/>'
     +'<path d="M348 126L326 152h11l-7 20 22-26h-11Z" fill="#e6dec2" opacity=".85"/>')
    /* 中景:柱列纵深 → 地面石缝 → 光带与浮尘 → 两人握手 → 公文包 */
    +ly("mid",'<path d="M186 196h26v146h-26zM152 176h30v168h-30zM102 150h36v198h-36z" fill="#0c0b08"/>'
     +'<path d="M470 196h26v146h-26zM500 176h30v168h-30zM544 150h36v198h-36z" fill="#0c0b08"/>'
     +'<path d="M182 190h34v10h-34zM146 168h42v10h-42zM94 140h52v12H94ZM466 190h34v10h-34zM494 168h42v10h-42zM536 140h52v12h-52z" fill="#171510"/>'
     +eLine("M212 198V340M182 178V342M138 152V346M470 198V340M500 178V342M544 152V346","#a8a68c",1.1,0.24)
     +'<path d="M-30 336H710V562H-30Z" fill="#100f0b"/><path d="M-30 336H710V562H-30Z" fill="url(#kbaf)" opacity=".4"/>'
     +'<path d="M-30 560L268 338M170 560L316 338M360 560L354 338M556 560L392 338M710 512L436 338" stroke="#242217" stroke-width="1.6" fill="none"/>'
     +'<path d="M-30 396H710M-30 448H710M-30 520H710" stroke="#242217" stroke-width="1.6" fill="none"/>'
     /* 窗口斜落的长条光带:空气一层 + 落地一层,带内浮尘 */
     +'<path d="M262 40L322 30L604 500L392 528Z" fill="#cfcdb2" opacity=".055"/>'
     +'<path d="M256 338L318 338L586 560L322 560Z" fill="#c8c6ac" opacity=".13"/>'
     +'<g fill="#efeccf" opacity=".5"><circle cx="330" cy="150" r="1.6"/><circle cx="368" cy="228" r="1.3"/><circle cx="352" cy="312" r="1.8"/><circle cx="424" cy="388" r="1.4"/><circle cx="398" cy="468" r="1.7"/><circle cx="470" cy="440" r="1.2"/></g>'
     +eFig("stand",282,372,1.82,{col:"#07060a",hat:"cap",pid:"kbaf",pid2:"kbam",rim:"#b4b298",ro:0.45,rw:1.2,so:0.85})
     +eFig("stand",406,372,1.82,{col:"#0d0c10",hat:"fedora",pid:"kbaf",pid2:"kbbf",rim:"#ddd8bc",ro:0.6,rw:1.4,so:0.5,flip:true})
     /* 相握的两只手:全幕除窗以外唯一的亮块 */
     +'<path d="M304 256q24 6 42 24l-9 10q-19-15-39-20Z" fill="#07060a"/>'
     +'<path d="M384 254q-22 8-40 26l10 9q17-15 37-20Z" fill="#131218"/>'
     +'<ellipse cx="344" cy="284" rx="24" ry="17" fill="url(#kbg)" opacity=".5"/>'
     +'<g transform="rotate(-12 344 284)"><path d="M332 278q12-6 24 0 5 5 0 10-12 6-24 0-5-5 0-10Z" fill="#c2bb9e"/><path d="M338 277v12M345 276v13M352 277v12" stroke="#3c3a2e" stroke-width="1.5" fill="none" opacity=".72"/></g>'
     +''
     +eLine("M333 279q12-6 22 0","#f4f0d8",1.4,0.7)+eLine("M305 257q24 7 41 24M383 255q-22 8-39 26","#b0ad93",1.2,0.42)
     /* 莫斯利脚边的公文包(intel 锚) */
     +'<path d="M424 330h50v38h-50z" fill="#0a0908"/><path d="M424 330h50v6h-50z" fill="#1d1b14"/>'
     +'<path d="M442 324h14v7h-14z" fill="none" stroke="#0a0908" stroke-width="3"/>'
     +eLine("M425 331h48M425 331v36","#a09d84",1.1,0.3))
    /* 前景:左右两根近处石柱把画面夹成一道门,下缘一级石阶 */
    +ly("fg",eMass("M-30 560V52h96l16 28v480ZM-40 52h124V34H-40Z",[["#030304"],["url(#kbaf)",0.4]])
     +eMass("M710 560V52h-104l-16 28v480ZM636 52h84V34h-84Z",[["#030304"],["url(#kbaf)",0.4]])
     +eLine("M82 82V556M590 82V556M-40 52h124M636 52h84","#a8a58c",1.5,0.4)
     +'<path d="M-30 504q340-18 710 0v26q-370-18-710 0Z" fill="#080709"/>'
     +eLine("M-30 504q340-18 710 0","#a5a288",1.8,0.42)
     +'<path d="M0 534q340-14 680 0v28H0Z" fill="#050406" opacity=".85"/>')
   ,{tone:0.115,vig:0});})()},
 {id:"s5-bonnie",season:5,no:"26",year:"1929",titleZh:"Bonnie 之死",titleEn:"Bonnie's death",
  taleZh:"格拉斯哥剃刀帮 Billy Boys 的麦卡文把 Bonnie Gold 钉上十字架,逼反了阿贝拉马。",
  taleEn:"McCavern of the Glasgow Billy Boys crucifies Bonnie Gold, turning Aberama against them all.",
  cast:["bonnie","mccavern","aberama"],threads:[],hotspots:[{kind:"advance",x:422,y:168,prop:"cross"},{kind:"intel",x:270,y:350}],
  art:(function(){eReset();
   var HILL="M-30 404Q110 378 254 358Q350 344 424 332Q530 336 710 368V562H-30Z";
   return svgScene(
    eDefs('<linearGradient id="kcS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20242a"/><stop offset="0.52" stop-color="#4c5158"/><stop offset="1" stop-color="#9aa098"/></linearGradient>'
     +ePats("kca","#0a0d10",0.55,1,3,"fm")+ePats("kcb","#d6dcd0",0.3,1,-60,"fm")
     +eGlowDef("kcg","#e6ead9",0.55)+eFogF("kcf",13))
    /* 铅灰冷天:排线压顶,一轮惨白低月贴在丘线上方 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#kcS)"/><path d="M0 0h680v560H0Z" fill="url(#kcaf)" opacity=".5"/><path d="M0 0h680v190H0Z" fill="url(#kcam)" opacity=".3"/>'
     +'<ellipse cx="238" cy="266" rx="86" ry="66" fill="url(#kcg)"/>'
     +'<circle cx="238" cy="266" r="27" fill="#e8ecdf"/><circle cx="238" cy="266" r="27" fill="url(#kcaf)" opacity=".26"/>'
     +'<path d="M64 214q130-22 262-10M96 302q118-16 226-6" stroke="#2e3339" stroke-width="8" fill="none" opacity=".38" stroke-linecap="round"/>'
     +'<path d="M414 116h16v226h-16zM334 158h176v19H334Z" fill="#0a0c0a"/>'
     +eLine("M414 118V338M334 159h174M414 159V177","#b2b8aa",1.6,0.52)
     +'<path d="M370 168h130M420 190v134" stroke="#040504" stroke-width="1.6" fill="none" opacity=".5"/>')
    /* 中景:钉架上的人 → 丘线 → 离场的 Billy Boys → 架下的阿贝拉马 */
    +ly("mid",eFig("crucified",422,282,1.7,{col:"#090b09",hat:"hair",pid:"kcaf",pid2:"kcam",rim:"#ccd2c2",ro:0.7,rw:1.4,so:0.6,flip:true})
     +eMass(HILL,[["#191d18"],["url(#kcaf)",0.5],["url(#kcbf)",0.14]])
     +eLine("M-30 404Q110 378 254 358Q350 344 424 332Q530 336 710 368","#bcc2b2",1.6,0.45)
     +'<path d="M-30 452q170-22 340-8M330 424q180-14 380 4" stroke="#0c0f0c" stroke-width="2.2" fill="none" opacity=".45"/>'
     /* 离场的三个小背影:交代凶手,不画行凶 */
     +'<path d="M82 380q-1-18 3-22 5-4 10 0 4 4 3 22h-4l-2-8-2 8ZM85 358v-5h8v5ZM82 353h14v3H82ZM80 356h4v2h-4ZM114 376q-1-16 3-20 4-3 8 0 3 4 2 20h-3l-2-7-2 7ZM117 356v-4h7v4ZM114 352h12v3h-12ZM112 355h4v2h-4ZM142 373q-1-14 3-18 3-3 7 0 3 4 2 18h-3l-2-6-2 6ZM145 355v-4h6v4ZM142 351h11v3h-11ZM140 354h3v2h-3Z" fill="#0e110e"/>'
     +eLine("M95 358V378M124 356v20","#b6bcae",1,0.35)
     /* 阿贝拉马:伏在架下,背受一点月光;掉落的帽子在他左手边(intel 锚) */
     +eFig("kneel-fallen",398,356,1.62,{col:"#0b0d0a",hat:"none",pid:"kcbf",pid2:"kcam",rim:"#dbe1cf",ro:0.75,rw:1.6,so:0.4,flip:true})
     +'<g transform="translate(270,350) rotate(-16) scale(1.5)">'+eHat("cap","#0b0d0a")+'</g>'
     +eLine("M258 344q12-8 26-4","#c4cab8",1.2,0.4)
     +'<ellipse cx="270" cy="356" rx="24" ry="6" fill="#080a08" opacity=".5"/>'
     /* 丘脚一层贴地雾 */
     +'<g filter="url(#kcf)" fill="#d4dac8"><ellipse cx="200" cy="394" rx="250" ry="20" opacity=".42"/><ellipse cx="520" cy="382" rx="210" ry="18" opacity=".32"/></g>')
    /* 前景:左下枯枝一杈斜入,右下缘乱石 */
    +ly("fg",'<path d="M-30 498q66-44 128-28 36 9 72-16l10 22q-44 30-86 20-48-12-124 28Z" fill="#050705"/>'
     +'<path d="M42 470L18 424M108 458l4-52M142 452l36-32M76 464l-38-20" stroke="#050705" stroke-width="9" stroke-linecap="round" fill="none"/>'
     +'<path d="M17 424L4 400M112 408l16-28M178 422l26-10M38 446L14 440" stroke="#050705" stroke-width="4.6" stroke-linecap="round" fill="none"/>'
     +eLine("M-28 498q64-42 126-26M42 468L20 426M108 456l4-48M142 450l34-30","#a2aa9c",1.4,0.36)
     +eMass("M710 562V446l-46-32-46 34-30-20-44 40-40-22-46 48-14 68Z",[["#050705"],["url(#kcaf)",0.42]])
     +'<path d="M498 520l34-24 34 20-32 26ZM588 486l40-22 32 24-38 22ZM454 562l26-30 32 24-14 26Z" fill="#0b0e0b"/>'
     +eLine("M710 448l-46-32-46 34-30-20-44 40-40-22-44 46M500 520l32-23 33 20M590 486l38-21 30 23","#a2aa9c",1.5,0.42)
     +'<path d="M0 524q340-16 680 0v38H0Z" fill="#060806" opacity=".82"/>')
   ,{tone:0.11,vig:0});})()},
 {id:"s5-plot",season:5,no:"27",year:"1929",titleZh:"刺杀莫斯利",titleEn:"The plot to kill Mosley",
  taleZh:"汤米从疯人院捞出狙击手 Barney 刺杀莫斯利,阿贝拉马去杀麦卡文;Finn 嘴快走漏给 Billy Grade,Billy 密告了 IRA。",
  taleEn:"Tommy springs the sniper Barney to kill Mosley and sends Aberama for McCavern; but Finn lets it slip to Billy Grade, who tips off the IRA.",
  cast:["tommy","barney","aberama","billygrade","finn"],threads:[],hotspots:[{kind:"advance",x:340,y:146,prop:"gun"},{kind:"intel",x:240,y:360}],
  art:(function(){eReset();
   var BAG="M322 300L338 296L356 146L340 142Z";
   return svgScene(
    eDefs('<linearGradient id="kdS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15130f"/><stop offset="0.62" stop-color="#221c12"/><stop offset="1" stop-color="#3a2c18"/></linearGradient>'
     +ePats("kda","#060504",0.55,1,5,"fmx")+ePats("kdb","#f2d9a2",0.3,1,-58,"fm")
     +eGlowDef("kdg","#ffd68a",0.62)+eSmokeF("kdm",9))
    /* 高墙:一线夜空 + 压顶 + 一排铁窗,中间那扇开着,绳子垂下来 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#kdS)"/><path d="M0 0h680v560H0Z" fill="url(#kdax)" opacity=".5"/>'
     +'<path d="M0 0h680v34H0Z" fill="#191d24"/>'
     +'<path d="M46 34V14h12v20ZM128 34V6h14v28ZM508 34V12h13v22ZM596 34V18h12v16Z" fill="#0d0f13"/>'
     +'<path d="M-30 34h740v18H-30Z" fill="#2c2418"/><path d="M-30 34h740v18H-30Z" fill="url(#kdbf)" opacity=".22"/>'
     +eLine("M-30 35H710","#c9a86c",1.6,0.4)
     +'<path d="M40 62h84v76H40ZM168 62h84v76h-84ZM428 62h84v76h-84ZM556 62h84v76h-84Z" fill="#0a0806"/>'
     +'<path d="M62 62v76M84 62v76M106 62v76M190 62v76M212 62v76M234 62v76M450 62v76M472 62v76M494 62v76M578 62v76M600 62v76" stroke="#2a2116" stroke-width="2.4" fill="none"/>'
     +'<path d="M296 62h88v76h-88z" fill="#0a0806"/><path d="M300 66h80v68h-80z" fill="#1a1610"/>'
     +'<path d="M318 62v34M340 62v22M362 62v40" stroke="#4a3c26" stroke-width="2.6" fill="none"/>'
     +'<path d="M300 128h80v8h-80z" fill="#0a0806"/>'
     +eLine("M40 63h82M168 63h82M296 63h86M428 63h82M556 63h82","#b08f58",1.2,0.3)
     /* 砖体:课线 + 竖缝,越靠下越密(hC) */
     +'<path d="M-30 176h740M-30 224h740M-30 272h740M-30 320h740M-30 366h740M-30 410h740" stroke="#0a0806" stroke-width="2.2" fill="none" opacity=".7"/>'
     +'<path d="M60 176v48M180 224v48M420 176v48M540 272v48M120 320v46M600 366v44M260 410v40" stroke="#0a0806" stroke-width="2" fill="none" opacity=".5"/>')
    /* 中景:垂绳 → 枪袋 → 绳上的 Barney → 墙根的汤米与提灯 */
    +ly("mid",'<path d="M352 130q-6 60-2 118 4 66-6 150-8 62-4 96" fill="none" stroke="#0d0b08" stroke-width="7"/>'
     +'<path d="M352 130q-6 60-2 118 4 66-6 150-8 62-4 96" fill="none" stroke="#c9a86c" stroke-width="2.4" opacity=".62"/>'
     +'<ellipse cx="336" cy="246" rx="96" ry="140" fill="url(#kdg)" opacity=".55"/>'
     +eFig("descend-rope",348,330,1.5,{col:"#060505",hat:"cap",pid:"kdbf",pid2:"kdam",rim:"#f5cc82",ro:0.7,rw:1.8,so:0.4})
     +'<path d="'+BAG+'" fill="#0a0907"/><path d="'+BAG+'" fill="url(#kdbf)" opacity=".26"/>'
     +'<path d="M334 190l17-4 3-14-18 4ZM324 272l17-4 3-14-18 4Z" fill="#040303"/>'
     +eLine("M340 143l16 4L338 297M330 216q16 10 30 6","#e8c078",1.5,0.6)
     +eProp("gun",340,146,{r:12,star:0.22,cr:1.6,co:0.6})
     /* 墙根:提灯的汤米,仰头。手臂与提灯是场景件,姿态库里没有 */
     +eFig("stand",234,400,1.78,{col:"#060505",hat:"cap",pid:"kdbf",pid2:"kdam",rim:"#f0c47c",ro:0.55,rw:1.5,so:0.3})
     +'<path d="M250 322q-6-24 4-42l16 8q-8 14-4 30Z" fill="#060505"/>'
     +'<path d="M266 282q16-12 32-6l-4 16q-12-4-22 4Z" fill="#060505"/>'
     +'<ellipse cx="300" cy="306" rx="58" ry="50" fill="url(#kdg)"/>'
     +'<path d="M292 298h17v20h-17z" fill="#ffe6ae"/><path d="M290 294h21v5h-21zM294 318h13v4h-13z" fill="#100c07"/>'
     +'<path d="M296 288q5-6 10 0" fill="none" stroke="#100c07" stroke-width="2.2"/>'
     +eLine("M293 299h15M301 288V280M252 320q-5-22 4-38","#ffeec2",1.4,0.72)
     /* 地面 + 脚边的绳圈(intel 锚) */
     +'<path d="M-30 400h740v162H-30Z" fill="#12100b"/><path d="M-30 400h740v162H-30Z" fill="url(#kdax)" opacity=".5"/>'
     +eLine("M-30 401H710","#a4844e",1.6,0.34)
     +'<path d="M212 366q28-16 56-2 22 12 2 20-30 10-58-2-14-8 0-16Z" fill="#0c0a08"/>'
     +'<path d="M218 364q26-12 50-2M216 374q28 10 56-2M226 358q22-8 40 0" fill="none" stroke="#c9a86c" stroke-width="2" opacity=".55"/>'
     +'<g filter="url(#kdm)" fill="#b9ab90"><ellipse cx="180" cy="404" rx="230" ry="20" opacity=".2"/><ellipse cx="520" cy="414" rx="210" ry="18" opacity=".16"/></g>')
    /* 前景:左下灌木 + 右下铁艺院门一角 */
    +ly("fg",eMass("M-30 562V448q28-26 56-16 8-24 34-22 14-24 40-8 20-20 42 4 26-10 34 20 10 30-12 56Z",[["#040403"],["url(#kdax)",0.4]])
     +'<path d="M18 448L4 422M56 428l-8-28M96 424l14-24M140 438l10-26M170 456l20-16" stroke="#040403" stroke-width="4.5" stroke-linecap="round" fill="none"/>'
     +eLine("M-28 450q28-24 54-14 8-22 34-20 14-22 40-6 20-18 40 6M18 446L6 424M56 428l-7-26","#9d8148",1.3,0.3)
     +'<path d="M452 562V300h20v262ZM652 562V262h22v300ZM444 314h240v18H444Z" fill="#040403"/>'
     +'<path d="M498 562V332h11v230ZM542 562V332h11v230ZM586 562V332h11v230ZM630 562V332h11v230Z" fill="#040403"/>'
     +'<path d="M452 388q112-40 222 0v20q-110-38-222 0Z" fill="#040403"/>'
     +'<path d="M652 262l11-18 11 18-11 11Z" fill="#040403"/>'
     +eLine("M453 302V556M653 264V556M445 315h238M452 388q112-40 220 0","#a4854a",1.5,0.36)
     +'<path d="M0 512q340-16 680 0v50H0Z" fill="#050403" opacity=".84"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s5-traitor",season:5,no:"28",year:"1929",titleZh:"内鬼与夺权",titleEn:"The traitor within",
  taleZh:"迈克尔与美籍妻子吉娜暗中谋夺家族大权;这一季,内鬼是谁始终是个悬案。",
  taleEn:"Michael and his American wife Gina move to seize the family — and through this season, the identity of the traitor stays a mystery.",
  cast:["michael","gina"],threads:[],hotspots:[{kind:"advance",x:340,y:168,prop:"phone"},{kind:"intel",x:430,y:250}],
  art:(function(){eReset();
   var STR="M268 96L690 186v26L268 122ZM268 158L690 248v26L268 184ZM268 220L690 310v26L268 246ZM268 282L690 372v26L268 308ZM268 344L690 434v26L268 370ZM268 406L690 496v26L268 432Z";
   return svgScene(
    eDefs(ePats("kea","#050308",0.6,1,2,"fmx")+ePats("keb","#e6dcc6",0.3,1,-58,"fm")
     +'<linearGradient id="keW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9bcae"/><stop offset="1" stop-color="#6a6d62"/></linearGradient>')
    /* 暗室:一扇百叶窗在左,条纹光横切整面墙 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#151119"/><path d="M0 0h680v560H0Z" fill="url(#keax)" opacity=".66"/>'
     +'<path d="M44 48h224v252H44Z" fill="#191a1a"/>'
     +'<path d="M48 56h216v10H48ZM48 78h216v10H48ZM48 100h216v10H48ZM48 122h216v10H48ZM48 144h216v10H48ZM48 166h216v10H48ZM48 188h216v10H48ZM48 210h216v10H48ZM48 232h216v10H48ZM48 254h216v10H48ZM48 276h216v10H48Z" fill="url(#keW)"/>'
     +'<path d="M44 48h224v252H44Z" fill="none" stroke="#08060b" stroke-width="8"/>'
     +'<path d="M256 40v268" stroke="#08060b" stroke-width="7" fill="none"/>'
     +eLine("M49 57h214M49 101h214M49 167h214","#dfe2d4",1.4,0.4)
     +'<path d="'+STR+'" fill="#dcddc6" opacity=".21"/>'
     /* 墙上的电话:听筒离座,吊在线上晃着(advance 锚) */
     +'<path d="M314 134h52v82h-52z" fill="#100c0e"/><path d="M314 134h52v82h-52z" fill="url(#kebf)" opacity=".2"/>'
     +'<path d="M310 130h60v10h-60z" fill="#0a080c"/>'
     +'<circle cx="326" cy="126" r="9" fill="#0d0a0e"/><circle cx="354" cy="126" r="9" fill="#0d0a0e"/>'
     +'<path d="M336 216h8v20h-8zM326 236h28v10h-28z" fill="#0d0a0e"/>'
     +'<path d="M366 152h16v10h-16zM380 150l14-6v22l-14-6Z" fill="#0d0a0e"/>'
     +'<path d="M368 190q22 14 18 38-4 20-2 30" fill="none" stroke="#0d0a0e" stroke-width="3"/>'
     +'<path d="M370 258h32v12h-32zM382 268h8v22h-8zM374 288h24v10h-24z" fill="#100c0e"/>'
     +eLine("M315 135h50M315 135v80M371 259h30M383 269v20","#c8bfa4",1.3,0.45)
     /* 吉娜投在条纹墙上的影子(intel 锚) */
     +'<path d="M428 250q12-22 36-18 24 4 26 28 2 20-8 40 46 14 74 62l-160 10q14-52 44-70-14-20-12-52Z" fill="#0a0810" opacity=".3"/>')
    /* 中景:背对的迈克尔 + 俯身耳语的吉娜 */
    +ly("mid",eFig("turn-back",300,520,3,{col:"#050308",hat:"cap",pid:"kebf",pid2:"keam",rim:"#cdc4aa",ro:0.45,rw:1.6,so:0.22})
     +'<g transform="rotate(-13 406 524)">'+eFig("woman-dress",406,524,2.86,{col:"#0d0a14",hat:"bob",pid:"kebf",pid2:"keam",rim:"#e6dec2",ro:0.34,rw:1.3,so:0.5,flip:true})+'</g>'
     /* 搭在迈克尔肩上的那只手 */
     +'<path d="M392 296q-26-4-50 4l6 20q20-8 42-6Z" fill="#0a080d"/>'
     +'<path d="M348 300q-12 2-14 12 2 10 14 10 12-2 14-12Z" fill="#0a080d"/>'
     +eLine("M394 297q-28-4-52 4M336 310q2-10 14-12","#ddd4b8",1.5,0.5)
     +'<path d="'+STR+'" fill="#e2e2cc" opacity=".07"/>')
    /* 前景:下缘桌沿 + 左侧椅背,烟灰缸一缕烟 */
    +ly("fg",'<path d="M-30 466q90 24 200 28l360-6q90-2 180-28v102H-30Z" fill="#030204"/>'
     +eLine("M-30 466q90 24 200 28l360-6q90-2 180-26","#cfc3a0",2.2,0.5)
     +eMass("M-30 562V386q54-18 96-6 12 4 12 18v164ZM-30 386h108v-16H-30Z",[["#030205"],["url(#keax)",0.4]])
     +'<path d="M14 402v128h10V402ZM48 406v124h10V406Z" fill="#0a080c"/>'
     +eLine("M-30 372h106M78 372v186","#a09678",1.4,0.34)
     +'<path d="M508 470h56v14h-56zM528 456h12v14h-12z" fill="#0a080c"/>'
     +'<path d="M534 452q10-24-2-42 20 14 14 40 8-14 4-28 14 20-2 34" fill="none" stroke="#cfc6a8" stroke-width="2" opacity=".3" stroke-linecap="round"/>'
     +'<path d="M0 512q340-14 680 0v50H0Z" fill="#040306" opacity=".8"/>')
   ,{tone:0.115,vig:0});})()},
 {id:"s5-fog",season:5,no:"29",year:"1929",titleZh:"雾中枪口",titleEn:"Gun in the fog",
  taleZh:"行刺崩盘:Barney 被狙杀、阿贝拉马被刺死;汤米独立雾中田野,幻见亡妻 Grace,枪口抵住自己的太阳穴。",
  taleEn:"The plot collapses — Barney shot, Aberama stabbed; alone in a foggy field Tommy sees his dead wife Grace and lifts the pistol to his own temple.",
  cast:["tommy","grace","barney","aberama"],threads:[],hotspots:[{kind:"advance",x:430,y:316,prop:"gun"},{kind:"intel",x:318,y:294}],
  art:(function(){eReset();
   return svgScene(
    eDefs('<linearGradient id="q5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#383930"/><stop offset="0.56" stop-color="#5c5d50"/><stop offset="1" stop-color="#8a8a72"/></linearGradient>'
     +ePats("q5a","#15160f",0.5,1,4,"fm")+ePats("q5b","#dad3b5",0.3,1,-62,"fm")
     +ePat("q5t",10,4.8,0.6,"#b6b298",0.28)+eGlowDef("q5g","#ece5c9",0.6)+eFogF("q5f",12))
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#q5s)"/><path d="M0 0h680v560H0Z" fill="url(#q5af)" opacity=".44"/><path d="M0 0h680v160H0Z" fill="url(#q5am)" opacity=".24"/>'
     +'<ellipse cx="322" cy="142" rx="50" ry="44" fill="url(#q5g)" opacity=".6"/><circle cx="322" cy="142" r="16" fill="#ded7ba" opacity=".26"/>'
     /* 光秃的冬树:只有枝条,没有树冠 */
     +'<path d="M112 300L108 214M108 240L84 214M108 256L132 226M108 224L92 202M110 268L88 250M107 232L118 216" stroke="#1e1f18" stroke-width="2.4" fill="none" opacity=".5"/>'
     +'<path d="M566 302L570 226M570 250L594 224M570 264L548 240M570 236L586 214" stroke="#1e1f18" stroke-width="2" fill="none" opacity=".38"/>'
     +'<path d="M-30 296Q64 286 140 294Q212 284 288 292Q356 286 420 292Q500 284 570 292Q630 286 710 294L710 324L-30 324Z" fill="#2c2d24" opacity=".6"/>')
    /* 中景:犁沟 —— 每一条都指向 Grace 的脚 */
    +ly("mid",'<path d="M-30 318L710 308L710 562L-30 562Z" fill="#1f2019"/><path d="M-30 318L710 308L710 562L-30 562Z" fill="url(#q5t)"/>'
     +'<path d="M-40 560Q118 448 302 356M92 560Q210 456 310 354M228 560Q270 458 316 352M372 560Q346 458 324 352M512 560Q416 454 330 354M664 560Q492 446 338 356" stroke="#0e0f0a" stroke-width="1.9" fill="none" opacity=".72"/>'
     +'<path d="M24 560Q164 452 306 355M300 560Q292 456 318 353M584 560Q454 450 334 355M160 560Q232 452 312 354M440 560Q382 452 328 355" stroke="#a5a488" stroke-width="1" fill="none" opacity=".3"/>'
     +'<ellipse cx="318" cy="292" rx="112" ry="96" fill="url(#q5g)"/>'
     +eFig("woman-dress",318,354,1.56,{col:"#ded7ba",hat:"cloche",pid:"q5af",pid2:"q5am",rim:"#fbf5dd",ro:0.5,so:0.6,op:0.72})
     +'<g filter="url(#q5f)" fill="#d2ccae"><ellipse cx="196" cy="300" rx="206" ry="26" opacity=".2"/><ellipse cx="476" cy="342" rx="206" ry="30" opacity=".18"/><ellipse cx="300" cy="404" rx="248" ry="26" opacity=".19"/></g>')
    /* 前景:托米特大剪影(左右翻转,缘光落在朝向 Grace 的那一侧)+ 抵住太阳穴的左轮 */
    +ly("fg",eFig("stand",452,614,3.2,{col:"#0a0b07",hat:"cap",pid:"q5bf",pid2:"q5bm",rim:"#c4bd9e",ro:0.42,rw:1.5,so:0.75,flip:true})
     /* 上臂甩出去、前臂折回来 —— 肘和躯干之间那块透光的负形是这只手读得出的关键 */
     +'<path d="M430 358L386 344Q371 349 377 363L424 380Q436 371 430 358Z" fill="#0a0b07"/>'
     +'<path d="M370 352Q362 336 376 329L400 310Q414 316 408 330L386 358Q376 362 370 352Z" fill="#0a0b07"/>'
     +'<circle cx="400" cy="320" r="13" fill="#0a0b07"/>'
     +'<path d="M406 313L434 311L434 322L407 324Z" fill="#0a0b07"/><path d="M398 308L407 307L407 314L398 315Z" fill="#0a0b07"/>'
     +'<path d="M394 330Q392 344 382 348L375 339Q384 336 384 326Z" fill="#0a0b07"/>'
     +eLine("M376 330L400 311M373 362Q365 347 375 331M428 380L424 362M407 313L433 311","#c4bd9e",1.3,0.44)
     +'<ellipse cx="428" cy="316" rx="19" ry="13" fill="url(#q5g)" opacity=".5"/>'
     +eProp("gun",430,316,{r:0,star:0,cr:2.2,co:0.75,core:"#f4eed6"})
     +eLine("M429 305Q452 291 477 303M480 320Q482 344 470 362","#c4bd9e",1.5,0.4)
     +'<g filter="url(#q5f)" fill="#d2ccae"><ellipse cx="150" cy="486" rx="236" ry="30" opacity=".19"/><ellipse cx="530" cy="522" rx="200" ry="26" opacity=".14"/></g>'
     +'<path d="M0 516Q340 500 680 516L680 562L0 562Z" fill="#111209" opacity=".78"/>')
   ,{tone:0.085,vig:0});})()},
 {id:"s6-bodies",season:6,no:"30",year:"1933",titleZh:"三具尸体",titleEn:"Three bodies",
  taleZh:"四年后开场:IRA 报复行刺失败,把波莉、阿贝拉马、Barney 的尸体送回。波莉于罗姆大篷车火葬。",
  taleEn:"Four years on: the IRA, in revenge for the failed plot, return the bodies of Polly, Aberama and Barney. Polly is cremated in a Romani caravan.",
  cast:["polly","aberama","swing","tommy"],threads:[],hotspots:[{kind:"advance",x:422,y:168,prop:"cross"},{kind:"intel",x:255,y:330}],
  art:(function(){eReset();
   var ROOF="M436 274Q556 180 676 274V286H436Z",BODY="M444 276H668V372H444Z",
    FLM="M448 268Q462 242 472 232Q476 248 482 254C486 224 490 202 504 186C500 210 500 232 510 250Q516 234 522 226C526 206 534 176 550 148C550 180 556 208 566 240Q574 226 580 218C586 196 596 176 612 162C608 188 612 212 622 238Q630 226 638 220C642 208 648 200 656 194C652 212 656 232 664 252L668 268Q616 240 556 230Q496 240 448 268Z",
    FMD="M470 258Q480 240 488 232Q492 244 496 250C500 226 504 210 516 196C513 216 513 234 521 250Q526 238 532 230C536 212 544 188 558 164C558 192 563 214 572 242Q579 230 585 222C590 204 598 188 612 176C608 198 612 218 621 240Q628 230 634 224L640 254Q596 234 556 228Q506 236 470 258Z";
   return svgScene(
    eDefs('<radialGradient id="kfG" cx="0.5" cy="0.62" r="0.6"><stop offset="0" stop-color="#ffd88e"/><stop offset="0.4" stop-color="#d8641c"/><stop offset="1" stop-color="#3a1408"/></radialGradient>'
     +ePats("kfa","#0a0503",0.6,1,-24,"fmx")+ePats("kfb","#ffd28a",0.32,1,-62,"fm")
     +eGlowDef("kfg","#ff9c34",0.62)+eSmokeF("kfm",8))
    /* 浓黑夜空:烟柱自火头斜升,火星上飘 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0b0705"/><path d="M0 0h680v560H0Z" fill="url(#kfax)" opacity=".5"/>'
     +'<g filter="url(#kfm)" fill="#33261a"><ellipse cx="600" cy="146" rx="48" ry="90" opacity=".34"/><ellipse cx="656" cy="36" rx="58" ry="68" opacity=".2"/></g>'
     +'<g fill="#ffc274"><circle cx="520" cy="122" r="2.2"/><circle cx="600" cy="80" r="1.7"/><circle cx="474" cy="146" r="1.5"/><circle cx="646" cy="126" r="1.9"/></g>')
    /* 中景:营地地面 → 燃烧的大蓬车 → 火葬十字架 → 脱帽的汤米 */
    +ly("mid",'<ellipse cx="548" cy="320" rx="330" ry="256" fill="url(#kfg)" opacity=".52"/>'
     +'<path d="M-30 396H710V562H-30Z" fill="#140d07"/><path d="M-30 396H710V562H-30Z" fill="url(#kfax)" opacity=".5"/>'
     +'<ellipse cx="548" cy="404" rx="300" ry="62" fill="url(#kfg)" opacity=".6"/>'
     +eLine("M-30 397H710","#c9832e",1.4,0.22)
     +'<path d="M150 464q176-36 388-54M78 516q220-50 470-68" stroke="#0a0604" stroke-width="3" fill="none" opacity=".5"/>'
     /* 大蓬车:弧顶 + 板壁 + 双辐条轮 + 车辕;门窗透出火心 */
     +eMass(ROOF,[["#1d1109"],["url(#kfbf)",0.22]])
     +eMass(BODY,[["#160f08"],["url(#kfbf)",0.16]])
     +'<path d="M472 276v96M510 276v96M548 276v96M586 276v96M624 276v96" stroke="#0b0604" stroke-width="2.6" fill="none" opacity=".6"/>'
     +'<path d="M528 292h44v80h-44z" fill="url(#kfG)"/>'
     +'<path d="M462 296h30v28h-30zM596 296h30v28h-30z" fill="url(#kfG)"/>'
     +'<path d="M436 372h240v14H436Z" fill="#0d0806"/><path d="M676 376l40 18 2 10-44-18Z" fill="#0d0806"/>'
     +'<g fill="none" stroke="#0d0806" stroke-width="4"><circle cx="492" cy="398" r="30"/><circle cx="492" cy="398" r="10"/><circle cx="622" cy="396" r="36"/><circle cx="622" cy="396" r="11"/></g>'
     +'<path d="M492 368v60M462 398h60M471 377l42 42M513 377l-42 42M622 360v72M586 396h72M597 371l50 50M647 371l-50 50" stroke="#0d0806" stroke-width="2.6" fill="none"/>'
     +eLine("M437 274Q556 184 675 274M445 278v92M667 278v92M676 376l38 17","#eea04a",1.6,0.5)
     /* 火舌:三束主舌向右倾;亮心压在贴顶的一层(火根最亮),红舌只留舌尖 */
     +eMass(FLM,[["#a8390e"],["url(#kfax)",0.32]])
     +eMass(FMD,[["#dd7a1e"],["url(#kfam)",0.22]])
     +'<path d="M486 252Q498 238 508 230Q512 240 516 246C520 226 526 208 538 188C536 210 540 230 548 248Q560 234 570 226C576 210 582 200 590 192C586 210 590 228 598 246Q612 238 624 234L628 250Q590 232 556 228Q516 234 486 252Z" fill="#ffcf7c"/>'
     +'<path d="M550 138c3-16 10-27 20-33-8 13-9 24-6 32-6-5-10-3-14 1ZM614 152c4-13 12-21 22-24-8 11-11 20-9 27-5-5-9-4-13-3Z" fill="#c85a14"/>'
     /* 火葬十字架:全黑剪影嵌在火光里,受光一侧走缘线 */
     +'<path d="M411 148h22v250h-22zM358 178h128v22H358Z" fill="#0a0604"/>'
     +eLine("M433 150V396M434 179h52M360 199h126","#f5b264",1.9,0.66)
     +eProp("cross",422,168,{r:11,star:0.2,cr:1.5,co:0.55})
     /* 火前的汤米:面朝火、逆光全暗,只受光一侧一线;帽握在垂下的手里(intel 锚) */
     +eFig("stand-cap-off",210,399,2.4,{col:"#060303",hat:"cap",pid:"kfbf",pid2:"kfam",rim:"#ffc878",ro:0.78,rw:2.2,so:0.22})
     +eLine("M219 170q8 7 6 21M248 324q11-7 20-3","#ffc878",1.9,0.62)
     +'<ellipse cx="210" cy="402" rx="46" ry="9" fill="#080503" opacity=".55"/>'
     +'<path d="M186 402q-96 62-216 96l-4-30q124-32 202-72Z" fill="#0a0604" opacity=".5"/>')
    /* 前景:左右下缘两个过肩的家人剪影,把火围在中间 */
    +ly("fg",eMass("M-30 562V520q16-54 64-68 22-6 28-24h36q6 18 30 26 50 16 64 66v42Z",[["#040202"],["url(#kfax)",0.3]])
     +'<path d="M34 398q0-46 46-48 46-2 48 44 2 44-46 46-46 0-48-42Z" fill="#040202"/>'
     +'<g transform="translate(80,390) scale(5.6)">'+eHat("capback","#040202")+'</g>'
     +eLine("M126 396q4 32-30 44M148 470q16 34 14 92","#e8a052",1.8,0.5)
     +eMass("M710 562V498q-10-46-54-58-18-5-22-20h-32q-6 16-28 24-42 16-52 54v60Z",[["#040202"],["url(#kfax)",0.3]])
     +'<path d="M566 452q0-40 40-42 40-2 42 38 2 38-40 40-40 0-42-36Z" fill="#040202"/>'
     +'<g transform="translate(606,444) scale(4.9)">'+eHat("cloche","#040202")+'</g>'
     +eLine("M566 448q4-30 40-32M534 512q-12 30-10 50","#e8a052",1.8,0.5)
     +'<path d="M0 508q340-16 680 0v54H0Z" fill="#050302" opacity=".78"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s6-boston",season:6,no:"31",year:"1933",titleZh:"戒酒与波士顿局",titleEn:"Sober, and Boston",
  taleZh:"戒了酒的汤米用政治情报换 Jack Nelson 的波士顿鸦片生意,纠缠 IRA;迈克尔记恨波莉之死,起了弑兄之心。",
  taleEn:"Sober now, Tommy trades political intelligence for Jack Nelson's Boston opium trade, entangled with the IRA; Michael, blaming him for Polly, plots to kill him.",
  cast:["tommy","nelson","michael","gina"],threads:[],hotspots:[{kind:"advance",x:272,y:190,prop:"coin"},{kind:"intel",x:430,y:300}],
  art:(function(){eReset();
   var TOP="M198 196H566L706 428H52Z";
   return svgScene(
    eDefs('<linearGradient id="kgS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2c6b6"/><stop offset="0.62" stop-color="#8d9386"/><stop offset="1" stop-color="#5c6257"/></linearGradient>'
     +'<linearGradient id="kgD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#544427"/><stop offset="0.55" stop-color="#231a0f"/><stop offset="1" stop-color="#0c0905"/></linearGradient>'
     +ePats("kga","#0a0c0e",0.55,1,3,"fmx")+ePats("kgb","#e2e4d2",0.3,1,-58,"fm")
     +eGlowDef("kgg","#e8e8d2",0.5)+eSmokeF("kgm",6))
    /* 大窗:波士顿港 —— 桅杆、吊臂、教堂尖顶,一片铅灰天光 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#16140e"/><path d="M0 0h680v560H0Z" fill="url(#kgax)" opacity=".6"/>'
     +eMass("M160 22h492v168H160Z",[["url(#kgS)"],["url(#kgam)",0.22]])
     +'<path d="M160 138h492v52H160Z" fill="#767c6f" opacity=".5"/>'
     +'<path d="M572 138V60l10-26 10 26v78Z" fill="#3a3f36"/><path d="M578 34l4-20 4 20Z" fill="#3a3f36"/>'
     +'<path d="M548 138v-32h68v32ZM160 112h44v26h-44" fill="#43483f"/>'
     +'<path d="M188 138V72h7v66ZM232 138V52h7v86ZM340 138V64h7v74ZM624 138V76h8v62Z" fill="#3a3f36"/>'
     +'<path d="M191 80h27v5h-27zM235 62h26v5h-26M627 86h23v5h-23z" fill="#3a3f36"/>'
     +'<path d="M160 22h492v168H160Z" fill="none" stroke="#100e09" stroke-width="9"/>'
     +'<path d="M408 22v168M160 100h492" stroke="#100e09" stroke-width="6" fill="none"/>'
     +'<path d="M146 190h520v16H146Z" fill="#2b2417"/>'+eLine("M147 191h518","#d6cba6",1.9,0.5))
    /* 中景:窗前对坐的两人 → 收进纵深的桌面 → 文件、压纸银币与雪茄盒 */
    +ly("mid",eFig("sit",244,306,2.62,{col:"#0b0b08",hat:"cap",pid:"kgaf",pid2:"kgam",rim:"#d8dcca",ro:0.6,rw:1.8,so:0.5})
     +eFig("sit",486,314,2.84,{col:"#0e0e0a",hat:"fedora",pid:"kgaf",pid2:"kgam",rim:"#ccd0be",ro:0.5,rw:1.7,so:0.5,flip:true})
     +'<path d="M-30 204H710V562H-30Z" fill="#0b0906"/>'
     +eMass(TOP,[["url(#kgD)"],["url(#kgax)",0.3]])
     +eLine("M199 205h366M198 205 60 424M566 205l138 219","#e6d9ac",2,0.5)
     /* 推过桌面的情报文件 + 压纸银币(advance 锚) */
     +'<path d="M286 226h116l24 78H250Z" fill="#c9c3a6"/>'
     +'<path d="M293 246h100M297 266h94M301 286h84" stroke="#5e5940" stroke-width="2.4" fill="none" opacity=".55"/>'
     +'<path d="M272 216h122l6 12H262Z" fill="#e0dabd"/>'+eLine("M273 217h120","#f6f2dc",1.6,0.6)
     +'<ellipse cx="272" cy="216" rx="17" ry="8" fill="#96895f"/><ellipse cx="272" cy="211" rx="17" ry="8" fill="#d4c99e"/>'
     +'<ellipse cx="272" cy="211" rx="9" ry="4" fill="#8b8058" opacity=".55"/>'
     +eProp("coin",272,190,{g:"kgg",r:13,star:0.3,cr:1.7,co:0.7})
     /* 两只手:汤米推、Nelson 按 —— 小臂越过桌沿伸进来,只在指背受光 */
     +'<path d="M220 202h28l52 50-22 20-58-52Z" fill="#0b0b08"/>'
     +'<path d="M276 258q6-10 20-9 16 1 20 10 4 9-8 14-16 6-28 0-8-5-4-15Z" fill="#0b0b08"/>'
     +'<path d="M468 202h-28l-46 46 22 20 52-48Z" fill="#0e0e0a"/>'
     +'<path d="M382 254q6-10 20-9 16 1 20 10 4 9-8 14-16 6-28 0-8-5-4-15Z" fill="#0e0e0a"/>'
     +eLine("M290 262q9 2 12 8M396 258q9 2 12 8M276 254l24-20M420 250l-24-20","#d2d6c2",1.7,0.6)
     /* Nelson 手边的雪茄盒(intel 锚):盒盖掀开一角,一支雪茄搁在边上 */
     +'<path d="M396 296h74v30h-74z" fill="#241a10"/><path d="M396 296h74v10h-74z" fill="#3e2d19"/>'
     +'<path d="M402 286h62l8 10h-78Z" fill="#4a3720"/><path d="M464 268h10l-2 20-8-2Z" fill="#382714"/>'
     +eLine("M397 297h72M397 297v28M403 287h60","#bda772",1.5,0.5)
     +'<path d="M470 290h30v7h-30z" fill="#2a1f12"/><circle cx="503" cy="293" r="3" fill="#f0a441"/>'
     +'<g filter="url(#kgm)" fill="#c9c8b2" opacity=".16"><ellipse cx="510" cy="212" rx="12" ry="66"/></g>')
    /* 前景:左侧门框剪影,门缝里一道窄影(迈克尔在看)+ 压在下缘的近侧桌沿暗部 */
    +ly("fg",'<path d="M-30 562V-20h182v582H96V30H-30Z" fill="#050504"/>'
     +'<path d="M96 30h56v532H96Z" fill="#2b2d26"/><path d="M96 30h56v532H96Z" fill="url(#kgax)" opacity=".55"/>'
     +'<path d="M108 562V236q-4-30 16-30t16 30v326Z" fill="#040404"/>'
     +'<circle cx="124" cy="204" r="19" fill="#040404"/>'
     +'<path d="M103 196q21-15 42 0l2 8q-23-13-46 0Z" fill="#040404"/>'
     +eLine("M96 30v530M152 30v530","#a4a690",1.5,0.4)
     +'<path d="M470 470q-20-84 74-88 78-4 66 88Z" fill="#0a0805"/>'
     +eLine("M480 452q-10-58 62-62","#bcae86",1.8,0.4)
     +'<path d="M-30 448q370 28 740 0v114H-30Z" fill="#0a0805"/>'
     +eLine("M-30 449q370 28 740 0","#d0c396",2.4,0.5))
   ,{tone:0.115,vig:0});})()},
 {id:"s6-curse",season:6,no:"32",year:"1933",titleZh:"蓝宝石的诅咒",titleEn:"The cursed sapphire",
  taleZh:"那条 Grace 的蓝宝石几经辗转,克死了 Barwell 家七岁的康妮;Evadne 以此诅咒汤米——也将失去七岁的女儿。",
  taleEn:"Grace's sapphire passes hand to hand and kills seven-year-old Connie Barwell; Evadne curses Tommy to lose his own daughter at seven.",
  cast:["tommy","evadne"],threads:[],hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
hotspots:[{kind:"advance",x:272,y:157,prop:"gem"},{kind:"intel",x:420,y:320}],
  art:(function(){eReset();
   var FIR="M262 448Q272 424 280 412Q284 430 288 442C294 408 300 386 312 362C312 390 318 412 326 440Q332 424 338 414C344 384 352 352 366 320C366 358 372 392 382 438Q390 420 396 408C402 384 412 360 426 342C422 374 428 404 436 440L440 448Z",
    FMD="M284 446Q294 426 302 414Q306 430 310 440C316 412 322 392 332 372C332 396 338 414 346 438Q352 422 358 412C364 386 372 360 384 336C384 368 390 396 398 440C404 418 412 400 422 388C418 410 422 428 428 444Z";
   return svgScene(
    eDefs(ePats("kha","#08060c",0.6,1,-26,"fmx")+ePats("khb","#ffd28a",0.32,1,-64,"fm")
     +eGlowDef("khg","#ff9c34",0.62)+eGlowDef("khb2","#5aa8e8",0.5)+eSmokeF("khm",9))
    /* 夜空压黑:烟直上,左后一辆大蓬车弧顶剪影 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0d0a10"/><path d="M0 0h680v560H0Z" fill="url(#khax)" opacity=".55"/>'
     +'<g filter="url(#khm)" fill="#2e2630"><ellipse cx="356" cy="196" rx="40" ry="98" opacity=".17"/><ellipse cx="370" cy="60" rx="52" ry="62" opacity=".1"/></g>'
          +'<path d="M18 338Q104 262 190 338V346H18Z" fill="#1e1826"/><path d="M28 344h154v52H28Z" fill="#171220"/>'
          +orn('wheel',74,406,1.15,'#2c2334',0.9)
     +eLine("M190 338Q150 278 104 268","#c98a4a",1.5,0.38))
    /* 中景:营地地面 → 篝火 → 火左 Evadne 下咒、火右汤米僵立 → 蓝宝石 */
    +ly("mid",'<path d="M-30 388H710V562H-30Z" fill="#151019"/><path d="M-30 388H710V562H-30Z" fill="url(#khax)" opacity=".5"/>'
     +'<ellipse cx="350" cy="424" rx="340" ry="216" fill="url(#khg)" opacity=".8"/><ellipse cx="350" cy="432" rx="176" ry="126" fill="url(#khg)" opacity=".5"/>'
     +eLine("M-30 389H710","#b0763a",1.4,0.22)
     /* Evadne:一臂平伸直指汤米,一臂高擎宝石;底光把影子翻上去 */
     +eFig("point-curse",241,400,2.4,{col:"#0e0b12",hat:"bob",pid:"khbf",pid2:"kham",rim:"",so:0.45})
     +'<path d="M246 240q4-44 20-84l22 7q-16 38-20 82Z" fill="#1a1420"/>'
     +eLine("M265 232q7 68 14 118M227 205q13 12 26 1M256 256q38 8 74 20M209 350q33 10 66 0M252 232q7-36 17-66","#f0b268",1.3,0.45)
     +'<ellipse cx="241" cy="402" rx="40" ry="8" fill="#08060a" opacity=".5"/>'
     /* 汤米:受光僵立,面朝火 */
     +eFig("stand",470,406,2.42,{col:"#0e0b12",hat:"cap",pid:"khbf",pid2:"kham",rim:"#f0b268",ro:0.48,rw:1.3,so:0.45,flip:true})
     +eLine("M457 202q13 12 26 0M437 342q33 10 66-2","#f0b268",1.3,0.45)
     +'<ellipse cx="470" cy="408" rx="42" ry="8" fill="#08060a" opacity=".5"/>'
     /* 篝火:交叠的柴 + 三层火,亮心压在火根 */
     +'<path d="M262 442l176-16 2 11-176 16Z" fill="#2c1a0b"/><path d="M276 424l158 24-2 10-158-24Z" fill="#241509"/>'
     +'<path d="M266 448h170v11H266Z" fill="#1c1108"/>'
     +eMass(FIR,[["#a8390e"],["url(#khax)",0.32]])
     +eMass(FMD,[["#dd7a1e"],["url(#kham)",0.22]])
     +'<path d="M292 444Q306 434 316 420C320 404 326 390 334 374C334 400 340 418 348 440Q362 430 372 416C376 402 382 390 390 380C388 402 392 424 398 442Q412 436 420 430L424 446Q356 432 292 444Z" fill="#ffcf7c"/>'
          +eLine("M263 443l174-15M277 425l156 23","#e8a54e",1.5,0.45)
     /* 火堆旁斜插的护符杆(intel 锚) */
     +'<path d="M452 412l-30-108 7-2 30 108Z" fill="#33261a"/>'
     +'<path d="M420 306v10" stroke="#c98a4a" stroke-width="1.7" fill="none"/>'
     +orn('horseshoe',420,332,0.86,'#d8a24e',0.95)
     +eLine("M450 410l-29-104","#e0a458",1.5,0.5)
     /* Evadne 擎起的蓝宝石:全幅唯一冷色点 */
     +'<ellipse cx="272" cy="158" rx="46" ry="46" fill="url(#khb2)"/>'
     +'<path d="M272 145l12 12-12 15-12-15Z" fill="#2f6ea8"/><path d="M272 145l12 12h-24Z" fill="#8fc4ea"/>'
     +eProp("gem",272,157,{r:12,star:0.26,cr:1.7,co:0.75,col:"#bfe0f6",core:"#eaf6ff"}))
    /* 前景:左下车辕与车轮一角,右下一条挂着护符的绳(Doré 框) */
    +ly("fg",eMass("M-30 562V468q58-10 102 8 46 18 62 86Z",[["#050308"],["url(#khax)",0.35]])
     +'<path d="M-30 464q66-14 120 10l-7 17q-48-21-113-7Z" fill="#050308"/>'
     +'<g fill="none" stroke="#050308" stroke-width="11"><circle cx="90" cy="568" r="112"/></g>'
     +'<path d="M90 456v224M-22 568h224M10 488l160 160" stroke="#050308" stroke-width="6" fill="none"/>'
     +eLine("M-30 466q66-13 118 10M4 478A112 112 0 0 1 186 536","#b0783a",1.7,0.42)
     +eLine("M710 424q-72 18-118 58","#a8783c",2.6,0.55)
     +'<path d="M664 442v24M624 460v22M590 482v18" stroke="#0a0710" stroke-width="2.6" fill="none"/>'
     +orn('bead',664,480,0.72,'#8a6230',0.9)+orn('horseshoe',624,498,0.66,'#8a6230',0.9)
     +'<path d="M0 508q340-16 680 0v54H0Z" fill="#060409" opacity=".78"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s6-ruby",season:6,no:"33",year:"1933",titleZh:"鲁比之死",titleEn:"Ruby's death",
  taleZh:"诅咒应验。汤米的女儿鲁比染肺结核夭折;悲恸之下他血洗了下诅咒的营地。",
  taleEn:"The curse comes due. Tommy's daughter Ruby dies of consumption; in grief he massacres the camp that cursed her.",
  cast:["tommy","ruby"],threads:["sapphire"],hotspots:[{kind:"advance",x:354,y:190,prop:"gem"},{kind:"intel",x:250,y:330}],
hotspots:[{kind:"advance",x:354,y:190,prop:"gem"},{kind:"intel",x:250,y:330}],
hotspots:[{kind:"advance",x:354,y:190,prop:"gem"},{kind:"intel",x:250,y:330}],
hotspots:[{kind:"advance",x:354,y:190,prop:"gem"},{kind:"intel",x:250,y:330}],
  art:(function(){eReset();
   var MAT="M322 342H566L592 392H294Z";
   return svgScene(
    eDefs('<linearGradient id="kiW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#939da6"/><stop offset="1" stop-color="#59636c"/></linearGradient>'
     +'<linearGradient id="kiL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d2d6" stop-opacity="0.3"/><stop offset="1" stop-color="#c8d2d6" stop-opacity="0"/></linearGradient>'
     +ePats("kia","#070a0c",0.6,1,4,"fmx")+ePats("kib","#d8e0e2",0.3,1,-60,"fm"))
    /* 病房暗墙 + 一扇高窗,窗外落雨;窗台上那粒冷蓝 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#14171b"/><path d="M0 0h680v560H0Z" fill="url(#kiax)" opacity=".62"/>'
     +eMass("M286 30h184v160H286Z",[["url(#kiW)"],["url(#kiam)",0.24]])
     +'<path d="M300 44l-13 42M342 38l-15 50M384 42l-14 46M426 36l-15 52M462 46l-13 40M318 106l-13 44M360 102l-14 46M404 108l-13 42M446 100l-14 48" stroke="#b6c0c6" stroke-width="1.5" fill="none" opacity=".42"/>'
     +'<path d="M286 30h184v160H286Z" fill="none" stroke="#0b0d10" stroke-width="9"/>'
     +'<path d="M378 30v160M286 108h184" stroke="#0b0d10" stroke-width="6" fill="none"/>'
     +'<path d="M270 190h216v15H270Z" fill="#232830"/>'+eLine("M271 191h214","#aeb6bc",1.8,0.5)
     +'<path d="M354 178l12 12-12 15-12-15Z" fill="#2f6ea8"/><path d="M354 178l12 12h-24Z" fill="#8fc4ea"/>'
     +eProp("gem",354,190,{r:14,star:0.28,cr:1.9,co:0.8,col:"#bfe0f6",core:"#eaf6ff"}))
    /* 中景:一束窗光落在床单上 → 小床 → 伏在床沿的汤米 */
    +ly("mid",'<path d="M-30 470H710V562H-30Z" fill="#101418"/>'+eLine("M-30 471H710","#7e888e",1.5,0.3)
     +'<path d="M300 452h224l40 40H262Z" fill="#c8d2d6" opacity=".07"/>'
     +'<path d="M302 205h152l74 235H232Z" fill="url(#kiL)"/>'
     +'<path d="M296 244h28v150h-28z" fill="#191d22"/><path d="M290 236h40v10h-40z" fill="#1e232a"/>'
     +'<path d="M564 300h28v100h-28z" fill="#191d22"/><path d="M558 292h40v10h-40z" fill="#1e232a"/>'
     +eLine("M297 245v146M291 237h38M565 301v96M559 293h38","#98a2a8",1.6,0.44)
     /* 褥面:低机位下几乎是一条窄带;床单从近侧垂下 */
     +eMass(MAT,[["#3e454a"],["url(#kibf)",0.3]])
     +'<path d="M330 320q46-16 92 0 10 4 10 22H322q0-18 8-22Z" fill="#c2cac9"/>'
     +'<path d="M336 326q40-12 80 0" stroke="#8e9899" stroke-width="2" fill="none" opacity=".6"/>'
     +'<path d="M352 316q20-8 40 2" stroke="#20262a" stroke-width="2.6" fill="none" opacity=".8"/><path d="M366 322q14-5 26 2" stroke="#20262a" stroke-width="1.8" fill="none" opacity=".5"/>'
     +'<path d="M334 344h150q24 20 20 48H328Z" fill="#cdd4d2"/>'
     +'<path d="M346 344h124q16 18 14 48H340Z" fill="#e9eeea"/>'
     +'<path d="M436 344q26 14 30 48M482 344q14 16 16 48M382 344q-4 22-2 48M406 346q-2 22 0 44" stroke="#98a2a0" stroke-width="2.2" fill="none" opacity=".5"/>'
     +'<path d="M294 392h298v58H294Z" fill="#2c3238"/><path d="M294 392h298v58H294Z" fill="url(#kiax)" opacity=".4"/>'
     +'<path d="M330 394l-6 54M394 394l-4 54M470 394l4 54M540 394l6 54" stroke="#171b1f" stroke-width="2.6" fill="none"/>'
     +eLine("M323 343h160M329 393h260M336 396l-5 48M474 396l4 46","#dfe6e2",1.8,0.5)
     +'<path d="M300 450h16v46h-16zM572 450h16v42h-16z" fill="#12161a"/>'
     /* 伏在床沿的汤米:整个跪在暗里,只有肩背一线冷光 */
     +'<g transform="rotate(-9 345 455)">'+eFig("kneel-fallen",345,455,2,{col:"#0a0d10",hat:"cap",pid:"kibf",pid2:"kiam",rim:"#c0cace",ro:0.72,rw:1.9,so:0.34})+'</g>'
     +eLine("M356 392q44-18 88-2M296 448q26-34 62-42M310 436q30-30 66-38","#c0cace",1.8,0.55))
    /* 前景:左下椅背上搭着的小外套(缺席感)+ 压暗的下缘 */
    +ly("fg",'<path d="M196 300h12v192h-12zM278 300h12v192h-12zM192 294h102v12H192Z" fill="#0c0f12"/>'
     +'<path d="M206 322h76v10h-76zM206 350h76v10h-76z" fill="#0c0f12"/>'
     +eLine("M197 301v188M279 301v188M193 295h100","#8e989e",1.5,0.4)
     +'<path d="M222 306q26-8 46 4 8 26 2 56-4 22-14 34l-12-2 4-38-8 36-14-2q6-30 4-52-2-24-8-36Z" fill="#080a0d"/>'
     +'<path d="M214 316q-10 20-8 44l10 2q-2-24 6-40Z" fill="#080a0d"/>'
     +eLine("M224 308q24-8 44 4M268 316q6 26 0 52M216 318q-8 20-7 42","#a2acb0",1.5,0.45)
     +eMass("M710 562V368q-40 6-52 44-10 30-8 90Z",[["#07090b"],["url(#kiax)",0.35]])
     +'<path d="M0 496q340-14 680 0v66H0Z" fill="#070a0c" opacity=".8"/>')
   ,{tone:0.11,vig:0});})()},
 {id:"s6-diagnosis",season:6,no:"34",year:"1934",titleZh:"假死之局",titleEn:"The false diagnosis",
  taleZh:"莫斯利买通霍尔福德医生,谎称汤米患「结核瘤」将死、诱他自尽;另一头,亚瑟戒毒归来,芬恩被逐出家门。",
  taleEn:"Mosley buys Dr. Holford to tell Tommy a 'tuberculoma' will kill him, hoping he ends himself; meanwhile Arthur kicks his habit and Finn is cast out.",
  cast:["tommy","holford","mosley","arthur","finn"],threads:[],hotspots:[{kind:"advance",x:408,y:157,prop:"bottle"},{kind:"intel",x:300,y:300}],
hotspots:[{kind:"advance",x:408,y:157,prop:"bottle"},{kind:"intel",x:300,y:300}],
hotspots:[{kind:"advance",x:408,y:157,prop:"bottle"},{kind:"intel",x:300,y:300}],
hotspots:[{kind:"advance",x:408,y:157,prop:"bottle"},{kind:"intel",x:300,y:300}],
hotspots:[{kind:"advance",x:408,y:157,prop:"bottle"},{kind:"intel",x:300,y:300}],
  art:(function(){eReset();
   return svgScene(
    eDefs('<linearGradient id="kjB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7f2"/><stop offset="1" stop-color="#cdd6d4"/></linearGradient>'
     +ePats("kja","#06090b",0.6,1,6,"fmx")+ePats("kjb","#e6ecea",0.3,1,-58,"fm")
     +eGlowDef("kjg","#dfe8e6",0.55)+eSmokeF("kjm",12))
    /* 诊室暗墙:一排药柜剪影 + 高处一扇小气窗 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#15181c"/><path d="M0 0h680v560H0Z" fill="url(#kjax)" opacity=".66"/>'
     +'<path d="M76 44h112v56H76Z" fill="#3d454a"/><path d="M76 44h112v56H76Z" fill="url(#kjam)" opacity=".3"/>'
     +'<path d="M76 44h112v56H76Z" fill="none" stroke="#0a0d10" stroke-width="7"/><path d="M132 44v56" stroke="#0a0d10" stroke-width="5"/>'
     +'<path d="M40 132h176v226H40Z" fill="#171b20"/><path d="M40 132h176v226H40Z" fill="url(#kjax)" opacity=".4"/>'
     +'<path d="M40 196h176v6H40ZM40 262h176v6H40ZM40 326h176v6H40Z" fill="#0d1114"/>'
     +'<path d="M60 168h12v28H60zM82 162h13v34H82zM136 164h13v32h-13zM64 234h12v28H64zM92 228h13v34H92zM152 230h13v32h-13z" fill="#0d1114"/>'
     +eLine("M41 133h174M41 133v224M41 197h174","#7e8a8e",1.4,0.26)
     +'<path d="M520 128h136v230H520Z" fill="#171b20"/><path d="M520 196h136v6H520ZM520 272h136v6H520Z" fill="#0d1114"/>'
     +eLine("M521 129h134M521 129v228M521 197h134","#7e8a8e",1.4,0.26))
    /* 中景:灯箱 = 全幅唯一光源 → 药柜里那只药瓶 → 左坐的汤米、右立的霍尔福德 */
    +ly("mid",'<path d="M-30 358H710V562H-30Z" fill="#0f1215"/><path d="M-30 358H710V562H-30Z" fill="url(#kjax)" opacity=".5"/>'
     +eLine("M-30 359H710","#8c979a",1.5,0.3)
     +'<g filter="url(#kjm)"><path d="M330 192h130v144H330Z" fill="#cfd8d6" opacity=".5"/></g>'
     /* 壁挂药柜:一格里那只被光扫到的药瓶(advance 锚) */
     +'<path d="M316 104h156v82H316Z" fill="#20262b"/><path d="M316 104h156v82H316Z" fill="url(#kjax)" opacity=".45"/>'
     +'<path d="M316 148h156v5H316Z" fill="#0d1114"/>'
     +'<path d="M334 120h12v26h-12zM356 126h11v20h-11zM436 118h13v28h-13zM340 160h12v24h-12zM432 158h12v26h-12z" fill="#0f1317"/>'
     +'<path d="M400 138h16v42h-16zM404 130h8v9h-8z" fill="#c8d2d0"/>'
     +'<path d="M400 138h16v42h-16z" fill="url(#kjax)" opacity=".28"/>'
     +eLine("M317 105h154M317 105v80M401 139v40M405 131h6","#9fabae",1.4,0.4)
     +eProp("bottle",408,157,{g:"kjg",r:13,star:0.26,cr:1.6,co:0.7,col:"#dfeae8",core:"#f4faf8"})
     /* X 光看片灯箱:惨白方光,片上一团阴影就是「瘤」 */
     +'<path d="M330 192h130v144H330Z" fill="#0b0e11"/>'
     +'<path d="M338 200h114v128H338Z" fill="url(#kjB)"/>'
     +'<path d="M348 208h94v112h-94z" fill="#9aa6a8"/>'
     +'<path d="M394 208v112" stroke="#5e686a" stroke-width="4" fill="none"/>'
     +'<path d="M390 222q-28 6-36 26M390 242q-30 6-38 26M390 262q-28 6-36 26M390 282q-26 6-32 24M398 222q28 6 36 26M398 242q30 6 38 26M398 262q28 6 36 26M398 282q26 6 32 24" stroke="#6e797b" stroke-width="2.8" fill="none"/>'
     +'<ellipse cx="418" cy="252" rx="15" ry="12" fill="#394144"/><ellipse cx="418" cy="252" rx="15" ry="12" fill="url(#kjax)" opacity=".45"/>'
     +eLine("M331 193h128M331 193v142M339 201h112","#f2f7f4",2,0.7)
     /* 汤米落座:被自己的「死刑」反打亮半张脸,帽在膝上(intel 锚) */
     +eFig("sit",279,409,2.6,{col:"#0a0d10",hat:"hair",pid:"kjbf",pid2:"kjam",rim:"#cfd8d8",ro:0.3,rw:1.3,so:0.42})
     +'<g transform="translate(300,300) rotate(-9) scale(2.6)">'+eHat("cap","#1c2329")+'</g>'
     +eLine("M280 296q16-12 32-2M302 296q14 2 22 8","#dbe3e2",1.7,0.62)
     +'<path d="M232 330h74v92h-74z" fill="#0d1114"/><path d="M232 330h74v10h-74z" fill="#151a1e"/>'
     +eLine("M233 331h72M233 331v90","#8e999c",1.4,0.34)
     /* 霍尔福德:立在灯箱旁,抬手点片 */
     +eFig("stand",520,430,2.6,{col:"#0b0e11",hat:"hair",pid:"kjbf",pid2:"kjam",rim:"#d6dedc",ro:0.44,rw:1.4,so:0.42,flip:true})
     +'<path d="M500 216q-30 12-46 36l18 14q14-22 42-32Z" fill="#0b0e11"/>'
     +'<path d="M480 260q-20-1-31 11 3 10 16 6l-11 8q7 9 19-1l21-15Z" fill="#0b0e11"/><path d="M436 268h18v5h-18Z" fill="#0b0e11"/>'
     +eLine("M502 218q-28 12-44 34M452 276l24-14","#e6ecea",1.6,0.55))
    /* 前景:下缘诊桌一角与一副听诊器 */
    +ly("fg",'<path d="M-30 442H286l18 120H-30Z" fill="#080b0d"/>'
     +eLine("M-30 443H286","#b4c0c2",2.2,0.5)
     +'<path d="M96 448q34 10 66 0" fill="none" stroke="#101418" stroke-width="7"/>'
     +'<path d="M96 448q-14 40 4 66M162 448q14 40-4 66" fill="none" stroke="#101418" stroke-width="6"/>'
     +'<path d="M118 512q22-12 42 0 4 16-12 20-22 4-30-8Z" fill="#101418"/>'
     +eLine("M97 450q32 9 64 0M98 452q-12 36 4 60M120 512q20-10 38 0","#9aa6a8",1.6,0.42)
     +eMass("M710 562V430q-46 8-60 50-10 30-8 82Z",[["#070a0c"],["url(#kjax)",0.35]])
     +'<path d="M0 500q340-14 680 0v62H0Z" fill="#070a0c" opacity=".76"/>')
   ,{tone:0.11,vig:0});})()},
 {id:"s6-finale",season:6,no:"35",year:"1934",titleZh:"烈火与重生",titleEn:"Fire and rebirth",
  taleZh:"他识破了假死的诅咒。火烧 Arrow House,骑上白马遁入晨雾——汤米·谢尔比还活着。",
  taleEn:"He sees through the lie of his own death. Arrow House burns; he rides a white horse into the mist — Tommy Shelby is still alive.",
  cast:["tommy"],threads:[],hotspots:[{kind:"advance",x:235,y:398,prop:"match"},{kind:"intel",x:430,y:270}],
hotspots:[{kind:"advance",x:235,y:398,prop:"match"},{kind:"intel",x:430,y:270}],
hotspots:[{kind:"advance",x:235,y:398,prop:"match"},{kind:"intel",x:430,y:270}],
hotspots:[{kind:"advance",x:235,y:398,prop:"match"},{kind:"intel",x:430,y:270}],
  art:(function(){eReset();
   var HOUSE="M448 156H672V344H448ZM372 218H448V344H372Z";
   return svgScene(
    eDefs('<linearGradient id="klS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1c22"/><stop offset="0.6" stop-color="#33241a"/><stop offset="1" stop-color="#6b3a17"/></linearGradient>'
     +ePats("kla","#0a0705",0.6,1,-22,"fmx")+ePats("klb","#ffcf92",0.32,1,-60,"fm")
     +eGlowDef("klg","#ff8c28",0.66)+eFogF("klf",13))
    /* 天:右后方被火烧红,烟柱压顶;左边还是没醒的夜 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#klS)"/><path d="M0 0h680v560H0Z" fill="url(#klax)" opacity=".5"/>'
     +'<ellipse cx="536" cy="250" rx="300" ry="240" fill="url(#klg)" opacity=".62"/>'
     +'<g filter="url(#klf)" fill="#2a1f18"><ellipse cx="560" cy="96" rx="150" ry="66" opacity=".5"/><ellipse cx="360" cy="40" rx="180" ry="52" opacity=".34"/></g>'
     +'<g fill="#ffc274"><circle cx="470" cy="112" r="2"/><circle cx="592" cy="70" r="1.6"/><circle cx="418" cy="150" r="1.5"/><circle cx="648" cy="118" r="1.8"/></g>')
    /* 中景:燃烧的 Arrow House —— 窗洞喷焰,正门是 intel 锚 */
    +ly("mid",eMass(HOUSE,[["#140e09"],["url(#klbf)",0.16]])
     +'<path d="M440 138h240v20H440ZM364 202h92v18h-92Z" fill="#100b07"/>'
     +'<path d="M470 100h26v40h-26zM620 96h26v44h-26z" fill="#100b07"/>'
     +'<path d="M470 176h26v34h-26zM520 176h26v34h-26zM570 176h26v34h-26zM620 176h26v34h-26zM470 240h26v34h-26zM520 240h26v34h-26zM570 240h26v34h-26zM620 240h26v34h-26zM386 246h24v30h-24zM386 300h24v28h-24z" fill="#d8641c"/>'
     +'<path d="M470 176h26v34h-26zM570 176h26v34h-26zM620 240h26v34h-26z" fill="#ffcf7c"/><path d="M520 176h26v34h-26zM520 240h26v34h-26z" fill="#3a1c0a"/>'
     +'<path d="M414 262h34v82h-34z" fill="#e07a20"/><path d="M414 262h34v82h-34z" fill="url(#klbf)" opacity=".3"/>'
     +'<path d="M406 254h50l6 10h-62Z" fill="#100b07"/>'
     /* 窗洞舔出的火舌 + 屋脊上一层 */
     +'<path d="M470 176q6-26 16-40-2 18 2 26 8-18 20-26-6 20-2 32Zm150 0q6-24 16-36-2 16 2 24 8-16 20-24-6 18-2 30Z" fill="#e07a20"/>'
     +'<path d="M440 142C452 98 464 72 486 48C480 84 484 112 496 140C508 104 518 84 534 66C528 98 532 120 542 140C556 98 570 74 592 50C584 88 590 116 602 140C612 110 622 94 636 82C630 106 634 124 644 142Z" fill="#c85a14"/>'
     +'<path d="M462 142C472 110 482 90 498 72C494 100 498 120 506 140C516 112 526 96 540 82C534 104 538 120 546 140C558 108 570 88 588 70C582 98 588 118 598 142Z" fill="#e88f2c"/>'
     +eLine("M441 139h238M365 203h90M449 158v184M673 158v184M415 263h32","#f0a955",1.6,0.5)
     /* 草坡 */
     +'<path d="M-30 344q180 20 360 26 180 6 380-10v202H-30Z" fill="#171009"/>'
     +'<path d="M-30 344q180 20 360 26 180 6 380-10v202H-30Z" fill="url(#klax)" opacity=".45"/>'
     +eLine("M-30 345q180 20 360 26 180 6 380-10","#c98330",1.6,0.36)
     +'<path d="M60 424q120-18 250-14M120 470q160-22 320-16" stroke="#0d0906" stroke-width="3" fill="none" opacity=".5"/>'
     /* 白马 + 回首的汤米:全卷唯一亮色大形,一身暖橙边光 */
     +eHorse(300,392,2,{col:"#4a4034",pid:"klbf",pid2:"klam",rim:"#ffc078",ro:0.85,flip:true})
     +eFig("ride",300,236,2,{col:"#0c0906",hat:"none",pid:"klbf",pid2:"klam",rim:"",so:0.35,flip:true})
     +'<g transform="translate(301,147) scale(2)">'+eHat("cap","#0c0906")+'</g>'
     +eLine("M374 248q-36-16-68-14M378 262q-2 24-12 42","#ffc078",2.4,0.72)
     +eLine("M262 218q-58 2-112 8M330 174q10 30 4 60M310 132q10 8 8 22","#ffb964",1.7,0.6)
     +'<ellipse cx="286" cy="394" rx="130" ry="12" fill="#0a0705" opacity=".45"/>'
     +'<path d="M216 402l30-8 1.5 5-30 8Z" fill="#4a3620"/><circle cx="249" cy="393" r="3.6" fill="#ffca6a"/>'
     +eProp("match",235,398,{g:"klg",r:12,star:0.24,cr:1.6,co:0.7}))
    /* 前景:左下林木枝干(他即将遁入的方向)+ 自左侵入的晨雾 */
    +ly("fg",'<path d="M2 562q10-198 14-298 2-62 24-116l22 8q-20 54-22 110-4 100 4 296Z" fill="#060403"/>'
     +'<path d="M84 562q4-142 6-208 1-42 15-72l18 9q-13 28-14 65-2 66 3 206Z" fill="#060403"/>'
     +'<path d="M28 244q42-30 80-34M38 322q48 4 86 30M100 272q36-26 74-30M24 178q32-24 62-28M-30 214l50-12" stroke="#060403" stroke-width="10" stroke-linecap="round" fill="none"/>'
     +'<path d="M110 212q30-18 56-16M132 300q28 2 50 16M60 158q20-22 44-28M46 372q34 6 62 24" stroke="#060403" stroke-width="5" stroke-linecap="round" fill="none"/>'
     +eLine("M18 172q2 90-2 190M30 246q40-28 76-32M40 322q46 4 82 28M106 208q4 80 2 158","#a87b3c",1.5,0.34)
     +'<g filter="url(#klf)" fill="#c8a882"><ellipse cx="120" cy="446" rx="210" ry="24" opacity=".34"/><ellipse cx="420" cy="472" rx="250" ry="22" opacity=".22"/></g>'
     +'<path d="M0 508q340-16 680 0v54H0Z" fill="#080503" opacity=".72"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"finale-end",season:7,no:"——",year:"194?",titleZh:"不朽之人",titleEn:"The Immortal Man",
  taleZh:"二战的阴云压向英格兰。汤米·谢尔比骑马遁入晨雾——他还活着,故事尚未终结。待续。",
  taleEn:"The shadow of the Second World War falls over England. Tommy Shelby rides into the mist — still alive, the story not yet over. To be continued.",
  cast:["tommy"],threads:[],hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
hotspots:[{kind:"advance",x:340,y:150,prop:"cap"},{kind:"intel",x:300,y:330}],
  art:(function(){eReset();
   var CLOUD="M-30-40H710V130c-26 40-60 48-98 30-20 12-46 14-72 4-24 46-72 58-116 34-26 6-54 4-78-8-22 26-58 32-90 14-18 8-38 8-56 0-20 20-44 24-66 12-24 14-52 18-84 6-18 4-38 4-56-4-14 2-28 2-42-2Z";
   return svgScene(
    eDefs('<linearGradient id="kmS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3138"/><stop offset="0.62" stop-color="#7e878b"/><stop offset="1" stop-color="#cfd6d2"/></linearGradient>'
     +ePats("kma","#0d1013",0.6,1,-8,"fmx")+ePats("kmb","#e8eee8",0.3,1,-62,"fm")
     +eGlowDef("kmg","#eef4ee",0.6)+eFogF("kmf",12))
    /* 天占三分之二:英格兰丘线上翻涌的巨团积雨云,云隙一线冷白晨光 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="url(#kmS)"/>'
     +eMass(CLOUD,[["#242a31"],["url(#kmax)",0.5],["url(#kmam)",0.16]])
     +'<path d="M44 96q56 20 112 2 44 26 96 4 50 24 100-2 46 22 96-4 44 20 90-6" stroke="#161b21" stroke-width="3" fill="none" opacity=".5"/>'
     +'<path d="M40 42q66 18 132-2 56 22 118 0 60 20 120-6 54 18 108-8" stroke="#161b21" stroke-width="2.4" fill="none" opacity=".4"/>'
     +'<ellipse cx="352" cy="162" rx="240" ry="46" fill="url(#kmg)"/>'
     +'<path d="M188 172q42-22 96-19 46 3 84-6 52-12 96 4 26 9 42 17-36 13-96 10-46-2-72-8-30 9-74 7-52-2-76-5Z" fill="#dfe8e0"/>'
     +'<path d="M242 166q40-12 92-9 52 3 92 8 24 3 38 8-32 7-84 4-52-3-78-8-30 5-60 3Z" fill="#f4f8f2"/>'
     +eProp("cap",340,150,{r:14,star:0.24,cr:1.8,co:0.8,col:"#dfe8e2",core:"#ffffff"}))
    /* 中景:丘线 → 贴地雾带 → 行向画左的小小骑者 */
    +ly("mid",'<path d="M-30 366q120-16 250-12 130 4 240 16 130 14 250 4v198H-30Z" fill="#1a1f23"/>'
     +'<path d="M-30 366q120-16 250-12 130 4 240 16 130 14 250 4v198H-30Z" fill="url(#kmax)" opacity=".6"/>'
     +eLine("M-30 366q120-16 250-12 130 4 240 16 130 14 250 4","#dbe3dc",1.8,0.5)
     +'<path d="M40 412q200-20 420-10M-30 448q220-24 460-12" stroke="#12171a" stroke-width="3" fill="none" opacity=".45"/>'
     +eHorse(300,376,0.82,{col:"#1a1f23",pid:"kmbf",pid2:"kmam",rim:"#e8efe8",ro:0.75,flip:true})
     +eFig("ride",300,312,0.82,{col:"#14181c",hat:"cap",pid:"kmbf",pid2:"kmam",rim:"#e8efe8",ro:0.6,rw:1,so:0.3,flip:true})
     +'<g filter="url(#kmf)" fill="#dde5de"><ellipse cx="230" cy="364" rx="310" ry="20" opacity=".7"/><ellipse cx="286" cy="370" rx="150" ry="15" opacity=".62"/><ellipse cx="560" cy="378" rx="210" ry="13" opacity=".46"/></g>'
     +eLine("M-30 356q160 8 330 4","#f0f5ef",1.5,0.34))
    /* 前景:下缘一带草浪,压到避让区上缘即止 */
    +ly("fg",'<path d="M-30 452q64-16 120-2 58 14 116-4 60-18 122 0 62 18 124-4 60-20 118 2 40 14 80 6v112H-30Z" fill="#0c1013"/>'
     +'<path d="M-30 452q64-16 120-2 58 14 116-4 60-18 122 0 62 18 124-4 60-20 118 2 40 14 80 6" fill="none" stroke="#8e9a92" stroke-width="1.6" opacity=".3"/>'
     +'<path d="M30 458l-8-20M94 464l7-18M162 456l-9-22M238 452l8-18M308 458l-8-20M384 464l9-20M452 454l-8-18M530 450l8-16M602 458l-9-20" stroke="#0c1013" stroke-width="3" stroke-linecap="round" fill="none"/>'
     +'<path d="M0 508q340-12 680 0v54H0Z" fill="#080b0d" opacity=".72"/>')
   ,{tone:0.11,vig:0});})()},
];
