
/* === 铜版插画底盘(v4 Task 14):37 幕重绘共用件 ===
   语汇沿用 portraits.js 的排线肖像:形 = 实心墨块,体积 = clipPath 排线,轮廓 = 单侧缘光。
   与 scene-kit.js 互补(那边是构图件 bg/ground/ly/orn/fire/smoke,这边是"画"件)。
   坐标约定:所有 eFig 姿态在本地系里画,脚(或触地点)落在 (0,0),站姿全高≈100,头顶≈-96。 */

/* ---- 1. 排线图案 ---------------------------------------------------------- */
/* ePat:单向平行刻线 pattern。gap 越小越密(越暗),width 越粗越实。 */
function ePat(id,ang,gap,w,col,op){
 return '<pattern id="'+id+'" width="'+gap+'" height="'+gap+'" patternUnits="userSpaceOnUse" patternTransform="rotate('+ang+')">'
  +'<line x1="-1" y1="'+(gap/2)+'" x2="'+(gap+1)+'" y2="'+(gap/2)+'" stroke="'+col+'" stroke-width="'+w+'"'
  +(op==null?'':' stroke-opacity="'+op+'"')+'/></pattern>';
}
/* eXPat:交叉刻线(最深的一档) */
function eXPat(id,ang,gap,w,col,op){
 var h=gap/2;
 return '<pattern id="'+id+'" width="'+gap+'" height="'+gap+'" patternUnits="userSpaceOnUse" patternTransform="rotate('+ang+')">'
  +'<path d="M-1 '+h+'H'+(gap+1)+'M'+h+' -1V'+(gap+1)+'" stroke="'+col+'" stroke-width="'+w+'"'
  +(op==null?'':' stroke-opacity="'+op+'"')+' fill="none"/></pattern>';
}
/* ePats:一次拿到 fine/medium/cross 三档(id = ns+'f' / ns+'m' / ns+'x')。
   关键经验(Task 12):近黑底上暗色排线不可感知 —— 深色块要用"亮线"(骨白/赭),
   亮色块才用暗线。所以同一幕通常调用两次:ePats('a','#0b0805',.55) + ePats('b','#d8c69c',.3)。 */
function ePats(ns,col,op,k,ang,which){
 k=k||1; ang=(ang==null?-34:ang); which=which||'fmx'; var s='';
 if(which.indexOf('f')>-1) s+=ePat(ns+'f',ang,3.1*k,0.55,col,op);
 if(which.indexOf('m')>-1) s+=ePat(ns+'m',ang+8,5.0*k,1.05,col,op);
 if(which.indexOf('x')>-1) s+=eXPat(ns+'x',ang+56,4.6*k,0.72,col,op);
 return s;
}
/* ---- 2. 体积排线 ---------------------------------------------------------- */
var _eSeq=0,_eClips={};
/* eReset():每幕 art 表达式的第一句。清空 clipPath 复用表 —— 同一幕内相同轮廓只发一份
   <clipPath>(一个姿态的大衣要被切 2~3 次,省下来的就是这几百字节),跨幕不复用,
   保证每幕的 art 字符串自洽(App 里同一时刻只挂一幕 SVG,不能跨幕引用 id)。*/
function eReset(){ _eClips={}; }
/* eShade(spec,pid,op)
   spec 为字符串 → 整形填排线;spec 为 [裁剪形, 受光/背光分区] → clipPath 局部排线(体积)。*/
function eShade(spec,pid,op){
 if(!pid) return '';
 var o=(op==null?'':' opacity="'+op+'"');
 if(typeof spec==='string') return '<path d="'+spec+'" fill="url(#'+pid+')"'+o+'/>';
 var uid=_eClips[spec[0]],def='';
 if(!uid){ uid=_eClips[spec[0]]='ecl'+(_eSeq++); def='<clipPath id="'+uid+'"><path d="'+spec[0]+'"/></clipPath>'; }
 return def+'<g clip-path="url(#'+uid+')"><path d="'+spec[1]+'" fill="url(#'+pid+')"'+o+'/></g>';
}
/* 注:曾经把同一 <g fill> 下相邻的裸 <path d> 并成一条多子路径省字节,已撤销 ——
   合并后 nonzero 填充规则会让"绕向相反且互相重叠"的子路径彼此抵消,在大衣领口、
   袖子压大衣这些地方直接掏出一个透光的洞(s5 托米胸口那块"围兜"就是这么来的)。
   每合一次只省 18 字节,不值这个风险;要省字节请去掉读不出来的图层,别动几何。 */
/* eMass(d,list):一块墨 + 罩在同一轮廓里的多层排线/渐变。
   list 是 [[fill, opacity?], ...],fill 可以是颜色、url(#pattern) 或 url(#gradient)。
   同一形状只发一次路径数据(clipPath 缓存),层数越多省得越多 —— 天洞、前景剪影这类
   200+ 字符的大轮廓,原本要为每一层复制一遍 d,一幕就能吃掉半 KB。 */
function eMass(d,list){
 var uid=_eClips[d],def='';
 if(!uid){ uid=_eClips[d]='ecl'+(_eSeq++); def='<clipPath id="'+uid+'"><path d="'+d+'"/></clipPath>'; }
 var s='';
 for(var i=0;i<list.length;i++)
  s+='<rect x="-40" y="-60" width="760" height="680" fill="'+list[i][0]+'"'+(list[i][1]==null?'':' opacity="'+list[i][1]+'"')+'/>';
 return def+'<g clip-path="url(#'+uid+')">'+s+'</g>';
}
/* eLine:刻线/缘光(单侧高光边),铜版画里读出轮廓全靠它 */
function eLine(d,col,w,op){
 return '<path d="'+d+'" fill="none" stroke="'+(col||'#c9a878')+'" stroke-width="'+(w||1)+'"'
  +(op==null?'':' opacity="'+op+'"')+' stroke-linecap="round"/>';
}
/* ---- 3. 滤镜 / 渐变(每幕 ≤1 个 filter) ----------------------------------- */
function eSmokeF(id,dev){ return '<filter id="'+(id||'esm')+'" x="-55%" y="-55%" width="210%" height="210%"><feGaussianBlur stdDeviation="'+(dev||5)+'"/></filter>'; }
function eFogF(id,dev){ return '<filter id="'+(id||'efg')+'" x="-45%" y="-45%" width="190%" height="190%"><feGaussianBlur stdDeviation="'+(dev||11)+'"/></filter>'; }
function eGlowDef(id,col,o0,o1){
 return '<radialGradient id="'+id+'"><stop offset="0" stop-color="'+col+'" stop-opacity="'+(o0==null?0.55:o0)+'"/>'
  +'<stop offset="0.55" stop-color="'+col+'" stop-opacity="'+((o0==null?0.55:o0)*0.32).toFixed(3)+'"/>'
  +'<stop offset="1" stop-color="'+col+'" stop-opacity="'+(o1||0)+'"/></radialGradient>';
}
function eDefs(inner){ return '<defs>'+inner+'</defs>'; }

