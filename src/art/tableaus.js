/* === 数据 === */
/* 种子场景 tableau:2026-08 用 scene-kit 重拼(构图/配色沿用已验证概念稿),吃 .ly 视差 + 铜版罩面 */
function SVG_PROLOGUE(){ /* 小石南地黄昏:烟囱林 + 落日 + 马背上的托米 */
 return svgScene(
  bg([['#241a16',160],['#5e2e1d',70],['#8f3f1f',55],['#c2592a',60]])
 +moon(520,312,30,'#efb24a')
 +chimney(60,210,26)+chimney(120,180,22)+chimney(180,220,20)
 +chimney(430,200,24)+chimney(486,230,18)+chimney(600,210,26)
 +ly('mid',smoke(132,158,0.95)+smoke(442,178,0.8)+smoke(612,184,0.85))
 +ground(345,'#100d0a')
 +ly('fg','<ellipse cx="330" cy="466" rx="250" ry="62" fill="#c2592a" opacity="0.15"/>')
 +ly('fg','<rect x="-30" y="345" width="740" height="6" fill="#1c1611"/>')
 +horse(308,478,'#070605',false,1.25)
 +figS(312,418,'cap',0.44,'#070605')
 ,{tone:0.115});
}
function SVG_GUNS(){ /* 军械库夜:吊灯光锥 + 板条箱 + 箱上的刘易斯机枪 + 两名把风 */
 return svgScene(
  bg([['#171a20',560]])
 +ly('sky','<g stroke="#20242c" stroke-width="2"><line x1="-30" y1="130" x2="710" y2="130"/><line x1="-30" y1="210" x2="710" y2="210"/><line x1="-30" y1="290" x2="710" y2="290"/></g>')
 +ly('mid','<line x1="500" y1="0" x2="500" y2="100" stroke="#3a3526" stroke-width="2"/><circle cx="500" cy="110" r="11" fill="#f2c45a"/>'
   +'<polygon points="500,110 405,500 595,500" fill="#f2c45a" opacity="0.07"/>')
 +ly('mid','<g fill="#5a4226" stroke="#382911" stroke-width="3"><rect x="268" y="350" width="150" height="120"/><rect x="150" y="400" width="90" height="70"/><rect x="446" y="406" width="86" height="64"/></g>'
   +'<g stroke="#382911" stroke-width="2"><line x1="268" y1="390" x2="418" y2="390"/><line x1="268" y1="430" x2="418" y2="430"/><line x1="318" y1="350" x2="318" y2="470"/><line x1="368" y1="350" x2="368" y2="470"/></g>'
   +'<g fill="#14110d"><rect x="286" y="332" width="120" height="9"/><circle cx="326" cy="325" r="13"/><rect x="286" y="334" width="14" height="18"/></g>')
 +ly('fg',figT(167,490,140,34,'cap','#0c0a08')+figT(517,490,140,34,'cap','#0c0a08'))
 +ground(472,'#0e1014')
 );
}
function SVG_GRACE(){ /* 慈善晚宴:拱廊 + 吊灯 + 黑衣人与米色裙 + 血星与血痕 */
 return svgScene(
  bg([['#1a1417',380]])
 +windowsRow(80,250,[60,170,440,550],70,'#241a1e')
 +ly('mid','<g fill="#3a2a1c" opacity="0.55"><rect x="68" y="90" width="54" height="230" rx="26"/><rect x="178" y="90" width="54" height="230" rx="26"/>'
   +'<rect x="448" y="90" width="54" height="230" rx="26"/><rect x="558" y="90" width="54" height="230" rx="26"/></g>')
 +ly('mid','<line x1="340" y1="34" x2="340" y2="70" stroke="#3a2e1c" stroke-width="2"/>'
   +'<g fill="#e7b860"><circle cx="340" cy="78" r="6"/><circle cx="320" cy="92" r="4"/><circle cx="360" cy="92" r="4"/>'
   +'<circle cx="330" cy="104" r="3.5"/><circle cx="350" cy="104" r="3.5"/><circle cx="340" cy="110" r="3.5"/></g>')
 +ground(380,'#241a1c')
 +ly('fg','<g stroke="#15080a" stroke-width="2" opacity="0.5"><line x1="330" y1="380" x2="320" y2="560"/><line x1="360" y1="380" x2="372" y2="560"/></g>')
 +ly('fg',figT(375,460,140,36,'cap','#0d0a0b'))
 +ly('fg','<polygon points="298,332 330,332 344,460 286,460" fill="#d3c8b8"/>'
   +'<rect x="305" y="306" width="20" height="24" fill="#b89a78"/>'
   +'<rect x="301" y="300" width="28" height="12" fill="#241a14"/><rect x="299" y="308" width="7" height="22" fill="#241a14"/><rect x="324" y="308" width="7" height="22" fill="#241a14"/>')
 +ly('fg','<polygon points="322,350 330,368 350,364 334,378 340,398 322,386 306,398 312,376 298,366 318,368" fill="#b01b16"/>'
   +'<rect x="320" y="380" width="4" height="34" fill="#8f1410"/>')
 ,{tone:0.105});
}
function SVG_RUBY(){ /* 雾中枪口(s5-fog):灰阶雾街 + 枯树 + 雾里的鬼影 + 抬枪的人 */
 return svgScene(
  bg([['#595e63',160],['#6b7075',120],['#7d8287',120],['#8b9095',160]])
 +ly('sky','<line x1="-30" y1="380" x2="710" y2="380" stroke="#6a6f74" stroke-width="3" opacity="0.6"/>')
 +ly('mid','<g fill="#aeb4b8"><rect x="-30" y="286" width="740" height="72" opacity="0.15"/><ellipse cx="150" cy="330" rx="250" ry="34" opacity="0.13"/><ellipse cx="560" cy="316" rx="210" ry="28" opacity="0.11"/></g>')
 +ly('mid','<g fill="#4a4e52" opacity="0.5"><rect x="566" y="260" width="12" height="160"/><polygon points="572,260 540,220 548,260"/>'
   +'<polygon points="572,260 604,216 596,260"/><polygon points="572,240 552,206 572,230"/></g>')
 +ly('mid','<g opacity="0.32">'+figT(406,450,140,28,'','#d2d7db')+'</g>')
 +ly('fg',figT(319,472,150,38,'','#3a3e42')
   +'<g fill="#3a3e42"><polygon points="330,312 356,288 362,296 336,322"/><rect x="350" y="280" width="14" height="10"/></g>'
   +'<circle cx="296" cy="332" r="3" fill="#d2702f"/>')
 +ly('fg','<g fill="#c2c8cc"><ellipse cx="210" cy="432" rx="270" ry="44" opacity="0.16"/><ellipse cx="560" cy="470" rx="250" ry="50" opacity="0.15"/>'
   +'<rect x="-30" y="490" width="740" height="72" opacity="0.13"/></g>')
 ,{tone:0.075,vig:0.9});
}
function SVG_FINALE(){ /* 烈火与重生:燃烧的箭屋(火苗吃 fx-fire 舔动) + 月亮 + 白马上的托米 */
 return svgScene(
  bg([['#0b0d12',130],['#141821',80],['#0b0d12',350]])
 +moon(600,90,26,'#cdd2c4')
 +chimney(372,170,20,'#0a0807',220)+chimney(540,170,20,'#0a0807',220)
 +ly('mid','<g fill="#0a0807"><rect x="350" y="270" width="250" height="180"/><polygon points="350,270 475,210 600,270"/></g>'
   +'<g fill="#f2a83a"><rect x="378" y="308" width="34" height="34"/><rect x="438" y="308" width="34" height="34"/>'
   +'<rect x="498" y="308" width="34" height="34"/><rect x="438" y="368" width="34" height="56"/></g>')
 +ly('mid',fire(382,270,1)+fire(461,270,1.35)+fire(546,270,1.18))
 +ly('mid','<g fill="#f2b134"><rect x="420" y="170" width="4" height="4"/><rect x="500" y="140" width="4" height="4"/>'
   +'<rect x="470" y="120" width="3" height="3"/><rect x="540" y="180" width="3" height="3"/></g>')
 +ly('mid',smoke(462,172,2.7))
 +ground(450,'#08090d')
 +ly('fg','<ellipse cx="150" cy="440" rx="92" ry="42" fill="#39404a" opacity="0.5"/>')
 +horse(147,462,'#e8e6df',true,1.1)
 +figS(140,406,'cap',0.4,'#15110e')
 );
}
/* ===================== v4 T19 · 封面「卷宗桌面」 =====================
   v1 那张几何剪影天际线下线。取而代之的是一张正俯视的办公桌:牛皮案卷夹当题板,
   四张铜版肖像钉在夹面上沿、被一根红线串起来,赔率单 / 怀表 / 剃刀帽 / 弹壳 / 烟灰缸
   散在桌上,左上角一盏绿罩台灯压下一池暖光。语汇沿用 engrave-kit(形=墨块,
   体积=clipPath 排线,轮廓=单侧缘光),肖像直接调 portraitSvg() —— 与全站同源,
   不再另画一套人。全幅只有一个 filter(烟)。

   画法只有一份,构图有两套:CV_LAY.d 桌面 1920×1045 / CV_LAY.m 竖屏 390×844。
   两张表里全是坐标,道具函数一个字节都不重复。

   题字与三张纸签(= 三个入口按钮)**不在 SVG 里**:它们是 HTML 层,靠 #title 上的
   --ck/--cx/--cy 换算贴回画面坐标(见 screens.js coverFit / styles.css §封面)——
   按钮必须是真 <button>(handler / i18n / 焦点 / 过渡都挂在上面),
   而 <text> 里的按钮什么都不是。 */

