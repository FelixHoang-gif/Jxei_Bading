/* ===== confetti + fireworks (Canvas) ===== */
const fx=$('#fx'),fc=fx.getContext('2d');let P=[],run=false;
let lw=innerWidth;const rs=()=>{fx.width=innerWidth;fx.height=innerHeight};rs();addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;rs()}});
function confetti(n=140,x=innerWidth/2,y=innerHeight/3){const cs=['#ff5fa2','#ffd23f','#3ec6e0','#7ddc8a','#8f6bff'];for(let i=0;i<n;i++)P.push({x,y,vx:(Math.random()-.5)*14,vy:-Math.random()*13-3,r:Math.random()*6+3,c:rnd(cs),l:120+Math.random()*60,rot:Math.random()*6});if(!run){run=true;requestAnimationFrame(tick)}}
function tick(){fc.clearRect(0,0,fx.width,fx.height);P=P.filter(p=>p.l-->0);P.forEach(p=>{p.vy+=.3;p.x+=p.vx;p.y+=p.vy;p.rot+=.2;fc.save();fc.translate(p.x,p.y);fc.rotate(p.rot);fc.fillStyle=p.c;fc.globalAlpha=Math.min(1,p.l/40);fc.fillRect(-p.r,-p.r/2,p.r*2,p.r);fc.restore()});if(P.length)requestAnimationFrame(tick);else run=false}
const fw=$('#fw'),wc=fw.getContext('2d');let FW=[],fwOn=false;
function sizeFw(){fw.width=fw.clientWidth;fw.height=300}sizeFw();let lfw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lfw){lfw=innerWidth;sizeFw()}});
function fire(){const x=Math.random()*fw.width,y=40+Math.random()*140,h=Math.random()*360;for(let i=0;i<60;i++){const a=Math.PI*2*i/60,s=1+Math.random()*3;FW.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:70,h})}if(!fwOn){fwOn=true;ftick()}}
function ftick(){wc.fillStyle='rgba(18,10,40,.25)';wc.fillRect(0,0,fw.width,fw.height);FW=FW.filter(p=>p.l-->0);FW.forEach(p=>{p.vy+=.04;p.x+=p.vx;p.y+=p.vy;wc.fillStyle=`hsla(${p.h},100%,65%,${p.l/70})`;wc.fillRect(p.x,p.y,3,3)});if(FW.length)requestAnimationFrame(ftick);else{fwOn=false;wc.clearRect(0,0,fw.width,fw.height)}}
function hearts(){for(let i=0;i<14;i++){const h=document.createElement('div');h.className='h';h.textContent=rnd(['💖','💗','💕','🎈']);h.style.left=Math.random()*95+'vw';h.style.animationDelay=Math.random()*2+'s';document.body.appendChild(h);setTimeout(()=>h.remove(),7500)}}

