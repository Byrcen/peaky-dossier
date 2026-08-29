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
function _coverMan(x,baseY,sc){
 var hy=baseY-64*sc,cr=13*sc;
 return '<polygon points="'+(x-32*sc)+','+baseY+' '+(x-27*sc)+','+(baseY-44*sc)+' '+(x-13*sc)+','+(baseY-52*sc)+' '+(x+13*sc)+','+(baseY-52*sc)+' '+(x+27*sc)+','+(baseY-44*sc)+' '+(x+32*sc)+','+baseY+'"/>'
  +'<circle cx="'+x+'" cy="'+hy+'" r="'+cr+'"/>'
  +'<polygon points="'+(x-19*sc)+','+(baseY-72*sc)+' '+(x-15*sc)+','+(baseY-82*sc)+' '+(x+15*sc)+','+(baseY-82*sc)+' '+(x+22*sc)+','+(baseY-74*sc)+' '+(x-19*sc)+','+(baseY-69*sc)+'"/>';
}
function SVG_COVER(){
 var defs='<defs><linearGradient id="csky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0807"/><stop offset="0.5" stop-color="#1a120d"/><stop offset="0.7" stop-color="#3e1d10"/><stop offset="0.83" stop-color="#9a4420"/><stop offset="0.91" stop-color="#c2592a"/><stop offset="0.97" stop-color="#d2702f"/><stop offset="1" stop-color="#7a3318"/></linearGradient>'
  +'<radialGradient id="cglow" cx="0.56" cy="0.80" r="0.5"><stop offset="0" stop-color="#ffce96" stop-opacity="0.85"/><stop offset="0.45" stop-color="#e0791f" stop-opacity="0.36"/><stop offset="1" stop-color="#e0791f" stop-opacity="0"/></radialGradient>'
  +'<radialGradient id="cvig" cx="0.5" cy="0.4" r="0.78"><stop offset="0.5" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#050302" stop-opacity="0.66"/></radialGradient>'
  +'<filter id="csmoke" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter></defs>';
 var skyline='<g fill="#070605"><rect x="20" y="272" width="110" height="42"/><rect x="150" y="284" width="80" height="30"/><rect x="468" y="266" width="120" height="48"/><rect x="600" y="284" width="76" height="30"/>'
  +'<polygon points="20,272 44,256 68,272"/><polygon points="68,272 92,256 116,272"/><polygon points="468,266 494,248 520,266"/><polygon points="520,266 546,248 572,266"/>'
  +'<rect x="74" y="196" width="15" height="118"/><rect x="112" y="176" width="13" height="138"/><rect x="206" y="222" width="11" height="92"/><rect x="500" y="190" width="17" height="124"/><rect x="642" y="208" width="13" height="106"/></g>';
 var figs='<g fill="#060504">'+_coverMan(120,388,1.5)+_coverMan(225,396,1.9)+_coverMan(470,396,1.9)+_coverMan(575,388,1.55)+'</g>';
 var emb='<g fill="#ffbe6e">',ex=[[170,300],[230,330],[300,312],[360,292],[430,320],[480,302],[540,330],[252,272],[402,262],[520,280]];
 for(var i=0;i<ex.length;i++) emb+='<rect x="'+ex[i][0]+'" y="'+ex[i][1]+'" width="2" height="2"/>';
 emb+='</g>';
 return '<svg viewBox="0 0 680 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">'+defs
  +'<rect width="680" height="400" fill="url(#csky)"/>'
  +'<ellipse cx="394" cy="320" rx="300" ry="130" fill="url(#cglow)"/>'
  +'<g fill="#2a1d14" opacity="0.7" filter="url(#csmoke)"><ellipse cx="120" cy="215" rx="40" ry="22"/><ellipse cx="305" cy="185" rx="52" ry="26"/><ellipse cx="540" cy="200" rx="46" ry="24"/></g>'
  +skyline+figs+emb
  +'<rect width="680" height="400" fill="url(#cvig)"/>'
  +'<rect width="680" height="400" fill="url(#pd-halftone)" opacity="0.09"/></svg>';
}