/* 桌面木纹:横向板缝 + 板内蜿蜒长纹 + 偶尔一个节疤。种子固定 → 每次刷新同一张桌子。 */
function cvWood(w,h,seed){
 var r=idRand(seed),s='',i,j,COL=['#191208','#150f07','#1b1309','#161008'],n=Math.ceil(h/150);
 for(i=0;i<n+1;i++){
  var y=Math.round(i*150+(r()*20-10));
  s+='<rect x="0" y="'+y+'" width="'+w+'" height="160" fill="'+COL[i%4]+'"/>'
   +'<path d="M0 '+y+'H'+w+'" stroke="#050302" stroke-width="2.5" opacity=".8" fill="none"/>'
   +'<path d="M0 '+(y+2.5)+'H'+w+'" stroke="#7a6338" stroke-width="1" opacity=".14" fill="none"/>';
  for(j=2+Math.floor(r()*2);j>0;j--){
   var gy=y+30+r()*100,a=20+r()*40;
   s+='<path d="M-20 '+gy.toFixed(0)+' Q '+(w*0.25).toFixed(0)+' '+(gy-a/2).toFixed(0)+' '+(w*0.5).toFixed(0)+' '+gy.toFixed(0)
    +' T '+(w+20)+' '+(gy+(r()*14-7)).toFixed(0)+'" stroke="#060402" stroke-width="'+(0.8+r()*0.9).toFixed(2)+'" opacity=".4" fill="none"/>';
  }
  if(r()>0.55){
   var kx=(r()*w).toFixed(0),ky=(y+40+r()*80).toFixed(0);
   s+='<ellipse cx="'+kx+'" cy="'+ky+'" rx="'+(8+r()*8).toFixed(0)+'" ry="'+(4+r()*4).toFixed(0)+'" fill="none" stroke="#060402" stroke-width="1.4" opacity=".45"/>'
    +'<ellipse cx="'+kx+'" cy="'+ky+'" rx="3.5" ry="1.8" fill="#060402" opacity=".5"/>';
  }
 }
 return s;
}

