/* ===== hero + welcome ===== */
$('#heroName').textContent='Happy Birthday, '+C.name+'!';$('#heroWish').textContent=C.wish;
$('#heroBtn').onclick=()=>{confetti(160);sfx()};
let eg=0;$('#heroName').onclick=()=>{if(++eg>=5){eg=0;toast('🥚 Easter egg! Mưa trái tim');hearts();confetti(220)}};
$('#openBtn').onclick=()=>{$('#gift').classList.add('open');sfx();confetti(90,innerWidth/2,innerHeight/2);setTimeout(()=>{$('#wel').classList.add('out');document.body.style.overflow='';check()},900)};
document.body.style.overflow='hidden';
let kb='';addEventListener('keydown',e=>{kb=(kb+e.key.toLowerCase()).slice(-8);if(kb==='birthday'){toast('🥚 Bạn tìm ra mật mã!');confetti(250);hearts()}});

/* ===== cake ===== */
$('#candles').innerHTML='<div class="can"></div>'.repeat(5);
$('#blow').onclick=()=>{$('#cakeBox').classList.add('off');$('#cakeMsg').textContent='🎉 Điều ước sẽ thành hiện thực!';confetti(180);sfx()};
$('#relight').onclick=()=>{$('#cakeBox').classList.remove('off');$('#cakeMsg').textContent=''};
$('#candles').onclick=$('#blow').onclick;

/* ===== timeline ===== */
$('#tl').innerHTML=C.timeline.map(t=>`<div data-e="${t[0]}"><h3>${esc(t[1])}</h3><p style="margin:2px 0">${esc(t[2])}</p></div>`).join('');

/* ===== quiz ===== */
let qi=0,qs=0;
function showQ(){const q=C.quiz[qi],el=$('#qz');
 if(!q){el.innerHTML=`<div class="c"><div class="big">🎯 ${qs}/${C.quiz.length} đúng!</div><p>${qs>=C.quiz.length-1?'Bạn thân thứ thiệt!':'Cùng làm quen lại nhé!'}</p><button id="qr">Chơi lại</button></div>`;$('#qr').onclick=()=>{qi=0;qs=0;showQ()};S.quiz=true;confetti(120);check();return}
 el.innerHTML=`<h3>Câu ${qi+1}/${C.quiz.length}: ${esc(q[0])}</h3>`+q[1].map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
 $$('#qz .opt').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;$$('#qz .opt').forEach(x=>x.disabled=true);b.classList.add(i===q[2]?'ok':'no');if(i===q[2]){qs++;sfx()}else $$('#qz .opt')[q[2]].classList.add('ok');setTimeout(()=>{qi++;showQ()},900)})}
showQ();

/* ===== compliment, gifts, letter ===== */
$('#cmpBtn').onclick=()=>{$('#cmp').textContent=rnd(C.compliments);confetti(30,innerWidth/2,innerHeight/2)};
$('#gb').innerHTML=C.gifts.map((g,i)=>`<button class="box" data-i="${i}">🎁<small></small></button>`).join('');
const gm=()=>{$$('.box').forEach((b,i)=>{if(S.gf.includes(i)){b.firstChild.textContent=C.gifts[i][0];b.querySelector('small').textContent=C.gifts[i][1]}});$('#gcnt').textContent=S.gf.length+'/'+C.gifts.length};gm();
$$('.box').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(!S.gf.includes(i))S.gf.push(i);b.classList.add('op');gm();confetti(60);sfx();check()});
$('#env').onclick=()=>{const l=$('#lt');l.style.display='block';l.textContent=C.letter;$('#env').textContent='📖';confetti(60)};

/* ===== wish jar ===== */
let W=ld('w',[]);
function drawW(){$('#jar').innerHTML=W.map((w,i)=>`<i style="left:${10+(i*37)%90}px;bottom:${5+(i*23)%130}px;animation-delay:${i*.3}s">⭐</i>`).join('');$('#wl').innerHTML=W.slice(-5).reverse().map(w=>`<div class="msg">⭐ ${esc(w)}</div>`).join('')}drawW();
$('#wb').onclick=()=>{const v=$('#wi').value.trim();if(!v)return toast('Hãy viết điều ước trước nhé');W.push(v);sv('w',W);$('#wi').value='';drawW();confetti(40,innerWidth/2,innerHeight/2);sfx()};

/* ===== guestbook ===== */
let G=ld('g',[]);
function drawG(){$('#gl').innerHTML=G.map(g=>`<div class="msg"><b>${esc(g.n)}</b>: ${esc(g.t)}</div>`).join('')||'<p class="sub">Chưa có lời nhắn nào.</p>'}drawG();
$('#gsend').onclick=()=>{const t=$('#gtxt').value.trim();if(!t)return toast('Hãy viết lời nhắn nhé');G.unshift({n:$('#gname').value.trim()||'Ẩn danh',t});sv('g',G);$('#gtxt').value='';drawG();confetti(50)};
$('#gclr').onclick=()=>{G=[];sv('g',G);drawG()};

/* ===== personality card ===== */
function pcard(){const t=rnd(C.traits);$('#pc').innerHTML=`<div style="font-size:4rem">${t[0]}</div><h3>${t[1]}</h3><p>${t[2]}<br>${t[3]}</p>`}pcard();$('#pcb').onclick=()=>{pcard();confetti(40,innerWidth/2,innerHeight/2)};

/* ===== finale ===== */
$('#fin').onclick=()=>{for(let i=0;i<6;i++)setTimeout(fire,i*350);confetti(200);hearts();sfx()};
new IntersectionObserver(e=>{if(e[0].isIntersecting){$('#fin').click()}},{threshold:.5}).observe($('#finale'));
$('#rep').onclick=()=>{S={sec:[],ph:[],gf:[],quiz:false,ach:[]};save();location.hash='';scrollTo(0,0);$('#wel').classList.remove('out');$('#gift').classList.remove('open');document.body.style.overflow='hidden';$$('.ph').forEach(b=>b.classList.remove('seen'));gm();qi=0;qs=0;showQ();$('#lt').style.display='none';$('#sgt').style.display='none';check()};
$('#shr').onclick=async()=>{const u=location.href;try{if(navigator.share){await navigator.share({title:'Birthday Gift',url:u})}else{await navigator.clipboard.writeText(u);toast('📋 Đã sao chép link')}}catch(e){toast('Hãy sao chép link trên thanh địa chỉ')}};