/* ---- 4. 头与帽 ------------------------------------------------------------ */
/* 帽件在头本地系:头心 (0,0),头半径 ≈7;+x 为面朝方向 */
function eHat(kind,col){
 var c=' fill="'+col+'"';
 if(kind=='cap') /* peaky flat cap:后仰的低圆顶 + 前伸的硬檐 */
  return '<path d="M-8-1.5Q-9-9-2-10Q6-11 7-5L8-1Q0-5-8-1.5Z"'+c+'/>'
   +'<path d="M0.5-2Q7-3 13-0.5L13 1Q6-1 0 0Z"'+c+'/>';
 if(kind=='fedora')
  return '<path d="M-7-1.5Q-7-11 0-11Q7-11 7-1.5Z"'+c+'/>'
   +'<path d="M-12-1Q0-5 12-1L13 1.5Q0-2-13 1.5Z"'+c+'/>'
   +'<path d="M-7-4Q0-6 7-4L7-1.5Q0-4-7-1.5Z" fill="#000" opacity="0.4"/>';
 if(kind=='police') /* 警盔 */
  return '<path d="M-6-2Q-7-12 0-15Q7-12 6-2Z"'+c+'/>'
   +'<path d="M-9-2H9V0.5H-9Z"'+c+'/><circle cx="0" cy="-15.4" r="1.7"'+c+'/>';
 if(kind=='cloche') /* 20 年代钟形女帽 */
  return '<path d="M-8-1Q-8-10 0-12Q8-10 8-1Z"'+c+'/>'
   +'<path d="M-9-0.5Q0-4 9-0.5L8 3Q0 0-8 3Z"'+c+'/>';
 if(kind=='capback') /* 鸭舌帽的后脑勺:只见圆顶与后箍 */
  return '<path d="M-8-1Q-9-9 0-11Q9-9 8-1Z"'+c+'/>'
   +'<path d="M-8-1.5Q0-4 8-1.5L8 1Q0-2-8 1Z" fill="#000" opacity="0.35"/>';
 if(kind=='bob') /* 波波头 */
  return '<path d="M-8-1Q-8-9 0-11Q8-9 8-1L8 6Q6 9 4 8Q6 2 5-1Q0-4-5-1Q6 2-4 8Q-6 9-8 6Z"'+c+'/>';
 if(kind=='none') return '';
 return '<path d="M-7-2Q-6-9 0-9Q6-9 7-2Q0-5-7-2Z"'+c+'/>'; /* hair */
}
/* eHead:头 + 颈 + 帽 + 帽檐压在眼睛上的那道阴影。
   刻意不做面部排线也不描缘光 —— 场景里头只有 25~45px,任何一条描边都会读成"光圈",
   任何一片排线都会糊成脏块;鸭舌帽檐下那道横阴影才是这张脸唯一读得出的信息。 */
function eHead(cx,cy,k,rot,o){
 var col=o.col,HD='M-6-1.5Q-7 4-4 6Q0 8 4 6Q7 4 6-1.5Q6-7 0-8Q-6-7-6-1.5Z';
 var s='<path d="M-3 5L-4 11H4L3 5Z'+HD+'" fill="'+col+'"/>'
  +'<path d="M-6-2Q0-5 6-2L6 1.5Q0-1.5-6 1.5Z" fill="#000" opacity="0.45"/>'
  +eHat(o.hat,col);
 return '<g transform="translate('+cx+','+cy+')'+(rot?' rotate('+rot+')':'')+(k!=1?' scale('+k+')':'')+'">'+s+'</g>';
}

/* ---- 5. 姿态库 ------------------------------------------------------------ */
var E_POSES={};

/* 站立:重心压在左腿(contrapposto),手插大衣口袋,下摆有垂坠弧 */
E_POSES.stand=function(o){
 var COAT='M-15-28Q-19-52-14-70Q-11-79 0-81Q11-79 14-70Q19-52 15-28Q7-24 0-25Q-7-24-15-28Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-10-31Q-11-16-10-5L-2-5Q-3-16-3-31Z"/>'
  +'<path d="M2-31Q4-16 5-5L13-5Q11-16 10-31Z"/>'
  +'<path d="M-13-5Q-14-0.5-9 0L-3 0Q-1-3-2-5Z"/>'
  +'<path d="M4-5Q3-2 5 0L12 0Q15-1 13-5Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M-10-76Q-4-71 0-70Q4-71 10-76L9-80Q0-75-9-80Z"/>'
  +'</g>'
  +'<path d="M-4-77L-0.5-56L3-77Q0-75-4-77Z" fill="#000" opacity="0.45"/>'
  +eShade([COAT,'M-15-27Q-19-52-14-70L-5-73Q-8-50-6-25Z'],o.pid,o.so)
  +eShade([COAT,'M-16-22H16V-33Q0-27-16-33Z'],o.pid2,0.8)
  +eHead(0,-89,1,0,o);
 if(o.rim) s+=eLine('M11-78Q18-56 14-30M10-31Q11-16 13-5',o.rim,o.rw,o.ro);
 return s;
};

