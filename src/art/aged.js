"use strict";
/* === 视觉层(2026-07 重塑):做旧资产库 === */
function idRand(seed){ /* 确定性伪随机:同一 id 每次刷新产生同一序列 */
 var h=2166136261;
 for(var i=0;i<seed.length;i++){ h^=seed.charCodeAt(i); h=Math.imul(h,16777619); }
 return function(){ h^=h<<13; h^=h>>>17; h^=h<<5; return ((h>>>0)%1000)/1000; };
}
function injectGDefs(){ /* 文档级共享 SVG defs:所有 inline SVG 可用 url(#...) 引用 */
 if(typeof document==='undefined')return;
 if(document.getElementById('gdefs'))return;
 var d=document.createElement('div'); d.id='gdefs'; d.setAttribute('aria-hidden','true');
 d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
 d.innerHTML='<svg width="0" height="0"><defs>'
  +'<pattern id="halftone" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="0.55" fill="#3a2a18"/></pattern>'
  /* 铜版罩面:斜排线(暗线=刻痕,亮线=纸面毛刺),两色并排保证在暗景/亮景上都读得出线条 */
  +'<pattern id="pd-halftone" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">'
   +'<line x1="1" y1="-1" x2="1" y2="5" stroke="#080502" stroke-width="1.15"/>'
   +'<line x1="2.9" y1="-1" x2="2.9" y2="5" stroke="#f0e2be" stroke-width="0.62" stroke-opacity="0.62"/></pattern>'
  +'<radialGradient id="pd-vignette" cx="0.5" cy="0.45" r="0.72">'
   +'<stop offset="0.4" stop-color="#150c04" stop-opacity="0"/>'
   +'<stop offset="0.76" stop-color="#120a04" stop-opacity="0.2"/>'
   +'<stop offset="1" stop-color="#070301" stop-opacity="0.6"/></radialGradient>'
  /* 吉普赛角饰(铜版线稿):马蹄铁/车轮/蓝珠/黑猫 — 供 caravan()、账页页脚、席位厅、命运签牌角引用 */
  +'<g id="orn-horseshoe" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">'
   +'<path d="M-13-17V-1a13 13 0 0 0 26 0v-16"/><path d="M-6.5-17V-2a6.5 6.5 0 0 0 13 0v-15"/>'
   +'<path d="M-13-17h6.5M13-17H6.5" stroke-width="3.4"/><path d="M-11 4l-2.6 1M11 4l2.6 1M-7 11l-2 2M7 11l2 2"/></g>'
  +'<g id="orn-wheel" fill="none" stroke="currentColor" stroke-width="2">'
   +'<circle r="15"/><circle r="11.6" stroke-width="1.2"/><circle r="3.4"/>'
   +'<path d="M0-11.6V-3M0 3v8.6M-11.6 0h8.6M3 0h8.6M-8.2-8.2l6 6M8.2 8.2l-6-6M8.2-8.2l-6 6M-8.2 8.2l6-6" stroke-width="1.3"/></g>'
  +'<g id="orn-bead" fill="none" stroke="currentColor" stroke-width="1.8">'
   +'<circle r="13"/><circle r="7.4" stroke-width="1.2"/><circle r="2.6" fill="currentColor" stroke="none"/>'
   +'<path d="M-9-9a13 13 0 0 1 7-3.6" stroke-width="1.1"/><path d="M0-16.6v-4M-3.4-19h6.8" stroke-width="1.4"/></g>'
  +'<g id="orn-cat" fill="currentColor">'
   +'<path d="M-8 20q-4-11-2-19 1-5 4-8l-3-10 7 5q2-1 4 0l7-5-3 10q4 4 4 10 0 9-3 17z"/>'
   +'<path d="M8 20q8-2 9-9 .6-4-2-6l2-2q4 3 3 9-1 10-11 12z"/></g>'
  +'<radialGradient id="photofade" cx="0.5" cy="0.42" r="0.75"><stop offset="0.5" stop-color="#b08c46" stop-opacity="0"/><stop offset="0.86" stop-color="#9a7838" stop-opacity="0.28"/><stop offset="1" stop-color="#6e5426" stop-opacity="0.55"/></radialGradient>'
  +'<linearGradient id="photosheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e8c8" stop-opacity="0.22"/><stop offset="0.3" stop-color="#f4e8c8" stop-opacity="0"/></linearGradient>'
  +'</defs></svg>';
 document.body.appendChild(d);
}
function agedPhoto(id){ /* 86x84 相纸做旧覆盖层:泛黄+网点+划痕+污渍+磨角,参数由 id 派生 */
 var r=idRand(id), s='', i;
 s+='<rect width="86" height="84" fill="url(#halftone)" opacity="0.13"/>';
 s+='<rect width="86" height="84" fill="url(#photofade)"/>';
 s+='<rect width="86" height="84" fill="url(#photosheen)"/>';
 var n=1+Math.floor(r()*2);
 for(i=0;i<n;i++){ var x=8+r()*70, dx=(r()-0.5)*12, ln=16+r()*44, y0=r()*26;
  s+='<line x1="'+x.toFixed(1)+'" y1="'+y0.toFixed(1)+'" x2="'+(x+dx).toFixed(1)+'" y2="'+(y0+ln).toFixed(1)+'" stroke="#f4ecd8" stroke-width="0.7" opacity="'+(0.22+r()*0.3).toFixed(2)+'"/>'; }
 for(i=0;i<3;i++){ s+='<circle cx="'+(r()*86).toFixed(1)+'" cy="'+(r()*84).toFixed(1)+'" r="'+(0.6+r()*1.3).toFixed(1)+'" fill="#5a4426" opacity="'+(0.1+r()*0.16).toFixed(2)+'"/>'; }
 if(r()>0.38){ var cw=(5+r()*7).toFixed(1); s+='<path d="M0 '+cw+' L'+cw+' 0 L0 0 Z" fill="#cdbb92" opacity="0.85"/>'; }
 if(r()>0.55){ var cw2=(4+r()*6).toFixed(1); s+='<path d="M86 '+(84-cw2)+' L'+(86-cw2)+' 84 L86 84 Z" fill="#cdbb92" opacity="0.8"/>'; }
 return s;
}
