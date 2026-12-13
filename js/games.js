/* ===== games ===== */
const em=['🐻','🦊','🐰','🐼','🐸','🦄','🐙','🐥'];let cards,fl=[],mv=0,mt=0;
function mem(){cards=[...em,...em].sort(()=>Math.random()-.5);fl=[];mv=0;mt=0;$('#mm').textContent='Số lượt: 0';$('#mem').innerHTML=cards.map((c,i)=>`<button data-i="${i}">?</button>`).join('');
 $$('#mem button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(fl.length>=2||fl.includes(i)||b.classList.contains('d'))return;b.textContent=cards[i];b.classList.add('f');fl.push(i);
  if(fl.length===2){mv++;$('#mm').textContent='Số lượt: '+mv;const[a,c]=fl,B=$$('#mem button');if(cards[a]===cards[c]){B[a].classList.replace('f','d');B[c].classList.replace('f','d');fl=[];sfx();if(++mt===8){$('#mm').textContent='🎉 Xong sau '+mv+' lượt!';confetti(150)}}else setTimeout(()=>{[a,c].forEach(k=>{B[k].textContent='?';B[k].classList.remove('f')});fl=[]},700)}})}
$('#mr').onclick=mem;mem();
let bs=0,bt=null,bp=null;
$('#bb').onclick=()=>{clearInterval(bt);clearInterval(bp);bs=0;let left=15;$('#arena').innerHTML='';$('#bs').textContent='Điểm: 0, còn 15s';
 bp=setInterval(()=>{const b=document.createElement('b');b.textContent=rnd(['🎈','🎈','🎁','⭐']);b.style.left=Math.random()*85+'%';b.style.bottom='-40px';b.style.animationDuration=(3+Math.random()*2)+'s';b.onclick=()=>{bs++;b.remove();$('#bs').textContent='Điểm: '+bs+', còn '+left+'s'};b.onanimationend=()=>b.remove();$('#arena').appendChild(b)},500);
 bt=setInterval(()=>{left--;$('#bs').textContent='Điểm: '+bs+', còn '+left+'s';if(left<=0){clearInterval(bt);clearInterval(bp);$('#arena').innerHTML='';$('#bs').textContent='⏰ Hết giờ! Bạn bắn được '+bs+' quả.';$('#bb').textContent='Chơi lại';confetti(100)}},1000)};
let gt=0,gc=0;const gnew=()=>{gt=1+Math.floor(Math.random()*20);gc=0;$('#gm').textContent='Mình đang nghĩ một số...';$('#gn').value=''};gnew();
$('#gg').onclick=()=>{const v=+$('#gn').value;if(!v)return;gc++;if(v===gt){$('#gm').textContent='🎉 Đúng rồi! Sau '+gc+' lần đoán.';confetti(100)}else $('#gm').textContent=v<gt?'⬆ Lớn hơn nữa':'⬇ Nhỏ hơn nữa'};
$('#gr').onclick=gnew;

/* ===== photo booth ===== */
const pb=$('#pb'),px=pb.getContext('2d');let pimg=null,stk=[],cur='🎀';
function draw(){px.fillStyle='#ffe1f0';px.fillRect(0,0,320,320);if(pimg){const s=Math.max(320/pimg.width,320/pimg.height),w=pimg.width*s,h=pimg.height*s;px.drawImage(pimg,(320-w)/2,(320-h)/2,w,h)}else{px.fillStyle='#7d6b8f';px.font='16px sans-serif';px.textAlign='center';px.fillText('Chọn ảnh ở trên',160,160)}
 px.font='44px serif';px.textAlign='center';px.textBaseline='middle';stk.forEach(s=>px.fillText(s.e,s.x,s.y));px.strokeStyle='#ff5fa2';px.lineWidth=10;px.strokeRect(0,0,320,320)}draw();
$('#stk').innerHTML=['🎀','👑','🎈','⭐','💖','🕶️','🎉'].map(e=>`<button class="alt" style="padding:4px 10px">${e}</button>`).join(' ');
$$('#stk button').forEach(b=>b.onclick=()=>cur=b.textContent);
const pt=e=>{const r=pb.getBoundingClientRect();stk.push({e:cur,x:(e.clientX-r.left)*320/r.width,y:(e.clientY-r.top)*320/r.height});draw()};pb.onclick=pt;
$('#pf').onchange=e=>{const f=e.target.files[0];if(!f)return;const i=new Image();i.onload=()=>{pimg=i;draw()};i.src=URL.createObjectURL(f)};
$('#pcl').onclick=()=>{stk=[];draw()};
$('#pd').onclick=()=>{try{const a=document.createElement('a');a.download='birthday.png';a.href=pb.toDataURL('image/png');a.click()}catch(e){toast('Không lưu được ảnh này')}};


/* khởi động: cập nhật tiến trình */
check();