/* 怀表:基点 = 表心(r≈46)。链子由构图处画。光源在左上 → 暗排线压右下,缘光只走左上。
   指针停在 4:50 —— 加里森的关门时刻。 */
function cvWatch(x,y,s,ns){
 var FACE='M-33 0a33 33 0 1 0 66 0a33 33 0 1 0 -66 0Z',tk='',i;
 for(i=0;i<12;i++){
  var a=i*Math.PI/6,r1=(i%3==0?25:28);
  tk+='<path d="M'+(Math.sin(a)*r1).toFixed(1)+' '+(-Math.cos(a)*r1).toFixed(1)
    +'L'+(Math.sin(a)*31).toFixed(1)+' '+(-Math.cos(a)*31).toFixed(1)+'"/>';
 }
 return '<g transform="translate('+x+','+y+') scale('+s+')">'
  +'<ellipse cx="6" cy="8" rx="49" ry="45" fill="#000" opacity=".45"/>'
  +'<circle r="46" fill="#6e5426"/><circle r="43" fill="#b8913f"/><circle r="35" fill="#d8c69c"/>'
  +'<rect x="-4" y="-53" width="8" height="8" rx="2" fill="#8a6f33"/><circle cy="-58" r="6" fill="none" stroke="#8a6f33" stroke-width="3"/>'
  +'<g stroke="#3a2c14" stroke-width="2" stroke-linecap="round">'+tk+'</g>'
  +'<path d="M0 4L-13 -18" stroke="#2b2015" stroke-width="3.4" stroke-linecap="round"/>'
  +'<path d="M0 4L10 22" stroke="#2b2015" stroke-width="2.4" stroke-linecap="round"/>'
  +'<circle r="3.2" fill="#8a6f33"/>'
  +eShade([FACE,'M8 -32A33 33 0 0 1 8 32L33 20A33 33 0 0 0 33 -6Z'],ns+'kf',0.5)
  +'<path d="M14 -41A43 43 0 0 1 14 41L30 33A35 35 0 0 0 33 -28Z" fill="#4a3416" opacity=".55"/>'
  +eLine('M-32 -30A44 44 0 0 1 10 -44','#f6e3ae',2,0.7)+'</g>';
}

/* 剃刀鸭舌帽(俯视):基点 = 帽心。呢面拱顶 + 中扣 + 硬檐朝 -x。
   檐里那片缝进去的剃刀只露一个亮角 —— 整张封面的传说都在那 8 个像素上。 */
function cvCap(x,y,s,rot,ns){
 var BODY='M-86 6Q-88 -52 -26 -66Q40 -78 74 -44Q96 -20 84 14Q70 48 8 54Q-58 60 -80 30Q-87 20 -86 6Z',sm='',i,E=[[-76,-34],[10,-70],[80,-30]];
 for(i=0;i<3;i++) sm+='<path d="M'+(E[i][0]*0.22).toFixed(0)+' '+(E[i][1]*0.22-4).toFixed(0)
   +'Q'+(E[i][0]*0.62).toFixed(0)+' '+(E[i][1]*0.62-14).toFixed(0)+' '+E[i][0]+' '+E[i][1]+'"/>';
 return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')">'
  +'<ellipse cx="8" cy="12" rx="98" ry="68" fill="#000" opacity=".45"/>'
  +'<path d="M-84 -2Q-124 14 -128 44Q-104 62 -60 56Q-80 34 -80 14Z" fill="#100b06"/>'
  +eLine('M-126 42Q-102 58 -62 54','#c9a878',2.4,0.6)
  +eLine('M-88 2Q-120 16 -125 40','#6b5636',1.4,0.5)
  +'<path d="M-112 34L-88 26L-92 40Z" fill="#d6c8a0"/><path d="M-111 33L-92 27" stroke="#fffbe8" stroke-width="1.6" opacity=".95"/>'
  +'<path d="'+BODY+'" fill="#221910"/>'
  +eShade([BODY,BODY],ns+'kx',0.5)
  +eShade([BODY,'M-86 6Q-88 -52 -26 -66Q30 -75 60 -52L30 -30Q-20 -52 -60 -10Z'],ns+'kf',0.55)
  +'<path d="M84 14Q70 48 8 54Q-30 58 -58 44Q-10 44 30 30Q66 16 74 -10Q84 -4 84 14Z" fill="#0a0603" opacity=".6"/>'
  +'<g stroke="#050302" stroke-width="2" opacity=".45" fill="none">'+sm+'</g>'
  +'<circle cx="0" cy="-2" r="6" fill="#100b06"/><circle cx="-2" cy="-4" r="1.8" fill="#a08b5c"/>'
  +eLine('M-86 4Q-88 -52 -26 -66Q40 -78 74 -44','#c9a878',2.6,0.65)+'</g>';
}