/* 举枪:躯干前倾扭转,前腿承重微屈,后腿蹬直提踵,持枪臂划出一条前伸的动势弧 */
E_POSES['stand-gun-raised']=function(o){
 var COAT='M-7-28Q-13-44-10-60Q-7-75 3-79Q14-80 16-70Q18-55 15-40Q11-29 4-26Q-2.5-25-7-28Z';
 var TAIL='M-10-58Q-23-56-30-45Q-35-36-30-28Q-25-35-20-42Q-13-51-8-53Z';
 var ARM='M4-80Q15-79 23-75Q31-71 35-69L33-64Q27-66 19-69Q12-73 4-72Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-4-46Q-10-36-14-26Q-18-15-21-5L-14-1Q-10-13-6-24Q-2-35 2-45Z"/>'
  +'<path d="M-23-6Q-26-3-21-0.5L-14-1.5Q-13-4-14-6Z"/>'
  +'<path d="M2-46Q8-38 11-26Q13-14 12-3L21-3Q20-16 18-28Q15-40 12-47Z"/>'
  +'<path d="M9-4Q8-1 10 0L21 0Q24-1.5 22-4Z"/>'
  +'<path d="'+TAIL+'"/><path d="'+COAT+'"/><path d="'+ARM+'"/>'
  +'<path d="M-3-78Q-9-70-12-58Q-13-49-10-45L-5-48Q-7-56-5-64Q-3-72 1.5-76Z"/>'
  +'<path d="M32-73Q38-72 38-68Q38-64 33-63Q30-65 30-69Z"/>'
  +'<path d="M35-72L51-72L51-69L36-69Z"/>'
  +'<path d="M35-69Q35-63 32-62L30-64Q32-66 32-69Z"/>'
  +'</g>'
  +'<path d="M3-78L6-56L10-77Q6-74 3-78Z" fill="#000" opacity="0.4"/>'
  +eShade([COAT,'M-8-27Q-13-44-11-60L-1.5-64Q-4-44-1-25Z'],o.pid,o.so)
  +eShade([TAIL,'M-10-58Q-23-56-30-45Q-35-35-30-28L-22-36Q-16-47-9-53Z'],o.pid2,0.8)
  +eHead(11.6,-88.4,1,9,o);
 if(o.rim) s+=eLine('M16-73Q19-56 15-40M5-79Q19-77 33-70M13-46Q15-26 12-4',o.rim,o.rw,o.ro);
 return s;
};

/* 奔跑:躯干前倾 14°,前腿探出将落地、后腿蹬直离地,大衣从下摆连出一条飞起的尾 */
E_POSES.run=function(o){
 var COAT='M-6-32Q-10-48-8-63Q-4-77 7-80Q17-81 18-70Q19-55 14-42Q9-31 1-30Z';
 var TAIL='M-8-53Q-20-50-31-40Q-39-31-35-24Q-30-32-22-40Q-13-47-5-48Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-6-46Q-12-38-17-29Q-22-20-26-11L-18-8Q-14-18-9-26Q-5-35 1.5-43Z"/>'
  +'<path d="M-27-13Q-31-10-29-6Q-27-3-22-5L-17-8Q-16-11-17-13Z"/>'
  +'<path d="M0.5-50Q12-50 19-43Q26-37 27-28Q28-21 25-15L17-18Q20-23 19-28Q17-35 10-38Q4-40-1.5-40Z"/>'
  +'<path d="M15-18Q13-13 17-10Q21-8 25-11L28-16Q27-19 24-20Z"/>'
  +'<path d="'+TAIL+'"/><path d="'+COAT+'"/>'
  +'<path d="M9-78Q20-74 23-65L18-62Q15-71 7-73Z"/>'
  +'<path d="M-0.5-77Q-11-70-16-59L-11-56Q-7-65 1.5-71Z"/>'
  +'</g>'
  +eShade([COAT,'M-6-31Q-11-48-8-63L1-66Q-2-44 1.5-29Z'],o.pid,o.so)
  +eShade([TAIL,'M-8-53Q-21-50-31-40L-25-32Q-16-42-6-45Z'],o.pid,0.85)
  +eHead(13.6,-87.6,1,12,o);
 if(o.rim) s+=eLine('M17-72Q19-56 14-42M10-79Q20-74 23-66M1-46Q13-48 20-43',o.rim,o.rw,o.ro);
 return s;
};

/* 中弹后仰:脊柱向后画出弓形,双臂被甩开,后脚离地只剩前脚掌撑住,帽子脱手飞出 */
E_POSES.fall=function(o){
 var COAT='M2-30Q-8-33-14-28Q-13-43-5-55Q3-69 13-74Q24-77 27-69Q28-58 21-49Q13-39 6-31Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M6-46Q3-35-0.5-25Q-3-16-1.5-5L6-5Q5-15 7-25Q9-34 13-43Z"/>'
  +'<path d="M-3-5Q-5-1.5 0.5 0L6 0Q8-2 7-5Z"/>'
  +'<path d="M4-47Q-4-44-13-40Q-21-36-30-30L-25-24Q-18-29-9-33Q-1-37 7-38Z"/>'
  +'<path d="M-31-33Q-35-32-34-27L-30-23Q-27-24-26-27Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M19-67Q30-62 38-53Q43-47 45-42L38-38Q35-44 30-49Q23-56 15-59Z"/>'
  +'<path d="M15-70Q4-73-6-71Q-14-69-20-64L-16-59Q-11-63-4-65Q5-66 14-63Z"/>'
  +'<path d="M46-42Q51-42 52-37Q51-33 46-33Q42-35 42-38Z"/>'
  +'<path d="M-22-65Q-26-67-27-62Q-27-58-22-58Q-19-59-19-62Z"/>'
  +'</g>'
  +eShade([COAT,'M1-30Q-9-33-14-28Q-13-43-5-56L4-51Q-2-38 4-29Z'],o.pid,o.so)
  +eShade([COAT,'M13-74Q24-77 27-69Q28-58 21-49L14-53Q21-62 19-70Z'],o.pid2,0.7)
  +eHead(30.6,-76.4,1,-42,o);
 if(o.rim) s+=eLine('M26-70Q29-58 22-49M20-67Q31-62 39-53M-14-29Q-13-43-6-56',o.rim,o.rw,o.ro);
 return s;
};

