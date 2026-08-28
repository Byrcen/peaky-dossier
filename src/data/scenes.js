var SCENES=[
 {id:"prologue",season:0,no:"00",year:"1919",titleZh:"凭浴血黑帮之名",titleEn:"By order of the Peaky Blinders",
  taleZh:"战后的小希思,煤烟与马蹄。汤米从战壕归来,帽檐缝着剃刀,眼里是一整座城市的野心。",
  taleEn:"Post-war Small Heath — smoke and hooves. Tommy rides back from the trenches with razors in his cap and a whole city in his eyes.",
  cast:["tommy","polly"],threads:[],hotspots:[{kind:"advance",x:340,y:246,prop:"cap"},{kind:"intel",x:240,y:360}],
  art:(function(){eReset();
   var LW="M-30 96L318 243L318 308L-30 492Z",RW="M710 110L452 239L452 310L710 458Z",
       GR="M-30 492L318 308L452 310L710 458L710 562L-30 562Z";
   return svgScene(
    eDefs('<linearGradient id="p0s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25241c"/><stop offset="0.6" stop-color="#786b46"/><stop offset="1" stop-color="#efd39d"/></linearGradient>'
     +'<linearGradient id="p0r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcab7a"/><stop offset="0.26" stop-color="#4a4330"/><stop offset="1" stop-color="#13100a"/></linearGradient>'
     +ePats("p0a","#171004",0.55,1,4,"f")+ePats("p0b","#f0dcae",0.3,1,-60,"f")
     +eGlowDef("p0g","#ffdba0",0.68)+eSmokeF("p0m",7))
    /* 天:黎明逆光,街尽头一轮低日;烟囱群把烟压成贴天的一层 */
    +ly("sky",'<path d="M0 0h680v320H0Z" fill="url(#p0s)"/><path d="M0 0h680v320H0Z" fill="url(#p0af)" opacity=".5"/>'
     +'<ellipse cx="400" cy="252" rx="94" ry="78" fill="url(#p0g)"/>'
     +'<circle cx="400" cy="252" r="18" fill="#fbe8b6" opacity=".82"/>'
     +'<g filter="url(#p0m)" fill="#6d6349" opacity=".44"><ellipse cx="150" cy="52" rx="200" ry="32"/><ellipse cx="500" cy="40" rx="200" ry="26"/></g>')
    /* 中景:街面(远亮近暗)→ 两列排屋 → 门洞里的波莉 → 逆光的马与骑者 */
    +ly("mid",'<path d="'+GR+'" fill="url(#p0r)"/>'
     /* 石板缝全部指向灭点 (386,272) */
     +'<path d="M-40 562L322 310M144 562L354 310M300 562L382 309M470 562L406 309M700 556L444 311" stroke="#0d0a06" stroke-width="1.8" fill="none" opacity=".5"/>'
     +'<path d="M50 562L338 310M226 562L368 310M386 562L394 308M584 562L426 310" stroke="#cbb98c" stroke-width="1" fill="none" opacity=".2"/>'
     +'<path d="M-30 502Q340 452 710 502M-30 434Q340 394 710 434" stroke="#0d0a06" stroke-width="1.3" fill="none" opacity=".34"/>'
     /* 湿石板上那道日照反光,从日轮正下方铺到脚边 */
     +'<path d="M382 310L316 562L500 562L420 310Z" fill="#e2cd9a" opacity=".19"/>'
     /* 两列排屋:压到近黑,只有檐口吃到一条晨光 */
     +'<path d="'+LW+'" fill="#0b0906"/><path d="'+LW+'" fill="url(#p0bf)" opacity=".12"/>'
     +'<path d="'+RW+'" fill="#0a0805"/>'
     +'<path d="M-6 106h20v-32h-20ZM70 138h18v-28h-18ZM144 170h16v-25h-16ZM216 200h14v-21h-14ZM282 228h12v-17h-12ZM650 140h18v-28h-18ZM576 177h16v-24h-16ZM510 210h13v-19h-13ZM466 232h11v-15h-11Z" fill="#0a0805"/>'
     +eLine("M-30 96L318 243M710 110L452 239M14 74v33M88 110v29M668 112v29M592 153v25","#d8b878",1.5,0.46)
     +eLine("M-30 254L318 269M710 249L452 267","#c9a878",0.9,0.15)
     /* 窗:比墙再深一档的洞;只有一扇亮着 */
     +'<path d="M24 202L60 209L60 264L24 264ZM108 218L140 224L140 266L108 266ZM640 211L676 202L676 258L640 260ZM556 231L592 222L592 262L556 264Z" fill="#050403"/>'
     +'<path d="M176 231L204 237L204 268L176 267Z" fill="#3a2510"/>'
     /* 逆光把影子全部拖向观者 */
     +'<path d="M284 406Q258 480 232 562L460 562Q430 476 416 406Z" fill="#0c0906" opacity=".45"/>'
     /* 门洞与阶前的波莉(intel 锚) */
     +'<path d="M208 366L208 292L252 274L252 343Z" fill="#241a0e"/>'
     +eLine("M208 366V292L252 274","#a8874e",1.3,0.42)
     +eFig("woman-dress",238,372,1.12,{col:"#090705",hat:"cloche",pid:"p0bf",pid2:"",rim:"#c9a878",ro:0.44,rw:1.1,so:0.5})
     /* 马与骑者:缘线只留在朝日的那一侧 */
     +'<g filter="url(#p0m)"><ellipse cx="340" cy="410" rx="98" ry="10" fill="#0a0806" opacity=".6"/></g>'
     +eHorse(340,411,1.3,{col:"#080604",pid:"p0bf",rim:"#e6cb92",ro:0.55})
     +'<path d="M396 269L428 276L426 285L395 278Z" fill="#080604"/>'
     +eFig("ride",340,310,1.3,{col:"#080604",hat:"cap",pid:"p0bf",pid2:"p0bf",rim:"#e6cb92",ro:0.6,rw:1.4,so:0.7})
     /* 蹄下扬尘(逆光里是亮的):刚踏上煤烟街道的那一步 */
     +'<g filter="url(#p0m)"><ellipse cx="366" cy="408" rx="66" ry="13" fill="#d7c399" opacity=".38"/><ellipse cx="292" cy="412" rx="52" ry="9" fill="#d7c399" opacity=".26"/></g>'
     +eLine("M300 348Q332 341 368 352","#e6cb92",1.2,0.5)
     /* 帽檐缝着的剃刀(advance 锚):骑者头位上方那一点冷芒 */
     +eLine("M341 250L358 251","#fff3d2",1.6,0.9)
     +eProp("cap",340,246,{r:10,star:0.2,cr:1.6,co:0.7}))
    /* 前景:左侧煤气灯柱 + 湿石板反光条,把这条街夹出来 */
    +ly("fg",'<path d="M76 562L84 250L98 250L108 562ZM72 250L82 216L98 216L108 250ZM82 216L80 198H100L98 216ZM84 198L82 188H98L96 198Z" fill="#050403"/>'
     +eLine("M98 252L108 560M98 216L108 250M98 198V216","#d8b878",1.3,0.45)
     +'<path d="M710 562L710 470Q622 496 578 562Z" fill="#060403"/>'
     +'<path d="M0 524Q340 508 680 524L680 562L0 562Z" fill="#090705" opacity=".82"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s1-guns",season:1,no:"01",year:"1919",titleZh:"失窃的机枪",titleEn:"The stolen guns",
  taleZh:"一只本不该拿的板条箱。运往利比亚的刘易斯机枪落进帮派手里,惊动了丘吉尔。",
  taleEn:"One crate they were never meant to take. A consignment of Lewis guns bound for Libya falls into gang hands — and reaches Churchill's desk.",
  cast:["tommy","campbell"],threads:[],hotspots:[{kind:"advance",x:340,y:224,prop:"gun"},{kind:"intel",x:430,y:140}],
  art:(function(){eReset();
   var TOP="M256 190L448 184L474 246L230 252Z",HOLE="M274 203L432 198L452 240L252 246Z",
       FR="M230 252L474 246L478 420L226 428Z";
   return svgScene(
    eDefs(ePats("g1a","#060402",0.5,1,10,"f")+ePats("g1b","#ebd2a0",0.3,1,-58,"fm")
     +eGlowDef("g1g","#ffc86a",0.6)+eSmokeF("g1m",6))
    /* 背景:库房内不给纯黑 —— 抬到 #15110b 再压暗刻线,否则里面的东西全部同值消失 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#15110b"/><path d="M0 0h680v560H0Z" fill="url(#g1af)" opacity=".46"/>'
     +'<path d="M-30 396H710V562H-30Z" fill="#0e0b07"/>'
     /* 屋架大梁 + 斜撑 + 吊索滑轮 */
     +'<path d="M-30 52H710V78H-30ZM118 78L190 152L174 162L102 84ZM566 78L494 152L510 162L582 84ZM178 78h6v56h-6ZM168 134h28v25h-28ZM174 159h16v14h-16Z" fill="#070503"/>'
     +eLine("M160 80H540M196 134v25M190 173v11","#c9a878",1.1,0.2)
     /* 高处一格铁栅窗(intel 锚):全画唯一的冷色,四周有一圈斜的窗洞喇叭口 */
     +'<path d="M386 92h88v98h-88Z" fill="#221c12"/><path d="M402 108h56v66h-56Z" fill="#39474a"/>'
     +'<path d="M402 108h56v66h-56Z" fill="url(#g1af)" opacity=".45"/>'
     +'<path d="M420 108h3v66h-3ZM438 108h3v66h-3ZM402 128h56v3h-56ZM402 150h56v3h-56Z" fill="#100e0c"/>'
     +eLine("M386 92h88M402 108h56M402 108v66M386 92L402 108M474 92L458 108","#9aa79f",1.1,0.34)
     /* 远处门口:一个望风的男孩,几乎只剩剪影 */
     +'<path d="M150 258h48v112h-48Z" fill="#0a0806"/><path d="M156 264h36v106h-36Z" fill="#1d211d"/>'
     +eLine("M156 264h36M192 264v106","#6e756c",1,0.26)
     +eFig("stand",174,368,0.62,{col:"#080605",hat:"cap",pid:"",pid2:"",rim:"#8d938a",ro:0.3,rw:0.7}))
    /* 中景:箱后俯身的汤米 → 撬开的箱 → 箱里的枪 → 灯锥 */
    +ly("mid",eFig("sit",292,300,2,{col:"#070503",hat:"cap",pid:"g1bf",pid2:"g1bm",rim:"#e8c078",ro:0.62,rw:1.5,so:0.5})
     /* 举灯的那条手臂:从肩斜伸到箱口正上方 */
     +'<path d="M294 190L304 174Q322 164 338 158L356 148L362 160L342 168Q322 176 308 196Z" fill="#070503"/>'
     +eLine("M304 174Q324 163 356 149","#e8c078",1.4,0.55)
     /* 提灯:提梁 + 灯罩 + 火心 —— 全幅唯一光源 */
     +'<ellipse cx="364" cy="172" rx="84" ry="74" fill="url(#g1g)"/>'
     +'<path d="M354 144Q364 132 374 144L370 147Q364 139 358 147Z" fill="#070503"/>'
     +'<path d="M352 146h24v9h-24ZM356 155q-5 22 0 34h16q5-12 0-34ZM348 187h32v9h-32Z" fill="#0f0a05"/>'
     +'<path d="M360 158q-4 13 0 20h9q4-7 0-20Z" fill="#ffeab4"/>'
     +eLine("M376 147L378 155M374 156q5 20 0 32M354 155q-4 20 0 32","#f7cf84",1.2,0.7)
     /* 灯锥:从灯口斜下罩住箱口 */
     +'<path d="M358 188L214 320L512 306Z" fill="#ffc86a" opacity=".11"/>'
     /* 板条箱:箱沿(受光的一圈板厚)→ 箱内的洞 → 枪 → 前脸 */
     +'<path d="'+TOP+'" fill="#42311a"/><path d="'+TOP+'" fill="url(#g1af)" opacity=".35"/>'
     +'<path d="'+HOLE+'" fill="#090604"/>'
     /* 刘易斯机枪:散热筒成束,只有筒背吃到灯光(advance 锚) */
     +'<path d="M284 240L438 228L440 212L286 224ZM290 220L430 210L432 196L292 206ZM300 202L420 194L421 185L301 193Z" fill="#4e4128"/>'
     +'<path d="M284 240L438 228L439 220L285 232ZM290 220L430 210L431 204L291 214Z" fill="#221a0f"/>'
     +'<path d="M438 228q13-2 13 9t-13 9ZM430 210q11-2 11 7t-11 7Z" fill="#63512f"/>'
     +'<ellipse cx="368" cy="191" rx="21" ry="8" fill="#5c4c2f"/><ellipse cx="368" cy="189" rx="14" ry="5" fill="#2a2113"/>'
     +'<path d="M286 224L300 216L302 222L288 230Z" fill="#2a2113"/>'
     +eLine("M286 224L440 212M292 206L432 196M301 193L421 185M348 187q20-5 40 1M440 214q11 2 11 9","#f7e4ae",1.8,0.9)
     +eLine("M288 231L439 219M292 215L431 205","#8f7443",1.2,0.5)
     +'<path d="'+FR+'" fill="#1e1609"/><path d="'+FR+'" fill="url(#g1bf)" opacity=".12"/>'
     +'<path d="M228 326L476 320L478 420L226 428Z" fill="#080604" opacity=".3"/>'
     +eLine("M231 252L474 246","#f5d795",2.4,0.85)
     +'<path d="M228 308L476 302M227 362L477 358" stroke="#080604" stroke-width="2.6" fill="none" opacity=".85"/>'
     +'<path d="M248 250v178M456 246v178" stroke="#080604" stroke-width="3.4" fill="none" opacity=".75"/>'
     +eLine("M250 252v172M228 310L476 304M232 254v170","#d8b878",1.2,0.3)
     /* 撬开的箱盖:斜搭在箱口右角,钉尖朝外 */
     +'<path d="M400 196L462 190L566 250L500 264Z" fill="#33270f"/>'
     +'<path d="M400 196L462 190L566 250L500 264Z" fill="url(#g1af)" opacity=".4"/>'
     +'<path d="M462 190L566 250L556 254L455 196Z" fill="#0c0906"/>'
     +eLine("M401 196L463 191L566 249M424 195L528 256","#e6bc74",1.5,0.55)
     +'<path d="M476 198l9-7 2 4-8 6ZM512 220l10-6 2 4-9 5Z" fill="#c9a878"/>'
     /* 地上的撬棍:一头挑起,一点冷芒 */
     +'<path d="M196 470L292 440L296 448L200 478Z" fill="#0a0806"/>'
     +eLine("M197 470L292 441","#c9a878",1.3,0.4)
     /* 灯锥里的浮尘 */
     +'<g filter="url(#g1m)" fill="#e8cf9c" opacity=".2"><ellipse cx="350" cy="236" rx="118" ry="30"/><ellipse cx="374" cy="178" rx="60" ry="24"/></g>'
     +eProp("gun",340,224,{g:"g1g",r:15,star:0.26,cr:1.8}))
    /* 前景:左右两垛板条箱的棱线夹出暗框,右下一只印着钢印 */
    +ly("fg",'<path d="M-30 300L132 336L128 562L-30 562ZM-30 272L136 306L132 338L-30 304Z" fill="#040302"/>'
     +eLine("M-30 274L136 307M-30 304L132 337M128 342V556M-30 420L130 448","#a8874e",1.3,0.32)
     +'<path d="M548 292L710 254L710 562L542 562Z" fill="#040302"/>'
     +'<path d="M530 384L710 346L710 376L528 414Z" fill="#060504"/>'
     +eLine("M548 294L710 256M530 386L710 348M528 414L710 376M546 480L710 448","#a8874e",1.3,0.32)
     +'<path d="M574 428h44v10h-44ZM574 448h30v9h-30ZM628 420h26v9h-26ZM628 440h44v9h-44Z" fill="#463823"/>'
     +'<path d="M0 512Q340 496 680 512L680 562L0 562Z" fill="#060403" opacity=".84"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s1-campbell",season:1,no:"02",year:"1919",titleZh:"镇压者 Chester Campbell",titleEn:"Inspector Chester Campbell",
  taleZh:"丘吉尔从贝尔法斯特调来北爱督察坎贝尔,奉命追回失窃军火、清剿帮派——他错把大哥亚瑟当头目,一顿毒打。",
  taleEn:"Churchill brings the Ulster detective Campbell from Belfast to recover the guns and crush the gangs — he wrongly takes Arthur for the boss and beats him.",
  cast:["campbell","arthur","tommy"],threads:[],
  hotspots:[{kind:"advance",x:422,y:235,prop:"badge"},{kind:"intel",x:260,y:180}],
  art:(function(){eReset();
   return svgScene(
    eDefs(ePats("c1a","#080503",0.55,1,8,"f")+ePats("c1b","#e6cd9c",0.3,1,-60,"fm")
     +eGlowDef("c1g","#ffc264",0.6)+eSmokeF("c1m",8))
    /* 背景:砖砌后墙 + 一扇高处铁栅小窗(intel 锚)。墙不给纯黑,不然砖缝全丢 */
    +ly("sky",'<path d="M0 0h680v434H0Z" fill="#1a150e"/><path d="M0 0h680v434H0Z" fill="url(#c1af)" opacity=".54"/>'
     +'<path d="M-30 434H710V562H-30Z" fill="#100c08"/>'
     +'<path d="M-30 152H710M-30 178H710M-30 204H710M-30 230H710M-30 256H710M-30 282H710M-30 308H710M-30 334H710M-30 360H710M-30 386H710M-30 412H710" stroke="#0b0805" stroke-width="2" fill="none" opacity=".7"/>'
     +'<path d="M96 152v26M204 178v26M312 204v26M420 230v26M528 256v26M150 282v26M258 308v26M366 334v26M474 360v26M96 386v26M582 386v26" stroke="#0b0805" stroke-width="1.8" fill="none" opacity=".5"/>'
     +'<path d="M226 146h68v70h-68Z" fill="#0b0906"/><path d="M232 152h56v58h-56Z" fill="#33403f"/>'
     +'<path d="M232 152h56v58h-56Z" fill="url(#c1af)" opacity=".45"/>'
     +'<path d="M247 152h4v58h-4ZM266 152h4v58h-4ZM232 172h56v4h-56Z" fill="#0d0b09"/>'
     +eLine("M226 146h68M232 152h56M232 152v58","#8d968e",1.1,0.32)
     /* 拱外第二名警察:只投影,不入画 */
     +'<path d="M196 434L192 348Q186 306 206 294Q206 262 214 244Q222 228 234 228Q246 228 254 244Q262 262 262 294Q282 306 276 348L270 434Z" fill="#080604" opacity=".9"/>'
     +'<path d="M198 296h80v11h-80Z" fill="#080604" opacity=".9"/><circle cx="234" cy="222" r="7" fill="#080604" opacity=".9"/>')
    /* 中景:吊灯 → 硬光锥 → 椅上的亚瑟 → 举杖到顶点的坎贝尔 */
    +ly("mid",'<path d="M330 0h5v118h-5Z" fill="#0b0806"/>'
     +'<path d="M298 146L332 112L366 146Z" fill="#0d0a06"/>'
     +'<path d="M318 146q-5 20 1 30h26q6-10 1-30Z" fill="#241809"/>'
     +'<ellipse cx="332" cy="162" rx="98" ry="86" fill="url(#c1g)"/>'
     +'<path d="M326 152q-4 14 0 22h12q4-8 0-22Z" fill="#ffeab4"/>'
     +eLine("M299 147h66M320 148q-4 20 1 28","#f2c274",1.4,0.6)
     /* 硬光锥:灯罩下沿直落到地,边缘不化开 */
     +'<path d="M300 148L172 474L494 474L364 148Z" fill="#ffc264" opacity=".07"/>'
     +'<ellipse cx="334" cy="466" rx="150" ry="24" fill="#ffc264" opacity=".07"/>'
     /* 木椅:后背两根立柱 + 两道横档 + 座面 + 四条腿 */
     +'<path d="M254 268h10v90h-10ZM344 268h10v90h-10ZM254 272h100v11h-100ZM254 302h100v10h-100Z" fill="#120d08"/>'
     +'<path d="M246 350h120v14h-120ZM260 364h10v66h-10ZM344 364h10v66h-10ZM278 360h9v70h-9ZM326 360h9v70h-9Z" fill="#151009"/>'
     +eLine("M247 351h118M256 268v90M346 268v90","#c9a878",1.2,0.34)
     /* 亚瑟:瘫坐,头垂到胸前,身上一道捆绳 */
     +eFig("sit",296,430,2,{col:"#080605",hat:"cap",pid:"c1bf",pid2:"c1bm",rim:"#e8bc72",ro:0.52,rw:1.4,so:0.55})
     +eLine("M262 312Q300 306 344 312M262 326Q300 320 344 326","#b89a5e",1.5,0.55)
     /* 坎贝尔:面朝亚瑟,双臂把手杖举到顶点 —— 还没落下 */
     +eFig("stand",420,419,2.4,{col:"#070503",hat:"fedora",pid:"c1bf",pid2:"c1bm",rim:"#e8bc72",ro:0.5,rw:1.5,so:0.5,flip:true})
     +'<path d="M430 252L446 242Q464 198 468 156L452 152Q446 198 426 242Z" fill="#070503"/>'
     +'<path d="M448 144h24v16h-24Z" fill="#070503"/>'
     +'<path d="M464 172L392 88L400 80L472 164Z" fill="#070503"/>'
     +'<circle cx="396" cy="82" r="8" fill="#070503"/>'
     +eLine("M446 242Q464 198 468 156M466 170L397 86M394 205L446 203","#e8bc72",1.6,0.62)
     /* 灯罩四周的薄雾光晕 —— 全幕唯一 blur */
     +'<g filter="url(#c1m)" fill="#d8bc8a" opacity=".2"><ellipse cx="332" cy="180" rx="82" ry="38"/><ellipse cx="312" cy="300" rx="128" ry="34"/><ellipse cx="334" cy="464" rx="146" ry="22"/></g>'
     /* 大衣翻领上的警徽(advance 锚) */
     +'<path d="M416 228L428 231L426 242L414 239Z" fill="#c9a05a"/>'
     +eLine("M417 229L427 232","#ffeab4",1.4,0.9)
     +eProp("badge",422,235,{g:"c1g",r:12,star:0.24,cr:1.6}))
    /* 前景:砖砌门拱的内缘,把审讯室夹成一个洞 */
    +ly("fg",'<path d="M-30 -20H126V562H-30ZM564 -20H710V562H564ZM120 -20H570V280Q345 -252 120 280Z" fill="#050403"/>'
     +eLine("M122 280Q345 -252 568 280M126 282V556M564 282V556","#a8874e",1.5,0.36)
     +'<path d="M130 320H-30M130 366H-30M130 412H-30M560 320H710M560 366H710M560 412H710" stroke="#0a0806" stroke-width="2" fill="none" opacity=".8"/>'
     +'<path d="M0 508Q340 492 680 508L680 562L0 562Z" fill="#060403" opacity=".85"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s1-grace",season:1,no:"03",year:"1919",titleZh:"卧底歌女 Grace",titleEn:"Grace, the undercover singer",
  taleZh:"Grace Burgess 进驻加里森酒馆当歌女,歌声迷人,却是坎贝尔安插的眼线。",
  taleEn:"Grace Burgess arrives to sing at the Garrison — a beautiful voice, and Campbell's planted informant.",
  cast:["grace","tommy","campbell"],threads:[],
  hotspots:[{kind:"advance",x:435,y:224,prop:"glass"},{kind:"intel",x:280,y:140}],
  art:(function(){eReset();
   var C={col:"#080605",hat:"cap",pid:"",pid2:"",rim:"",so:0};
   return svgScene(
    eDefs(ePats("r1a","#0d0803",0.5,1,6,"f")+ePats("r1b","#f2ddb0",0.3,1,-58,"fm")
     +eGlowDef("r1g","#ffd88e",0.62)+eSmokeF("r1m",7))
    /* 背景:酒馆后墙 + 格窗(intel 锚)+ 顶梁 + 后墙酒架 + 护墙板 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1e1810"/><path d="M0 0h680v560H0Z" fill="url(#r1af)" opacity=".54"/>'
     +'<path d="M-30 0H710V44H-30ZM-30 296H710V306H-30Z" fill="#0d0906"/>'
     +'<path d="M-30 306H710V430H-30Z" fill="#171208"/>'
     +'<path d="M240 100h80v82h-80Z" fill="#0c0a07"/><path d="M246 106h68v70h-68Z" fill="#5e5c44"/>'
     +'<path d="M246 106h68v70h-68Z" fill="url(#r1af)" opacity=".5"/>'
     +'<path d="M268 106h4v70h-4ZM290 106h4v70h-4ZM246 128h68v4h-68ZM246 152h68v4h-68Z" fill="#100d0a"/>'
     +eLine("M240 100h80M246 106h68M246 106v70M-30 297H710","#c9b284",1.2,0.4)
     +'<path d="M56 214H206V222H56ZM72 178h12v36h-12ZM100 170h11v44h-11ZM130 180h12v34h-12ZM482 208H628V216H482ZM504 172h12v36h-12ZM536 168h12v40h-12Z" fill="#120e09"/>'
     +eLine("M58 215h146M484 209h142","#a89058",1.1,0.28)
     /* 顶上那层烟 —— 全幕唯一 blur */
     +'<g filter="url(#r1m)" fill="#b8a888" opacity=".2"><ellipse cx="250" cy="84" rx="230" ry="24"/><ellipse cx="520" cy="110" rx="190" ry="20"/></g>')
    /* 中景:吊灯双球 → 光斑里的 Grace → 背对我们的一圈鸭舌帽 → 右端举杯不动的汤米 */
    +ly("mid",'<path d="M362 40h5v62h-5ZM334 102h60v7h-60Z" fill="#0c0906"/>'
     +'<ellipse cx="352" cy="190" rx="176" ry="156" fill="url(#r1g)"/>'
     +'<circle cx="338" cy="118" r="11" fill="#ffeec0"/><circle cx="388" cy="118" r="11" fill="#ffeec0"/>'
     +'<path d="M330 109h16v6h-16ZM380 109h16v6h-16Z" fill="#0c0906"/>'
     +'<ellipse cx="342" cy="360" rx="132" ry="26" fill="#ffd88e" opacity=".15"/>'
     /* Grace:全幅唯一的浅色块。头发压暗,脸才读得出来 */
     +eFig("woman-dress",342,360,1.9,{col:"#ddd0b0",hat:"bob",pid:"r1af",pid2:"",rim:"#fff6dc",ro:0.55,rw:1.4,so:0.22})
     +'<path d="M330 198q0-16 12-16t12 16q-3-8-12-8t-12 8Z" fill="#3d3426"/>'
     +eLine("M332 210q10 5 20 0","#8a7a5c",1.3,0.5)
     /* 满堂骤静:所有背影都转向她 */
     +eFig("turn-back",194,404,1.82,C)+eFig("turn-back",262,392,1.66,C)
     +'<path d="M394 286q0-22 18-22t18 22v8h-36ZM394 288q18-9 36 0v6q-18-8-36 0ZM380 306q8-12 32-12t32 12l4 46h-72ZM556 324q0-15 14-15t14 15v16h-28ZM556 326q14-7 28 0v5q-14-6-28 0Z" fill="#080605"/>'
     +eLine("M178 246q16-9 32 0M248 240q14-8 28 0M396 289q16-8 34 0M558 326q13-6 26 0","#c9b284",1.4,0.42)
     /* 汤米:唯一没转过去的那顶帽;举到眼前的杯子停在半空 */
     +eFig("stand",470,400,1.95,{col:"#070503",hat:"cap",pid:"r1bf",pid2:"r1bm",rim:"#e8cf9c",ro:0.46,rw:1.4,so:0.5})
     +'<path d="M462 268L448 252Q440 244 432 246L430 258Q438 258 444 266L452 278Z" fill="#070503"/>'
     +eLine("M448 252Q440 244 432 246","#e8cf9c",1.3,0.5))
    /* 前景:吧台台面横贯下缘 + 台上瓶影;汤米手中的威士忌是 advance 锚 */
    +ly("fg",'<path d="M-30 352L710 318L710 376L-30 424Z" fill="#241a10"/><path d="M-30 352L710 318L710 376L-30 424Z" fill="url(#r1af)" opacity=".4"/>'
     +'<path d="M-30 424L710 376L710 562L-30 562Z" fill="#070504"/>'
     +eLine("M-30 353L710 319","#f5d795",2.6,0.85)
     /* 台上的瓶与杯 */
     +'<path d="M108 272h14v18q11 8 11 26v60h-36v-60q0-18 11-26ZM576 320h24l-3 32h-18Z" fill="#0a0806"/>'
     +eLine("M109 272h12M122 290q11 8 11 26v58M577 321h22","#c9a878",1.2,0.42)
     /* 一杯威士忌(advance 锚):停在半空的那一杯 */
     +'<path d="M416 226h38l-4 44q-15 8-30 0Z" fill="#1a1208"/>'
     +'<path d="M420 242h30l-3 26q-12 6-24 0Z" fill="#8a5f22"/>'
     +'<path d="M420 242h30l-1 6q-14 5-28 0Z" fill="#e8b158"/>'
     +eLine("M417 227L423 268M453 227L447 268M417 227h36","#f7e6b4",1.7,0.9)
     +eProp("glass",435,224,{g:"r1g",r:13,star:0.22,cr:1.7})
     +'<path d="M0 520Q340 504 680 520L680 562L0 562Z" fill="#050403" opacity=".8"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s1-freddie",season:1,no:"04",year:"1919",titleZh:"Freddie 与 Ada",titleEn:"Freddie and Ada",
  taleZh:"共产党人 Freddie Thorne 与汤米的妹妹艾达暗结连理,艾达有了身孕;汤米与坎贝尔同时在追捕 Freddie。",
  taleEn:"Communist agitator Freddie Thorne secretly weds Tommy's sister Ada, now pregnant — hunted by both Tommy and Campbell.",
  cast:["freddie","ada"],threads:[],
  hotspots:[{kind:"advance",x:240,y:150,prop:"flag"},{kind:"intel",x:430,y:170}],
  art:(function(){eReset();
   var FLAG="M194 88L304 100L298 178Q286 232 264 246Q246 232 238 202L222 240L206 186Z";
   return svgScene(
    eDefs(ePats("f1a","#0d0804",0.55,1,8,"f")+ePats("f1b","#f2dcae",0.3,1,-58,"fm")
     +eGlowDef("f1g","#ffb95e",0.62))
    /* 背景:窄室后墙 + 临街小窗(intel 锚)。窗外是冷灰,不作第二光源 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1a140e"/><path d="M0 0h680v560H0Z" fill="url(#f1af)" opacity=".56"/>'
     +'<path d="M-30 254H710V262H-30ZM-30 262H710V470H-30Z" fill="#150f0a"/>'
     +'<path d="M384 120h92v100h-92Z" fill="#0c0906"/><path d="M392 128h76v84h-76Z" fill="#39434a"/>'
     +'<path d="M392 128h76v84h-76Z" fill="url(#f1af)" opacity=".45"/>'
     /* 窗外:一盏街灯、一顶掠过的警盔 */
     +'<path d="M446 128h5v46h-5ZM440 168h17v12h-17Z" fill="#141a1e"/>'
     +'<circle cx="448" cy="174" r="9" fill="#9aa39a" opacity=".5"/>'
     +eFig("stand",412,206,0.56,{col:"#151a1c",hat:"police",pid:"",pid2:"",rim:"",so:0})
     +'<path d="M426 128h4v84h-4ZM392 166h76v4h-76Z" fill="#0d0b09"/>'
     +eLine("M384 120h92M392 128h76M392 128v84","#8d968e",1.2,0.34))
    /* 中景:墙上搭垂的红旗(advance 锚)→ 相对执手的两人 → 桌上唯一一支烛 */
    +ly("mid",'<path d="'+FLAG+'" fill="#4a201a"/><path d="'+FLAG+'" fill="url(#f1af)" opacity=".42"/>'
     +'<path d="M228 108L236 240M258 112L262 246M282 116L288 200" stroke="#26100d" stroke-width="3" fill="none" opacity=".7"/>'
     +eLine("M195 89L304 101M207 188L222 240M240 204L264 246","#a86048",1.4,0.4)
     +'<circle cx="200" cy="90" r="4" fill="#a89058"/>'
     +'<ellipse cx="344" cy="376" rx="212" ry="176" fill="url(#f1g)"/>'
     /* Freddie:免帽,执手微躬 */
     +eFig("stand",288,442,2.15,{col:"#0a0806",hat:"hair",pid:"f1bf",pid2:"f1bm",rim:"#f0b866",ro:0.6,rw:1.5,so:0.5})
     /* Ada:侧身,腹前那道弧被烛光从下面勾出来 */
     +eFig("woman-dress",400,442,2.1,{col:"#0a0806",hat:"cloche",pid:"f1bf",pid2:"f1bm",rim:"#f0b866",ro:0.6,rw:1.5,so:0.5,flip:true})
     +'<path d="M382 340Q362 364 370 400L386 402Q376 368 390 344Z" fill="#0a0806"/>'
     +eLine("M382 342Q364 366 371 400","#e0a860",1.7,0.62)
     /* 相执的两只手:烛火正上方,全幕最亮的一块 */
     +'<path d="M310 312L322 306L350 332L338 344ZM386 312L374 306L346 332L358 344Z" fill="#160f09"/>'
     +'<path d="M332 328q16-9 32 0l4 15q-20 11-40 0Z" fill="#6b4a20"/>'
     +eLine("M333 329q16-8 31 0M322 307L348 331M374 307L350 331","#ffe6ae",1.8,0.85))
    /* 前景:登记桌 + 一支烛(唯一光源)+ 右侧门框与虚掩的门板 */
    +ly("fg",'<path d="M262 426H438V440H262ZM272 440H428V504H272Z" fill="#100b07"/>'
     +eLine("M263 427h174","#f5c982",2.4,0.85)
     +'<path d="M338 412h20v16h-20ZM343 376h10v36h-10Z" fill="#2a1d0f"/>'
     +'<path d="M344 362q-6 12 0 20h8q6-8 0-20Z" fill="#ffeab4"/>'
     +eLine("M339 413h18M348 376v34","#f7d69a",1.4,0.72)
     +'<path d="M544 -20H710V562H544ZM504 -20L552 22V520L504 562Z" fill="#050403"/>'
     +eLine("M506 22L552 24M552 24V518M506 560L552 518","#a8874e",1.5,0.4)
     +'<path d="M-30 -20H62V562H-30Z" fill="#050403"/>'
     +eLine("M62 -18V556","#a8874e",1.3,0.3)
     +'<path d="M0 512Q340 496 680 512L680 562L0 562Z" fill="#060403" opacity=".82"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s1-kimber",season:1,no:"05",year:"1919",titleZh:"对决 Billy Kimber",titleEn:"Taking on Billy Kimber",
  taleZh:"汤米谋夺赛马场的博彩盘口,与赛道大佬 Billy Kimber 从结盟走向翻脸。",
  taleEn:"Tommy moves on the racecourse betting rackets, turning from ally to rival of course boss Billy Kimber.",
  cast:["tommy","kimber"],threads:[],
  hotspots:[{kind:"advance",x:340,y:168,prop:"horseshoe"},{kind:"intel",x:250,y:120}],
  art:(function(){eReset();
   var S={col:"#14120c",hat:"cap",pid:"",pid2:"",rim:"",so:0};
   return svgScene(
    eDefs('<linearGradient id="k1s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#33362c"/><stop offset="0.46" stop-color="#6e6a51"/><stop offset="0.7" stop-color="#b0a37c"/><stop offset="1" stop-color="#585440"/></linearGradient>'
     +ePats("k1a","#22200f",0.5,1,6,"fm")+ePats("k1b","#f2e5bc",0.3,1,-58,"f")
     +eSmokeF("k1m",9))
    /* 天:午后低斜日从画右横扫;看台层叠剪影 + 旗绳(intel 锚) */
    +ly("sky",'<path d="M0 0h680v240H0Z" fill="url(#k1s)"/><path d="M0 0h680v240H0Z" fill="url(#k1af)" opacity=".3"/>'
     /* 天顶压一层烟霾(借 k1m 揉软边):亮的只留在日轮那一段,画幅上缘不许发白 */
     +'<g filter="url(#k1m)"><path d="M-30 -40H710V92Q340 124-30 92Z" fill="#211e16" opacity=".66"/></g>'
     +'<path d="M-30 104L58 96L62 118L148 110L152 134L244 126L248 152L306 148L306 240L-30 240Z" fill="#221f14"/>'
     +'<path d="M-30 104L58 96L62 118L148 110L152 134L244 126L248 152L306 148L306 240L-30 240Z" fill="url(#k1bf)" opacity=".1"/>'
     +'<path d="M-30 86L60 78L64 96L-30 104Z" fill="#151309"/>'
     +eLine("M-30 87L60 79M-30 105L58 97L62 119L148 111L152 135L244 127L248 153L306 149","#e0d09c",1.6,0.5)
     /* 旗绳与小三角旗 */
     +'<path d="M118 62L250 118L398 70" stroke="#2a2718" stroke-width="1.6" fill="none"/>'
     +'<path d="M158 82l14 2-11 12ZM202 100l14 2-11 12ZM290 100l13-3-6 15ZM334 88l13-3-6 15Z" fill="#2a2718"/>'
     +'<circle cx="250" cy="119" r="4" fill="#3a3520"/>'
     /* 远处赛道弯线 + 两三点奔马 + 一层扬尘 */
     +'<path d="M306 226Q470 214 710 222L710 236L306 240Z" fill="#69674a"/>'
     +'<path d="M418 224l7-4 4 4-3 4-7 1ZM450 221l7-4 4 4-3 4-7 1ZM484 223l7-4 4 4-3 4-7 1Z" fill="#231f12"/>'
     +'<g filter="url(#k1m)" fill="#ada47f" opacity=".28"><ellipse cx="500" cy="228" rx="200" ry="14"/><ellipse cx="230" cy="244" rx="180" ry="12"/></g>')
    /* 中景:草皮 → 盘口摊位 + 赔率黑板 → 隔板对峙的两人 */
    +ly("mid",'<path d="M-30 236H710V562H-30Z" fill="#2c3120"/><path d="M-30 236H710V562H-30Z" fill="url(#k1af)" opacity=".5"/>'
     +'<path d="M-30 236H710V246H-30Z" fill="#877f5d" opacity=".5"/>'
     /* 围观的四顶帽子:远景只要轮廓,不必上骨架 */
     +'<path d="M83 296v-20h7v20ZM95 296v-20h7v20ZM81 278v-28q-1-11 11-12 12 1 11 12v28ZM86 236q0-8 6-8t6 8v4h-12ZM84 239q8-4 16 0v3q-8-3-16 0ZM121 292v-18h6v18ZM132 292v-18h6v18ZM119 276v-26q-1-10 10-11 11 1 10 11v26ZM124 236q0-7 5-7t5 7v4h-10ZM122 239q7-3 14 0v3q-7-3-14 0ZM551 300v-20h7v20ZM563 300v-20h7v20ZM549 282v-30q-1-11 11-12 12 1 11 12v30ZM554 238q0-8 6-8t6 8v4h-12ZM546 242q14-6 28 0v4q-14-5-28 0ZM597 296v-18h6v18ZM608 296v-18h6v18ZM595 280v-28q-1-10 11-11 12 1 11 11v28ZM600 240q0-7 5-7t5 7v4h-10ZM598 243q7-3 14 0v3q-7-3-14 0Z" fill="#14120c"/>'
     +eLine("M85 239q8-4 16 0M123 239q7-3 14 0M547 242q13-5 26 0M599 243q7-3 14 0","#c9c0a0",1.3,0.45)
     /* 盘口摊位:立柱 + 挂在柱上的马蹄铁(advance 锚) + 赔率黑板 */
     +'<path d="M337 150h12v284h-12Z" fill="#1a160d"/>'
     +eLine("M347 152v280","#e8d8a4",1.5,0.55)
     +'<path d="M330 158v10a13 13 0 0 0 26 0v-10" fill="none" stroke="#c9a878" stroke-width="7" stroke-linecap="round"/>'
     +'<path d="M332 164h3M351 164h3M336 180h3M348 180h3" stroke="#2a2214" stroke-width="2" fill="none"/>' 
     +eProp("horseshoe",340,168,{r:15,star:0.22,cr:1.7,co:0.8})
     +'<path d="M296 316L392 310L394 402L298 408Z" fill="#12110a"/>'
     +'<path d="M302 322L386 317L388 396L304 401Z" fill="#222014"/>'
     +'<path d="M310 338h30M348 336h26M310 356h22M340 354h34M310 374h40" stroke="#ded0a0" stroke-width="2.4" fill="none" opacity=".8"/>'
     +eLine("M297 316L392 311M392 311L394 402","#e0cf98",1.5,0.6)
     /* 长影一律拖向画左 */
     +'<g fill="#1b1e12" opacity=".55"><path d="M262 432L120 468L164 480L292 446ZM414 432L268 470L312 482L440 446Z"/></g>'
     /* 汤米:手插大衣袋,纹丝不动 */
     +eFig("stand",268,432,2.2,{col:"#0d0b07",hat:"cap",pid:"k1bf",pid2:"k1bm",rim:"#f6e8c0",ro:0.62,rw:1.6,so:0.45})
     /* Kimber:前倾伸臂,一指戳到汤米胸前(stand-gun-raised 骨架反向借位:枪管即那根手指) */
     +eFig("stand-gun-raised",414,432,2.25,{col:"#0d0b07",hat:"fedora",pid:"k1bf",pid2:"k1bm",rim:"",so:0.45,flip:true})
     +eLine("M448 274Q456 320 446 372M440 372Q444 420 438 432","#f2e5bc",1.7,0.6)
     +eLine("M404 252Q380 256 356 264L337 272M335 272H300","#f7ecc8",2.2,0.85))
    /* 前景:围栏横杆压成剪影(只在上棱留一条日照缘光)+ 一束踩烂的马票 */
    +ly("fg",'<path d="M-30 470L710 410V428L-30 488Z" fill="#0e0c07"/>'
     +'<path d="M-30 524L710 458V474L-30 540Z" fill="#0b0906"/>'
     +'<path d="M100 478h15v90h-15ZM452 448h15v90h-15Z" fill="#0c0a06"/>'
     +eLine("M-30 470L710 410M-30 524L710 458","#d8caa0",1.6,0.62)
     +eLine("M115 480v88M467 450v86","#9c8452",1.2,0.3)
     +'<path d="M182 528l26-8 5 12-26 8ZM234 542l24-9 5 12-25 8ZM290 524l26-8 4 12-25 8ZM520 502l24-8 5 12-25 8Z" fill="#a89f7c" opacity=".55"/>'
     /* 两角与画右压黑,把摊牌的两个人夹在中央 */
     +'<path d="M-30 562V496Q46 480 118 500L158 562Z" fill="#080704"/>'
     +'<path d="M710 562V452Q622 480 574 562Z" fill="#080704"/>'
     +'<path d="M596 196h18v366h-18ZM656 172h20v390h-20Z" fill="#080704"/>'
     +eLine("M596 198v358M656 174v382","#8a7346",1.1,0.26)
     +'<path d="M0 536Q340 520 680 536L680 562L0 562Z" fill="#0a0b06" opacity=".88"/>')
   ,{tone:0.1,vig:0});})()},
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
  cast:["tommy","alfie"],threads:[],
  hotspots:[{kind:"advance",x:230,y:235,prop:"bottle"},{kind:"intel",x:430,y:150}],
  art:(function(){eReset();
   var FGB="M-130 300a200 62 0 0 1 400 0L278 562L-130 562Z",
       CONE="M398 178L466 178L300 562L-30 562L-30 246Z",
       /* 两条小臂:形小,用 eShade 直接铺排线;eMass 的 clipPath + 整幅 rect 对这种小件不划算 */
       FA1="M286 322q34-28 62-32l2 17q-26 5-50 30Z",
       FA2="M442 326q-34-28-62-32l-2 17q26 5 50 30Z";
   return svgScene(
    eDefs(ePats("a2a","#0c0805",0.5,1,8,"f")+ePats("a2b","#efe0b8",0.3,1,-58,"fm")
     +eGlowDef("a2g","#f6e6b4",0.52)+eSmokeF("a2m",9))
    /* 背景:地窖券拱 + 拱下高处那格采光栅(intel 锚,全幕唯一光源) */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#332719"/><path d="M0 0h680v560H0Z" fill="url(#a2af)" opacity=".4"/>'
     +'<path d="M-30 -20H710V214Q340 26-30 214ZM40 232Q352 108 664 232L664 218Q352 92 40 218Z" fill="#100c08"/>'
     +eLine("M-30 214Q340 26 710 214M40 219Q352 93 664 219","#a08a54",1.3,0.28)
     /* 采光栅:开在券拱右腰上,两道 splay 把光引进来 */
     +'<path d="M394 122h76v60h-76Z" fill="#080604"/><path d="M400 128h64v48h-64Z" fill="#ded7ad"/>'
     +'<path d="M418 128h4v48h-4ZM440 128h4v48h-4ZM400 148h64v4h-64Z" fill="#2a2820"/>'
     +eLine("M394 122h76M400 128h64M398 182L354 226M466 182L486 232","#f4eecc",1.6,0.66))
    /* 中景:地面透视 → 右列酒桶纵深 + 面粉袋 → 柔边光片 → 立桶作桌 → 隔桶相握 */
    +ly("mid",'<path d="M-30 352H710V562H-30Z" fill="#282015"/>'
     +'<path d="M-30 562L356 356M130 562L364 356M300 562L369 356M470 562L376 356M700 562L386 356" stroke="#3a2c1a" stroke-width="1.8" fill="none" opacity=".8"/>'
     /* 右列酒桶三只 + 顶上的面粉袋堆 */
     +'<path d="M596 356q-8 82 0 164 54 18 108 0 8-82 0-164ZM507 372q-6 52 0 104 39 13 78 0 6-52 0-104ZM442 384q-4 34 0 68 28 9 56 0 4-34 0-68Z" fill="#211708"/>'
     +'<ellipse cx="650" cy="356" rx="54" ry="15" fill="#332818"/>'
     +'<ellipse cx="546" cy="372" rx="39" ry="11" fill="#2e2416"/>'
     +'<path d="M516 372q-12-42 26-46 38 4 26 46ZM606 356q-11-38 24-42 35 4 24 42Z" fill="#231a0d"/>'
     +eLine("M520 344q22-14 44 0M610 330q20-13 40 0","#a89058",1.2,0.3)
     +eLine("M596 356q54 20 108 0M507 372q39 15 78 0M442 384q28 11 56 0M598 466q52 17 104 0M509 448q37 12 74 0","#b8985e",1.3,0.36)
     +eLine("M704 358q8 82 0 162M585 374q6 52 0 102","#dcc68e",1.7,0.5)
     /* 唯一 blur:采光栅斜劈下来的柔边光片 */
     +'<g filter="url(#a2m)"><path d="'+CONE+'" fill="#e8dcb0" opacity=".2"/></g>'
     /* 作桌的那只立桶:桶面被光切亮 */
     +'<path d="M334 344q-8 78 0 156 42 16 88 0 8-78 0-156Z" fill="#271d0e"/>'
     +'<ellipse cx="378" cy="344" rx="44" ry="13" fill="#3b3020"/>'
     +'<path d="M336 341q42-12 84 0-8 7-42 7t-42-7Z" fill="#dcc48c" opacity=".62"/>'
     /* 桶面整圈勾出缘光 + 三条桶板缝 —— 别再是一座黑山 */
     +'<ellipse cx="378" cy="344" rx="44" ry="13" fill="none" stroke="#e6d49c" stroke-width="1.5" opacity=".46"/>'
     +eLine("M352 350q-4 74 0 150M378 352v150M404 350q4 74 0 150","#8c7040",1.1,0.34)
     +eLine("M335 402q43 16 86 0M335 452q43 15 86 0","#b89a62",1.4,0.4)
     +eLine("M422 344q8 78 0 156","#e6d49c",1.8,0.55)
     /* Alfie:体宽、圆帽、头微仰,伸臂来握;脸留在光带之外 */
     +'<g transform="translate(296,486) scale(1.1,1) translate(-296,-486)">'
     +eFig("stand",296,486,2.42,{col:"#080605",hat:"fedora",pid:"a2bf",pid2:"a2bm",rim:"#dfcf98",ro:0.4,rw:1.5,so:0.4})+'</g>'
     /* 汤米:身体不前倾,只伸出一只手 */
     +eFig("stand",428,486,2.3,{col:"#080605",hat:"cap",pid:"a2bf",pid2:"a2bm",rim:"#dfcf98",ro:0.46,rw:1.5,so:0.4,flip:true})
     /* 各自另一只手都藏在身后暗影里,伸出的两只在桶上方相握 */
     +'<path d="'+FA1+'" fill="#3a2f1d"/>'+eShade(FA1,"a2bf",0.3)
     +'<path d="'+FA2+'" fill="#3a2f1d"/>'+eShade(FA2,"a2bf",0.3)
     +'<path d="M348 288q16-10 32 0l2 16q-18 10-36 0Z" fill="#9a7c46"/>'
     +eLine("M350 289q14-8 29 0","#f9efc8",2.1,0.88)
     /* 两条小臂的缘光在腕口断开,中间留黑缝 —— 不然两只手臂糊成一道白弧 */
     +eLine("M288 320q30-23 52-27M440 324q-30-23-52-27","#f9efc8",2.1,0.88)
     +eLine("M345 284q-3 13 0 24M383 284q3 13 0 24","#050403",3,0.92)
     +eLine("M353 290q4-5 9 0M366 288q4-5 9 0M350 297q15 6 31 0","#e8d49c",1.3,0.5)
     +eLine("M300 337q26-26 50-30M428 341q-26-26-49-30","#0f0b07",2.2,0.9))
    /* 前景:悬吊杆秤 + 特大朗姆酒桶,把巷道夹成暗框;桶顶那瓶朗姆是 advance 锚 */
    +ly("fg",'<path d="M104 -20h7v96h-7ZM38 76L200 84L198 98L36 90Z" fill="#050403"/>'
     +'<path d="M176 98h7v26h-7ZM164 124h30v13h-30ZM50 90h15v24H50Z" fill="#050403"/>'
     +eLine("M39 77L200 85M180 100v24","#a8874e",1.3,0.32)
     +'<ellipse cx="70" cy="300" rx="200" ry="62" fill="#1d1610"/>'
     +'<ellipse cx="70" cy="300" rx="200" ry="62" fill="url(#a2bf)" opacity=".14"/>'
     +'<ellipse cx="130" cy="286" rx="13" ry="5" fill="#090705"/>'
     +'<path d="'+FGB+'" fill="#070504"/><path d="'+FGB+'" fill="url(#a2bf)" opacity=".06"/>'
     +'<path d="M-130 420a200 62 0 0 1 400 0M-130 496a200 62 0 0 1 400 0" stroke="#030201" stroke-width="9" fill="none" opacity=".75"/>'
     +eLine("M-130 300a200 62 0 0 1 400 0","#e2cf98",2.4,0.6)
     +eLine("M-130 300a200 62 0 0 0 400 0","#a8874e",1.3,0.3)
     /* 一瓶朗姆,立在大桶顶被光片切亮;影子甩向背光的左下 */
     +'<path d="M207 270q-40 8-62 24l58 8Z" fill="#0a0806" opacity=".55"/>'
     +'<path d="M222 208h16v16q13 10 13 28v20h-44v-20q0-18 13-28Z" fill="#26190a"/>'
     +'<path d="M207 246h44v26h-44Z" fill="#7f4f19"/>'
     +'<path d="M207 246h44v6h-44Z" fill="#e0ab56"/>'
     +eLine("M223 209h14M238 225q13 10 13 27v20M208 247h42","#f6e4ac",1.8,0.85)
     +eProp("bottle",230,235,{g:"a2g",r:14,star:0.22,cr:1.7,co:0.85})
     +'<path d="M710 562L710 400Q628 452 592 562Z" fill="#060403"/>'
     +'<path d="M290 534Q500 516 700 530L700 562L290 562Z" fill="#060403" opacity=".72"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s2-sabini",season:2,no:"09",year:"1921",titleZh:"教父 Darby Sabini",titleEn:"Darby Sabini",
  taleZh:"汤米与控制伦敦赛道的意大利人 Darby Sabini 开战;拳台上,战争创伤的亚瑟失手打死少年 Ross。",
  taleEn:"Tommy goes to war with Darby Sabini for London's tracks; in the ring, war-broken Arthur beats the young fighter Ross to death.",
  cast:["sabini","arthur","tommy"],threads:[],
  hotspots:[{kind:"advance",x:422,y:157,prop:"glove"},{kind:"intel",x:250,y:120}],
  art:(function(){eReset();
   var ZIG="M-30 106L40 142L110 106L180 142L250 106L320 142L390 106L460 142L530 106L600 142L670 106";
   return svgScene(
    eDefs(ePats("b2a","#0c0805",0.5,1,10,"f")+ePats("b2b","#f0e2ba",0.3,1,-58,"fm")
     +eGlowDef("b2g","#ffe3a6",0.6)+eSmokeF("b2m",10))
    /* 天:拳馆顶棚桁架(intel 锚)+ 唯一吊灯 + 贴顶的烟层 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#191410"/><path d="M0 0h680v560H0Z" fill="url(#b2af)" opacity=".55"/>'
     +'<path d="M-30 -20H710V98H-30ZM-30 140H710V150H-30Z" fill="#090705"/>'
     +'<path d="'+ZIG+'" stroke="#0c0906" stroke-width="9" fill="none"/>'
     +eLine(ZIG,"#a08a54",1.1,0.28)+eLine("M-30 99H710M-30 142H710","#b89a5e",1.3,0.32)
     +'<g filter="url(#b2m)" fill="#8d8268" opacity=".22"><ellipse cx="250" cy="192" rx="280" ry="28"/></g>'
     /* 吊灯:锥形罩 + 灯下光晕 */
     +'<path d="M367 150h6v24h-6Z" fill="#0a0806"/>'
     +'<ellipse cx="370" cy="242" rx="176" ry="142" fill="url(#b2g)"/>'
     +'<path d="M342 174h56l-16 22h-24Z" fill="#0d0a07"/>'
     +'<ellipse cx="370" cy="197" rx="12" ry="5" fill="#fff2cd"/>'
     +eLine("M343 175h54M382 196h-24","#ffeec4",1.7,0.85))
    /* 中景:光锥 → 台面 → 角柱毛巾水桶 → 僵住的亚瑟 → 倒在他脚边的 Ross → 台下的 Sabini */
    +ly("mid",'<path d="M348 198L392 198L560 452L150 452Z" fill="#f0dfa8" opacity=".1"/>'
     +'<path d="M14 452H666L560 360H120Z" fill="#4a4230"/>'
     +'<path d="M14 452H666L560 360H120Z" fill="url(#b2af)" opacity=".5"/>'
     +'<ellipse cx="356" cy="416" rx="200" ry="40" fill="#e0cf98" opacity=".3"/>'
     +'<path d="M-30 452H710V504H-30Z" fill="#15100b"/>'
     +eLine("M14 453H666M120 361H560","#d8c48c",1.9,0.6)
     /* 两根角柱 + 台角的毛巾与水桶 */
     +'<path d="M92 168h22v292H92ZM424 150h24v310h-24Z" fill="#0c0906"/>'
     +eLine("M114 170v288M448 152v306","#c9a878",1.5,0.4)
     +'<path d="M96 300q20-9 40 0l-7 46q-13 5-26 0Z" fill="#332e21"/>'
     +'<path d="M62 404h34l-6 40H68Z" fill="#141009"/>'
     /* 亚瑟:双拳半举半垂,僵在原地(stand 骨架 + 手绘僵臂拳套) */
     +eFig("stand",286,392,2.2,{col:"#090705",hat:"cap",pid:"b2bf",pid2:"b2bm",rim:"#f2e2ae",ro:0.5,rw:1.6,so:0.5})
     +eMass("M264 306q-18-26-16-48l20 0q-2 18 12 38Z",[["#292116"],["url(#b2bf)",0.28]])
     +eMass("M306 308q10-26 22-40l16 12q-10 12-16 32Z",[["#292116"],["url(#b2bf)",0.28]])
     +'<circle cx="248" cy="250" r="15" fill="#110d09"/><circle cx="334" cy="262" r="15" fill="#110d09"/>'
     +eLine("M237 245q11-11 23-3M323 257q11-11 23-3","#f2e2ae",1.8,0.66)
     /* Ross:已经躺平在台面上,一臂甩出光圈 */
     +eFig("kneel-fallen",300,438,1.55,{col:"#0b0806",hat:"none",pid:"b2bf",pid2:"b2bm",rim:"#f6e6b2",ro:0.66,rw:1.6,so:0.5})
     /* 台下右侧阴影里,Sabini 的浅色 fedora 独亮一线,静观 */
     +eFig("stand",462,566,1.18,{col:"#0a0806",hat:"none",pid:"",pid2:"",rim:"#dccaa0",ro:0.6,rw:1.3,so:0})
     +'<g transform="translate(462,461) scale(1.18)">'+eHat("fedora","#c4b184")+'</g>')
    /* 前景:两道围绳对角横穿 + 台边观众的后脑帽影 + 挂在角柱上的拳套(advance 锚) */
    +ly("fg",'<path d="M-30 340Q340 420 710 428M-30 452Q340 440 710 366" stroke="#131009" stroke-width="8" fill="none"/>'
     +eLine("M-30 337Q340 417 710 425M-30 449Q340 437 710 363","#c8b47e",1.5,0.38)
     +'<path d="M-20 562v-38q-2-22 22-24 24 2 22 24v38ZM66 562v-32q-2-19 19-21 21 2 19 21v32ZM148 562v-42q-2-24 24-26 26 2 24 26v42ZM236 562v-30q-2-18 18-20 20 2 18 20v30ZM316 562v-40q-2-23 23-25 25 2 23 25v40ZM544 562v-36q-2-21 21-23 23 2 21 23v36ZM630 562v-44q-2-25 25-27 27 2 25 27v44Z" fill="#080605"/>'
     +eLine("M-20 528q22-14 44 0M148 524q24-15 48 0M630 522q25-16 50 0","#8a7c58",1.3,0.3)
     +'<path d="M410 146q14-10 26 0 8 8 6 20l-4 16q-14 6-28 0l-4-16q-2-12 4-20Z" fill="#1e1509"/>'
     +'<path d="M404 168q-8 2-8 10 0 8 8 8Z" fill="#1e1509"/>'
     +eLine("M411 147q14-10 25 0M408 182q14 6 28 0M397 172q0-6 7-6","#f4dfa2",1.7,0.8)
     +eProp("glove",422,157,{r:14,star:0.26,cr:1.7,co:0.8})
     +'<path d="M0 542Q340 526 680 542L680 562L0 562Z" fill="#060403" opacity=".7"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s2-michael",season:2,no:"10",year:"1922",titleZh:"Michael 归来",titleEn:"Michael returns",
  taleZh:"波莉失散多年的儿子 Michael 找上门来,被卷入谢尔比家的生意。",
  taleEn:"Polly's long-lost son Michael turns up on the doorstep and is pulled into the Shelby business.",
  cast:["michael","polly"],threads:[],
  hotspots:[{kind:"advance",x:354,y:190,prop:"key"},{kind:"intel",x:240,y:250}],
  art:(function(){eReset();
   var WEDGE="M302 440H448L560 562H180Z";
   return svgScene(
    eDefs('<linearGradient id="m2s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#403d31"/><stop offset="0.42" stop-color="#dcdabe"/><stop offset="0.78" stop-color="#b8b69e"/><stop offset="1" stop-color="#7e7c6a"/></linearGradient>'
     +ePats("m2a","#0b0805",0.5,1,6,"f")+ePats("m2b","#e8e4c6",0.3,1,-58,"fm")
     +eGlowDef("m2g","#dfe0c6",0.5))
    /* 背景:门洞里的一线街景 —— 对面屋檐、天光、湿石板 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1b1610"/><path d="M0 0h680v560H0Z" fill="url(#m2af)" opacity=".55"/>'
     +'<path d="M300 118h150v322H300Z" fill="url(#m2s)"/>'
     +'<path d="M300 118h150v72l-30 14h-52l-38-16Z" fill="#2c2820"/>'
     +'<path d="M300 386h150v54H300Z" fill="#9a9884"/>'
     +'<path d="M312 386l-6 54M348 386l-4 54M392 386v54M436 386l4 54M300 408h150M300 424h150" stroke="#54523f" stroke-width="1.5" fill="none" opacity=".7"/>'
     +'<path d="M300 392h150v6H300Z" fill="#e2e0c6" opacity=".55"/>'
     +eLine("M300 190L330 204h52l30-14M300 387h150","#eeebcc",1.4,0.45))
    /* 中景:门框 → 门楣上挂的钥匙(advance 锚)→ 敞开的门扇与门把 → 逆光的 Michael */
    +ly("mid",'<path d="M282 104H468V120H282ZM286 120h16v322h-16ZM448 120h16v322h-16Z" fill="#100c08"/>'
     +eLine("M284 106h182M302 122v318M448 122v318","#b8a878",1.4,0.4)
     /* 敞开的门扇:近乎侧对我们,门把是波莉手停住的地方 */
     +'<path d="M314 126h18v312h-18Z" fill="#0b0906"/>'
     +'<path d="M332 322h10v18h-10Z" fill="#0b0906"/><circle cx="345" cy="331" r="7" fill="#0d0a07"/>'
     +eLine("M332 128v308M341 325a7 7 0 0 1 0 12","#d8d0a4",1.5,0.55)
     /* 门楣下钉着的那把旧钥匙 */
     +'<path d="M352 122h4v52h-4Z" fill="#0b0906"/>'
     +'<path d="M345 174a9 9 0 1 1 18 0 9 9 0 1 1-18 0ZM351 192h6v30h-6ZM357 200h9v5h-9ZM357 212h7v5h-7Z" fill="#0c0a07"/>'
     +'<circle cx="354" cy="174" r="4" fill="#c8c6ac"/>'
     +eProp("key",354,190,{r:12,star:0.18,cr:1.4,co:0.55})
     /* Michael:门口逆光里的全身剪影,提一只小行李箱 */
     +eFig("stand",378,438,2.05,{col:"#0a0806",hat:"hair",pid:"m2bf",pid2:"",rim:"#f0eed0",ro:0.5,rw:1.5,so:0.22})
     +'<path d="M400 300q10 2 14 12l-2 20-14 2Z" fill="#0a0806"/>'
     +'<path d="M396 332h40v42h-40Z" fill="#0c0a07"/><path d="M410 324h12v8h-12Z" fill="none" stroke="#0c0a07" stroke-width="4"/>'
     +eLine("M397 333h38M396 352h40M410 325h12","#e8e4c0",1.5,0.6))
    /* 前景:地板上的门形光楔与两道长影 → 衣帽架(intel 锚)→ 楼梯扶手端柱 */
    +ly("fg",'<path d="M-30 440H710V562H-30Z" fill="#120e09"/>'
     +'<path d="'+WEDGE+'" fill="#cfcdb0" opacity=".34"/>'
     +'<path d="M314 440h20L322 562h-40ZM348 440h64l58 122H330Z" fill="#0e0b07" opacity=".55"/>'
     +eLine("M-30 441H710","#c9c0a0",1.6,0.4)
     +'<path d="M132 356h150v8H132ZM462 356h110v8H462Z" fill="#0d0a07" opacity=".7"/>'
     +eLine("M132 357h150M462 357h110M132 418h150M462 418h108","#a8945e",1.2,0.24)
     /* 衣帽架:立杆 + 顶端挂钩 + 一顶旧帽(intel 锚) */
     +'<path d="M204 232h12v272h-12ZM186 508h48v10h-48Z" fill="#080605"/>'
     +'<path d="M210 214a10 10 0 0 1 10 10v6h-6v-6a4 4 0 0 0-8 0v6h-6v-6a10 10 0 0 1 10-10Z" fill="#080605"/>'
     +'<path d="M198 226h10v8h-10ZM212 226h28v8h-28ZM236 230h5v10h-5Z" fill="#080605"/>'
     +eLine("M216 234v268M188 509h44M210 216a9 9 0 0 1 9 9","#c0b48a",1.4,0.42)
     +'<g transform="translate(240,250) scale(1.7)">'+eHat("cap","#241d13")+'</g>'
     +eLine("M226 250q-2-15 13-16 14 1 14 11M226 250q13-6 27 0M241 246q11 2 18 6","#d4cca2",1.7,0.62)
     /* 波莉:背对我们立在门内侧,一手还搭在门把上 */
     +eFig("turn-back",278,520,2.5,{col:"#080605",hat:"cloche",pid:"m2bf",pid2:"m2bm",rim:"#ded8ae",ro:0.44,rw:1.6,so:0.4})
     +eMass("M306 344q18-14 36-12l-2 16q-16-2-30 10Z",[["#0d0a07"],["url(#m2bf)",0.24]])
     +eLine("M307 342q18-13 35-11","#e8e2ba",1.8,0.66)
     /* 楼梯扶手端柱:右侧暗框 */
     +'<path d="M566 314h46v248h-46ZM560 300h58v16h-58Z" fill="#060403"/>'
     +'<path d="M578 268a12 12 0 0 1 22 0l-2 32h-18Z" fill="#060403"/>'
     +'<path d="M612 300L710 236v-24L604 282Z" fill="#060403"/>'
     +eLine("M566 316v244M562 302h54M580 272a11 11 0 0 1 18 0M612 298L710 234","#a8945e",1.4,0.36)
     +'<path d="M-30 -20H132V562H-30Z" fill="#060403"/>'
     +eLine("M132 -18V560","#a8945e",1.3,0.3))
   ,{tone:0.12,vig:0});})()},
 {id:"s2-epsom",season:2,no:"11",year:"1922",titleZh:"Epsom 的刺杀",titleEn:"The Epsom assassination",
  taleZh:"坎贝尔与丘吉尔逼汤米在德比赛马日刺杀陆军元帅 Henry Russell;Lizzie 设饵,汤米扣下扳机。",
  taleEn:"Campbell and Churchill force Tommy to assassinate Field Marshal Henry Russell on Derby Day; Lizzie lures him, and Tommy pulls the trigger.",
  cast:["tommy","russell","lizzie","campbell"],threads:[],
  hotspots:[{kind:"advance",x:340,y:179,prop:"gun"},{kind:"intel",x:430,y:120}],
  art:(function(){eReset();
   var SHAFT="M404 118L452 158L286 562L164 562Z";
   return svgScene(
    eDefs(ePats("e2a","#0b0806",0.5,1,4,"f")+ePats("e2b","#eae2c0",0.3,1,-60,"fm")
     +eGlowDef("e2g","#fff0c2",0.42)+eSmokeF("e2m",8))
    /* 背景:梯间后墙 + 高处通向看台的那条门缝(intel 锚,全幕唯一光源) */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1e1912"/><path d="M0 0h680v560H0Z" fill="url(#e2af)" opacity=".52"/>'
     +'<path d="M-30 -20H710V64H-30ZM-30 240H710V252H-30Z" fill="#0b0906"/>'
     +eLine("M-30 66H710M-30 241H710","#a08a54",1.2,0.24)
     /* 门缝:一线白亮天光,里头是德比日的人群与旗子 */
     +'<path d="M402 88h52v120h-52Z" fill="#0a0806"/>'
     +'<path d="M410 94h36v108h-36Z" fill="#f2efd0"/>'
     +'<path d="M412 158q9-16 18 0 9-16 16 0v44h-34ZM414 118l14-7v16ZM434 108l12-6v15Z" fill="#4e4c39"/>'
     +eLine("M402 88h52M410 94h36M410 94v108","#fff8db",1.8,0.85))
    /* 中景:窄光片横切枪线 → 掩面的 Lizzie → 后仰的 Russell → 平举手枪的汤米 */
    +ly("mid",'<path d="'+SHAFT+'" fill="#efe6bd" opacity=".14"/>'
     +'<path d="M416 166L446 190L322 562L268 562Z" fill="#f4ecc6" opacity=".1"/>'
     +'<path d="M-30 440H710V562H-30Z" fill="#100c08"/>'
     +'<path d="M230 440H336L286 562H164Z" fill="#ddd0a0" opacity=".13"/>'
     +eLine("M-30 441H710","#b8a06a",1.5,0.32)
     /* Lizzie:侧后一步,抬手掩面别过头去 */
     +eFig("woman-dress",456,414,1.7,{col:"#151009",hat:"cloche",pid:"e2bf",pid2:"",rim:"#efe4b6",ro:0.5,rw:1.5,so:0.44,flip:true})
     +eMass("M442 296q-10-18-4-32l16 4q-4 10 2 22Z",[["#181209"],["url(#e2bf)",0.3]])
     +eLine("M441 294q-9-17-3-30","#efe4b6",1.7,0.6)
     /* Russell:上身后仰未倒,元帅绶带斜过前胸 */
     +eFig("fall",402,440,1.9,{col:"#090705",hat:"fedora",pid:"e2bf",pid2:"e2bm",rim:"#f4e8b8",ro:0.56,rw:1.7,so:0.4})
     +'<path d="M378 310L392 304L436 372L422 380Z" fill="#4c4534"/>'
     +eLine("M379 309L437 371M377 312L423 381","#e6dcae",1.4,0.55)
     /* 汤米:平举,不上举;枪管与元帅的胸口在一条线上 */
     +eFig("stand-gun-raised",238,436,2.4,{col:"#080605",hat:"cap",pid:"e2bf",pid2:"e2bm",rim:"#f4e8b8",ro:0.52,rw:1.7,so:0.42})
     +eLine("M322 264h38M317 273q-3 10-8 14M300 259q10-4 18 1","#fbf0c6",2,0.9)
     /* 枪口:点状火花 + 顺光片升起的一缕硝烟(advance 锚落在烟上) */
     +'<g filter="url(#e2m)"><ellipse cx="362" cy="267" rx="30" ry="17" fill="#ffe9b0" opacity=".6"/>'
     +'<ellipse cx="354" cy="226" rx="25" ry="34" fill="#c2b894" opacity=".66"/>'
     +'<ellipse cx="343" cy="180" rx="20" ry="30" fill="#c2b894" opacity=".48"/></g>'
     +'<path d="M392 267L362 271L356 283L350 271L338 267L350 263L356 251L362 263Z" fill="#fff6d4" opacity=".92"/>'
     +eProp("gun",340,179,{g:"e2g",r:13,star:0.24,cr:1.6,co:0.8}))
    /* 前景:混凝土斜梁(上贴半张德比日海报)+ 楼梯扶手斜切,把梯间夹成暗框 */
    +ly("fg",'<path d="M-30 -20H300L-30 148Z" fill="#060403"/>'
     +'<path d="M-30 214L342 30L386 56L-30 258Z" fill="#080605"/>'
     +eLine("M-30 215L342 31M-30 259L386 57","#a8945e",1.4,.32)
     +'<path d="M96 176L212 118L232 162L116 220Z" fill="#241e13"/>'
     +'<path d="M108 180L200 134M114 196L196 154" stroke="#847a58" stroke-width="5" fill="none" opacity=".5"/>'
     +eLine("M96 176L212 118L232 162","#c9b478",1.4,0.42)
     +'<path d="M-30 496L258 356L276 388L-30 528Z" fill="#050403"/>'
     +eLine("M-30 497L258 357","#b8a068",1.6,.4)
     +'<path d="M40 502h14v60H40ZM130 460h14v102h-14ZM224 416h14v146h-14Z" fill="#050403"/>'
     +'<path d="M0 536Q340 520 680 536L680 562L0 562Z" fill="#050403" opacity=".78"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s2-polly",season:2,no:"12",year:"1922",titleZh:"坟前缓刑 + Polly 的子弹",titleEn:"The reprieve & Polly's bullet",
  taleZh:"墓坑边的假处决,丘吉尔的人反杀同伙放过汤米;波莉一枪结果坎贝尔,为被强暴复仇。Grace 怀着汤米的孩子归来。",
  taleEn:"At a dug grave a turncoat spares Tommy for Churchill; Polly shoots Campbell dead in revenge for her assault. Grace returns, pregnant with Tommy's child.",
  cast:["polly","campbell","tommy","grace"],threads:["bullet"],
  hotspots:[{kind:"advance",x:299,y:190,prop:"gun"},{kind:"intel",x:430,y:150}],
  art:(function(){eReset();
   return svgScene(
    eDefs(ePats("p2a","#0a0806",0.5,1,6,"f")+ePats("p2b","#ecdfb4",0.3,1,-58,"fm")
     +ePat("p2r",74,17,1,"#d2d4bc",0.26)+eGlowDef("p2g","#ffdf9e",0.62)+eSmokeF("p2m",7))
    /* 背景:廊道顶棚与一点透视的梁线 → 尽头站台的夜色(远处土丘与立锹)→ 那盏孤灯 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#1a1713"/><path d="M0 0h680v560H0Z" fill="url(#p2af)" opacity=".5"/>'
     +'<path d="M-30 -20H710V338H-30Z" fill="#110f0b"/>'
     +'<path d="M334 230h114v108H334Z" fill="#23281f"/>'
     +'<path d="M334 230h114v108H334Z" fill="url(#p2r)" opacity=".7"/>'
     +'<path d="M334 322h114v16H334Z" fill="#31352a"/><path d="M348 338q24-26 52-18 27 7 42 18Z" fill="#12130e"/>'
     +'<path d="M396 296v30h5v-30ZM391 286h15v12h-15Z" fill="#12130e"/>'
     +eLine("M334 230h114M334 231v107M448 231v107M348 337q24-25 52-17 27 7 42 17M398 296v28M391 287h15M334 321h114","#c2c4a8",1.4,0.5)
     +eLine("M-30 26L334 230M710 44L448 230M-30 130L334 258M710 142L448 258","#8a7a4c",1.4,0.3)
     /* 尽头那盏孤灯(intel 锚):全幕唯一光源 */
     +'<ellipse cx="430" cy="196" rx="150" ry="128" fill="url(#p2g)"/>'
     +'<path d="M520 128h-86v6h86Z" fill="#0c0a07"/>'
     +'<path d="M418 134h24l8 16h-40Z" fill="#0c0a07"/>'
     +'<circle cx="430" cy="158" r="9" fill="#ffeec0"/>'
     +eLine("M436 130h82M419 135h22M442 150h-24","#ffe9ba",1.6,0.7)
     /* 廊道中段的两对铸铁立柱 */
     +'<path d="M186 122h24v216h-24ZM516 122h24v216h-24Z" fill="#0b0906"/>'
     +eLine("M210 124v212M516 124v212M186 124h24M516 124h24","#a89058",1.3,0.32))
    /* 中景:湿站台地面 → 长凳 → 灯下的光池 → 跌落的坎贝尔与脱手的礼帽 → 暗处的波莉与左轮 */
    +ly("mid",'<path d="M-30 336H710V562H-30Z" fill="#131009"/>'
     +'<path d="M-30 562L364 340M140 562L378 340M320 562L390 338M500 562L404 340M700 562L420 340" stroke="#2a2317" stroke-width="1.8" fill="none" opacity=".8"/>'
     +eLine("M-30 337H710","#a89058",1.4,0.3)
     +'<ellipse cx="428" cy="398" rx="170" ry="56" fill="#e6cd92" opacity=".13"/><ellipse cx="428" cy="396" rx="118" ry="38" fill="#eed69c" opacity=".14"/>'
     /* 长凳:坎贝尔正是从它前面跌下去的 */
     +'<path d="M424 318h150v10H424ZM424 332h150v9H424ZM430 341h9v42h-9ZM560 341h9v42h-9Z" fill="#100d08"/>'
     +eLine("M425 319h148M425 333h148M439 342v40","#e0c88a",1.4,0.44)
     /* 坎贝尔:跌进光里,一手抓向长凳 */
     +eFig("fall",392,436,1.95,{col:"#0d0a07",hat:"hair",pid:"p2bf",pid2:"p2bm",rim:"#ffe6a8",ro:0.62,rw:1.8,so:0.5})
     /* 圆顶礼帽脱手滚在地上 */
     +'<g transform="translate(330,428) rotate(-16)"><path d="M-13 0q0-16 13-16t13 16Z" fill="#0c0a07"/>'
     +'<path d="M-19 0h38v6h-38Z" fill="#0c0a07"/></g>'
     +eLine("M318 421q0-14 12-15M311 427h38","#dcc389",1.5,0.5)
     /* 波莉:整个人留在暗中,只有枪身与手背一线亮缘 */
     +eFig("woman-dress",254,452,2.3,{col:"#070605",hat:"cloche",pid:"",pid2:"",rim:"",so:0})
     +'<path d="M268 288q26 0 48 6l-4 18q-20-6-42-6Z" fill="#070605"/>'
     +'<path d="M314 285h38v11h-38ZM298 283h18v16h-18ZM296 279h8v5h-8ZM300 299l-11 19 15 8 11-21ZM312 299q7 8-2 14l-7-3Z" fill="#3d3222"/>'
     +eLine("M314 286h37M299 284h16M300 300l-10 18M290 296q12-6 22-1","#fbf1c8",2.1,0.9)
     /* 枪口硝烟未散,顺着雨里升起(advance 锚落在烟顶) */
     +'<g filter="url(#p2m)"><ellipse cx="352" cy="288" rx="20" ry="12" fill="#ffe6ac" opacity=".4"/>'
     +'<ellipse cx="336" cy="256" rx="22" ry="28" fill="#c4c0a4" opacity=".62"/>'
     +'<ellipse cx="318" cy="222" rx="20" ry="28" fill="#c4c0a4" opacity=".52"/>'
     +'<ellipse cx="302" cy="192" rx="18" ry="24" fill="#c4c0a4" opacity=".4"/></g>'
     +eProp("gun",299,190,{r:14,star:0.28,cr:1.5,co:0.72}))
    /* 前景:近处两根铸铁立柱 + 檐口滴下的雨线,把廊道夹成暗框;斜雨罩全幅 */
    +ly("fg",'<path d="M28 40h50v522H28ZM16 34h74v10H16ZM16 556h74v6H16ZM610 40h50v522h-50ZM598 34h74v10h-74Z" fill="#050403"/>'
     +'<path d="M-30 -20H710V34H-30Z" fill="#050403"/>'
     +eLine("M78 44v514M18 36h70M610 44v514M600 36h70M-30 35H710","#a89058",1.4,0.36)
     +'<path d="M118 36v46M172 36v34M232 36v54M300 36v30M366 36v48M436 36v34M498 36v50M556 36v30" stroke="#b8bca4" stroke-width="1.6" fill="none" opacity=".38"/>'
     +'<rect x="-40" y="-60" width="760" height="680" fill="url(#p2r)" opacity=".42"/>'
     +'<path d="M0 520Q340 502 680 520L680 562L0 562Z" fill="#060403" opacity=".72"/>')
   ,{tone:0.12,vig:0});})()},
 {id:"s3-wedding",season:3,no:"13",year:"1924",titleZh:"庄园婚礼",titleEn:"The Arrow House wedding",
  taleZh:"汤米娶了 Grace,入住庄园 Arrow House;婚礼上一名俄国奸细对错了暗号,被当场处决——血溅婚日。",
  taleEn:"Tommy marries Grace and moves into Arrow House; at the wedding a Russian agent gives the wrong code word and is executed on the spot — blood on the wedding day.",
  cast:["tommy","grace","arthur"],threads:[],hotspots:[{kind:"advance",x:258,y:352,prop:"glass"},{kind:"intel",x:430,y:300}],
  art:(function(){eReset();
   var F=function(h,ro,so){return{col:"#060402",hat:h,pid:"w3bf",pid2:"w3bm",rim:"#e2ad60",ro:ro,rw:1.15,so:so};};
   /* 窗内宾客:只有 40px 高,任何排线都会糊 —— 一道肩线、一个头,足够读成"人还在里面" */
   var G=function(x,s){return '<path d="M'+(x-7*s)+' 242q0-21 '+(7*s)+'-21t'+(7*s)+' 21Z"/><circle cx="'+x+'" cy="'+(242-25*s)+'" r="'+(4.2*s)+'"/>';};
   var W=function(x){return 'M'+x+' 242V144Q'+x+' 112 '+(x+28)+' 112Q'+(x+56)+' 112 '+(x+56)+' 144V242Z';};
   return svgScene(
    eDefs('<linearGradient id="w3s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#161b25"/><stop offset="1" stop-color="#3b2d1a"/></linearGradient>'
     +'<linearGradient id="w3w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdc99"/><stop offset="0.66" stop-color="#d78d2e"/><stop offset="1" stop-color="#8b4e16"/></linearGradient>'
     +ePats("w3a","#0c0803",0.6,1,-26,"f")+ePats("w3b","#ecd49c",0.32,1,-60,"fm")
     +eGlowDef("w3g","#f4c274",0.52)+eSmokeF("w3m",4.6))
    /* 天与立面:整幢房子只有右边三扇高窗是亮的 —— 婚礼没有停 */
    +ly("sky",'<path d="M0 0h680v322H0Z" fill="url(#w3s)"/>'
     +'<g fill="#cdbf98" opacity=".42"><circle cx="74" cy="46" r="1.5"/><circle cx="158" cy="26" r="1.1"/><circle cx="248" cy="58" r="1.3"/></g>'
     +'<path d="M150 324V104L250 66L318 84V50L400 34L560 48L712 66V324Z" fill="#110d07"/>'
     +'<path d="M0 0h680v324H0Z" fill="url(#w3af)" opacity=".54"/>'
     +'<path d="M340 40h20V16h-20zM492 48h17V24h-17z" fill="#0b0804"/>'
     +'<path d="'+W(296)+W(398)+W(500)+'" fill="url(#w3w)"/>'
     /* 窗内还在举杯的宾客;中间那扇是并立的托米与格蕾丝 */
     +'<g fill="#2d1607">'+G(314,1)+G(336,0.86)+G(414,1.06)+G(437,1)+G(524,0.94)
     +'<path d="M340 226l7-9 3 2-7 9Z"/><path d="M433 220q9 4 12-2v22h-12Z"/></g>'
     +'<path d="M296 186h56M398 186h56M500 186h56M322 112v130M424 112v130M526 112v130" stroke="#3d2409" stroke-width="2.6" fill="none"/>'
          +'<path d="M292 240h64v6h-64zM394 240h64v6h-64zM496 240h64v6h-64z" fill="#0b0804"/>'
     /* 正门:门楣石 + 虚掩的门缝漏出一线宴会的光 */
     +'<path d="M388 244h84v10h-84z" fill="#0d0a05"/>'
     +'<path d="M396 254h68v70h-68z" fill="#070502"/><path d="M436 256h12v68h-12z" fill="url(#w3w)" opacity=".8"/>'
     +eLine("M389 245h82M436 256v66","#e8b665",1.4,0.55)
     /* 门楣上钉着的那只小马蹄铁 —— 这一家的护符没护住谁 */
     +'<path d="M429 254v12" stroke="#4a3518" stroke-width="1.7" fill="none"/>'
     +orn("horseshoe",430,282,0.78,"#b28c40",0.9))
    /* 中景:草坪 + 三道窗光 + 行刑的半秒 */
    +ly("mid",'<path d="M-30 320H710V562H-30Z" fill="#191408"/><path d="M-30 320H710V562H-30Z" fill="url(#w3af)" opacity=".4"/>'
     +'<path d="M296 322h56L216 562H72ZM398 322h56L364 562H228ZM500 322h56L516 562H382Z" fill="#a67f31" opacity=".26"/>'
     +'<path d="M-30 320H710V326H-30Z" fill="#8d6c2c" opacity=".5"/>'
     /* 小圆桌与被撞倒的宴会椅(advance 锚) */
     +'<path d="M230 357h56v6h-56zM255 363h6v33h-6zM244 396h28v4h-28z" fill="#241a0c"/>'
     +eLine("M231 358h54","#f2c87e",2,0.82)
     +'<g transform="rotate(96 344 430)" fill="#0a0704"><path d="M326 424h40v8h-40zM328 388h36v34h-36zM327 432h6v20h-6zM359 432h6v20h-6z"/></g>'
     +eLine("M327 425h38","#a8853e",1.1,0.3)
     +'<ellipse cx="258" cy="345" rx="4.6" ry="7" fill="#f6dc9c"/><path d="M256.2 352h3.6v5h-3.6zM253 357h10v2h-10z" fill="#d0a860"/>'
     +eProp("glass",258,352,{g:"w3g",r:13,star:0.26})
     /* 行刑者:面朝右,枪臂伸向奸细;受光的是他的右半身,脸留在黑里 */
     +eFig("stand-gun-raised",182,532,2,F("cap",0.55,0.92))
     /* 奸细:对错了暗号的那半秒 —— 前脚已经离地,只剩后跟撑着 */
     +eFig("fall-back",410,478,1.7,{col:"#060402",hat:"none",pid:"w3bf",pid2:"w3bm",rim:"#f2c47c",ro:0.66,rw:1.25,so:0.85,flip:true})
     /* 打飞出去的礼帽,滚进了窗光里 */
     +'<g transform="translate(300,488) rotate(96) scale(1.25)">'+eHat("fedora","#0a0705")+'</g>'
     /* 溅出去的血点 */
     +'<g fill="#5a160d"><circle cx="466" cy="352" r="2.6"/><circle cx="490" cy="366" r="1.9"/><circle cx="508" cy="344" r="1.4"/><circle cx="478" cy="390" r="1.6"/></g>'
     /* 枪口那一缕烟 */
     +'<g filter="url(#w3m)" fill="#c8b48e" opacity=".34"><ellipse cx="312" cy="380" rx="32" ry="15"/></g>'
     +'<path d="M282 392L322 385" stroke="#fbe4ac" stroke-width="2.2" opacity=".6" fill="none"/>'
     +'<path d="M56 452h96M300 470h110M508 440h96M140 512h136" stroke="#7d6229" stroke-width="1.4" fill="none" opacity=".18"/>')
    /* 前景:左侧门廊石柱与门楣梁,把左半幅压死;右下一丛修剪过的树篱 */
    +ly("fg",'<path d="M6 562V190h86v372ZM-6 152h110v42H-6Z" fill="#040301"/><path d="M6 562V190h86v372ZM-6 152h110v42H-6Z" fill="url(#w3bf)" opacity=".22"/>'
     +'<path d="M-10 178L272 196L272 224L-10 208Z" fill="#040301"/>'
     +'<path d="M112 212h11v15h-11zM154 215h11v15h-11zM196 217h11v15h-11zM238 220h11v15h-11z" fill="#040301"/>'
     +eLine("M-4 154h106M12 194V550M-8 180L272 198","#c9a05a",1.4,0.4)
     /* 右下修剪过的树篱 */
     +'<path d="M462 562V500q24-24 48-4 22-26 46-6 26-22 48 2 24-20 46 0 22-14 42 4v70Z" fill="#050402"/>'
     +eLine("M464 502q24-24 48-4 22-26 46-6 26-22 48 2","#8f7439",1.2,0.26)
     +'<path d="M0 524Q340 508 680 524L680 562L0 562Z" fill="#050301" opacity=".82"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s3-russia",season:3,no:"14",year:"1924",titleZh:"白俄阴谋",titleEn:"The White Russian conspiracy",
  taleZh:"汤米卷入流亡白俄 Petrovna 一家(大公爵夫人 Izabella 主谋、公主 Tatiana 接头)与经济联盟神父 John Hughes 的阴谋。",
  taleEn:"Tommy is drawn into the plot of the exiled Petrovnas — Grand Duchess Izabella and Princess Tatiana — and the Economic League's Father John Hughes.",
  cast:["tommy","tatiana","izabella","hughes"],threads:[],hotspots:[{kind:"advance",x:452,y:220,prop:"cross"},{kind:"intel",x:302,y:338}],
  art:(function(){eReset();
   return svgScene(
    eDefs('<radialGradient id="r3g"><stop offset="0" stop-color="#ffd189" stop-opacity="0.8"/><stop offset="0.4" stop-color="#e08d2c" stop-opacity="0.26"/><stop offset="1" stop-color="#e08d2c" stop-opacity="0"/></radialGradient>'
     +ePats("r3a","#0a0710",0.62,1,-30,"f")+ePats("r3b","#e8d0a0",0.32,1,-62,"fm")+eSmokeF("r3m",5))
    /* 墙:一整幅密影线,只有窄窗一线冷蓝和挂毯上那只模糊的双头鹰浮出来 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#141120"/><path d="M0 0h680v560H0Z" fill="url(#r3af)" opacity=".6"/>'
     +'<path d="M92 46h40v94q0 20-20 20t-20-20Z" fill="#2f4160"/><path d="M100 54h24v86q0 12-12 12t-12-12Z" fill="#4a628a" opacity=".55"/>'
     +'<path d="M92 96h40M111 46v116" stroke="#0c0a12" stroke-width="3" fill="none"/>'
     +'<path d="M232 58h226v10h-226zM238 68h214v230h-214z" fill="#1b1626"/><path d="M238 68h214v230h-214z" fill="url(#r3af)" opacity=".45"/>'
     +'<g fill="#2a2236" opacity=".72"><circle cx="316" cy="138" r="9"/><circle cx="370" cy="138" r="9"/>'
     +'<path d="M307 138l-13 5 13 6ZM379 138l13 5-13 6ZM319 146l11 20-16 4ZM367 146l-11 20 16 4Z"/>'
     +'<path d="M343 158q17 0 19 21t-5 31h-28q-7-10-5-31t19-21Z"/>'
     +'<path d="M331 168q-31-15-53 3-20 17-22 41 16-14 32-12l-10 13 20-8-8 14 23-14-4 14 18-15ZM355 168q31-15 53 3 20 17 22 41-16-14-32-12l10 13-20-8 8 14-23-14 4 14-18-15Z"/>'
     +'<path d="M331 210l-11 36h46l-11-36Z"/></g>'
     +eLine("M239 69h212M239 69v228","#6a5a44",1.1,0.3)
     /* 挂毯边缘垂链上的十字架(advance 锚)—— 休斯神父不入画,由它代言 */
     +'<path d="M452 66v134" stroke="#4a3d24" stroke-width="1.5" fill="none"/>'
     +'<path d="M448 200h9v44h-9zM438 214h29v9h-29z" fill="#c29c62"/>'
     +eLine("M448.6 201v42M439 214.6h27","#f6e0ac",1.2,0.72)
     +eProp("cross",452,220,{g:"r3g",r:11,star:0.3}))
    /* 桌面:烛火自下而上,把两张对峙的侧脸从密影里抠出来 */
    +ly("mid",'<path d="M-30 322H710V562H-30Z" fill="#1a1420"/><path d="M-30 322H710V562H-30Z" fill="url(#r3af)" opacity=".5"/>'
     +'<ellipse cx="336" cy="348" rx="222" ry="96" fill="url(#r3g)"/><ellipse cx="336" cy="330" rx="96" ry="58" fill="url(#r3g)" opacity=".7"/>'
     /* 汤米:纹丝不动,只有朝烛火那半边脸有光 */
     +eFig("sit",196,460,2.35,{col:"#050308",hat:"cap",pid:"r3bf",pid2:"r3bm",rim:"#f0b96a",ro:0.66,rw:1.35,so:0.85})
     /* 塔蒂阿娜:隔着烛火俯身把信物推过来 */
     +eFig("lean-in",470,442,1.86,{col:"#050308",hat:"bob",pid:"r3bf",pid2:"r3bm",rim:"#f6c87e",ro:0.7,rw:1.35,so:0.8,flip:true})
     /* 烛台 */
     +'<path d="M314 384h44v9h-44zM322 374h28v10h-28zM332 348h8v26h-8zM327 356h18v7h-18zM325 336h22v12h-22z" fill="#0b0810"/>'
     +'<path d="M330 312h12v24h-12z" fill="#e6d8b6"/>'
     +'<path d="M336 284q9 12 7 20-2 8-7 10-5-2-7-10-2-8 7-20Z" fill="#ffe6b0"/>'
     +'<path d="M336 298q3 5 2 9-1 4-2 5-1-1-2-5-1-4 2-9Z" fill="#fffceb"/>'
     +eLine("M331 313v22M326 337h20M315 385h42","#f7dfa8",1.3,0.62)
     +'<path d="M330 394h12l9 30h-30Z" fill="#e8b45e" opacity=".22"/>'
     +'<g filter="url(#r3m)" fill="#b0a488" opacity=".2"><ellipse cx="341" cy="258" rx="9" ry="17"/><ellipse cx="350" cy="226" rx="7" ry="13"/></g>'
     /* 桌上那件信物(intel 锚):一小卷纸压着一枚戒指 */
     +'<path d="M288 336l24-5 3 8-24 5Z" fill="#2a2418"/><circle cx="308" cy="342" r="3.4" fill="#c9a45e"/>'
     +eLine("M289 336l23-4","#e8cd8e",1.2,0.6)
     /* 桌面反光,再往下就是桌沿的黑 */
     +'<path d="M-30 392H710V562H-30Z" fill="#0d0912"/><path d="M-30 392H710V562H-30Z" fill="url(#r3af)" opacity=".55"/>'
     +eLine("M-28 392.6H708","#d9a95e",2,0.46)
     +'<path d="M-30 424H710V430H-30Z" fill="#07050b"/>'
     +eLine("M60 424.8h560","#9c7c44",1.2,0.24))
    /* 前景:右侧厚重丝绒帷幔 + 左下的桌角,把观众按在这张桌子跟前 */
    +ly("fg",'<path d="M540-20q-18 150 6 292 22 134-12 290h196V-20Z" fill="#040308"/>'
     +'<path d="M540-20q-18 150 6 292 22 134-12 290h196V-20Z" fill="url(#r3bf)" opacity=".13"/>'
     +eLine("M541-16q-17 150 6 292 21 134-11 288","#d0a25e",1.7,0.3)
     +eLine("M596-16q-10 160 4 302 12 130-6 276M648-18q-6 158 2 300 8 132-2 280","#6e5c3c",1.5,0.3)
     +'<path d="M-30 438L196 562H-30Z" fill="#07050b"/>'
     +eLine("M-28 440L194 560","#8a7146",1.5,0.3)
     +'<path d="M0 528Q340 512 680 528L680 562L0 562Z" fill="#06040a" opacity=".8"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s3-grace",season:3,no:"15",year:"1924",titleZh:"慈善晚宴的子弹",titleEn:"The bullet at the gala",
  taleZh:"『For Angel!』枪声响起。射向汤米的子弹,击中了格蕾丝。她正戴着那条被诅咒的蓝宝石。",
  taleEn:"'For Angel!' — a single shot. The bullet meant for Tommy finds Grace instead. She is wearing the cursed sapphire.",
  cast:["tommy","grace"],threads:["sapphire"],hotspots:[{kind:"advance",x:322,y:318,prop:"gem"},{kind:"intel",x:452,y:368}],
  art:(function(){eReset();
   /* 退散的宾客只有 90px 高,给排线只会糊成脏块 —— 一道肩线加一个头就够 */
   var P=function(x,y,s){return '<path d="M'+(x-8*s)+' '+y+'q0-31 '+(8*s)+'-31t'+(8*s)+' 31Z"/><circle cx="'+x+'" cy="'+(y-37*s)+'" r="'+(5.2*s)+'"/>';};
   var W=function(x){return 'M'+x+' 306V170Q'+x+' 132 '+(x+34)+' 132Q'+(x+68)+' 132 '+(x+68)+' 170V306Z';};
   return svgScene(
    eDefs(ePats("g3a","#0a0603",0.6,1,-28,"fm")+ePats("g3b","#ecd9a8",0.32,1,-60,"fm")
     +eGlowDef("g3h","#ffe4ab",0.62)+eSmokeF("g3m",8))
    /* 舞厅纵深:拱窗两扇,宾客正向两侧退开,中央让出一块空场 */
    +ly("sky",'<path d="M0 0h680v420H0Z" fill="#241b11"/><path d="M0 0h680v420H0Z" fill="url(#g3af)" opacity=".58"/>'
     +'<path d="M0 104h680v20H0Z" fill="#0e0a05"/>'+eLine("M0 105h680","#c9a05c",1.4,0.36)
     +'<path d="'+W(60)+W(544)+'" fill="#1d2432"/>'
     +'<path d="M60 232h68M544 232h68M94 132v174M578 132v174" stroke="#0c0904" stroke-width="3" fill="none"/>'
          +'<path d="M182 128h20v182h-20zM466 128h20v182h-20z" fill="#100b06"/>'
          +'<g fill="#0b0805">'+P(158,364,2.35)+P(572,362,2.25)+'</g>')
    /* 中景:光锥直落中央 —— 格蕾丝后倒、汤米单膝跪接,右边刺客已被扑压 */
    +ly("mid",'<path d="M-30 356H710V562H-30Z" fill="#180f07"/><path d="M-30 356H710V562H-30Z" fill="url(#g3af)" opacity=".46"/>'
     +'<path d="M-30 356H710V361H-30Z" fill="#9c7c3e" opacity=".22"/>'
     +'<path d="M288 90L168 540L474 540L370 90Z" fill="#f0dcac" opacity=".13"/>'
     +'<ellipse cx="330" cy="470" rx="176" ry="62" fill="url(#g3h)" opacity=".5"/>'
     /* 刺客:枪已脱手,身体被扑得向外倒 */
     +'<g transform="rotate(34 434 398)">'+eFig("stand-gun-raised",434,398,1.42,{col:"#060402",hat:"fedora",pid:"",pid2:"",rim:"#b89a52",ro:0.3,rw:1,flip:true})+'</g>'
     +'<g fill="#0a0705">'+P(482,406,2.4)+'</g>'
     /* 掉在他脚边的手枪(intel 锚) */
     +'<g transform="rotate(-26 452 368)" fill="#100b06"><path d="M440 364h24v7h-24zM459 369h7v11h-7zM436 362h5v5h-5z"/></g>'
     +eLine("M441 364.6h22M460 370v9","#e6c877",1.4,0.66)
     /* 汤米:半身入光半身在影,双臂已经伸出去了 */
     +eFig("kneel",256,496,1.9,{col:"#080503",hat:"cap",pid:"g3bf",pid2:"g3bm",rim:"#ecd8a4",ro:0.5,rw:1.3,so:0.85})
     +'<g fill="#080503"><path d="M268 386q28-22 60-34l7 14q-30 12-56 33Z"/><circle cx="333" cy="350" r="6.4"/><circle cx="344" cy="386" r="6"/></g>'
     +eLine("M269 387q28-22 58-33","#e8d19c",1.3,0.44)
     /* 格蕾丝:全画最亮的那个人,长裙已经落到地板上 */
     +eFig("fall-back",350,456,1.9,{col:"#e2d6b2",hat:"bob",pid:"g3af",pid2:"g3am",rim:"#fffbe8",ro:0.62,rw:1.3,so:0.5})
     +'<path d="M326 382q34-12 56 6l22 62q-42 20-88 12-36-6-56-20l34-32q12-14 32-28Z" fill="#ded1ad"/>'
     +'<path d="M326 382q34-12 56 6l22 62q-42 20-88 12-36-6-56-20l34-32q12-14 32-28Z" fill="url(#g3af)" opacity=".42"/>'
     +eLine("M327 383q34-12 55 6l21 60M272 440q-8 12-20 20","#fffbe8",1.4,0.55)
     /* 颈间的蓝宝石(advance 锚):全画唯一的冷色 */
     +'<ellipse cx="322" cy="318" rx="19" ry="16" fill="#7cc6ee" opacity=".3"/>'
     +'<path d="M322 309l8 9-8 11-8-11Z" fill="#5aa8dc"/><path d="M322 312l4 6-4 6-4-6Z" fill="#e6f4ff"/>'
     +eProp("gem",322,318,{r:0,star:0,cr:2.2,co:0.9,core:"#f2fbff"}))
    /* 前景:上缘切入的枝形吊灯 + 左侧大理石栏杆 */
    +ly("fg",'<g filter="url(#g3m)"><ellipse cx="330" cy="74" rx="126" ry="54" fill="#ffe0a0" opacity=".5"/></g>'
     +'<path d="M324-20h12v64h-12z" fill="#080503"/>'
     +'<path d="M240 44q90-26 180 0l-16 18q-74-20-148 0Z" fill="#080503"/>'
     +'<path d="M268 76q62-18 124 0l-12 16q-50-14-100 0Z" fill="#080503"/>'
     +'<path d="M252 62h7v16h-7zM296 54h7v16h-7zM356 54h7v16h-7zM400 62h7v16h-7z" fill="#080503"/>'
     +'<g fill="#ffeec2"><circle cx="255" cy="60" r="3.6"/><circle cx="299" cy="52" r="3.6"/><circle cx="359" cy="52" r="3.6"/><circle cx="403" cy="60" r="3.6"/></g>'
     +eLine("M241 45q90-26 178 0M269 77q61-18 122 0M330 100v18","#d9b164",1.3,0.42)
     /* 左侧大理石栏杆:压住画左,把观众推到人群里 */
     +'<path d="M-30 322H136V340H-30ZM-30 520H136V546H-30Z" fill="#07050a"/>'
     +'<path d="M2 340h30v182H2ZM76 340h30v182H76Z" fill="#07050a"/><g fill="#07050a"><ellipse cx="17" cy="392" rx="22" ry="16"/><ellipse cx="91" cy="392" rx="22" ry="16"/></g>'
     +eLine("M-28 323h162M-28 521h162","#a08a5c",1.4,0.32)
     +'<path d="M0 528Q340 512 680 528L680 562L0 562Z" fill="#06040a" opacity=".8"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s3-tunnel",season:3,no:"16",year:"1924",titleZh:"隧道劫宝",titleEn:"The tunnel heist",
  taleZh:"汤米掘穿河底隧道盗走 Petrovna 家的珍宝(法贝热彩蛋),又搅黄了俄国装甲列车的军火交易——列车在终幕爆炸。",
  taleEn:"Tommy tunnels under the river to rob the Petrovnas' treasures (a Fabergé egg) and wrecks the Russian armoured-train arms deal — the train explodes.",
  cast:["tommy","arthur","tatiana"],threads:[],hotspots:[{kind:"advance",x:330,y:262,prop:"gem"},{kind:"intel",x:392,y:352}],
  art:(function(){eReset();
   return svgScene(
    eDefs(ePats("t3a","#090604",0.62,1,-24,"fm")+ePats("t3b","#f0d9a4",0.32,1,-58,"fm")
     +eGlowDef("t3g","#ffcf7e",0.72)+eGlowDef("t3f","#ff8c2c",0.8)+eFogF("t3d",13))
    /* 坑道:四重木支架一层层收束到洞口那一小块爆光 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0e0b07"/><path d="M0 0h680v560H0Z" fill="url(#t3af)" opacity=".55"/>'
     +'<path d="M154 474V108h432v366Z" fill="#141009"/><path d="M232 436V160h256v276Z" fill="#181209"/>'
     +'<path d="M296 400V204h156v196Z" fill="#1e1609"/><path d="M336 336V192h80v144Z" fill="#301a08"/>'
     +'<ellipse cx="392" cy="236" rx="64" ry="58" fill="url(#t3f)"/>'
     +'<path d="M362 274l-6-26 10-18-4-16 16-12 12 8 14-6 6 16 12 14-6 18 6 22Z" fill="#ffbd60"/>'
     +'<path d="M380 262q-6-20 3-33 6-9 12-4 2 9 7 5 5-4 8 4 5 12-2 28Z" fill="#ffeec4"/>'
     +'<g fill="#0d0904"><path d="M372 218l10-9 4 9-8 7ZM412 208l9 3-2 9-9-4ZM358 244l-9-4 3-8 8 5ZM428 250l10 2-1 8-9-3Z"/></g><path d="M392 236L346 176M392 236L444 180M392 236L318 214M392 236L462 220" stroke="#ffbe6c" stroke-width="1.6" opacity=".24" fill="none"/>'
     /* 木支架:近的粗、远的细,顶梁下缘朝提灯那一面吃光 */
     +'<path d="M296 400V204h13v196ZM439 400V204h13v196ZM292 198h160v14H292Z" fill="#0b0805"/>'
     +'<path d="M232 436V160h18v276ZM470 436V160h18v276ZM226 152h268v16H226Z" fill="#0c0906"/>'
     +'<path d="M154 474V108h26v366ZM560 474V108h26v366ZM146 96h448v22H146Z" fill="#0d0a06"/>'
     +eLine("M180 118h380M250 168h220M309 212h130M156 120V466M562 120V466","#a37f3c",1.3,0.34)
     +eLine("M186 214q34 12 42 34M188 300q30 6 40 24M190 384q28 10 38 26M520 236q-30 10-38 30M524 330q-28 8-36 26","#8a6c34",1.2,0.2))
    /* 中景:提灯是唯一主光 —— 彩蛋、仰起的下颌、箱口,三处同时被它点亮 */
    +ly("mid",'<path d="M-30 400H710V562H-30Z" fill="#120d08"/><path d="M-30 400H710V562H-30Z" fill="url(#t3af)" opacity=".5"/>'
     +'<ellipse cx="278" cy="352" rx="214" ry="176" fill="url(#t3g)"/>'
     /* 亚瑟:弯腰扶住撬开的箱子 */
     +eFig("lean-in",504,432,1.72,{col:"#070503",hat:"cap",pid:"t3bf",pid2:"t3bm",rim:"#f2c67a",ro:0.7,rw:1.4,so:0.85,flip:true})
     /* 铁箱:盖子被撬开向后翻,箱口一线暖光 */
     +'<path d="M340 332L330 290h72l54 42Z" fill="#120d07"/>'+eLine("M341 332L331 291h70l53 41","#c99a4a",1.3,0.46)
     +'<path d="M338 330h116v14H338ZM338 344h116v60H338Z" fill="#161009"/>'
     +'<path d="M342 332h108v10H342Z" fill="#d9973e" opacity=".6"/>'
     +'<path d="M356 344h10v60h-10zM424 344h10v60h-10z" fill="#0c0806"/>'
     +'<path d="M382 348h20v18h-20z" fill="#0a0705"/><circle cx="392" cy="356" r="3.4" fill="#f0c47a"/>'
     +eLine("M339 331h114M383 348.6h18M340 404h112","#e8bb6c",1.4,0.55)
     /* 汤米:单膝跪在箱前,一手提灯一手把彩蛋举到灯前 */
     +eFig("kneel",282,474,1.95,{col:"#070503",hat:"cap",pid:"t3bf",pid2:"t3bm",rim:"#f2c87e",ro:0.6,rw:1.35,so:0.85})
     +'<g fill="#070503"><path d="M288 368q10-46 34-86l14 9q-22 38-32 83Z"/><circle cx="331" cy="277" r="7"/>'
     +'<path d="M278 366q-14-10-28-14l-5 13q13 4 25 12Z"/></g>'
     +eLine("M289 369q10-45 33-84","#f2c87e",1.3,0.5)
     /* 提灯 */
     +'<path d="M238 336h24v7h-24zM240 343h20v26h-20zM236 369h28v7h-28z" fill="#0a0705"/>'
     +'<path d="M244 345h12v22h-12z" fill="#ffdc96"/>'
     +'<path d="M242 336q8-14 16 0" fill="none" stroke="#0a0705" stroke-width="2"/>'
     +eLine("M239 337h22M237 370h26","#ffe9b8",1.4,0.7)
     /* 法贝热彩蛋(advance 锚) */
     +'<ellipse cx="330" cy="262" rx="10.5" ry="14" fill="#e0bd6c"/><ellipse cx="330" cy="262" rx="10.5" ry="14" fill="url(#t3af)" opacity=".4"/>'
     +'<path d="M330 249v27M323 254q7 16 14 0" stroke="#b8873c" stroke-width="1.2" fill="none"/><path d="M327 245h6v5h-6z" fill="#e2c078"/>'
     +'<path d="M323 257q5-7 10-2-4 6-10 2Z" fill="#fffaea"/>'
     +eProp("gem",330,262,{r:11,star:0.32,cr:1.8,co:0.55})
     /* 坑道浮尘 */
     +'<g filter="url(#t3d)" fill="#c8b48e" opacity=".13"><ellipse cx="300" cy="308" rx="176" ry="66"/><ellipse cx="456" cy="392" rx="126" ry="52"/></g>')
    /* 前景:最近一道支架 + 右下散落的撬棍和碎砖 */
    +ly("fg",'<path d="M18 562V40h60v522ZM610 562V40h60v522ZM4 22h680v44H4Z" fill="#080604"/>'
     +'<path d="M18 562V40h60v522ZM610 562V40h60v522ZM4 22h680v44H4Z" fill="url(#t3bf)" opacity=".2"/>'
     +'<path d="M78 66L164 84L160 100L78 84Z" fill="#080604"/>'
     +eLine("M20 44V554M612 44V554M6 64h676M79 68L163 86","#a8853e",1.4,0.36)
     +'<g transform="rotate(-14 540 504)" fill="#0a0705"><path d="M470 500h124v11H470ZM594 496l18-4 4 12-20 6Z"/></g>'
     +eLine("M472 500.6h120","#c9a15a",1.2,0.34)
     +'<path d="M486 534l52-14 22 12-52 15Z M556 522l44-12 20 11-44 14Z M430 546l44-12 20 11-44 14Z" fill="#0a0705"/>'
     +'<path d="M0 524Q340 508 680 524L680 562L0 562Z" fill="#07050a" opacity=".82"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s3-hughes",season:3,no:"17",year:"1924",titleZh:"神父的下场",titleEn:"The priest's reckoning",
  taleZh:"为童年被侵犯复仇,迈克尔割喉处决了休斯神父(汤米授意),救回被绑架的幼子查理。",
  taleEn:"Avenging his abuse as a boy, Michael cuts Father Hughes's throat with Tommy's blessing — and they recover the kidnapped infant Charlie.",
  cast:["michael","hughes","tommy","charlie"],threads:[],hotspots:[{kind:"advance",x:352,y:268,prop:"knife"},{kind:"intel",x:258,y:376}],
  art:(function(){eReset();
   return svgScene(
    eDefs('<linearGradient id="h3w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93989b"/><stop offset="1" stop-color="#5b646a"/></linearGradient>'
     +ePats("h3a","#070910",0.6,1,-26,"fm")+ePats("h3b","#cfdae2",0.3,1,-60,"fm")+eFogF("h3d",12))
    /* 礼拜堂:一扇尖拱花窗是唯一光源,后墙十字架把影子拉过整面墙 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0a0c12"/><path d="M0 0h680v560H0Z" fill="url(#h3af)" opacity=".7"/>'
     +'<path d="M428 254V130Q428 58 496 58Q564 58 564 130V254Z" fill="url(#h3w)"/>'
     /* 铅条网格 + 一层排线压在玻璃上:窗只作背景,不许当主光斑 */
     +'<path d="M428 254V130Q428 58 496 58Q564 58 564 130V254Z" fill="url(#h3af)" opacity=".62"/>'
     +'<path d="M450 74v180M472 60v194M520 60v194M542 76v178M432 106h128M430 148h132M428 216h136" stroke="#0d1016" stroke-width="2" fill="none"/>'
     +'<path d="M428 178h136M492 58v196M452 200h88v54h-88z" stroke="#0d1016" stroke-width="4.5" fill="none"/>'
     +'<circle cx="496" cy="128" r="20" fill="none" stroke="#0d1016" stroke-width="4.5"/>'
     +'<path d="M414 254h164v12H414Z" fill="#0b0d12"/>'
     +eLine("M429 130Q429 59 495 59M414 255h162","#b9c6d0",1.5,0.42)
     /* 后墙十字架 + 被拉长的影子 */
     +'<path d="M286 120h20v128h-20zM262 154h68v18h-68z" fill="#080a0f"/>'
     +'<path d="M470 396l30-6 40 138-32 10ZM450 432l84-16 7 26-84 18Z" fill="#05070c" opacity=".62"/>'
     +eLine("M306 121V248M330 155v18M287 121h18M263 155h66","#8fa0ad",1.4,0.5)
     /* 侧廊的盲拱 */
     +'<path d="M126 300V196q0-34 32-34t32 34v104ZM206 300V206q0-30 28-30t28 30v94Z" fill="none" stroke="#12161d" stroke-width="2.6"/>')
    /* 中景:斜光柱切过刀刃、休斯的秃顶和襁褓一角,别处一律留黑 */
    +ly("mid",'<path d="M-30 352H710V562H-30Z" fill="#090b10"/><path d="M-30 352H710V562H-30Z" fill="url(#h3af)" opacity=".5"/>'
     +'<path d="M428 258h140L392 562H86Z" fill="#dae4ea" opacity=".1"/>'
     +'<path d="M470 258h60L332 562H206Z" fill="#e6eef2" opacity=".1"/>'
     +'<path d="M-30 352H710V356H-30Z" fill="#8b98a2" opacity=".16"/>'
     /* 襁褓里的查理:裹布横缠,只有朝窗的一角吃到光(intel 锚) */
     +'<ellipse cx="258" cy="392" rx="38" ry="10" fill="#080a0f"/>'
     +'<path d="M222 388q-6-20 13-28 24-10 46 3 17 10 10 21-9 12-36 11t-33-7Z" fill="#7e8b96"/>'
     +'<path d="M240 360q6 34 2 41M262 360q5 33 1 39" stroke="#0d1016" stroke-width="3" fill="none" opacity=".85"/>'
     +'<ellipse cx="276" cy="372" rx="9" ry="8" fill="#0d1016" opacity=".5"/>'
     +eLine("M223 384q-4-18 14-24 23-9 42 4","#cfdae2",1.6,0.62)
     /* 休斯:跪着的教袍剪影 —— 钟形袍摆 + 垂袖 + 后仰的头,喉咙正送到刀下 */
     +'<ellipse cx="330" cy="508" rx="76" ry="13" fill="#070910"/>'
     +'<path d="M256 508C258 458 268 432 288 414C298 405 306 400 316 398L370 404C384 412 392 424 398 442C408 468 410 490 410 508Z" fill="#050609"/>'
     +eShade(["M256 508C258 458 268 432 288 414C298 405 306 400 316 398L370 404C384 412 392 424 398 442C408 468 410 490 410 508Z",
       "M344 400L370 404C384 412 392 424 398 442C408 468 410 490 410 508h-66Z"],"h3bf",0.46)
     +'<path d="M292 430q-16 26-14 58l20 3q-2-30 12-54Z" fill="#050609"/>'
     +'<path d="M328 398q-5-14 7-21 12-7 22 1 9 7 3 19Z" fill="#080b11"/>'
     +'<ellipse cx="346" cy="374" rx="16" ry="12" fill="#161c24"/>'
     /* 罗马领:全幕第二亮的一小块 —— 有它这团黑才认得出是个神父 */
     +'<path d="M324 396l34 5-1 9-34-5Z" fill="#e8f1f6"/>'
     /* 袍摆左沿留一道黑缝,不让教袍和襁褓糊成一块 */
     +eLine("M286 420q-22 36-26 86","#000205",3,0.85)
     +eLine("M334 364q12-7 23 2M324 397l33 5","#f2f8fc",1.8,0.82)
     +eLine("M370 404q16 10 26 38 11 28 13 66","#cfe0ea",2.2,0.66)
     +'<path d="M186 478q54-26 130-16l6 20q-74-6-132 12Z" fill="#050609"/><path d="M188 480q54-24 128-15" fill="none" stroke="#8fa0ac" stroke-width="1.3" opacity=".34"/>'
     /* 迈克尔:立在他身后,面部全黑;缘光集中到他身上 —— 全幕的光该落在动手的人 */
     +eFig("stand",416,488,2.12,{col:"#040508",hat:"cap",pid:"h3bf",pid2:"h3bm",rim:"#eaf3f8",ro:0.72,rw:1.7,so:0.75})
     +'<g fill="#040508"><path d="M402 340q-18-22-40-38l-14 15q22 15 38 35Z"/>'
     +'<path d="M344 316q-4-16 0-28l17 3q-3 10 0 22Z"/><circle cx="352" cy="292" r="9"/></g>'
     /* 刀:全画最高亮点(advance 锚) */
     +'<path d="M345 296h15v-12h-15Z" fill="#0a0c11"/>'
     +'<path d="M340 284h25v-6h-25Z" fill="#8f9ea9"/>'
     +'<path d="M349 278L352 234L357 278Z" fill="#e6eef4"/>'
     +eLine("M352 236v40M403 341q-18-22-39-37","#ffffff",1.6,0.85)
     +eProp("knife",352,262,{r:13,star:0.3,cr:2,co:0.8,core:"#ffffff"})
     /* 光柱里的浮尘 */
     +'<g filter="url(#h3d)" fill="#c7d4dc" opacity=".13"><ellipse cx="388" cy="366" rx="128" ry="46"/><ellipse cx="286" cy="470" rx="118" ry="40"/></g>'
     +'<g fill="#e4edf2" opacity=".5"><circle cx="404" cy="322" r="1.6"/><circle cx="352" cy="392" r="1.4"/><circle cx="440" cy="300" r="1.2"/><circle cx="300" cy="430" r="1.5"/><circle cx="382" cy="452" r="1.2"/></g>')
    /* 前景:左侧哥特石柱压死画左;右下一架翻倒的烛台 */
    +ly("fg",'<path d="M2 562V-20h92v582Z" fill="#04050a"/><path d="M2 562V-20h92v582Z" fill="url(#h3bf)" opacity=".16"/>'
     +'<path d="M-12 150h118v42H-12ZM-8 508h110v54H-8Z" fill="#04050a"/>'
     +eLine("M-10 152h114M4 196V504M40 196V504M76 196V504M-6 510h106","#93a3af",1.4,0.34)
     +'<g transform="rotate(74 566 500)" fill="#05070b"><path d="M544 490h44v10h-44zM560 400h12v92h-12zM540 384h52v16h-52z"/></g>'
     +eLine("M545 490h42","#8b9aa6",1.2,0.3)
     +'<path d="M0 524Q340 508 680 524L680 562L0 562Z" fill="#04050a" opacity=".8"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s3-arrest",season:3,no:"18",year:"1924",titleZh:"出卖全家",titleEn:"Betraying the family",
  taleZh:"为换一桩更高层的交易,汤米设局让亚瑟、约翰、波莉、迈克尔悉数被捕,自己独留庄园。",
  taleEn:"For a deal with people above his enemies, Tommy lets Arthur, John, Polly and Michael all be arrested — and stands alone in the mansion.",
  cast:["tommy","arthur","john","polly","michael"],threads:[],hotspots:[{kind:"advance",x:240,y:338,prop:"badge"},{kind:"intel",x:430,y:208}],
  art:(function(){eReset();
   var D=function(ro){return{col:"#050403",hat:"cap",pid:"",pid2:"",rim:"#c9a763",ro:ro,rw:1.15};};
   /* 锻铁大门:一根根竖栅 + 矛尖 + 两道横档;左右各半扇,中间敞着让队伍穿过去 */
   var GATE=function(x0,n,dir){var s='',i,x;
    for(i=0;i<n;i++){x=x0+dir*i*26;s+='M'+(x-4)+' '+(206+i*4)+'h9v356h-9ZM'+(x+0.5)+' '+(190+i*4)+'l5.5 16h-11Z';}
    return s;};
   return svgScene(
    eDefs(ePats("a3a","#0a0805",0.6,1,-28,"f")+ePats("a3b","#ead4a0",0.32,1,-60,"f")
     +eGlowDef("a3g","#f2c274",0.5)+eFogF("a3f",13))
    /* 庄园立面全黑,只有一扇窗亮着 —— 窗里那个背手的小剪影就是汤米 */
    +ly("sky",'<path d="M0 0h680v312H0Z" fill="#1e2028"/><path d="M0 0h680v312H0Z" fill="url(#a3af)" opacity=".54"/>'
     +'<path d="M-30 312V128L60 96L180 74L340 62L500 74L620 96L710 128V312Z" fill="#0a0806"/>'
          +'<path d="M404 140h52v66h-52z" fill="#f0bd6a"/><path d="M398 206h64v10h-64z" fill="#080604"/>'
     +'<path d="M430 140v66M404 172h52" stroke="#4a3212" stroke-width="3" fill="none"/>'
     +'<path d="M420 206v-24q0-11 10-11t10 11v24Z"/><circle cx="430" cy="166" r="7"/>'
     +eLine("M399 207h62M405 141h50","#f8dfa6",1.5,0.7)
     +'<ellipse cx="430" cy="200" rx="96" ry="70" fill="url(#a3g)" opacity=".45"/>'
     /* 立面上零星几扇没点灯的窗 */
     )
    /* 中景:押解队列横穿车道,只有波莉走进了窗光,她仰起头 */
    +ly("mid",'<path d="M-30 306H710V562H-30Z" fill="#241b0e"/><path d="M-30 306H710V562H-30Z" fill="url(#a3af)" opacity=".4"/>'
     +'<path d="M378 308h104L556 562H286Z" fill="#c29a46" opacity=".3"/><ellipse cx="404" cy="442" rx="72" ry="20" fill="url(#a3g)" opacity=".5"/>'
     +'<path d="M-30 306H710V312H-30Z" fill="#8a6c34" opacity=".34"/>'
     /* 车道积水 */
     +'<ellipse cx="396" cy="502" rx="96" ry="16" fill="#c9a45e" opacity=".18"/>'
     +eFig("stand",240,438,1.78,{col:"#050403",hat:"police",pid:"",pid2:"",rim:"#cfad6a",ro:0.5,rw:1.15})
     +eFig("stand",296,436,1.76,D(0.44))
     +eFig("stand",348,441,1.78,D(0.46))
     +eFig("woman-dress",400,440,1.84,{col:"#060504",hat:"cloche",pid:"a3bf",pid2:"a3bf",rim:"#f6cf8a",ro:0.62,rw:1.3,so:0.7})
     +'<path d="M396 289q7-5 12 1-6 5-12-1Z" fill="#c9a05c"/>'
     +eFig("stand",452,435,1.76,D(0.46))
     +'<g fill="#050403"><path d="M486 320q20-17 40 0l7 82h-14l-2 36h-12l1-36h-8l1 36h-12l-2-36h-14Z"/>'
     +'<circle cx="506" cy="303" r="12"/><path d="M495 294q11-19 22 0v5h-22ZM491 298h30v7h-30Z"/></g>'
     +eLine("M527 322q5 42 6 80","#c9a763",1.1,0.4)
     /* 前铐的手腕与低垂的镣链 */
     +'<path d="M286 372q12-8 24 0M338 372q12-8 24 0M442 372q12-8 24 0" stroke="#0a0806" stroke-width="7" fill="none"/>'
     +eLine("M314 378q22 16 42 0M366 380q22 16 42 0M418 378q22 16 42 0","#cbaa66",1.5,0.44)
     /* 队首警察胸前的警徽(advance 锚) */
     +'<path d="M240 330l7 5-3 9h-8l-3-9Z" fill="#e8c274"/>'
     +eProp("badge",240,338,{g:"a3g",r:11,star:0.3})
     /* 地面薄雾 */
     +'<g filter="url(#a3f)" fill="#c3b391" opacity=".17"><ellipse cx="250" cy="448" rx="250" ry="24"/><ellipse cx="420" cy="512" rx="270" ry="22"/></g>')
    /* 前景:左右各半扇锻铁大门,把这一家人关在门里 */
    +ly("fg",'<path d="'+GATE(24,4,1)+GATE(656,4,-1)+'" fill="#050403"/>'
     +'<path d="M-30 262q78-14 148-6v16q-70-8-148 6ZM710 262q-78-14-148-6v16q70-8 148 6Z" fill="#050403"/>'
     +'<path d="M-30 190h34v372h-34ZM646 190h34v372h-34Z" fill="#040302"/>'
          +eLine("M6 194V556M661 194V556M-28 264q86-14 164-6","#a2854c",1.4,0.3)
          +'<path d="M0 528Q340 512 680 528L680 562L0 562Z" fill="#040302" opacity=".82"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s4-noose",season:4,no:"19",year:"1925",titleZh:"绞架下的圣诞",titleEn:"Christmas under the gallows",
  taleZh:"被捕的全家面临绞刑;平安夜,汤米在最后一刻换来赦免。",
  taleEn:"The arrested family faces the noose; on Christmas Eve, Tommy buys their pardons at the last moment.",
  cast:["tommy","arthur","polly","michael"],threads:[],hotspots:[{kind:"advance",x:412,y:238,prop:"key"},{kind:"intel",x:282,y:362}],
  art:(function(){eReset();
   /* 绳套:外圈一道黑晕、中间灰绳身、朝月亮那一侧再补一条亮弧 —— 黑底上要读出一个圈,得靠三层 */
   var NOOSE=function(cx,cy,rx,ry,rot){var e='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" transform="rotate('+rot+' '+cx+' '+cy+')"/>';
    return '<g fill="none" stroke="#04060b" stroke-width="13">'+e+'</g><g fill="none" stroke="#28323f" stroke-width="8">'+e+'</g>';};
   return svgScene(
    eDefs(ePats("n4a","#080a11",0.6,1,-28,"fm")+ePats("n4b","#cfdcea",0.34,1,-58,"fm")
     +eGlowDef("n4g","#cfe2f8",0.5)+eSmokeF("n4d",11))
    /* 狱墙与那一弯冷月 —— 全幕唯一光源,吊在绞架横梁下面 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0c0f17"/><path d="M0 0h680v560H0Z" fill="url(#n4af)" opacity=".55"/>'
     +'<g filter="url(#n4d)"><ellipse cx="146" cy="180" rx="84" ry="74" fill="#cfe0f4" opacity=".32"/></g>'
     +'<circle cx="146" cy="180" r="23" fill="#e8f1fc"/><circle cx="133" cy="172" r="21" fill="#0c0f17"/>'
     +'<path d="M-30 214H710V476H-30Z" fill="#141922"/><path d="M-30 214H710V476H-30Z" fill="url(#n4af)" opacity=".46"/>'
     +'<path d="M-30 204H710V218H-30Z" fill="#080b11"/>'
     +eLine("M-28 206h740","#a9c0d8",1.8,0.4)
     +eLine("M-30 268h740","#8fa3ba",1.1,0.2)
     /* 狱墙高处那扇带栏的小窗:唯一的开口,里面也是黑的 */
     +'<path d="M518 238h66v80h-66Z" fill="#04060c"/>'
     +'<path d="M540 238v80M562 238v80M518 278h66" stroke="#8298ae" stroke-width="2.2" fill="none" opacity=".5"/>'
     +eLine("M519 239h64M519 319h64","#b3c7dc",1.4,0.44))
    /* 中景:月光斜切下来,先落在活板门上,再落到绳套内圈和那一纸赦免令 */
    +ly("mid",'<path d="M-30 430H710V562H-30Z" fill="#0a0d14"/><path d="M-30 430H710V562H-30Z" fill="url(#n4af)" opacity=".44"/>'
     +'<path d="M-30 428H710V434H-30Z" fill="#7f93a9" opacity=".24"/>'
     /* 活板门:我们在门下仰看,只见一线台沿和整片前脸 */
     +'<path d="M166 356h318l36 16H146Z" fill="#1b232e"/>'
     +'<path d="M146 372h372v68H146Z" fill="#080b12"/>'
     /* 月光锥:从月亮下缘泼下来,只照亮活板门这一块 */
     +'<path d="M118 210L44 546h382L262 210Z" fill="#c6dbf2" opacity=".085"/>'
     +'<ellipse cx="272" cy="366" rx="158" ry="22" fill="url(#n4g)" opacity=".55"/>'
     +eLine("M168 357h314M148 373h368","#c3d8ee",1.6,0.55)
     /* 两扇门板之间那道缝(intel 锚)—— 人还站在上面,缝还没开 */
     +'<path d="M281 356l-8 84h-10l8-84Z" fill="#04060b"/>'
     +eLine("M282 359l-7 78","#d2e4f8",1.3,0.6)
     /* 两只空悬的绳套,还在微微摆:内圈吃到月光,外圈全黑 */
     +'<path d="M272 104q-8 46 0 82h9q-8-36 0-82Z" fill="#04060b"/>'
     +'<path d="M344 104q7 40 1 76h9q6-36-1-76Z" fill="#04060b"/>'
     +'<path d="M274 106q-7 44 0 78h5q-7-34 0-78Z" fill="#293441"/>'
     +'<path d="M346 106q6 38 0 72h5q6-34 0-72Z" fill="#293441"/>'
     +eLine("M275 108q-7 42 0 76M347 108q6 38 0 70","#cadeef",1.4,0.5)
     +NOOSE(282,214,17,25,-7)+NOOSE(352,204,16,23,6)
     +eLine("M266 204q-3 24 13 34M337 196q-3 22 13 31","#e2eefa",2.4,0.85)
     +'<path d="M271 182h22v14h-22ZM341 172h21v14h-21Z" fill="#04060b"/>'
     /* 亚瑟与迈克尔:头罩已摘,手还缚在身前,还不敢从活板门上挪一步 */
     +eFig("stand",232,356,1.86,{col:"#04060c",hat:"cap",pid:"n4bf",pid2:"n4bm",rim:"#cadeef",ro:0.6,rw:1.4,so:0.62})
     +eFig("stand",320,356,1.82,{col:"#04060c",hat:"cap",pid:"n4bf",pid2:"",rim:"#b3c7dc",ro:0.48,rw:1.25,so:0.55})
     +'<path d="M218 290h27v15h-27ZM306 292h26v15h-26Z" fill="#04060b"/>'
     +eLine("M219 291h25M307 293h24M246 302q30 13 60-1","#dceafa",1.6,0.66)
     /* 狱吏:半步之外,把那张纸举进月光里 */
     +eFig("stand",486,492,1.98,{col:"#03050a",hat:"police",pid:"n4bf",pid2:"",rim:"#9db2c8",ro:0.44,rw:1.25,so:0.5})
     +'<g fill="#03050a"><path d="M448 352L466 342L436 272L416 282Z"/><circle cx="422" cy="274" r="9"/></g>'
     +eLine("M450 350L465 341M424 279L440 271","#b3c7dc",1.4,0.5)
     /* 赦免令:全画最亮的一块,比绞索快了半分钟(advance 锚) */
     +'<path d="M384 206l52-12 16 56-54 14Z" fill="#f4f9fe"/>'
     +'<path d="M384 206l52-12 16 56-54 14Z" fill="url(#n4af)" opacity=".14"/>'
     +'<path d="M392 219l40-9M397 240l38-8" stroke="#8ba0b8" stroke-width="1.7" fill="none"/>'
     +eLine("M385 207l50-11 15 54","#ffffff",1.8,0.92)
     +eProp("key",412,238,{g:"n4g",r:13,star:0.32,cr:2.2,co:0.9,core:"#ffffff"}))
    /* 前景:绞架的立柱与横梁扣成一个 L,把这片狱院整个压住 */
    +ly("fg",'<path d="M-30 16H620V112H-30Z" fill="#03050a"/>'
     +'<path d="M16 20h84v542H16Z" fill="#03050a"/><path d="M100 112h60l-60 48Z" fill="#03050a"/>'
     +eLine("M100 24V556M-28 114h648M-28 18h650M102 116l54 43","#a9c0d8",1.8,0.5)
     +'<path d="M568 476h132v20H568ZM600 496h100v20H600Z" fill="#04060b"/>'
     +eLine("M570 477h128M602 497h96","#8296ae",1.3,0.34)
     +'<path d="M0 526Q340 510 680 526L680 562L0 562Z" fill="#03050a" opacity=".82"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s4-luca",season:4,no:"20",year:"1925",titleZh:"西西里复仇 卢卡·尚格莱特",titleEn:"The Changretta vendetta",
  taleZh:"纽约黑手党卢卡·尚格莱特渡海而来,为死去的父亲维森特与兄弟安吉尔向谢尔比一家索命。",
  taleEn:"New York mafioso Luca Changretta crosses the ocean to avenge his father Vicente and brother Angel against the whole Shelby family.",
  cast:["luca","tommy","vicente"],threads:[],hotspots:[{kind:"advance",x:388,y:330,prop:"knife"},{kind:"intel",x:238,y:388}],
  art:(function(){eReset();
   return svgScene(
    eDefs(ePats("l4a","#07090d",0.6,1,-26,"fm")+ePats("l4b","#e8c98c",0.3,1,-58,"fm")
     +eGlowDef("l4g","#f6cf86",0.62)+eFogF("l4f",12)
     +'<linearGradient id="l4r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0d193" stop-opacity=".26"/><stop offset="1" stop-color="#f0d193" stop-opacity="0"/></linearGradient>')
    /* 码头夜:唯一光源是他背后那盏煤气灯,所以人是纯逆光 —— 面孔全黑,只剩一圈边 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0d1016"/><path d="M0 0h680v560H0Z" fill="url(#l4af)" opacity=".6"/>'
     +'<ellipse cx="348" cy="128" rx="176" ry="150" fill="url(#l4g)"/>'
     +'<path d="M330 98h37v9h-37ZM346 84h6v14h-6Z" fill="#0a0d12"/>'
     +'<path d="M334 107h29v44h-29Z" fill="#0a0d12"/><path d="M339 112h19v34h-19Z" fill="#ffe0a2"/>'
     +'<path d="M344 148h9v312h-9Z" fill="#07090d"/>'
     +eLine("M335 108h27M340 113h17M345 152v300","#ffeec2",1.4,0.62)
     /* 远处那条客轮:一大块黑船体 + 一根歪着的烟囱 */
     +'<path d="M400 292q50-20 140-20h172v70H400Z" fill="#1b222c"/>'
     +'<path d="M402 292l11-70 25 4-6 66Z" fill="#1b222c"/><path d="M410 218h29v9h-29Z" fill="#0f151d"/>'
     +'<path d="M596 256h84v14h-84ZM618 240h42v16h-42Z" fill="#1b222c"/>'
     +'<path d="M528 224h5v50h-5ZM606 218h5v40h-5Z" fill="#1b222c"/>'
     +eLine("M402 293q50-20 138-20h172M404 290l10-66M598 257h80M529 226v46","#e2bf82",1.7,0.5)
     +'<g fill="#ffdc9c" opacity=".55"><circle cx="470" cy="306" r="3.2"/><circle cx="512" cy="304" r="2.8"/><circle cx="642" cy="300" r="2.8"/></g>')
    /* 中景:湿栈板把那点灯光反上来,三个人踩着它上岸 */
    +ly("mid",'<path d="M-30 320H710V366H-30Z" fill="#11151b"/>'
     +'<path d="M-30 360H710V562H-30Z" fill="#0a0d12"/><path d="M-30 360H710V562H-30Z" fill="url(#l4af)" opacity=".42"/>'
     +eLine("M-30 322h740M-30 362h740","#8c9aa8",1.2,0.28)
     +'<g stroke="#1d242e" stroke-width="3" fill="none"><path d="M-30 388h740M-30 418h740M-30 456h740M-30 504h740"/></g>'
     +'<g fill="url(#l4r)"><path d="M314 484h20l-7 74h-16ZM348 484h25l-9 74h-18ZM214 450h19l-6 58h-15ZM456 456h20l-7 62h-15Z"/></g>'
     /* 两名随从:半步之后,只是两团戴礼帽的黑 */
     +eFig("stand",236,452,1.98,{col:"#05070a",hat:"fedora",pid:"l4bf",pid2:"",rim:"#e0bd7e",ro:0.42,rw:1.2,so:0.4})
     +eFig("stand",470,458,2.04,{col:"#05070a",hat:"fedora",pid:"l4bf",pid2:"",rim:"#e6c684",ro:0.46,rw:1.25,so:0.42,flip:true})
     +eLine("M448 388q-10-40-4-72M494 386q10-40 4-72","#e0bd7e",1.3,0.3)
     /* 卢卡:正面立定,通身黑;帽檐、两侧肩线、大衣下摆各拾到一条边,面孔全黑 */
     +eFig("stand",340,486,2.62,{col:"#040609",hat:"fedora",pid:"l4bf",pid2:"",rim:"#f6d495",ro:0.5,rw:1.5,so:0.32})
     +eLine("M300 404Q290 350 303 303Q310 282 332 275M380 404Q390 350 377 303Q370 282 348 275","#f8d99e",2,0.74)
     +eLine("M303 416Q318 423 331 422M350 422Q364 423 377 416M310 251Q340 241 370 251","#ffeec2",1.7,0.6)
     +'<path d="M344 259l18-5 1 4-18 4Z" fill="#ffefc6"/>'
     /* 别在腰侧的那把刀,灯光只扫到刀柄与护手(advance 锚) */
     +'<path d="M352 330l26 9-16 44-18-7Z" fill="#0a0d12"/>'
     +'<path d="M359 315l24 9-5 14-24-9Z" fill="#b8925c"/><circle cx="388" cy="327" r="5" fill="#ffe9bc"/>'
     +eLine("M360 316l24 9M354 332l22 8","#fff4d8",1.9,0.85)
     +eProp("knife",388,330,{g:"l4g",r:11,star:0.26,cr:1.8,co:0.7,core:"#fff6e0"})
     /* 海雾贴着水线,烟囱那口残烟还没散 */
     +'<g filter="url(#l4f)"><ellipse cx="220" cy="342" rx="250" ry="16" fill="#9fb0be" opacity=".22"/>'
     +'<ellipse cx="576" cy="338" rx="150" ry="13" fill="#9fb0be" opacity=".18"/>'
     +'<ellipse cx="446" cy="176" rx="40" ry="22" fill="#7d8894" opacity=".3"/><ellipse cx="496" cy="140" rx="32" ry="17" fill="#7d8894" opacity=".2"/></g>')
    /* 前景:左边系缆桩与粗缆绳,右上吊车斜臂 —— 两件交叉,把这一步框死 */
    +ly("fg",'<path d="M204 396h44v166h-44Z" fill="#05070a"/>'
     +'<path d="M186 382q36-20 76 0l-4 16q-32-14-68 0Z" fill="#05070a"/>'
     +'<path d="M204 396h44v166h-44Z" fill="url(#l4bf)" opacity=".14"/>'
     +eLine("M188 383q34-18 72 0M206 402v154","#e0bd7e",1.7,0.54)
     +'<path d="M208 414q-66 44-238 22v32q184 22 244-28Z" fill="#05070a"/>'
     +eLine("M206 418q-64 42-234 20M208 442q-58 34-232 14","#c9a56e",1.6,0.4)
     +'<path d="M700 22L452 226l30 34L700 78Z" fill="#06080c"/>'
     +'<path d="M508 186l22 26M556 144l22 26M604 102l22 26" stroke="#3a3226" stroke-width="3" fill="none"/>'
     +eLine("M698 26L456 226M700 80L484 258","#c9a56e",1.5,0.4)
     +'<path d="M0 524Q340 508 680 524L680 562L0 562Z" fill="#05070a" opacity=".8"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s4-john",season:4,no:"21",year:"1925",titleZh:"门廊伏击 · John 之死",titleEn:"John's death",
  taleZh:"血仇的第一刀。门廊外机枪齐射,John Shelby 当场殒命,Michael 重伤。",
  taleEn:"The first blow of the vendetta — machine guns rake the doorstep; John Shelby dies where he stands, Michael gravely wounded.",
  cast:["john","michael","luca"],threads:[],hotspots:[{kind:"advance",x:300,y:392,prop:"bullet"},{kind:"intel",x:368,y:222}],
  art:(function(){eReset();
   /* 枪口焰:八芒星,长短芒交替。内外两层同相位,才是一团火。
      坐标取整 —— 这个半径下小数位看不出来,省下的字节让门廊那边的光有得加 */
   var FLASH=function(cx,cy,r,k){var p='',i,a,rr;
    for(i=0;i<16;i++){a=i*Math.PI/8+k;rr=(i%2?r*0.26:r*(i%4?0.64:1));
     p+=(i?'L':'M')+Math.round(cx+Math.cos(a)*rr)+' '+Math.round(cy+Math.sin(a)*rr);}
    return p+'Z';};
   return svgScene(
    eDefs(ePats("j4a","#0a0710",0.62,1,-26,"fm")+ePats("j4b","#f2c078",0.3,1,-58,"fm")
     +eGlowDef("j4g","#ffb648",0.7)+eSmokeF("j4d",12))
    /* 宅邸立面:门楣上一只冬青环,楼上一扇窗刚亮 —— 屋里的人已经听见了 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0d0a12"/><path d="M0 0h680v560H0Z" fill="url(#j4af)" opacity=".62"/>'
     +'<path d="M84 96h512v344H84Z" fill="#090710"/><path d="M64 74h552v26H64Z" fill="#06040a"/>'
     +'<path d="M148 130h56v76h-56Z" fill="#5a4020"/><path d="M176 130v76M148 168h56" stroke="#0d0a08" stroke-width="4" fill="none"/>'
     +eLine("M149 131h54M66 100h548","#c08a48",1.4,0.32)
     +'<path d="M244 176h248v28H244Z" fill="#05030a"/><path d="M264 204h192v208H264Z" fill="#170f0b"/>')
    /* 中景:两团枪焰从画面下角往上打光 —— 门廊只有朝下的那些面吃到光,其余全黑 */
    +ly("mid",'<path d="M-30 438H710V562H-30Z" fill="#0a070c"/><path d="M-30 438H710V562H-30Z" fill="url(#j4af)" opacity=".5"/>'
     +'<path d="M72 506L268 76h180L318 500Z" fill="#ffb04a" opacity=".05"/>'
     +'<path d="M612 494L416 76h-180L368 500Z" fill="#ffb04a" opacity=".05"/>'
     +'<ellipse cx="150" cy="486" rx="156" ry="82" fill="url(#j4g)" opacity=".38"/>'
     +'<ellipse cx="606" cy="492" rx="124" ry="66" fill="url(#j4g)" opacity=".32"/>'
     /* 门廊:立柱、门楣、门板,一律只在下缘勾一条底光 */
     +'<path d="M276 204h26v208h-26ZM434 204h26v208h-26Z" fill="#040308"/>'
     +'<path d="M276 336h26v76h-26ZM434 336h26v76h-26Z" fill="#38240f"/>'
     +'<path d="M268 398h42v16h-42ZM426 398h42v16h-42Z" fill="#553714"/>'
     +eLine("M270 400h38M428 400h38M278 412V338M300 412V338M436 412V338M458 412V338M246 204h244","#f6c274",1.7,0.44)
     +'<path d="M312 238h112v20H312Z" fill="#040308"/><path d="M328 258h80v154h-80Z" fill="#3b2911"/>'
     +'<path d="M328 296h80v44h-80Z" fill="#4e3415"/><path d="M328 336h80v76h-80Z" fill="#7d5222"/>'
     /* 门洞里的一汪光:约翰倒在这里,焦点该落在这块,不在画外角上 */
     +'<ellipse cx="368" cy="392" rx="86" ry="66" fill="url(#j4g)" opacity=".46"/>'
     +eLine("M314 258h108M330 412h76M330 338h76","#ffc978",2,0.68)
     +'<path d="M430 414l32-34v34Z" fill="#120c06" opacity=".75"/><path d="M274 414l28-32v32Z" fill="#120c06" opacity=".75"/>'
     /* 门板上溅起的弹孔与木屑 */
     +'<g fill="#ffe0a4"><circle cx="342" cy="300" r="2.8"/><circle cx="392" cy="312" r="2.6"/><circle cx="398" cy="284" r="2"/><circle cx="350" cy="356" r="2.3"/></g>'
     +'<g fill="#c9954e" opacity=".62"><path d="M342 300l8-11 2 12ZM392 312l10-8v10ZM350 356l-9-8 10-2Z"/></g>'
     /* 门楣的冬青环(intel 锚):只有下缘拾到底光 */
     +'<g fill="none" stroke="#132218" stroke-width="10"><circle cx="368" cy="222" r="19"/></g>'
     +'<g fill="#1b2f20"><path d="M350 206l12 8-12 6ZM386 206l-12 8 12 6ZM362 240l6-11 6 11Z"/></g>'
     +'<g fill="#8d2016"><circle cx="354" cy="234" r="2.8"/><circle cx="382" cy="232" r="2.5"/></g>'
     +eLine("M350 231a19 19 0 0 0 36-2","#e8a95a",1.8,0.6)
     /* 台阶:三级,每一级只有踏面前缘是亮的 */
     +'<path d="M300 412h136l12 16H288Z" fill="#0b0810"/><path d="M286 428h164l14 18H272Z" fill="#0d0912"/>'
     +eLine("M302 413h132M288 429h160M274 447h188","#ffc06a",2,0.66)
     /* 迈克尔:中弹扑跌在台阶下,人已经横在地上了 */
     +eFig("kneel-fallen",188,474,1.82,{col:"#040308",hat:"cap",pid:"j4bf",pid2:"",rim:"",so:0.34})
     +eLine("M254 432Q258 447 239 456Q215 467 194 470M120 470q28-18 64-36M276 434q12 10 14 18","#ffc472",1.6,0.6)
     /* 约翰:身体后折、单臂甩起,帽子已经飞脱 —— 底光只舔到他朝下的那一面 */
     +eFig("fall",404,412,1.82,{col:"#040308",hat:"hair",pid:"j4bf",pid2:"",rim:"",so:0.38,flip:true})
     +eLine("M353 306Q368 326 400 357Q419 352 430 361M366 296q-24 20-46 44M400 332q34 16 58 30","#ffe0a0",2,0.8)
     +eLine("M380 292q34 4 68 12M398 410h18","#ffbe66",1.4,0.52)
     +'<g transform="translate(298,240) rotate(-52) scale(1.7)">'+eHat("cap","#050308")+'</g>'
     +eLine("M290 252q14-12 26-8","#f2b862",1.6,0.55)
     /* 跳起来的那枚弹壳(advance 锚) */
     +'<g transform="rotate(38 300 392)"><path d="M295 387h11v10h-11Z" fill="#e8b45e"/><path d="M306 389h3v6h-3Z" fill="#fff0c8"/></g>'
     +eProp("bullet",300,392,{g:"j4g",r:8,star:0.2,cr:1.6,co:0.8,core:"#fff8e2"})
     /* 硝烟:两口枪各自吐出来的一团,还贴在地上 */
     +'<g filter="url(#j4d)"><ellipse cx="170" cy="432" rx="70" ry="34" fill="#9a856a" opacity=".24"/>'
     +'<ellipse cx="528" cy="422" rx="64" ry="32" fill="#9a856a" opacity=".2"/></g>')
    /* 前景:两团星芒枪焰 + 枪管前段 —— 枪手不入画,只见火舌 */
    +ly("fg",'<path d="M-26 558l92-48 11 20-92 48Z" fill="#040308"/>'
     +'<path d="M706 546l-92-42-10 20 92 42Z" fill="#040308"/>'
     +eLine("M-24 560l90-47M704 548l-90-41","#f6c880",1.8,0.62)
     /* 芒收短、压到 55%:枪焰在画外角上,不该是全幅最亮的东西 —— 那个位置属于门廊 */
     +'<path d="'+FLASH(74,504,50,0.2)+'" fill="#ffc760" opacity=".55"/>'
     +'<path d="'+FLASH(608,492,47,-0.24)+'" fill="#ffc760" opacity=".55"/>'
     +'<path d="'+FLASH(74,504,23,0.2)+'" fill="#ffeab6" opacity=".55"/>'
     +'<path d="'+FLASH(608,492,21,-0.24)+'" fill="#ffeab6" opacity=".55"/>'
     +'<path d="M0 534Q340 518 680 534L680 562L0 562Z" fill="#040308" opacity=".5"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s4-gold",season:4,no:"22",year:"1926",titleZh:"金家父子与拳赛",titleEn:"The Golds and the fight",
  taleZh:"汤米引入吉普赛枪手 Aberama 与拳手 Bonnie;Bonnie 在终局拳台击败 Goliath;另一头是 Jessie Eden 的工运。",
  taleEn:"Tommy brings in the Romani gunman Aberama and the boxer Bonnie, who beats Goliath in the ring — while Jessie Eden's strike simmers.",
  cast:["aberama","bonnie","tommy","jessie"],threads:[],hotspots:[{kind:"advance",x:396,y:268,prop:"glove"},{kind:"intel",x:452,y:372}],
  art:(function(){eReset();
   /* 看台在光锥外,只剩一排帽子的起伏 —— 一条路径连着走完,比一顶顶画省一大截 */
   var CROWD=function(y,x0,n,w,h,btm,col){var d='M'+x0+' '+y,i;
    for(i=0;i<n;i++) d+='q'+(w/2)+' -'+h+' '+w+' 0';
    return '<path d="'+d+'V'+btm+'H'+x0+'Z" fill="'+col+'"/>';};
   /* 围绳:四边八股,一条 d 走完,再用同一条 d 补缘光 */
   var RP='M156 214L420 188M156 236L420 210M420 188L452 380M420 210L452 400M98 422L452 380M98 442L452 400M98 422L156 214M98 442L156 236';
   return svgScene(
    eDefs(ePats("g4a","#0a0705",0.6,1,-26,"fm")+ePats("g4b","#f0d59c",0.32,1,-58,"fm")
     +eGlowDef("g4g","#ffdf9e",0.5)+eSmokeF("g4d",11))
    /* 吊灯光锥之外全是黑:一排帽海、两三只举起的手臂,再远处是金家营地的篷顶与篝火 */
    +ly("sky",'<path d="M0 0h680v560H0Z" fill="#0a0806"/><path d="M0 0h680v560H0Z" fill="url(#g4af)" opacity=".62"/>'
     +'<path d="M36 152q36-32 74 0" stroke="#2c2117" stroke-width="4" fill="none"/>'
     +'<ellipse cx="124" cy="154" rx="20" ry="12" fill="url(#g4g)" opacity=".5"/><circle cx="124" cy="154" r="3.2" fill="#f0842c"/>'
     +'<path d="M182 200l7-52 11 3-5 50ZM452 198l-6-50 11-3 6 52Z" fill="#120d09"/>'
     +'<g fill="#120d09"><circle cx="194" cy="146" r="7"/><circle cx="450" cy="146" r="7"/></g>'
     +CROWD(200,-30,14,46,26,258,"#100c08")
     +eLine("M108 200q23-26 46 0M246 200q23-26 46 0M430 200q23-26 46 0","#7d6742",1.5,0.36))
    /* 中景:硬光锥罩住台面,看台全黑;台上是 Bonnie 打出去的那一拳 */
    +ly("mid",'<path d="M240 64L30 532h620L448 64Z" fill="#f6e4b4" opacity=".1"/>'
     +'<path d="M156 258L420 232L452 428L98 470Z" fill="#4a3618"/>'
     +'<path d="M156 258L420 232L452 428L98 470Z" fill="url(#g4af)" opacity=".34"/>'
     +'<ellipse cx="300" cy="352" rx="176" ry="106" fill="url(#g4g)" opacity=".42"/>'
     +eLine("M157 259L419 233M419 233L451 427M451 427L99 469M99 469L157 259","#f2cc84",1.7,0.5)
     /* 四根角柱 + 八股围绳 */
     +'<path d="M150 200h14v60h-14ZM414 174h14v60h-14ZM446 366h14v64h-14ZM92 408h14v64h-14Z" fill="#0c0806"/>'
     +'<path d="'+RP+'" stroke="#0d0906" stroke-width="6" fill="none"/>'
     +eLine('M156 236L420 210L452 400L98 442Z',"#e0bd76",1.5,0.42)
     +eLine("M152 204h10M416 178h10M448 370h10M94 412h10","#f2cc84",1.6,0.5)
     /* Aberama:台角外倚着绳看,半个身子在光锥边上 */
     +eFig("stand",112,506,1.9,{col:"#060504",hat:"fedora",pid:"g4bf",pid2:"",rim:"#e8c584",ro:0.44,rw:1.3,so:0.4,flip:true})
     /* Goliath:巨躯后倒,整个人已经压到围绳外面去了 */
     +'<g transform="rotate(20 430 392)">'
     +eFig("fall",430,392,2.05,{col:"#050403",hat:"none",pid:"g4bf",pid2:"g4bm",rim:"#f0c882",ro:0.5,rw:1.4,so:0.55})+'</g>'
     /* Bonnie:弓步直拳打满,裸上身,背肌那条线全在光里 */
     +eFig("box-swing",314,378,1.95,{col:"#080604",hat:"none",pid:"g4bf",pid2:"g4bm",rim:"#ffe0a2",ro:0.68,rw:1.6,so:0.72})
     +eLine("M328 318q22-8 44 4M300 352q-18 10-30 26","#ffe8bc",1.8,0.6)
     /* 打出去的那只拳套(advance 锚) */
     +'<circle cx="396" cy="268" r="13" fill="#8d3a18"/><circle cx="396" cy="268" r="13" fill="url(#g4bf)" opacity=".5"/>'
     +'<path d="M386 260q10-6 20 0M390 276q8 4 14-2" fill="none" stroke="#3a1408" stroke-width="2.4"/>'
     +eLine("M386 262a13 13 0 0 1 18-2","#ffe4ae",2,0.85)
     +eProp("glove",396,268,{g:"g4g",r:10,star:0.14,cr:2,co:0.6,core:"#fff4d8"})
     /* 场内烟草薄霾 + 台面震起的松香尘 */
     +'<g filter="url(#g4d)"><ellipse cx="300" cy="404" rx="152" ry="42" fill="#e8d5a8" opacity=".2"/>'
     +'<ellipse cx="206" cy="330" rx="104" ry="30" fill="#e8d5a8" opacity=".16"/>'
     +'<ellipse cx="392" cy="188" rx="240" ry="46" fill="#c9b48a" opacity=".12"/></g>'
     +'<g fill="#fff0c8" opacity=".55"><circle cx="268" cy="378" r="1.8"/><circle cx="344" cy="396" r="1.6"/><circle cx="392" cy="356" r="1.6"/></g>')
    /* 前景:上缘切进来的吊灯罩,右下两道围绳斜切,绳上搭着一条毛巾 */
    +ly("fg",'<path d="M188-40h312v34q0 68-156 68T188-6Z" fill="#05040a"/>'
     +eLine("M190 0q0 62 154 62T498 0","#f2cc84",2.2,0.62)
     +'<ellipse cx="344" cy="72" rx="70" ry="20" fill="url(#g4g)" opacity=".6"/>'
     +'<path d="M-30 452L468 388M-30 476L470 410" stroke="#08060a" stroke-width="7" fill="none"/>'
     +eLine("M-30 452L468 388M-30 476L470 410","#e2c384",1.7,0.55)
     +'<path d="M436 372l26 6-6 52-26-8Z" fill="#cbb489"/><path d="M436 372l26 6-6 52-26-8Z" fill="url(#g4af)" opacity=".3"/>'
     +eLine("M437 374l24 6M434 400l25 6","#fff2d0",1.7,0.7)
     +'<path d="M0 528Q340 512 680 528L680 562L0 562Z" fill="#05040a" opacity=".72"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s4-mp",season:4,no:"23",year:"1926",titleZh:"复仇终局 + 当选议员",titleEn:"Vendetta's end & elected MP",
  taleZh:"诈死的亚瑟枪杀 Luca;汤米在海滩枪击身患癌症的 Alfie;并靠出卖共产党名单当选下议院议员。",
  taleEn:"A faked-dead Arthur shoots Luca; Tommy guns down the cancer-ridden Alfie on the beach; and wins a seat in Parliament by selling out the communists.",
  cast:["tommy","arthur","luca","alfie"],threads:[],hotspots:[{kind:"advance",x:316,y:308,prop:"gun"},{kind:"intel",x:432,y:382}],
  art:(function(){eReset();
   return svgScene(
    eDefs(ePats("m4a","#242b34",0.55,1,-24,"fm")+ePats("m4b","#e8eef2",0.3,1,-58,"fm")
     +'<linearGradient id="m4s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4854"/><stop offset=".7" stop-color="#8e9ca8"/><stop offset="1" stop-color="#e2e9ee"/></linearGradient>'
     +eFogF("m4f",12))
    /* 海平线那一线灰白天光是全画唯一的光 —— 所以两个人只能是剪影 */
    +ly("sky",'<path d="M0 0h680v192H0Z" fill="url(#m4s)"/><path d="M0 0h680v192H0Z" fill="url(#m4af)" opacity=".26"/>'
     +'<path d="M-30 186H710V232H-30Z" fill="#78848f"/><path d="M-30 180H710V189H-30Z" fill="#eef4f8"/>'
     +eLine("M-30 186h740","#ffffff",1.7,0.62)
     /* 远处 margate 栈桥,淡得只剩一道横线和几条腿 */
     +'<path d="M470 168h180v9H470Z" fill="#5e6a76" opacity=".5"/>'
     +'<path d="M488 177v10M518 177v10M548 177v10M578 177v10M608 177v10M638 177v10" stroke="#5e6a76" stroke-width="3" opacity=".45" fill="none"/>'
     +'<path d="M636 148h18v20h-18Z" fill="#5e6a76" opacity=".45"/>'
     /* 两只低翔的海鸥 */
     +'<path d="M240 126q10-9 17 0q7-9 17 0M300 100q8-7 14 0q6-7 14 0" fill="none" stroke="#2b333d" stroke-width="2.6"/>')
    /* 中景:潮退后的湿滩把天光整片反上来,两人隔着四步空沙 */
    +ly("mid",'<path d="M-30 228H710V288H-30Z" fill="#6a7580"/><path d="M-30 288H710V362H-30Z" fill="#5c6671"/>'
     +'<path d="M-30 362H710V448H-30Z" fill="#4d5762"/><path d="M-30 448H710V562H-30Z" fill="#333c47"/>'
     +'<path d="M-30 228H710V562H-30Z" fill="url(#m4af)" opacity=".26"/>'
     +eLine("M-30 254q180 10 350 2t360-4M-30 320q190 12 350 2t360-6M-30 402q170 14 350 0t360-8M-30 500q180 16 350 0t360-10","#e2ebf0",1.5,0.22)
     /* 两人在湿沙上的倒影,被水面拉长又抹碎 */
     +'<g fill="#20272f" opacity=".28"><path d="M222 438h40l-14 74h-18ZM462 396h34l-12 62h-15Z"/></g>'
     /* 汤米:侧身平举手枪 —— 枪管上缘是他身上唯一亮的一条线 */
     +eFig("stand-gun-raised",240,437,1.9,{col:"#111820",hat:"cap",pid:"m4bf",pid2:"",rim:"#dae4ea",ro:0.34,rw:1.2,so:0.26})
     +eLine("M306 300h31M258 300q10-8 22-6","#ffffff",2,0.8)
     +eProp("gun",316,308,{r:9,star:0.14,cr:2,co:0.7,core:"#ffffff"})
     /* 阿尔菲:拄杖面对枪口不闪不避,大衣被海风掀起一角 */
     +'<path d="M500 322q32 12 44 42l-16 26q-14-34-40-44Z" fill="#111820"/>'
     +eFig("stand",478,396,1.62,{col:"#111820",hat:"fedora",pid:"m4bf",pid2:"",rim:"#e2ebf0",ro:0.42,rw:1.3,so:0.26,flip:true})
     +eLine("M501 324q32 12 43 40M459 250Q478 231 497 250","#f0f6fa",1.9,0.66)
     /* 杖:杖头与杖尖各拾到一点海光,杖尖那一点就是 intel 锚 */
     +'<path d="M453 292l7 2-23 90-7-2Z" fill="#0f151c"/><circle cx="457" cy="288" r="6" fill="#0f151c"/>'
     +eLine("M454 296l6 2M457 282a6 6 0 0 1 5 6","#ffffff",1.9,0.85)
     +'<ellipse cx="433" cy="384" rx="11" ry="3.4" fill="#20272f" opacity=".5"/>'
     +eLine("M424 383q9-4 18 0","#f4f9fc",1.8,0.8)
     /* 海面薄雾:枪还没响,画的是响之前 */
     +'<g filter="url(#m4f)"><ellipse cx="290" cy="220" rx="340" ry="19" fill="#e6edf2" opacity=".42"/>'
     +'<ellipse cx="566" cy="208" rx="180" ry="13" fill="#e6edf2" opacity=".3"/></g>')
    /* 前景:左下一列朽烂的防波木桩斜着退向海里,几丛滨草 */
    +ly("fg",'<path d="M2 396h42v166H2ZM56 424h32v138H56ZM100 448h24v114h-24ZM136 464h18v98h-18Z" fill="#0d131a"/>'
     +'<path d="M2 396l14-10 12 8 16-6v14L28 398l-12 8-14-6ZM56 424l10-8 12 6 10-4v10l-10 6-12-6-10 6ZM100 448l8-6 8 6 8-4v8l-8 4-8-4-8 4Z" fill="#0d131a"/>'
     +eLine("M4 392l12-8 12 8M58 420l10-6 10 6M4 400V556M58 428V552M102 452V548","#c3d0da",1.6,0.4)
     +'<path d="M22 424q56 12 116 6" fill="none" stroke="#0d131a" stroke-width="5"/>'
     +'<g fill="#0d131a"><path d="M170 562q-8-46 4-74 2 30 10 74ZM192 562q-2-40 12-62-4 26 0 62ZM60 562q-10-34 0-56 0 24 8 56Z"/></g>'
     +eLine("M174 556q-6-38 0-64M196 556q0-32 8-50","#b8c6d2",1.4,0.34)
     +'<path d="M0 522Q340 504 680 522L680 562L0 562Z" fill="#0d131a" opacity=".72"/>')
   ,{tone:0.13,vig:0});})()},
 {id:"s5-crash",season:5,no:"24",year:"1929",titleZh:"华尔街股灾",titleEn:"The Wall Street Crash",
  taleZh:"黑色星期二,迈克尔抗命未及时套现,谢尔比家的财富一夜蒸发大半。",
  taleEn:"On Black Tuesday, Michael's defiance keeps the money in — and much of the Shelby fortune vanishes overnight.",
  cast:["tommy","michael"],threads:[],hotspots:[{kind:"advance",x:340,y:168,prop:"coin"},{kind:"intel",x:250,y:300}],
  art:(function(){eReset();
   var CRV="M162 194L206 170L250 182L296 138L334 130L352 200L378 258L420 244L470 272L520 260L578 278L644 292",
       WDG="M334 130L352 200L378 258L420 244L470 272L520 260L578 278L644 292V308H334Z";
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
     /* 断崖下的排线楔:线本身只是一条刻上去的墨迹,暴跌靠这块阴影读出来 */
     +'<path d="'+WDG+'" fill="url(#kabm)" opacity=".26"/>'
     +'<path d="'+CRV+'" fill="none" stroke="#6a2018" stroke-width="1.6"/>')
    /* 中景:两人 → 桌 → 行情机 → 纸带 → 绿罩灯 */
    +ly("mid",eFig("turn-back",272,522,2.52,{col:"#0a0705",hat:"cap",pid:"kaaf",pid2:"kaam",rim:"#f2cf8c",ro:0.62,rw:1.7,so:0.85})
     +eFig("stand",470,602,3.05,{col:"#080503",hat:"cap",pid:"kaaf",pid2:"kaam",rim:"#f8dc9e",ro:0.78,rw:2.1,so:0.9,flip:true})
     /* 帽檐与肩线接住台灯的光(灯在两人之间,各自受光的是朝灯的那一侧)
        —— 焦点是这两个人,不是墙上那条线 */
     +eLine("M288 290q6 10-2 22M278 314q14 2 22 12","#f4d494",2.2,0.72)
     +eLine("M452 318q-8 12 0 28M458 348q-14 6-20 16","#f8dc9e",2.4,0.78)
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
