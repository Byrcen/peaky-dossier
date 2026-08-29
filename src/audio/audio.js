/* === 音频 === */
var AC=null,MG=null,_amb=null;
function _ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); MG=AC.createGain(); MG.gain.value=state.muted?0:0.55; MG.connect(AC.destination); }catch(e){} } if(AC&&AC.state==="suspended"){try{AC.resume();}catch(e){}} return AC; }
function setMuted(m){ state.muted=m; save(); if(MG)MG.gain.value=m?0:0.55; var b=document.querySelector(".mutebtn"); if(b)b.textContent=m?"🔇":"🔊"; if(m)stopAmbient(); }
function sfx(kind){ var ac=_ac(); if(!ac||state.muted)return; var t=ac.currentTime;
 function tone(f,d,ty,g,to){ var o=ac.createOscillator(),ga=ac.createGain(); o.type=ty||"square"; o.frequency.setValueAtTime(f,t); if(to)o.frequency.exponentialRampToValueAtTime(to,t+d); ga.gain.setValueAtTime(g||0.2,t); ga.gain.exponentialRampToValueAtTime(0.001,t+d); o.connect(ga);ga.connect(MG);o.start(t);o.stop(t+d); }
 function noise(d,g,filt){ var len=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,len,ac.sampleRate),dt=b.getChannelData(0); for(var i=0;i<len;i++)dt[i]=Math.random()*2-1; var n=ac.createBufferSource();n.buffer=b; var ga=ac.createGain();ga.gain.setValueAtTime(g||0.2,t);ga.gain.exponentialRampToValueAtTime(0.001,t+d); var fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.value=filt||1400; n.connect(fl);fl.connect(ga);ga.connect(MG);n.start(t);n.stop(t+d); }
 /* T18:扫频噪 —— 纸/木/布这一类"摩擦出来的"声音全靠它。滤波器从 f0 扫到 f1,
    包络 att 起、整段 dur 落。off 用来把两三下摩擦排成一个动作(翻页是两下,不是一下)。 */
 function swn(off,dur,g,f0,f1,ty,q){ var len=Math.floor(ac.sampleRate*dur),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);
  for(var i=0;i<len;i++) d[i]=(Math.random()*2-1);
  var n=ac.createBufferSource();n.buffer=b;
  var fl=ac.createBiquadFilter();fl.type=ty||"bandpass";fl.Q.value=q||1.1;
  fl.frequency.setValueAtTime(f0,t+off); fl.frequency.exponentialRampToValueAtTime(f1,t+off+dur);
  var ga=ac.createGain();ga.gain.setValueAtTime(0.0001,t+off);
  ga.gain.exponentialRampToValueAtTime(g,t+off+Math.min(0.03,dur*0.28));
  ga.gain.exponentialRampToValueAtTime(0.0008,t+off+dur);
  n.connect(fl);fl.connect(ga);ga.connect(MG);n.start(t+off);n.stop(t+off+dur); }
 if(kind==="gun"||kind==="bullet"){ noise(0.16,0.55,2600); tone(72,0.22,"square",0.32,38); }
 else if(kind==="match"||kind==="flag"){ noise(0.5,0.16,900); }
 else if(kind==="gem"){ tone(880,0.5,"sine",0.18,1320); }
 else if(kind==="cross"){ tone(440,0.9,"sine",0.16); }
 else if(kind==="coin"){ tone(1180,0.1,"square",0.15); tone(1560,0.12,"square",0.12); }
 else if(kind==="knife"){ noise(0.12,0.3,3200); }
 else if(kind==="enter"){ tone(196,0.32,"triangle",0.14,294); }
 else if(kind==="stamp"){ noise(0.07,0.45,420); tone(190,0.05,"square",0.22,130); tone(110,0.17,"square",0.3,68); }
 else if(kind==="buzz"){ tone(170,0.16,"triangle",0.18,95); tone(95,0.2,"sine",0.13,62); }
 else if(kind==="pluck"){ tone(520,0.16,"triangle",0.2,360); }
 /* === T18 追加:给那 ~10 处哑巴导航配音,并把 880Hz 方波的 `tick` 请出去 ===
    退役说明:`tick` 是 50ms 的 880Hz 方波 —— 混音里唯一一个没有物件来源的电子音,
    也就是"塑料"本身。四个调用点分别改判给 drawer / gate / pluck(见 T18 报告的音表)。 */
 else if(kind==="page"){ /* 翻页:两下纸叶擦过,第二下更闷(书页落回去) */
  swn(0,0.13,0.15,2600,900,"bandpass",0.8); swn(0.085,0.17,0.1,1500,420,"bandpass",0.7);
  tone(150,0.07,"triangle",0.05,96);
 }
 else if(kind==="drawer"){ /* 抽屉推回去:木头在木头里滑,末尾一记闷响到底 */
  swn(0,0.24,0.13,900,240,"lowpass",0.6);
  tone(96,0.12,"triangle",0.11,58); noise(0.05,0.1,300);
 }
 else if(kind==="strike"){ /* 划火柴:一记刮擦,然后火头窜起来 */
  swn(0,0.055,0.3,5400,2100,"bandpass",1.6);
  swn(0.05,0.42,0.11,700,1500,"lowpass",0.5);
  tone(320,0.1,"triangle",0.06,180);
 }
 else if(kind==="chair"){ /* 拉椅入席:椅脚蹭地 + 一块呢子落在桌面上 */
  swn(0,0.3,0.14,520,180,"bandpass",1.2);
  swn(0.13,0.28,0.075,2100,700,"bandpass",0.7);
  tone(84,0.2,"sine",0.09,62);
 }
 else if(kind==="gate"){ /* 过片:片门一记轻脆的机械咬合 + 一下颤片 */
  noise(0.022,0.3,7200); tone(430,0.035,"triangle",0.1,240);
  swn(0.03,0.1,0.06,1300,520,"bandpass",1.4);
 }
 else if(kind==="scorch"){ /* 灼烧显影:纸被燎着,气声由细转粗再散掉 */
  swn(0,0.46,0.15,3800,700,"bandpass",0.55);
  tone(70,0.4,"sine",0.09,48);
 }
 else if(kind==="night"){ /* 夜界:远处一记钟 + 一层风底,给日期字卡当床 */
  tone(196,1.7,"sine",0.11,190); tone(293.7,1.25,"sine",0.055);
  tone(98,2.0,"sine",0.09,92);
  swn(0.04,1.1,0.05,600,190,"lowpass",0.4);
 }
 else if(kind==="slip"){ /* 落注单摆上桌:一声纸响 + 一记轻叩 */
  swn(0,0.1,0.13,3000,1100,"bandpass",0.9);
  tone(210,0.05,"triangle",0.07,140); noise(0.03,0.09,700);
 }
 /* === v4 Task 9a 追加:账房席盘口音色(自带调度,不改上面的 tone/noise 助手) === */
 else if(kind==="chalk"){ /* 粉笔划板:两下短促高频摩擦,第二下更轻 */
  var _ck=function(off,dur,g){ var len=Math.floor(ac.sampleRate*dur),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);
   for(var i=0;i<len;i++) d[i]=(Math.random()*2-1)*(1-i/len);
   var n=ac.createBufferSource();n.buffer=b;
   var hp=ac.createBiquadFilter();hp.type="highpass";hp.frequency.value=2400;
   var bp=ac.createBiquadFilter();bp.type="bandpass";bp.frequency.value=4300;bp.Q.value=1.5;
   var ga=ac.createGain();ga.gain.setValueAtTime(g,t+off);ga.gain.exponentialRampToValueAtTime(0.001,t+off+dur);
   n.connect(hp);hp.connect(bp);bp.connect(ga);ga.connect(MG);n.start(t+off);n.stop(t+off+dur); };
  _ck(0,0.075,0.14); _ck(0.095,0.05,0.09);
 }
 else if(kind==="gong"){ /* 封盘锣:低频正弦簇 + 一击噪底 + 长衰减尾 */
  tone(58,2.2,"sine",0.34,44); tone(87,1.7,"sine",0.15); tone(146,1.05,"triangle",0.085,131); tone(233,0.45,"sine",0.05);
  noise(0.13,0.26,520);
 }
 else if(kind==="snip"){ /* 剪线:两声金属脆响 + 一记闷底 */
  var _sp=function(off,dur,g,f){ var len=Math.floor(ac.sampleRate*dur),b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);
   for(var i=0;i<len;i++) d[i]=Math.random()*2-1;
   var n=ac.createBufferSource();n.buffer=b;
   var fl=ac.createBiquadFilter();fl.type="bandpass";fl.frequency.value=f;fl.Q.value=2.4;
   var ga=ac.createGain();ga.gain.setValueAtTime(g,t+off);ga.gain.exponentialRampToValueAtTime(0.001,t+off+dur);
   n.connect(fl);fl.connect(ga);ga.connect(MG);n.start(t+off);n.stop(t+off+dur); };
  _sp(0,0.05,0.34,3400); _sp(0.065,0.06,0.26,2500);
  tone(300,0.22,"sine",0.07,140);
 }
 else if(kind==="flip"){ /* 翻牌:中频快扫 + 纸声 */
  tone(760,0.11,"triangle",0.13,240); noise(0.09,0.13,2200);
 }
 else if(kind==="fate"){ /* 命运 pad:正弦二音 + 5Hz LFO 揉弦颤音,慢起长衰减 */
  var _fo=ac.createOscillator(),_fo2=ac.createOscillator(),_flfo=ac.createOscillator(),
      _flg=ac.createGain(),_fga=ac.createGain(),_ffl=ac.createBiquadFilter();
  _fo.type="sine"; _fo.frequency.setValueAtTime(196,t);
  _fo2.type="sine"; _fo2.frequency.setValueAtTime(293.7,t);
  _flfo.type="sine"; _flfo.frequency.setValueAtTime(5,t);       /* 5Hz 揉弦 */
  _flg.gain.setValueAtTime(6.5,t);                              /* ±6.5Hz 颤幅 */
  _flfo.connect(_flg); _flg.connect(_fo.frequency); _flg.connect(_fo2.frequency);
  _ffl.type="lowpass"; _ffl.frequency.setValueAtTime(1150,t);
  _fga.gain.setValueAtTime(0.0001,t);
  _fga.gain.exponentialRampToValueAtTime(0.14,t+0.28);
  _fga.gain.exponentialRampToValueAtTime(0.001,t+2.6);
  _fo.connect(_ffl); _fo2.connect(_ffl); _ffl.connect(_fga); _fga.connect(MG);
  _fo.start(t);_fo2.start(t);_flfo.start(t); _fo.stop(t+2.7);_fo2.stop(t+2.7);_flfo.stop(t+2.7);
 }
 else { tone(330,0.1,"square",0.1); }
}
function startAmbient(season){ var ac=_ac(); if(!ac||state.muted)return; if(_amb&&_amb.season===season)return; stopAmbient();
 var bases=[110,98,110,104,98,92,84,78],base=bases[season]||100;
 var g=ac.createGain(); g.gain.value=0; g.connect(MG); g.gain.linearRampToValueAtTime(0.07,ac.currentTime+1.6);
 var osc=[]; [1,1.5,2.005].forEach(function(m){ var o=ac.createOscillator(); o.type="sawtooth"; o.frequency.value=base*m; var f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=400; o.connect(f);f.connect(g);o.start(); osc.push(o); });
 _amb={g:g,osc:osc,season:season};
}
function stopAmbient(){ if(_amb&&AC){ try{ var a=_amb; a.g.gain.cancelScheduledValues(AC.currentTime); a.g.gain.linearRampToValueAtTime(0,AC.currentTime+0.4); setTimeout(function(){a.osc.forEach(function(o){try{o.stop();}catch(e){}});},500); }catch(e){} } _amb=null; }