/* 直剃刀(半开):基点 = 轴销,刃从轴销向上翻开 38° */
function cvRazor(x,y,s,rot){
 return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')">'
  +'<ellipse cx="10" cy="6" rx="66" ry="14" fill="#000" opacity=".4"/>'
  +'<path d="M0 -2L96 12Q108 14 106 24Q104 34 92 32L-2 14Q-10 12 -8 4Q-6 -2 0 -2Z" fill="#241709"/>'
  +'<path d="M1 0L95 14" stroke="#c9a878" stroke-width="2" opacity=".75" fill="none"/>'
  +'<path d="M-4 12L92 30" stroke="#060402" stroke-width="2.2" opacity=".8" fill="none"/>'
  +'<circle r="3.8" fill="#b8913f"/><circle cx="96" cy="21" r="2.8" fill="#b8913f"/>'
  +'<g transform="rotate(-38)"><path d="M6 -4L84 -4Q92 -4 92 4L92 12L10 12Q4 12 4 4Z" fill="#d6c8a0"/>'
  +'<path d="M6 -4L84 -4Q92 -4 92 2L6 2Z" fill="#8a7d58"/>'
  +'<path d="M10 12L90 12" stroke="#fffbe8" stroke-width="2" opacity=".95"/>'
  +'<path d="M84 -4Q98 -6 99 6L92 12Z" fill="#d6c8a0"/></g></g>';
}

/* 赔率单一叠:基点 = 主单中心。行情不是印的,是墨迹速记 —— 左列名目、右列赔率,
   其中一行被红笔划掉了(今晚已经有人输过一次)。 */
function cvSlips(x,y,s,rot,ns){
 var g='',i;
 for(i=0;i<7;i++) g+='<path d="M-64 '+(-52+i*22)+'H70"/>';
 return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')">'
  +'<rect x="-66" y="-92" width="150" height="200" fill="#000" opacity=".4" transform="translate(6,8) rotate(4)"/>'
  +'<g transform="rotate(7)"><rect x="-80" y="-86" width="146" height="192" fill="#b39c6e"/>'
  +'<rect x="-80" y="-86" width="146" height="192" fill="url(#'+ns+'sf)" opacity=".35"/></g>'
  +'<rect x="-72" y="-96" width="150" height="200" fill="#cbb488"/>'
  +'<rect x="-72" y="-96" width="150" height="26" fill="#7c1f17"/>'
  +'<text x="3" y="-78" text-anchor="middle" font-family="\'Courier New\',monospace" font-size="13" letter-spacing="2" fill="#eed9b4">'
  +nT('赔 率 单','ODDS SHEET')+'</text>'
  +'<g stroke="#8a744e" stroke-width=".8" opacity=".7">'+g+'<path d="M8 -62V96" opacity=".5"/></g>'
  +'<g stroke="#2b2015" stroke-width="2" stroke-linecap="round" opacity=".82" fill="none">'
  +'<path d="M-60 -58q8 -4 14 0M-42 -59h12M-58 -36h20M-34 -37q6 3 10 0M-60 -14h16M-40 -15h8M-58 8q10 -4 18 0M-60 30h14M-42 30h10M-58 52h22M-60 74h12M-44 74h14"/>'
  +'<path d="M20 -60l8 6M28 -60l-8 6M40 -59h14M20 -37h10M36 -38l6 8M20 -14h14M40 -16q6 4 0 8M22 8h8M36 6l8 10M20 30h12M38 29h10M22 52l8 8M22 60l8 -8M20 74h10M36 73h12"/></g>'
  +'<path d="M-64 -15L-30 -13" stroke="#a3231d" stroke-width="2.4" opacity=".8"/>'
  +eShade('M-72 44L78 44L78 104L-72 104Z',ns+'sf',0.4)
  +eLine('M-72 -96H78','#efe0b6',1.4,0.6)+'</g>';
}

/* 烟灰缸 + 还点着的那支烟:基点 = 缸心。烟带是全幅唯一的 filter —— 近黑的桌面上
   不给烟一层模糊,它就只是一条白线;而这张封面需要有人刚坐在这里。 */
function cvAsh(x,y,s,ns,fid,gid){
 return '<g transform="translate('+x+','+y+') scale('+s+')">'
  +'<ellipse cx="5" cy="6" rx="38" ry="34" fill="#000" opacity=".45"/>'
  +'<circle r="36" fill="#241a10"/><circle r="27" fill="#0f0a06"/>'
  +eShade(['M-36 0a36 36 0 1 0 72 0a36 36 0 1 0 -72 0Z','M6 -34A36 36 0 0 1 14 34L36 20A36 36 0 0 0 30 -22Z'],ns+'kf',0.5)
  +eLine('M-34 -12A36 36 0 0 1 -8 -35','#a08b5c',2,0.6)
  +'<path d="M-6 -6q4 -2 8 0l3 6q-7 3 -14 0Z" fill="#3a352c" opacity=".8"/>'
  +'<g transform="rotate(-14)"><rect x="-64" y="-4" width="58" height="8" rx="3" fill="#cfc2a0"/>'
  +'<path d="M-64 -3H-8" stroke="#f4ead0" stroke-width="1.6" opacity=".7"/>'
  +'<rect x="-14" y="-4" width="8" height="8" fill="#b8913f" opacity=".8"/>'
  +'<rect x="-70" y="-3.4" width="8" height="6.8" fill="#7a7266"/>'
  +'<ellipse class="cv-ember" cx="-73" cy="0" rx="3.4" ry="3.6" fill="#ff9640"/><circle cx="-73" cy="0" r="1.4" fill="#ffe9c0"/></g>'
  +'<ellipse cx="-70" cy="-14" rx="34" ry="25" fill="url(#'+gid+')"/>'
  +'<g class="cv-smoke" filter="url(#'+fid+')">'
  +'<path d="M-70 -18Q-84 -52 -66 -84Q-50 -112 -70 -148Q-76 -162 -70 -176Q-58 -158 -62 -136Q-66 -112 -52 -92Q-40 -64 -58 -40Q-66 -28 -64 -18Z" fill="#d8cbaa" opacity=".5"/>'
  +'<path d="M-68 -30Q-56 -66 -70 -100Q-78 -122 -68 -142Q-62 -124 -64 -104Q-64 -76 -60 -48Z" fill="#efe4c4" opacity=".3"/></g></g>';
}