/* 倒地:人已横在地上 —— 一腿蹬直、一腿屈起,躯干侧翻,一臂前甩,头垂在臂后,帽子滚落一旁 */
E_POSES['kneel-fallen']=function(o){
 var COAT='M-4-4Q-8-14-1.5-24Q10-33 23-32Q35-31 36-23Q38-15 28-10Q15-4 3-2.5Q-2.5-1.5-4-4Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-1.5-22Q-14-19-24-13Q-32-8-37-3L-31 0.5Q-25-4-17-8Q-8-13 1.5-15Z"/>'
  +'<path d="M-39-5Q-43-3-42 0.5L-32 0.5Q-30-1.5-31-3Z"/>'
  +'<path d="M2-20Q-7-27-16-27Q-24-26-28-20L-22-15Q-18-20-12-20Q-6-20-0.5-15Z"/>'
  +'<path d="M-30-22Q-34-19-32-15Q-30-12-26-14L-22-17Q-22-20-24-22Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M28-31Q40-30 48-23Q54-18 56-12L48-10Q46-15 41-19Q35-24 27-24Z"/>'
  +'<path d="M58-13Q62-12 61-8Q60-5 56-6Q53-7 54-10Z"/>'
  +'<path d="M13-31Q9-24 9-17Q9-12 12-9L19-13Q17-16 18-21Q18-27 21-31Z"/>'
  +'</g>'
  +eShade([COAT,'M-4-4Q-8-14-1.5-24Q8-32 20-32L21-23Q8-22 1-14Q-3-9-2-3Z'],o.pid,o.so)
  +eShade([COAT,'M20-33Q34-32 36-23Q38-15 28-10L24-18Q29-22 26-27Z'],o.pid2,0.6)
  +eHead(42.6,-30.4,0.96,74,{col:o.col,hat:'hair',pid2:o.pid2,rim:'',ro:o.ro})
  +'<g transform="translate(70,-4) rotate(102) scale(0.74)">'+eHat(o.hat,o.col)+'</g>';
 if(o.rim) s+=eLine('M-1.5-25Q10-33 23-33M29-31Q41-30 48-24',o.rim,o.rw,o.ro);
 return s;
};

/* 坐:坐在箱/台阶上(座面 y≈-34),大腿水平、小腿垂直,肘撑膝、头压低 —— 疲惫或等待 */
E_POSES.sit=function(o){
 var COAT='M-20-37Q-26-49-20-60Q-14-71-4-71Q6-70 6-60Q5-47-2.5-40Q-10-33-20-37Z';
 var SKIRT='M-20-37Q-28-33-30-23Q-31-17-26-15L-21-21Q-20-29-16-33Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-21-42Q-9-43 3-40L5-32Q-8-35-21-34Z"/>'
  +'<path d="M-1.5-36Q3-24 3-12L2-4L10-4L11-13Q10-26 7-38Z"/>'
  +'<path d="M0.5-5Q-1.5-1.5 3 0L11 0Q13-1.5 12-5Z"/>'
  +'<path d="M9-35Q13-24 13-12L12-4L20-4L21-13Q20-26 17-37Z"/>'
  +'<path d="M10-5Q9-1.5 13 0L21 0Q23-1.5 22-5Z"/>'
  +'<path d="'+SKIRT+'"/><path d="'+COAT+'"/>'
  +'<path d="M-3-68Q4-59 3-47Q3-41 7-37L12-41Q8-45 9-51Q9-61 3-68Z"/>'
  +'</g>'
  +eShade([COAT,'M-20-37Q-26-49-20-60Q-15-70-7-71L-4-61Q-12-55-13-45Q-14-40-12-36Z'],o.pid,o.so)
  +eShade([SKIRT,SKIRT],o.pid2,0.7)
  +eShade([COAT,'M-22-33H8V-43Q-8-36-22-43Z'],o.pid2,0.6)
  +eHead(-0.4,-80.4,1,17,o);
 if(o.rim) s+=eLine('M5-62Q5-47-2.5-41M-3-69Q4-59 3-48M7-38Q13-25 13-13',o.rim,o.rw,o.ro);
 return s;
};

/* 女装:20 年代低腰直筒裙 + 披肩,重心右移,裙摆有三道垂褶 */
E_POSES['woman-dress']=function(o){
 var DR='M-15-22Q-12-42-9-56Q-9-70-4-76L4-76Q9-70 9-56Q12-42 15-22Q0-17-15-22Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-6-24Q-7-14-6-4L-1.5-4Q-1.5-14-1.5-24Z"/>'
  +'<path d="M2-24Q3-14 3-4L8-4Q8-14 7-24Z"/>'
  +'<path d="M-8-5Q-9-0.5-4 0L-0.5 0Q0.5-2-0.5-5Z"/>'
  +'<path d="M2-5Q1.5-2 2 0L7 0Q10-1 9-5Z"/>'
  +'<path d="'+DR+'"/>'
  +'<path d="M-9-70Q-13-62-12-52Q-12-46-9-42L-5-44Q-7-49-8-55Q-7-63-4-69Z"/>'
  +'<path d="M-10-73Q0-78 10-73L10-68Q0-73-10-68Z"/>'
  +'</g>'
  +eShade([DR,'M-16-22Q-12-42-9-56Q-9-70-5-76L0-74Q-4-56-3-38Q-3-28-2-21Z'],o.pid,o.so)
  +eShade([DR,'M-17-17H17V-27Q0-21-17-27Z'],o.pid2,0.7)
  +eHead(0,-86.4,0.94,-4,o);
 if(o.rim) s+=eLine('M10-70Q12-42 15-23M4-73Q4-48 7-24',o.rim,o.rw,o.ro);
 return s;
};

