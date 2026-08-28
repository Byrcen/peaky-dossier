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
 else { tone(330,0.1,"square",0.1); }
}
function startAmbient(season){ var ac=_ac(); if(!ac||state.muted)return; if(_amb&&_amb.season===season)return; stopAmbient();
 var bases=[110,98,110,104,98,92,84,78],base=bases[season]||100;
 var g=ac.createGain(); g.gain.value=0; g.connect(MG); g.gain.linearRampToValueAtTime(0.07,ac.currentTime+1.6);
 var osc=[]; [1,1.5,2.005].forEach(function(m){ var o=ac.createOscillator(); o.type="sawtooth"; o.frequency.value=base*m; var f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=400; o.connect(f);f.connect(g);o.start(); osc.push(o); });
 _amb={g:g,osc:osc,season:season};
}
function stopAmbient(){ if(_amb&&AC){ try{ var a=_amb; a.g.gain.cancelScheduledValues(AC.currentTime); a.g.gain.linearRampToValueAtTime(0,AC.currentTime+0.4); setTimeout(function(){a.osc.forEach(function(o){try{o.stop();}catch(e){}});},500); }catch(e){} } _amb=null; }