/* 火漆封:基点 = 封心。压进蜡里的是一枚马蹄铁(吉普赛护符,和账页页脚同源)。 */
function cvSeal(x,y,s,rot){
 var B='M-32 -2Q-38 -20 -22 -29Q-10 -37 6 -33Q14 -38 20 -30Q36 -24 33 -6Q38 2 31 8Q28 22 10 27Q-6 33 -20 24Q-33 18 -32 -2Z';
 return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')">'
  +'<path d="'+B+'" transform="translate(4,5)" fill="#000" opacity=".55"/><path d="'+B+'" fill="#6e1610"/>'
  +'<path d="M-25 -5Q-28 -20 -13 -26Q3 -32 16 -24Q27 -17 25 -1Q23 14 9 20Q-9 26 -20 15Q-26 8 -25 -5Z" fill="#9c221b"/>'
  +'<circle r="16" fill="none" stroke="#b8443a" stroke-width="1.4" opacity=".8"/>'
  +'<g fill="none" stroke-linecap="round" transform="scale(.62) translate(0,3)">'
  +'<g stroke="#4a0d08" stroke-width="4"><path d="M-13-17V-1a13 13 0 0 0 26 0v-16"/><path d="M-13-17h6.5M13-17H6.5" stroke-width="5"/></g>'
  +'<path d="M-11-15V-1a11 11 0 0 0 22 0v-14" stroke="#c4574a" stroke-width="1.2" opacity=".8"/></g>'
  +'<path d="M-21 -13Q-9 -25 7 -22" stroke="#d67a66" stroke-width="2.2" fill="none" opacity=".85"/>'
  +'<path d="M22 4Q18 17 3 22" stroke="#3a0a06" stroke-width="3.4" fill="none" opacity=".7"/>'
  +'<ellipse cx="-38" cy="16" rx="4" ry="3" fill="#8e1f16"/><ellipse cx="30" cy="-28" rx="3" ry="2.4" fill="#8e1f16"/></g>';
}

function cvPin(x,y){
 return '<g transform="translate('+x+','+y+')"><circle cx="1.5" cy="2" r="6.5" fill="#000" opacity=".4"/>'
  +'<circle r="6.5" fill="#b8913f"/><circle r="2.6" fill="#6e5426"/><circle cx="-2" cy="-2.2" r="1.4" fill="#f8ecc8"/></g>';
}
function cvCasing(x,y,rot){
 return '<g transform="translate('+x+','+y+') rotate('+rot+')">'
  +'<ellipse cx="1.5" cy="2" rx="4.6" ry="10" fill="#000" opacity=".4"/>'
  +'<rect x="-3.6" y="-10" width="7.2" height="20" rx="1.4" fill="#b8913f"/>'
  +'<rect x="-3.6" y="-10" width="2.6" height="20" fill="#f0d79a" opacity=".7"/>'
  +'<ellipse cy="10" rx="3.6" ry="2" fill="#6e5426"/></g>';
}
/* 铜版肖像照片:基点 = 相框中心。里头就是全站那张 portraitSvg —— 封面上认得的这四张脸,
   点进去还是同样四张脸,不另画一套。 */
function cvPhoto(id,cap,x,y,s,rot){
 return '<g transform="translate('+x+','+y+') rotate('+rot+') scale('+s+')">'
  +'<rect x="-43" y="-45" width="98" height="112" fill="#000" opacity=".45"/>'
  +'<rect x="-48" y="-50" width="96" height="110" fill="#e6d9b4"/>'
  +'<svg x="-43" y="-45" width="86" height="84" viewBox="0 0 86 84">'+portraitSvg(id)+'</svg>'
  +'<text x="0" y="53" text-anchor="middle" font-family="\'Courier New\',monospace" font-size="11" fill="#2b2117">'+cap+'</text></g>';
}
/* 证物红线:同一条 d 画三遍 —— 影 / 主 / 高光。少了任何一层它都会读成"一条红线段"。 */
function cvThread(d){
 return '<path d="'+d+'" transform="translate(1.5,2.5)" stroke="#2a0906" stroke-width="3.4" fill="none" opacity=".5"/>'
  +'<path d="'+d+'" stroke="#9c2b20" stroke-width="2.4" fill="none"/>'
  +'<path d="'+d+'" transform="translate(-0.6,-1)" stroke="#d0574a" stroke-width=".9" fill="none" opacity=".55"/>';
}
/* 案卷夹:基点 = 中心。w×h 是夹体;题字由 HTML 层压上来。
   o: {tab 标签舌 / sx,sy,srot,ss,sop 机密章 / tie 缠绳扣两点 / ft,fs 档案号} */