/* 背影:双肩摊平、大衣后背中缝,帽子只见后圆顶 —— 用来把观众放到人物身后 */
E_POSES['turn-back']=function(o){
 var COAT='M-16-27Q-20-52-15-70Q-12-79 0-81Q12-79 15-70Q20-52 16-27Q0-23-16-27Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-10-30Q-11-16-10-5L-2-5Q-3-16-3-30Z"/>'
  +'<path d="M3-30Q3-16 3-5L11-5Q11-16 10-30Z"/>'
  +'<path d="M-12-5Q-14-0.5-9 0L-3 0Q-1.5-3-2-5Z"/>'
  +'<path d="M3-5Q2-3 4 0L10 0Q12-0.5 11-5Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M-11-74Q0-70 11-74L10-79Q0-75-10-79Z"/>'
  +'</g>'
  +'<path d="M-1-70L-1.5-28H1.5L1-70Z" fill="#000" opacity="0.5"/>'
  +'<path d="M-10-74L-12-33H-11L-9-74ZM10-74L12-33H11L9-74Z" fill="#000" opacity="0.42"/>'
  +eShade([COAT,'M-17-27Q-20-52-15-70L-5-73Q-8-50-6-25Z'],o.pid,o.so)
  +eShade([COAT,'M-18-22H18V-33Q0-27-18-33Z'],o.pid2,0.8)
  +eHead(0,-89,1,0,{col:o.col,hat:(o.hat=='cap'?'capback':o.hat),pid2:o.pid2,rim:'',ro:o.ro});
 if(o.rim) s+=eLine('M12-77Q20-52 16-28',o.rim,o.rw,o.ro);
 return s;
};

/* 骑姿:基点 (0,0) = 马鞍面。上身微前倾、腿贴马腹、一手前伸控缰 */
E_POSES.ride=function(o){
 var COAT='M-16 3Q-19-10-14-22Q-9-33 0.5-35Q11-36 13-26Q15-14 10-3Q5 5-6 6Q-13 6-16 3Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-4-2Q7-1.5 15 4Q21 8 22 14L14 16Q12 11 7 8Q0.5 5-6 5Z"/>'
  +'<path d="M13 14Q10 18 13 21L21 22Q24 20 22 16Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M3-30Q12-27 17-19Q20-14 19-9L12-10Q12-14 10-18Q6-23 0.5-25Z"/>'
  +'</g>'
  +eShade([COAT,'M-16 3Q-19-10-14-22Q-10-32-2-35L0-25Q-8-19-9-8Q-10-1-8 4Z'],o.pid,o.so)
  +eShade([COAT,'M-18 6H14V-4Q-2 3-18-4Z'],o.pid2,0.7)
  +eHead(-0.4,-44.4,1,6,o);
 if(o.rim) s+=eLine('M13-26Q15-14 10-4M3-30Q12-27 17-20',o.rim,o.rw,o.ro);
 return s;
};

/* === batch poses (pack s3-s4) === */
/* 后仰跌倒:还站着的那半秒 —— 前腿被自己的体重顶出去、后腿在膝上折断,
   脊柱向后画一道弓,双臂被惯性甩成一个大开的 V。和 fall 的区别:那个已经离地飞出去了,
   这个还有一只脚踩着地,所以能读成"中弹的瞬间"而不是"被炸飞"。 */
E_POSES['fall-back']=function(o){
 var COAT='M15-28Q3-34-8-30Q-17-44-19-60Q-21-75-10-80Q1-83 8-72Q15-56 17-40Q17-32 15-28Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M11-33Q19-26 26-18Q31-12 33-8L25-4Q21-10 15-16Q8-24 2-31Z"/>'
  +'<path d="M33-9Q40-8 39-3L26-2Q24-4 25-7Z"/>'
  +'<path d="M-1-33Q-4-22 1-14Q4-8 1-2L-7-2Q-9-11-7-17Q-10-25-9-32Z"/>'
  +'<path d="M-9-4Q-14-3-13 1L-2 1Q0-1-1-4Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M-7-73Q-18-81-31-85L-34-78Q-22-75-11-67Z"/>'
  +'<path d="M6-70Q19-71 30-65L27-58Q17-63 5-63Z"/>'
  +'<path d="M-36-86Q-41-87-41-82Q-40-78-35-79Q-33-81-33-84Z"/>'
  +'</g>'
  +eShade([COAT,'M15-28Q3-34-8-30Q-17-44-19-60L-9-63Q-9-44-1-30Z'],o.pid,o.so)
  +eShade([COAT,'M-10-80Q1-83 8-72Q15-58 17-44L9-46Q6-62-2-71Z'],o.pid2,0.68)
  +eHead(-18,-86,1,-36,o);
 if(o.rim) s+=eLine('M8-73Q16-56 17-40M-8-73Q-19-81-31-85M7-70Q19-71 29-66',o.rim,o.rw,o.ro);
 return s;
};

/* 俯身伸臂:躯干折到 50°,一臂越过身前伸出去够东西,腿只出小腿(常被桌沿/箱体挡住)。
   同一骨架两用 —— 坐着越过桌子递东西(腿藏在桌下),和站着弯腰扶箱。 */
E_POSES['lean-in']=function(o){
 var COAT='M-7-29Q-14-42-7-53Q4-65 19-67Q32-68 34-58Q35-47 25-41Q13-33 2-29Q-4-27-7-29Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-8-30Q-10-16-8-4L-1-4Q-3-16-2-30Z"/>'
  +'<path d="M3-30Q5-16 6-4L13-4Q11-16 10-30Z"/>'
  +'<path d="M-12-4Q-14 0-8 0L-1 0Q1-2 0-4Z"/>'
  +'<path d="M4-4Q3-1 5 0L12 0Q15-1 13-4Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M27-62Q39-58 48-48L42-42Q34-51 23-55Z"/>'
  +'<path d="M50-49Q55-48 55-43Q54-39 49-40Q46-42 46-45Z"/>'
  +'</g>'
  +eShade([COAT,'M-7-29Q-14-42-7-53Q3-64 16-67L18-58Q6-53 1-43Q-3-35-2-28Z'],o.pid,o.so)
  +eShade([COAT,'M19-67Q32-68 34-58Q35-47 25-41L20-48Q27-53 25-60Z'],o.pid2,0.66)
  +eHead(38,-74,1,48,o);
 if(o.rim) s+=eLine('M20-66Q32-68 34-58Q35-48 26-41M27-62Q39-58 47-49M-7-29Q-14-42-7-53Q3-64 18-67',o.rim,o.rw,o.ro);
 return s;
};

