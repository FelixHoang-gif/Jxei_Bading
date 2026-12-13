/* ===== CONFIG: sửa tên, lời chúc, ảnh, quiz tại đây ===== */
const C={
 name:"JXEI", from:"YOUR BEST FRIEND",
 wish:"Chúc Bà có tuổi mới thật nhiều niềm vui, nhiều tiếng cười và thật nhiều điều bất ngờ!",
 musicUrl:"assets/music/song.mp3", // dán link file mp3 nếu muốn thay nhạc tích hợp
 photos:[{e:"📸",t:"Lần đầu gặp trong voice chat",c:"#ff7eb6",img:"assets/images/1.jpg"},{e:"🍜",t:"Lần đầu sàm lul",c:"#ffb347",img:"assets/images/2.jpg"},{e:"🎤",t:"Lần đầu chơi valo",c:"#8f6bff",img:"assets/images/3.jpg"},{e:"🏖️",t:"Lần đầu rủ lại chơi valo tiếp",c:"#3ec6e0",img:"assets/images/4.jpg"},{e:"📚",t:"Lần đầu rủ nhau chơi game trên mobile",c:"#7ddc8a",img:"assets/images/5.jpg"}],
 timeline:[["👋","Ngày đầu quen nhau","Tôi ngồi nghe bà với yuki hát trong vc"],["😂","Trận game đầu tiên","Cười đến mức nổ phổi."],["🤝","Lần bà khóc lóc thảm thiết suy ác","Phải dỗ volo mới chịu ngoan kh khác trẻ con là mấy"],["🌈","Hôm nay","Một tuổi mới, một chương mới của tình bạn. "]],
 quiz:[["Món ăn toi thích nhất?",["Trà sữa","Mì kay","Kem","Bánh tráng trộn"],1],["Màu toi yêu thích?",["Hồng","Xanh","Tím","Vàng"],0],["Toi sợ nhất điều gì?",["Gián","Bóng tối","Deadline","Đi dentist"],2],["Siêu năng lực toi muốn?",["Bay","Tàng hình","Đọc suy nghĩ","Ngừng thời gian"],3]],
 compliments:["Bà biết làm người khác cười.","Bà là người bạn biết lắng nghe nhất.","Cậu làm điều gì cũng có một chút phép màu.","Ở cạnh cậu, tớ luôn thấy an toàn.","Cậu mạnh mẽ hơn cậu nghĩ nhiều.","Cậu là lý do nhiều người tin vào tình bạn."],
 gifts:[["🎧","Một playlist dành riêng cho bà "],["🍰","Phiếu mời bà một bữa bánh ngọt"],["🌟","Bà là ngôi sao của hội bạn!"],["💌","Phiếu nghe toi tâm sự 1 lần, không giới hạn giờ"]],
 traits:[["🌟","Ngôi sao rực rỡ","Luôn mang đến năng lượng tích cực.","Ở cạnh bà, ngày nào cũng vui hơn."],["💛","Người bạn ấm áp","Biết lắng nghe và quan tâm mọi người.","Bà luôn khiến người khác cảm thấy được yêu thương."],["🎨","Tâm hồn sáng tạo","Có cách nhìn mọi thứ rất riêng.","Bà biến những điều bình thường thành kỷ niệm."],["🦋","Cô gái mạnh mẽ","Dám bước tiếp dù có lúc khó khăn.","Bà tuyệt vời hơn bà nghĩ nhiều."]],
 letter:"Gửi JXEI,\n\nTuy có nhiều lúc còn cãi vã hay chửi nhau nhưng mong bọn mình vẫn chơi với nhau thật dài nha tuất mãi yêu\n\nChúc bà luôn khỏe, luôn vui, và luôn là chính mình.\n\nFrom your bestie.",
 finalGift:"🏆 Bà đã mở khóa mọi thứ! Phần thưởng cuối: một cái ôm thật chặt và một bữa ăn do tớ bao. Hẹn bà sớm nhé!"
};
/* ===== helpers ===== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],rnd=a=>a[Math.floor(Math.random()*a.length)];
const ld=(k,d)=>{try{const v=localStorage.getItem('bd_'+k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem('bd_'+k,JSON.stringify(v))}catch(e){}};
let S=ld('s',{sec:[],ph:[],gf:[],quiz:false,ach:[]});
const save=()=>sv('s',S);
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('s');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('s'),2600)};

/* ===== nav ===== */
const secs=$$('section');
$('#navin').innerHTML=secs.map(s=>`<a href="#${s.id}">${s.dataset.n}</a>`).join('')+'<button class="ic" id="snd" aria-label="Bật tắt nhạc">🔇</button><button class="ic" id="thm" aria-label="Sáng tối" style="background:var(--b);margin-left:4px">🌓</button>';
$('#snd').onclick=()=>setMusic(!mOn);$('#mp').onclick=()=>setMusic(!mOn);
$('#vol').oninput=e=>{vol=+e.target.value;if(aud)aud.volume=vol};
$('#thm').onclick=()=>{const r=document.documentElement,d=getComputedStyle(r).getPropertyValue('--bg').trim()==='#1c1530';r.dataset.theme=d?'light':'dark';sv('th',r.dataset.theme)};
const th=ld('th',null);if(th)document.documentElement.dataset.theme=th;
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{$('#top').style.display=scrollY>500?'block':'none'});

/* ===== achievements + progress ===== */
const AC=[['🧭','Beginner Explorer','Khám phá 3 khu vực'],['📷','Memory Hunter','Xem toàn bộ ảnh'],['💛','Best Friend','Hoàn thành Quiz'],['🗝️','Treasure Hunter',`Mở cả ${C.gifts.length} hộp quà`],['👑','Birthday Master','Hoàn thành 100%']];
function check(){
 const ok=[S.sec.length>=3,S.ph.length>=C.photos.length,S.quiz,S.gf.length>=C.gifts.length,false];
 const allSec=S.sec.length>=secs.length;
 ok[4]=allSec&&ok[0]&&ok[1]&&ok[2]&&ok[3];
 ok.forEach((v,i)=>{if(v&&!S.ach.includes(i)){S.ach.push(i);toast('🏅 Thành tựu: '+AC[i][1]);confetti(80);sfx()}});
 const pc=Math.round((S.sec.length/secs.length*.6+(S.ach.length/5)*.4)*100);
 $('#bar').style.width=pc+'%';$('#pct').textContent=pc+'%';
 $('#bds').innerHTML=AC.map((a,i)=>`<div class="bd ${S.ach.includes(i)?'on':''}"><b>${a[0]}</b>${a[1]}<br><small>${a[2]}</small></div>`).join('');
 $('#sg').style.display=S.ach.length>=5?'inline-block':'none';save()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!S.sec.includes(e.target.id)){S.sec.push(e.target.id);check()}}),{threshold:.35});
secs.forEach(s=>io.observe(s));
$('#sg').onclick=()=>{const l=$('#sgt');l.style.display='block';l.textContent=C.finalGift;confetti(200);hearts();sfx()};