function cvFolder(w,h,ns,o){
 var hw=w/2,hh=h/2,
  F='M'+(-hw)+' '+(-hh+8)+'Q'+(-hw)+' '+(-hh)+' '+(-hw+8)+' '+(-hh)+'H'+(hw-8)+'Q'+hw+' '+(-hh)+' '+hw+' '+(-hh+8)
   +'V'+(hh-8)+'Q'+hw+' '+hh+' '+(hw-8)+' '+hh+'H'+(-hw+8)+'Q'+(-hw)+' '+hh+' '+(-hw)+' '+(hh-8)+'Z',
  t0=o.tie[0],t1=o.tie[1],q=(t1-t0)/4;
 return '<rect x="'+(-hw+10)+'" y="'+(-hh+14)+'" width="'+w+'" height="'+h+'" rx="8" fill="#000" opacity=".5"/>'
  +'<rect x="'+(-hw-7)+'" y="'+(-hh-5)+'" width="'+(w+14)+'" height="'+(h+12)+'" rx="9" fill="#9a824f"/>'
  +(o.tab? '<path d="M'+(-hw+30)+' '+(-hh-26)+'H'+(-hw+210)+'L'+(-hw+222)+' '+(-hh+6)+'H'+(-hw+22)+'Z" fill="#b39a63"/>'
   +'<text x="'+(-hw+118)+'" y="'+(-hh-6)+'" text-anchor="middle" font-family="\'Courier New\',monospace" font-size="15" letter-spacing="3" fill="#4a381c">SHELBY&#160;CO.&#160;LTD.</text>':'')
  +'<path d="'+F+'" fill="#cfbb8b"/>'
  +eShade([F,'M'+(hw-120)+' '+(-hh)+'H'+hw+'V'+hh+'H'+(hw-40)+'Q'+(hw-70)+' '+(hh*0.4)+' '+(hw-120)+' '+(-hh)+'Z'],ns+'df',0.5)
  +eShade([F,'M'+(-hw)+' '+(hh-90)+'Q0 '+(hh-130)+' '+hw+' '+(hh-70)+'V'+hh+'H'+(-hw)+'Z'],ns+'dm',0.55)
  +eLine('M'+(-hw+4)+' '+(hh-30)+'V'+(-hh+8)+'Q'+(-hw+4)+' '+(-hh+4)+' '+(-hw+10)+' '+(-hh+4)+'H'+(hw-60),'#efe0b6',1.6,0.55)
  +'<path d="M'+(-hw+40)+' '+(-hh)+'Q'+(-hw+52)+' 0 '+(-hw+38)+' '+hh+'" stroke="#8a744e" stroke-width="1.2" fill="none" opacity=".5"/>'
  +'<ellipse cx="'+(hw-90)+'" cy="'+(-hh+70)+'" rx="26" ry="18" fill="#8a6f42" opacity=".22"/>'
  +'<ellipse cx="'+(-hw+90)+'" cy="'+(hh-46)+'" rx="34" ry="12" fill="#8a6f42" opacity=".16"/>'
  +'<circle cx="'+(hw-34)+'" cy="'+t0+'" r="9" fill="#a98e5f" stroke="#6b5636" stroke-width="1.4"/>'
  +'<circle cx="'+(hw-34)+'" cy="'+t1+'" r="9" fill="#a98e5f" stroke="#6b5636" stroke-width="1.4"/>'
  +'<path d="M'+(hw-34)+' '+t0+'q13 '+q+' 0 '+(q*2)+'q-13 '+q+' 0 '+(q*2)+'M'+(hw-34)+' '+t0+'q-13 '+q+' 0 '+(q*2)+'q13 '+q+' 0 '+(q*2)+'" stroke="#5a422a" stroke-width="2.4" fill="none"/>'
  +'<g transform="translate('+o.sx+','+o.sy+') rotate('+o.srot+') scale('+(o.ss||1)+')" opacity="'+o.sop+'">'
  +'<rect x="-92" y="-25" width="184" height="50" fill="none" stroke="#a3231d" stroke-width="3.4"/>'
  +'<text y="11" text-anchor="middle" font-family="\'Courier New\',monospace" font-weight="bold" font-size="'+nT(27,18)+'" letter-spacing="'+nT(12,1.5)+'" fill="#a3231d">'
  +nT('机 密','CONFIDENTIAL')+'</text></g>'
  +'<text x="'+(-hw+30)+'" y="'+(hh-26)+'" font-family="\'Courier New\',monospace" font-size="'+o.fs+'" letter-spacing="2" fill="#5a4326">'+o.ft+'</text>';
}
/* 绿罩台灯:只露一角,真正的主角是它压在桌面上那一池光(cv-lamp 缓慢呼吸)。 */
function cvLamp(x,y,s,gid){
 return '<g transform="translate('+x+','+y+') scale('+s+')">'
  +'<ellipse class="cv-lamp" cx="60" cy="90" rx="330" ry="230" fill="url(#'+gid+')"/>'
  +'<path d="M-150 -60Q30 -90 120 30Q60 74 -30 60Q-130 40 -150 -60Z" fill="#0c1a10"/>'
  +'<path d="M-150 -60Q30 -90 120 30" stroke="#3f6b4a" stroke-width="4" fill="none" opacity=".8"/>'
  +'<path d="M-40 42Q40 66 116 28" stroke="#f2d489" stroke-width="5" fill="none" opacity=".9"/>'
  +'<path d="M-30 52Q40 74 110 40" stroke="#caa64a" stroke-width="2.4" fill="none" opacity=".5"/></g>';
}

