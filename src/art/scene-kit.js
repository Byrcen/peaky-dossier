
/* === 场景助手库(Phase 2):可复用像素件,新场景用它们拼;老 SVG_* 不动 === */
function svgScene(inner){ return '<svg viewBox="0 0 680 560" preserveAspectRatio="xMidYMid slice">'+inner+'</svg>'; }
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
function fire(x,y,sc){ sc=sc||1; return '<g transform="translate('+x+','+y+') scale('+sc+')"><g class="fx-fire"><polygon points="-22,0 0,-72 22,0" fill="#b3231a"/><polygon class="fx-fi2" points="-14,0 2,-54 18,0" fill="#e0651f"/><polygon class="fx-fi3" points="-7,0 2,-34 12,0" fill="#f2b134"/></g></g>'; }
function smoke(x,y,sc){ sc=sc||1; return '<g transform="translate('+x+','+y+') scale('+sc+')" fill="#2a2620" opacity="0.7"><g class="fx-smoke"><ellipse cx="0" cy="0" rx="26" ry="13"/><ellipse cx="14" cy="-22" rx="22" ry="11"/></g></g>'; }
function moon(x,y,r,col){ return '<g class="ly ly-mid"><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(col||'#cdd2c4')+'"/></g>'; }
function chimney(x,top,w,col){ return '<g class="ly ly-mid"><rect x="'+x+'" y="'+top+'" width="'+w+'" height="'+(360-top)+'" fill="'+(col||'#120f0c')+'"/></g>'; }
function horse(x,by,col,faceLeft){ var f=faceLeft?-1:1; return '<g class="ly ly-fg"><g transform="translate('+x+','+by+') scale('+f+',1)" fill="'+col+'"><rect x="-46" y="-52" width="92" height="32" rx="6"/><polygon points="38,-46 64,-84 78,-78 52,-40"/><polygon points="64,-84 85,-88 89,-71 70,-65"/><rect x="-36" y="-22" width="9" height="22"/><rect x="-8" y="-22" width="9" height="22"/><rect x="22" y="-22" width="9" height="22"/><rect x="38" y="-22" width="9" height="22"/><polygon points="-46,-48 -64,-42 -59,-2 -45,-24"/></g></g>'; }
function windowsRow(y,h,xs,w,col){ var s=''; for(var i=0;i<xs.length;i++){ s+='<rect x="'+xs[i]+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+Math.round(w/2)+'" fill="'+col+'"/>'; } return '<g class="ly ly-mid">'+s+'</g>'; }