/* 单膝跪:前腿大腿水平、小腿垂直,后腿膝着地、小腿贴地向后拖,躯干直立。
   一臂垂下搭在前膝上 —— 举东西/接人的那只手在幕里另画,免得姿态写死。 */
E_POSES.kneel=function(o){
 var COAT='M-9-26Q-14-37-12-46Q-10-57 0-60Q11-62 13-51Q15-40 11-31Q3-24-9-26Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-2-30Q-9-22-15-12Q-18-7-18-3L-10-2Q-9-8-6-13Q-1-21 4-27Z"/>'
  +'<path d="M-19-6Q-32-6-33-1L-16 1Q-13-2-14-6Z"/>'
  +'<path d="M0-30Q10-29 18-24L19-16Q11-21 0-22Z"/>'
  +'<path d="M12-22Q16-13 15-3L22-3Q23-13 20-23Z"/>'
  +'<path d="M11-4Q9 0 14 0L23 0Q25-1 23-4Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M4-56Q12-49 14-40Q15-34 12-29L6-32Q9-37 8-42Q7-50 1-54Z"/>'
  +'</g>'
  +eShade([COAT,'M-9-26Q-14-37-12-46Q-10-56-3-60L1-52Q-5-46-5-37Q-5-29-3-26Z'],o.pid,o.so)
  +eShade([COAT,'M-11-25H13V-35Q1-29-11-35Z'],o.pid2,0.7)
  +eHead(0.6,-68,1,4,o);
 if(o.rim) s+=eLine('M13-52Q15-40 11-31M4-56Q12-49 14-41M0-30Q10-29 18-24',o.rim,o.rw,o.ro);
 return s;
};

/* 弓步直拳:后腿蹬直到脚跟离地、前腿深屈,躯干随拳一起拧过去,裸上身(拳手没有大衣可藏)。
   所以这条躯干是全库唯一收腰的 —— 肩宽腰细,靠 pid 排线读出背肌。 */
E_POSES['box-swing']=function(o){
 var TOR='M-5-29Q-10-40-6-51Q-2-63 8-67Q19-70 24-62Q27-53 23-43Q19-33 12-29Q4-26-5-29Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-4-30Q-14-22-24-12Q-29-7-31-3L-23 1Q-20-6-15-11Q-7-19 2-26Z"/>'
  +'<path d="M-32-4Q-38-3-37 1L-24 1Q-22-1-23-4Z"/>'
  +'<path d="M5-32Q11-22 13-12Q14-6 13-2L22-2Q23-11 22-17Q20-27 16-34Z"/>'
  +'<path d="M11-4Q10 0 14 0L23 0Q26-1 24-4Z"/>'
  +'<path d="'+TOR+'"/>'
  +'<path d="M4-62Q-5-58-8-49L-1-45Q1-52 8-55Z"/>'
  +'<path d="M18-63Q30-64 39-60L38-52Q29-56 17-55Z"/>'
  +'<path d="M40-64Q48-63 49-56Q48-49 40-49Q35-52 35-57Z"/>'
  +'</g>'
  +eShade([TOR,'M-5-29Q-10-40-6-51Q-2-62 6-66L10-58Q2-52 2-42Q2-33 5-28Z'],o.pid,o.so)
  +eShade([TOR,'M-6-27H24V-38Q9-31-6-38Z'],o.pid2,0.62)
  +eHead(14,-71,0.94,13,o);
 if(o.rim) s+=eLine('M23-62Q27-52 23-43M18-63Q31-64 39-60M5-32Q11-22 13-12',o.rim,o.rw,o.ro);
 return s;
};
/* === end pack s3-s4 === */

/* eFig(pose,x,by,scale,opts)
   opts: col 墨色 / hat cap|fedora|police|cloche|bob|none / pid 主排线 / pid2 次排线(更深)
         rim 缘光色 / rw 缘光线宽 / ro 缘光不透明 / so 排线不透明 / flip 左右翻 / op 整体不透明 */
function eFig(pose,x,by,sc,opts){
 var o=opts||{}; sc=(sc==null?1:sc);
 var p={col:o.col||'#0a0806',hat:(o.hat===undefined?'cap':o.hat),pid:o.pid||'',pid2:(o.pid2===undefined?(o.pid||''):o.pid2),
        rim:o.rim||'',rw:o.rw||0.95,ro:(o.ro==null?0.46:o.ro),so:(o.so==null?0.9:o.so)};
 var fn=E_POSES[pose]||E_POSES.stand, f=(o.flip?-1:1)*sc;
 return '<g transform="translate('+x+','+by+')'+((f!=1||sc!=1)?' scale('+f+','+sc+')':'')+'"'
  +(o.op==null?'':' opacity="'+o.op+'"')+(o.cls?' class="'+o.cls+'"':'')+'>'+fn(p)+'</g>';
}
/* 马:铜版剪影(颈/鬃/尾/四肢分件,腹部与臀部各一档排线),配 eFig('ride',...) 用。
   by = 地面;肩高 ≈78;鞍座点 = (x, by-78*sc) —— eFig('ride',...) 就挂在那里。 */
