/* ===== gallery ===== */
$('#phs').innerHTML=C.photos.map((p,i)=>`<button class="ph" data-i="${i}" style="background:${p.c}">${p.img?`<img src="${esc(p.img)}" alt="">`:p.e}<span>${esc(p.t)}</span></button>`).join('');
const mark=()=>$$('.ph').forEach((b,i)=>b.classList.toggle('seen',S.ph.includes(i)));mark();
$$('.ph').forEach(b=>b.onclick=()=>{
  const i=+b.dataset.i,p=C.photos[i];
  const img=$('#lbImg');
  $('#lbE').textContent=p.e;
  $('#lbT').textContent=p.t;
  if(p.img){
    img.src=p.img;
    img.alt=p.t;
    img.style.display='block';
    $('#lbE').style.display='none';
  }else{
    img.removeAttribute('src');
    img.alt='';
    img.style.display='none';
    $('#lbE').style.display='block';
  }
  $('#lb').style.display='flex';
  if(!S.ph.includes(i))S.ph.push(i);
  mark();
  check();
});
const closeLightbox=()=>{$('#lb').style.display='none';$('#lbImg').removeAttribute('src')};
$('#lbX').onclick=closeLightbox;
$('#lb').onclick=e=>{if(e.target===e.currentTarget)closeLightbox()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});

