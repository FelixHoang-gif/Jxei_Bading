/* ===== sound / music (WebAudio) ===== */
let ac=null,mOn=false,vol=.5,mT=null,aud=null;
const ctx=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}catch(e){return null}};
function note(f,t,d,v=.2){const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v*vol,a.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+d);o.connect(g);g.connect(a.destination);o.start(a.currentTime+t);o.stop(a.currentTime+t+d+.05)}
const sfx=()=>[523,659,784,1047].forEach((f,i)=>note(f,i*.09,.25));
const M=[[392,.4],[392,.2],[440,.6],[392,.6],[523,.6],[494,1.1],[392,.4],[392,.2],[440,.6],[392,.6],[587,.6],[523,1.1],[392,.4],[392,.2],[784,.6],[659,.6],[523,.6],[494,.6],[440,.8],[698,.4],[698,.2],[659,.6],[523,.6],[587,.6],[523,1.4]];
function loop(){if(!mOn)return;let t=0;M.forEach(([f,d])=>{note(f,t,d*.9,.25);t+=d});mT=setTimeout(loop,t*1000+700)}
function setMusic(on){mOn=on;clearTimeout(mT);$('#mp').textContent=on?'⏸ Dừng':'▶ Phát';$('#mst').textContent=on?'🎶 Happy Birthday...':'🎵 Đang tắt';$('#snd').textContent=on?'🔊':'🔇';
 if(C.musicUrl){aud=aud||new Audio(C.musicUrl);aud.loop=true;aud.volume=vol;on?aud.play().catch(()=>{}):aud.pause()}else if(on)loop()}
$('#mp')&&0;