function eHorse(x,by,sc,o){
 o=o||{}; sc=(sc==null?1:sc); var col=o.col||'#0a0806',f=(o.flip?-1:1)*sc;
 var BODY='M22-76Q36-72 39-62Q41-52 34-45Q10-39-14-41Q-30-43-37-52Q-42-62-37-71Q-24-78-4-78Q10-78 22-76Z';
 var NECK='M14-74Q26-90 48-101L58-93Q42-84 37-72Q34-64 34-58Q22-63 14-68Z';
 var HEAD='M46-103Q62-102 72-95Q80-90 77-84Q73-80 65-82Q55-86 47-92Z';
 var s='<g fill="'+col+'">'
  +'<path d="'+NECK+'"/><path d="'+HEAD+'"/>'
  +'<path d="M48-104L45-113L55-106ZM58-103L61-112L66-102Z"/>'
  +'<path d="M-38-70Q-50-64-54-50Q-58-36-53-25L-47-30Q-50-40-47-50Q-44-60-35-63Z"/>'
  +'<path d="M26-46Q29-32 28-16L27-3L35-3L36-16Q38-32 36-46Z"/>'
  +'<path d="M15-45Q17-32 15-17L14-4L21-4L22-17Q24-32 24-45Z"/>'
  +'<path d="M-30-52Q-24-40-29-28Q-34-16-30-3L-22-3Q-26-16-21-28Q-15-40-21-52Z"/>'
  +'<path d="M-17-48Q-12-37-17-26Q-21-15-18-4L-11-4Q-14-15-10-26Q-5-37-10-48Z"/>'
  +'<path d="M-32-5H-21V-0.5H-32ZM-20-6H-9V-1.5H-20ZM25-5H37V-0.5H25ZM13-6H23V-1.5H13Z"/>'
  +'<path d="'+BODY+'"/>'
  +'<path d="M12-75Q26-91 47-102L52-97Q33-86 24-70Z"/>'
  +'</g>'
  +eShade([BODY,'M-36-52Q-30-43-14-41Q10-39 34-45Q41-52 39-62L38-48Q12-34-16-36Q-34-38-38-46Z'],o.pid2||o.pid,0.82)
  +eShade([BODY,'M22-76Q36-72 39-62L33-58Q10-68-14-66Q-30-64-36-56Q-41-64-37-71Q-24-78-4-78Z'],o.pid,0.6)
  +eShade([NECK,'M14-74Q26-90 48-101L53-96Q34-84 28-68Q25-62 24-58Z'],o.pid,0.6)
  +eShade([HEAD,HEAD],o.pid,0.45);
 if(o.rim) s+=eLine('M-36-72Q-24-79-4-79Q10-79 22-77Q36-73 39-63M24-70Q34-86 47-101',o.rim,1,o.ro||0.5);
 return '<g transform="translate('+x+','+by+')'+((f!=1||sc!=1)?' scale('+f+','+sc+')':'')+'">'+s+'</g>';
}

/* ---- 6. 道具热点锚 -------------------------------------------------------- */
/* eProp(kind,x,y,opts):与现有 PROP_MAP/.sc-prop 渲染并存 —— 只在画面里刻出"这里有东西"的
   光晕与刻痕星芒,类名 prop-anchor 供后续 UI 直接读坐标。opts.g = eGlowDef 的 id。 */
function eProp(kind,x,y,o){
 o=o||{}; var r=o.r||20,col=o.col||'#f0d79a',s='';
 if(o.g) s+='<ellipse rx="'+(r*1.7)+'" ry="'+(r*1.35)+'" fill="url(#'+o.g+')"/>';
 s+='<path d="M0 '+(-r)+'L'+(r*0.16)+' '+(-r*0.16)+'L'+r+' 0L'+(r*0.16)+' '+(r*0.16)+'L0 '+r+'L'+(-r*0.16)+' '+(r*0.16)+'L'+(-r)+' 0L'+(-r*0.16)+' '+(-r*0.16)+'Z" fill="'+col+'" opacity="'+(o.star==null?0.5:o.star)+'"/>'
  +'<circle r="'+(o.cr||2.4)+'" fill="'+(o.core||'#fdf3d8')+'" opacity="'+(o.co==null?0.92:o.co)+'"/>';
 return '<g class="prop-anchor pa-'+kind+'" transform="translate('+x+','+y+')">'+s+'</g>';
}

/* === batch poses (pack s5-s6) === */
/* 四件都遵守 E_POSES 的本地系:触地点 (0,0),站姿全高≈100,面朝 +x。 */

/* 钉架:双臂被拉成一条横线、头垂向持钉的那一侧,双腿并拢虚踏。
   只在逆光剪影里用 —— 张开的臂展(≈94)本身就是这个姿态全部的信息量。 */
E_POSES.crucified=function(o){
 var BODY='M-7.5-26Q-10-45-7.5-62Q-5-73 0-74Q5-73 7.5-62Q10-45 7.5-26Q0-22-7.5-26Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-5-27Q-7-15-5-4L-1-4Q-2-15-2-27Z"/>'
  +'<path d="M1-27Q2-15 4-4L8-4Q7-15 5-27Z"/>'
  +'<path d="M-7-4Q-10 1-4 2L5 2Q8 0 6-4Z"/>'
  +'<path d="'+BODY+'"/>'
  +'<path d="M-6.5-70Q-22-72-37-69.5L-37.5-64.5Q-22-67-6.5-65Z"/>'
  +'<path d="M6.5-70Q22-72 37-69.5L37.5-64.5L6.5-65Z"/>'
  +'<path d="M-38-71Q-45-70.5-44.5-66Q-44-62.5-37.5-64Z"/>'
  +'<path d="M38-71Q45-70.5 44.5-66Q44-62.5 37.5-64Z"/>'
  +'</g>'
  +eShade([BODY,'M-7.5-26Q-10-45-7.5-62Q-5-73 0-74L2-62Q-3-48-2.5-25Z'],o.pid,o.so)
  +eHead(3.4,-79,0.9,26,{col:o.col,hat:o.hat,pid2:o.pid2,rim:'',ro:o.ro});
 if(o.rim) s+=eLine('M7.5-62Q10-45 7.5-27M7-70Q22-72 37-69.5',o.rim,o.rw,o.ro);
 return s;
};

/* 脱帽垂手:立正、双臂垂在体侧、帽握在右手里 —— 葬礼/致哀的唯一姿态。
   头改用 hair(帽子不在头上了),缘光只走受光一侧的肩线与那只握帽的手。 */