/* ---- 两套构图表 ---------------------------------------------------------
   表里只有坐标。改构图 = 改这张表,不用碰上面任何一个道具函数。
   ov 段是 HTML 层(题字 / 三张纸签 / 中EN 票根)在同一套画面坐标里的位置,
   由 screens.js 读走 —— 画与字共用一张表,才不会各漂各的。 */
var CV_LAY={
 d:{w:1920,h:1045,sd:'cv-desk-d',pk:[1.35,1.5,1],pdg:4,pdw:1.15,pdl:0.62,pds:2.9,po:'.14',vo:'.38',ve:'.82',
    smk:6,lgo:0.4,dy:-17,dr:1.6,
    lamp:[120,40,1.15],ash:[1568,196,1.08],slip:[380,590,1.12,-8],
    chain:'M620 742Q500 780 430 830Q382 866 354 872',cw:[5.4,2.6],
    watch:[320,862,1.06],cap:[1662,812,1.18,16],razor:[1408,912,1.3,-6],
    cas:[[548,402,24],[578,430,-40],[1364,316,62]],
    fold:[960,505,-2,720,440],
    fo:{tab:0,sx:-258,sy:136,srot:-12,sop:0.48,tie:[46,118],fs:14,
        ft:'FILE&#160;No.&#160;001&#160;&#183;&#160;BIRMINGHAM&#160;1919&#8211;1934'},
    ph:[[700,300,1.5,-5],[876,322,1.5,3.5],[1052,298,1.5,-3],[1228,320,1.5,4.5]],
    th:['M700 228Q788 268 876 252Q964 236 1052 226Q1140 216 1228 250',
        'M700 228Q560 300 452 470Q412 532 398 574',
        'M1228 250Q1338 400 1310 556Q1300 620 1254 652'],
    pin:[[700,228],[876,252],[1052,226],[1228,250],[398,574]],
    seal:[1244,654,1.35,14],
    dust:[[820,300,.14],[1010,240,.1],[700,430,.12],[1180,420,.09],[890,560,.1],[1290,300,.08]],
    ov:{tx:960,ty:452,rot:-2,hs:74,hls:14,rw:40,ss:19,sls:4,
        st:[960,790,326,76,30,-1.4],fr:[788,894,190,44,16,1.6],rs:[1006,898,170,44,16,-1.2],
        lg:[960,972],uy:790,uh:216,top:205}},
 m:{w:390,h:844,sd:'cv-desk-m',pk:[1,1.1,0.8],pdg:3.4,pdw:1,pdl:0.52,pds:2.5,po:'.13',vo:'.4',ve:'.85',
    smk:4,lgo:0.38,dy:-9,dr:1.2,
    lamp:[-10,-6,0.62],ash:[354,196,0.72],slip:[46,690,0.82,-9],
    chain:'M132 786Q214 810 292 806',cw:[4,2],
    watch:[328,808,0.74],cap:[382,460,0.72,34],razor:null,
    cas:[[112,214,18],[300,662,-52]],
    fold:[195,432,-1.6,348,392],
    fo:{tab:1,sx:-78,sy:140,srot:-8,ss:0.6,sop:0.4,tie:[-60,8],fs:11,
        ft:'FILE&#160;No.&#160;001&#160;&#183;&#160;1919&#8211;1934'},
    ph:[[104,292,0.94,-5],[288,302,0.94,4],[130,402,0.94,3],[262,412,0.94,-3.5]],
    th:['M104 246Q196 274 288 258','M104 246Q80 320 130 358','M288 258Q322 330 262 368'],
    pin:[[104,246],[288,258],[130,358],[262,368]],
    seal:[318,596,0.92,12],
    dust:[[120,180,.13],[260,140,.1],[80,340,.1],[330,300,.08]],
    ov:{tx:195,ty:474,rot:-1.6,hs:34,hls:6,rw:14,ss:11,ssEn:9,sls:2,
        st:[195,648,240,60,23,-1.2],fr:[52,728,140,38,13,1.6],rs:[212,731,128,38,13,-1.4],
        lg:[195,788],uy:648,uh:176,top:232}}
};
var CV_CAST=[['tommy','T. SHELBY'],['polly','P. GRAY'],['alfie','A. SOLOMONS'],['campbell','C.I. CAMPBELL']];

/* SVG_COVER(portrait) —— portrait 为真时出竖屏那一套。
   入场("落桌"):cv-s 的元素带一个 --cd 延时依次落到桌上,cv-f 的淡进来。
   延时全部写在这里而不是 CSS 里 —— 顺序是构图的一部分(夹子先落地,照片才钉得上去)。*/
