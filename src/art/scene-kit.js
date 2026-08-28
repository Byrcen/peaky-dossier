
/* === 场景助手库(Phase 2):可复用像素件,所有幕(含老 5 幕)都用它们拼 === */
/* 铜版罩面:斜排线网点 + 版面晕影,顶置两层;opts.tone 调线密度观感(默认 .1),opts.vig 调晕影 */
function copperPlate(opts){ opts=opts||{};
 var tone=(opts.tone==null?0.10:opts.tone), vig=(opts.vig==null?1:opts.vig), s='';
 if(tone>0) s+='<rect class="cu-ink" x="-40" y="-60" width="760" height="680" fill="url(#pd-halftone)" opacity="'+tone+'"/>';
 if(vig>0) s+='<rect class="cu-vig" x="-40" y="-60" width="760" height="680" fill="url(#pd-vignette)" opacity="'+vig+'"/>';
 return '<g class="cu-plate" aria-hidden="true">'+s+'</g>';
}
function svgScene(inner,opts){ return '<svg viewBox="0 0 680 560" preserveAspectRatio="xMidYMid slice">'+inner+copperPlate(opts)+'</svg>'; }
/* 视差分层包装:ly('mid', ...) → <g class="ly ly-mid">;给本身不分层的件(fire/smoke/自绘)用 */
function ly(depth,inner){ return '<g class="ly ly-'+depth+'">'+inner+'</g>'; }
/* 角饰引用:orn('horseshoe',x,y,sc,col) → gdefs 里的铜版线稿件 */
function orn(name,x,y,sc,col,op){ return '<use href="#orn-'+name+'" transform="translate('+x+','+y+') scale('+(sc||1)+')" style="color:'+(col||'#caa64a')+'"'+(op==null?'':' opacity="'+op+'"')+'/>'; }
function bg(bands){ var y=0,h=''; for(var i=0;i<bands.length;i++){ h+='<rect x="-30" y="'+y+'" width="740" height="'+(bands[i][1]+2)+'" fill="'+bands[i][0]+'"/>'; y+=bands[i][1]; } return '<g class="ly ly-sky">'+h+'</g>'; }
function ground(y,col){ return '<g class="ly ly-fg"><rect x="-30" y="'+y+'" width="740" height="'+(560-y)+'" fill="'+col+'"/></g>'; }
function figS(x,by,kind,sc,col){
 var hat='';
 if(kind=='cap') hat='<rect x="-13" y="-80" width="26" height="4"/><polygon points="-12,-80 -8,-90 8,-90 11,-80"/>';
 else if(kind=='fedora') hat='<rect x="-17" y="-80" width="34" height="4"/><rect x="-10" y="-92" width="20" height="12"/>';
 else if(kind=='police') hat='<rect x="-10" y="-95" width="20" height="17"/><rect x="-12" y="-80" width="24" height="3"/>';
 else if(kind=='woman') hat='<rect x="-12" y="-86" width="24" height="10"/><rect x="-13" y="-80" width="5" height="18"/><rect x="8" y="-80" width="5" height="18"/>';
 var head='<rect x="-8" y="-78" width="16" height="18"/>';
 var coat='<polygon points="-16,0 -16,-46 -9,-58 9,-58 16,-46 16,0"/>';
 return '<g class="ly ly-fg"><g transform="translate('+x+','+by+') scale('+sc+')" fill="'+col+'">'+coat+head+hat+'</g></g>';
}
/* 窄身立柱剪影:老 5 幕里那种"高瘦人形",figS 的补充(figS 偏宽厚) */
function figT(x,by,h,w,kind,col){
 var s='<polygon points="'+(-w/2)+',0 '+(w/2)+',0 '+(w/2+w*0.22)+','+h+' '+(-w/2-w*0.22)+','+h+'"/>';
 var hw=w*0.62, hh=w*0.7;
 s+='<rect x="'+(-hw/2)+'" y="'+(-hh-4)+'" width="'+hw+'" height="'+hh+'"/>';
 if(kind=='cap') s+='<rect x="'+(-w*0.5)+'" y="'+(-hh-10)+'" width="'+w+'" height="6"/><polygon points="'+(-hw/2)+','+(-hh-10)+' '+(-hw/2+2)+','+(-hh-17)+' '+(hw/2-1)+','+(-hh-17)+' '+(hw/2+3)+','+(-hh-10)+'"/>';
 else if(kind=='fedora') s+='<rect x="'+(-w*0.62)+'" y="'+(-hh-10)+'" width="'+(w*1.24)+'" height="5"/><rect x="'+(-hw/2)+'" y="'+(-hh-19)+'" width="'+hw+'" height="10"/>';
 return '<g transform="translate('+x+','+(by-h)+')" fill="'+col+'">'+s+'</g>';
}
function fire(x,y,sc){ sc=sc||1; return '<g transform="translate('+x+','+y+') scale('+sc+')"><g class="fx-fire"><polygon points="-22,0 0,-72 22,0" fill="#b3231a"/><polygon class="fx-fi2" points="-14,0 2,-54 18,0" fill="#e0651f"/><polygon class="fx-fi3" points="-7,0 2,-34 12,0" fill="#f2b134"/></g></g>'; }
function smoke(x,y,sc){ sc=sc||1; return '<g transform="translate('+x+','+y+') scale('+sc+')" fill="#2a2620" opacity="0.7"><g class="fx-smoke"><ellipse cx="0" cy="0" rx="26" ry="13"/><ellipse cx="14" cy="-22" rx="22" ry="11"/></g></g>'; }
function moon(x,y,r,col){ return '<g class="ly ly-mid"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(col||'#cdd2c4')+'"/></g>'; }
function chimney(x,top,w,col,btm){ return '<g class="ly ly-mid"><rect x="'+x+'" y="'+top+'" width="'+w+'" height="'+((btm||360)-top)+'" fill="'+(col||'#120f0c')+'"/></g>'; }
function horse(x,by,col,faceLeft,sc){ sc=sc||1; var f=(faceLeft?-1:1)*sc; return '<g class="ly ly-fg"><g transform="translate('+x+','+by+') scale('+f+','+sc+')" fill="'+col+'"><rect x="-46" y="-52" width="92" height="32" rx="6"/><polygon points="38,-46 64,-84 78,-78 52,-40"/><polygon points="64,-84 85,-88 89,-71 70,-65"/><rect x="-36" y="-22" width="9" height="22"/><rect x="-8" y="-22" width="9" height="22"/><rect x="22" y="-22" width="9" height="22"/><rect x="38" y="-22" width="9" height="22"/><polygon points="-46,-48 -64,-42 -59,-2 -45,-24"/></g></g>'; }
function windowsRow(y,h,xs,w,col){ var s=''; for(var i=0;i<xs.length;i++){ s+='<rect x="'+xs[i]+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.round(w/2)+'" fill="'+col+'"/>'; } return '<g class="ly ly-mid">'+s+'</g>'; }
/* 吉普赛大蓬车(vardo)剪影:弧顶棚 + 车厢 + 双辐条轮 + 车辕;wheelCol 亮一点让辐条读得出 */
function caravan(x,by,sc,col,wheelCol){ sc=sc||1; col=col||'#0a0807';
 return '<g transform="translate('+x+','+by+') scale('+sc+')">'
  +'<g fill="'+col+'"><path d="M-44 -4v-30h88v30z"/><path d="M-48 -34q48 -38 96 0z"/><rect x="-52" y="-38" width="104" height="6" rx="2"/>'
  +'<path d="M44 -14l26 -7 3 7-29 8z"/><rect x="-46" y="-6" width="92" height="5"/></g>'
  +orn('wheel',-24,-2,0.62,wheelCol||'#3a2c1c')+orn('wheel',30,-4,0.86,wheelCol||'#3a2c1c')
  +'</g>'; }
/* 营火:木柴 + 舔动火苗(fire) + 围坐剪影 + 地面暖光 */
function bonfire(x,by,sc,col){ sc=sc||1; col=col||'#080605';
 function sit(dx,flip,s){ return '<g transform="translate('+dx+',0) scale('+(flip?-s:s)+','+s+')"><path d="M-15 2l4-21q3-9 11-9t11 9l4 21z"/><circle cx="0" cy="-33" r="8"/><rect x="-10" y="-42" width="20" height="4"/></g>'; }
 return '<g transform="translate('+x+','+by+') scale('+sc+')">'
  +'<ellipse cx="0" cy="3" rx="62" ry="15" fill="#e0651f" opacity="0.17"/>'
  +'<g fill="#2a1c10"><rect x="-26" y="-7" width="52" height="8" rx="4"/><rect x="-24" y="-13" width="48" height="7" rx="3.5" transform="rotate(-8)"/></g>'
  +fire(0,-4,0.62)
  +'<g fill="'+col+'">'+sit(-52,false,0.95)+sit(50,true,1)+sit(-16,false,0.7)+'</g>'
  +'</g>'; }