E_POSES['stand-cap-off']=function(o){
 var COAT='M-15-28Q-19-52-14-70Q-11-79 0-81Q11-79 14-70Q19-52 15-28Q7-24 0-25Q-7-24-15-28Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-10-31Q-11-16-10-5L-2-5Q-3-16-3-31Z"/>'
  +'<path d="M2-31Q4-16 5-5L13-5Q11-16 10-31Z"/>'
  +'<path d="M-13-5Q-14-0.5-9 0L-3 0Q-1-3-2-5Z"/>'
  +'<path d="M4-5Q3-2 5 0L12 0Q15-1 13-5Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M-14-72Q-20-58-20-42Q-20-34-18-28L-12-30Q-14-38-14-48Q-14-60-9-71Z"/>'
  +'<path d="M14-72Q20-58 20-42Q20-33 18-27L12-29Q14-37 14-48Q14-60 9-71Z"/>'
  +'<path d="M-10-76Q-4-71 0-70Q4-71 10-76L9-80Q0-75-9-80Z"/>'
  +'</g>'
  +'<path d="M-4-77L-0.5-56L3-77Q0-75-4-77Z" fill="#000" opacity="0.45"/>'
  +eShade([COAT,'M-15-27Q-19-52-14-70L-5-73Q-8-50-6-25Z'],o.pid,o.so)
  +eShade([COAT,'M-16-22H16V-33Q0-27-16-33Z'],o.pid2,0.8)
  +eHead(0,-89,1,0,{col:o.col,hat:'hair',pid2:o.pid2,rim:'',ro:o.ro})
  +'<g transform="translate(19,-29) rotate(100) scale(0.9)">'+eHat(o.hat=='cap'?'cap':o.hat,o.col)+'</g>';
 if(o.rim) s+=eLine('M11-78Q18-56 14-30M19-44Q20-33 18-27',o.rim,o.rw,o.ro);
 return s;
};

/* 绳降:两手一高一低攥住同一根绳(手在 y=-114 / -100,两臂之间留出绳的通道 ——
   场景层把亮色的绳穿过那道缝,人才读得出"挂在绳上"而不是"站着举手"),
   后腿垂甩、前腿屈膝蹬墙。基点 (0,0) 是垂下那只脚,不是地面。 */
E_POSES['descend-rope']=function(o){
 var COAT='M-11-36Q-16-52-13-67Q-10-79 0-81Q11-80 13-70Q15-55 11-42Q4-33-3-34Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-7-40Q-10-27-11-14Q-12-6-10 0L-3 0Q-5-7-3-15Q-1-27 2-38Z"/>'
  +'<path d="M-12-2Q-15 3-9 5L-2 4Q0 1-2-0.5Z"/>'
  +'<path d="M3-40Q12-36 17-28Q21-21 19-14L11-16Q13-21 10-25Q6-30-1-33Z"/>'
  +'<path d="M18-17Q24-16 24-11L20-7Q15-8 14-12Z"/>'
  +'<path d="'+COAT+'"/>'
  +'<path d="M-8-74Q-6-92-2-109L3-110Q-1-93-3-73Z"/>'
  +'<path d="M6-72Q7-86 4-96L9-98Q12-86 11-71Z"/>'
  +'<path d="M-3-113Q3-115 5-109Q4-104-1-105Q-5-108-3-113Z"/>'
  +'<path d="M5-100Q11-102 13-96Q12-91 7-92Q3-95 5-100Z"/>'
  +'</g>'
  +eShade([COAT,'M-11-36Q-16-52-13-67Q-10-79 0-81L2-69Q-4-58-4-44Q-4-38-2-35Z'],o.pid,o.so)
  +eShade([COAT,'M-13-38H15V-50Q0-42-13-50Z'],o.pid2,0.7)
  +eHead(1,-88,0.96,-14,o);
 if(o.rim) s+=eLine('M13-70Q15-55 11-42M7-72Q11-86 11-71M18-17Q24-16 24-11',o.rim,o.rw,o.ro);
 return s;
};

/* 指点/下咒:一臂平伸前指(指尖到 x≈50),另一臂高擎过顶(手在 y≈-100)。
   garment 走"直筒长衣"—— 既读得出 20 年代低腰裙,也读得出医生的长袍,
   所以 s6-diagnosis 的霍尔福德直接 flip 复用,不必再开一件。 */
E_POSES['point-curse']=function(o){
 var DR='M-14-20Q-11-42-8-57Q-8-71-3-77L5-77Q10-71 10-57Q13-42 16-20Q1-15-14-20Z';
 var s='<g fill="'+o.col+'">'
  +'<path d="M-5-22Q-6-12-5-3L0-3Q0-12 0-22Z"/>'
  +'<path d="M3-22Q4-12 4-3L9-3Q9-12 8-22Z"/>'
  +'<path d="M-7-4Q-8 0-3 0.5L0.5 0.5Q1.5-1.5 0.5-4Z"/>'
  +'<path d="M3-4Q2.5-1.5 3 0.5L8 0.5Q11-0.5 10-4Z"/>'
  +'<path d="'+DR+'"/>'
  +'<path d="M6-70Q18-68 28-64Q35-61 39-59L37-53Q31-56 24-58Q15-62 5-62Z"/>'
  +'<path d="M39-60L50-58.5L50-53.5L37-52.5Z"/>'
  +'<path d="M4-71Q10-80 13-90Q15-96 15-101L9-101Q9-96 7-90Q4-81-0.5-74Z"/>'
  +'<path d="M9-105Q16-106 17-100Q16-95 10-96Q6-100 9-105Z"/>'
  +'</g>'
  +eShade([DR,'M-14-20Q-11-42-8-57Q-8-71-3-77L2-75Q-2-56-1-36Q-1-26 0-19Z'],o.pid,o.so)
  +eShade([DR,'M-16-15H18V-25Q1-19-16-25Z'],o.pid2,0.7)
  +eHead(-1,-86,0.95,-6,o);
 if(o.rim) s+=eLine('M10-71Q13-42 16-21M7-70Q22-67 38-59M5-72Q11-83 15-100',o.rim,o.rw,o.ro);
 return s;
};
/* === end pack s5-s6 === */
