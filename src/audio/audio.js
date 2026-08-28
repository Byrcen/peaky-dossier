/* === 音频 === */
var AC=null,MG=null,_amb=null;
function _ac(){ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); MG=AC.createGain(); MG.gain.value=state.muted?0:0.55; MG.connect(AC.destination); }catch(e){} } if(AC&&AC.state==="suspended"){try{AC.resume();}catch(e){}} return AC; }
function setMuted(m){ state.muted=m; save(); if(MG)MG.gain.value=m?0:0.55; var b=document.querySelector(".mutebtn"); if(b)b.textContent=m?"🔇":"🔊"; if(m)stopAmbient(); }
function sfx(kind){ var ac=_ac(); if(!ac||state.muted)return; var t=ac.currentTime;
 function tone(f,d,ty,g,to){ var o=ac.createOscillator(),ga=ac.createGain(); o.type=ty||"square"; o.frequency.setValueAtTime(f,t); if(to)o.frequency.exponentialRampToValueAtTime(to,t+d); ga.gain.setValueAtTime(g||0.2,t); ga.gain.exponentialRampToValueAtTime(0.001,t+d); o.connect(ga);ga.connect(MG);o.start(t);o.stop(t+d); }
 function noise(d,g,filt){ var len=Math.floor(ac.sampleRate*d),b=ac.createBuffer(1,len,ac.sampleRate),dt=b.getChannelData(0); for(var i=0;i<len;i++)dt[i]=Math.random()*2-1; var n=ac.createBufferSource();n.buffer=b; var ga=ac.createGain();ga.gain.setValueAtTime(g||0.2,t);ga.gain.exponentialRampToValueAtTime(0.001,t+d); var fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.value=filt||1400; n.connect(fl);fl.connect(ga);ga.connect(MG);n.start(t);n.stop(t+d); }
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
 else if(kind==="tick"){ tone(880,0.05,"square",0.1); }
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