function SVG_COVER(portrait){
 eReset();
 var P=portrait?CV_LAY.m:CV_LAY.d,ns=portrait?'mv':'cv',W=P.w,H=P.h,i,g,d;
 var defs=eDefs(
   ePats(ns+'a','#d8c69c',0.3,P.pk[0],-34)
  +ePats(ns+'d','#241a0e',0.5,P.pk[1],-30,'fm')
  +ePats(ns+'k','#e8d3a0',0.4,P.pk[2],-34,'fx')
  +ePat(ns+'sf',-62,P.pk[0]*3.3,0.8,'#6e5a36',0.5)
  /* 铜版罩面按幅面另发一份(全局 pd-halftone 的密度是给 680 宽的幕用的,
     铺到 1920 上会细成一层灰) */
  +'<pattern id="'+ns+'pd" width="'+P.pdg+'" height="'+P.pdg+'" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">'
  +'<line x1="1" y1="-1" x2="1" y2="'+(P.pdg+1)+'" stroke="#080502" stroke-width="'+P.pdw+'"/>'
  +'<line x1="'+P.pds+'" y1="-1" x2="'+P.pds+'" y2="'+(P.pdg+1)+'" stroke="#f0e2be" stroke-width="'+P.pdl+'" stroke-opacity="0.62"/></pattern>'
  +'<radialGradient id="'+ns+'pool" cx="'+(portrait?0.46:0.42)+'" cy="'+(portrait?0.3:0.36)+'" r="'+(portrait?0.8:0.72)+'">'
  +'<stop offset="0" stop-color="#f2c877" stop-opacity=".26"/><stop offset="0.55" stop-color="#d9a955" stop-opacity=".1"/>'
  +'<stop offset="1" stop-color="#d9a955" stop-opacity="0"/></radialGradient>'
  +'<radialGradient id="'+ns+'vig" cx="'+(portrait?0.5:0.46)+'" cy="'+(portrait?0.4:0.42)+'" r="'+(portrait?0.85:0.78)+'">'
  +'<stop offset="0.42" stop-color="#070301" stop-opacity="0"/><stop offset="0.78" stop-color="#070301" stop-opacity="'+P.vo+'"/>'
  +'<stop offset="1" stop-color="#070301" stop-opacity="'+P.ve+'"/></radialGradient>'
  +eGlowDef(ns+'g','#ffb455',0.5)+eGlowDef(ns+'lg','#e8c26a',P.lgo)+eSmokeF(ns+'m',P.smk));

 var s='<svg class="bg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMid slice" style="--cdy:'+P.dy+'px" xmlns="http://www.w3.org/2000/svg">'+defs;
 /* 1. 桌面 + 灯池 */
 s+='<g class="cv-f">'+cvWood(W,H,P.sd)
  +'<rect width="'+W+'" height="'+H+'" fill="url(#'+ns+'af)" opacity=".5"/>'
  +'<rect width="'+W+'" height="'+H+'" fill="url(#'+ns+'pool)"/></g>';
 /* 2. 台灯一角 */
 s+='<g class="cv-f" style="--cd:.12s">'+cvLamp(P.lamp[0],P.lamp[1],P.lamp[2],ns+'lg')+'</g>';
 /* 3. 桌上散件(压在案卷夹之下的先画) */
 g=cvSlips(P.slip[0],P.slip[1],P.slip[2],P.slip[3],ns)
  +'<path d="'+P.chain+'" stroke="#2a1c08" stroke-width="'+P.cw[0]+'" fill="none" opacity=".7"/>'
  +'<path d="'+P.chain+'" stroke="#b8913f" stroke-width="'+P.cw[1]+'" fill="none"/>'
  +cvWatch(P.watch[0],P.watch[1],P.watch[2],ns)
  +cvCap(P.cap[0],P.cap[1],P.cap[2],P.cap[3],ns)
  +(P.razor?cvRazor(P.razor[0],P.razor[1],P.razor[2],P.razor[3]):'')
  +cvAsh(P.ash[0],P.ash[1],P.ash[2],ns,ns+'m',ns+'g');
 for(i=0;i<P.cas.length;i++) g+=cvCasing(P.cas[i][0],P.cas[i][1],P.cas[i][2]);
 s+='<g class="cv-f" style="--cd:.2s">'+g+'</g>';
 /* 4. 案卷夹(题板底) */
 s+='<g class="cv-s"><g transform="translate('+P.fold[0]+','+P.fold[1]+') rotate('+P.fold[2]+')">'
  +cvFolder(P.fold[3],P.fold[4],ns,P.fo)+'</g></g>';
 /* 5. 四张肖像钉上去 —— 一张一张,不是一起 */
 for(i=0;i<4;i++)
  s+='<g class="cv-s" style="--cd:'+(0.2+i*0.09).toFixed(2)+'s">'
   +cvPhoto(CV_CAST[i][0],CV_CAST[i][1],P.ph[i][0],P.ph[i][1],P.ph[i][2],P.ph[i][3])+'</g>';
 /* 6. 红线 + 图钉:线在照片全钉好之后才拉 */
 g='';
 for(i=0;i<P.th.length;i++) g+=cvThread(P.th[i]);
 for(i=0;i<P.pin.length;i++) g+=cvPin(P.pin[i][0],P.pin[i][1]);
 s+='<g class="cv-f" style="--cd:.58s">'+g+'</g>';
 /* 7. 火漆封压住线尾 */
 s+='<g class="cv-s" style="--cd:.66s">'+cvSeal(P.seal[0],P.seal[1],P.seal[2],P.seal[3])+'</g>';
 /* 8. 灯池里的尘埃 */
 g='';
 for(i=0;i<P.dust.length;i++){
  d=P.dust[i];
  /* opacity 同时写成属性与 --do:动起来时用后者(keyframes 里读),
     reduced-motion 把动画掐掉之后靠前者 —— 两条路都得看得见这粒尘。 */
  g+='<circle class="cv-dust" cx="'+d[0]+'" cy="'+d[1]+'" r="'+P.dr+'" opacity="'+d[2]+'" style="--cd:'+(i*1.3).toFixed(1)+'s;--do:'+d[2]+'"/>';
 }
 s+='<g fill="#e8d4a0">'+g+'</g>';
 /* 9. 铜版罩面 + 暗角(与 copperPlate 同一收尾纪律) */
 return s+'<rect width="'+W+'" height="'+H+'" fill="url(#'+ns+'pd)" opacity="'+P.po+'"/>'
  +'<rect width="'+W+'" height="'+H+'" fill="url(#'+ns+'vig)"/></svg>';
}
