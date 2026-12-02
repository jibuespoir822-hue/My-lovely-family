const PH=t=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="#dfe8ee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="110" fill="#1d3557">${t}</text></svg>`);
const ini=n=>n.replace(/Mr\.|Mrs\./g,'').trim().split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
const imgTag=(src,m,cls='',extra='')=>`<img ${extra} class="${cls}" src="${src}" alt="${m.name}" loading="lazy" onerror="this.onerror=null;this.src=PH('${ini(m.name)}')">`;
const $=s=>document.querySelector(s);

/* Shared header + footer */
const pages=[["index.html","Home"],["about.html","About"],["members.html","Members"],["gallery.html","Gallery"],["contact.html","Contact"]];
const here=location.pathname.split('/').pop()||'index.html';
$('#site-header').innerHTML=`
<header class="site-header"><div class="container text-center py-3"><h1 class="family-title">${FAMILY.name}</h1><p class="tagline">${FAMILY.tagline}</p></div></header>
<nav class="navbar navbar-expand-md site-nav sticky-top"><div class="container">
<button class="navbar-toggler ms-auto" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse justify-content-center" id="nv"><ul class="navbar-nav">
${pages.map(([h,t])=>`<li class="nav-item"><a class="nav-link ${h===here?'active':''}" href="${h}">${t}</a></li>`).join('')}
</ul></div></div></nav>`;
$('#site-footer').innerHTML=`
<footer class="site-footer"><div class="container"><div class="row g-4">
<div class="col-md-6"><h5>${FAMILY.name}</h5><p class="mb-1">${FAMILY.address}</p><p class="mb-0">${FAMILY.email} | ${FAMILY.phone}</p></div>
<div class="col-md-6"><h5>Developer</h5><p class="mb-1">${DEVELOPER.name} - ${DEVELOPER.role}</p><p class="mb-0"><a href="mailto:${DEVELOPER.email}">${DEVELOPER.email}</a> | ${DEVELOPER.phone}</p></div>
</div><hr class="border-secondary"><p class="text-center small mb-0">&copy; ${DEVELOPER.year} ${FAMILY.name}. Website by ${DEVELOPER.name}.</p></div></footer>`;
document.title=`${(pages.find(p=>p[0]===here)||[0,'Home'])[1]} | ${FAMILY.name}`;

/* Home hero */
if($('#hero')){$('#hero').style.backgroundImage=`url('${FAMILY.hero}')`;$('#hero-title').textContent=`Welcome to ${FAMILY.name}`;}

/* Members page */
if($('#members')){
  const card=m=>`<div class="${m.id==='daddy'?'col-md-6 col-lg-4':'col-6 col-md-4 col-lg-3'}"><article class="member-card ${m.id==='daddy'?'daddy':''}">
  ${imgTag(m.photo,m)}<div class="body"><h3>${m.name}</h3><div class="role">${m.role}</div>
  <p class="small text-muted my-2">Age ${m.age} &bull; ${m.work}</p>
  <button class="btn btn-brand btn-sm mt-auto" data-id="${m.id}">View details</button></div></article></div>`;
  $('#dad').innerHTML=card(MEMBERS[0]);
  $('#kids').innerHTML=MEMBERS.slice(1).map(card).join('');
  const modal=new bootstrap.Modal('#mm');
  document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;
    const m=MEMBERS.find(x=>x.id===b.dataset.id);
    $('#mm-body').innerHTML=`<div class="row g-3"><div class="col-md-5">${imgTag(m.photo,m,'img-fluid rounded')}</div><div class="col-md-7">
    <h3>${m.name}</h3><div class="role mb-2">${m.role}</div><p>${m.bio}</p><ul class="info-list">
    <li><b>Age:</b> ${m.age}</li><li><b>Born:</b> ${m.born}</li><li><b>Occupation:</b> ${m.work}</li>
    <li><b>Hobbies:</b> ${m.hobby}</li><li><b>Favourite food:</b> ${m.fav}</li></ul></div></div>`;
    modal.show();});
}

/* Gallery page */
if($('#gallery')){
  let mi=0,pi=0,timer=null;
  $('#pick').innerHTML=MEMBERS.map((m,i)=>`<button class="btn" data-m="${i}">${m.id==='daddy'?'Daddy':m.name}</button>`).join('');
  const show=()=>{const m=MEMBERS[mi],main=$('#main');main.classList.add('fade');
    setTimeout(()=>{main.onerror=()=>{main.onerror=null;main.src=PH(ini(m.name)+(pi+1));};main.src=m.gallery[pi];main.alt=`${m.name} photo ${pi+1}`;main.classList.remove('fade');},200);
    $('#who').textContent=`${m.name} - photo ${pi+1} of 5`;
    $('#thumbs').innerHTML=m.gallery.map((g,i)=>imgTag(g,m,i===pi?'on':'',`data-p="${i}"`)).join('');
    document.querySelectorAll('#pick .btn').forEach((b,i)=>b.classList.toggle('on',i===mi));};
  const step=d=>{pi=(pi+d+5)%5;show();};
  const play=on=>{clearInterval(timer);timer=on?setInterval(()=>step(1),3000):null;$('#auto').textContent=on?'Pause slideshow':'Play slideshow';};
  $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
  $('#auto').onclick=()=>play(!timer);
  $('#pick').onclick=e=>{const b=e.target.closest('[data-m]');if(b){mi=+b.dataset.m;pi=0;show();}};
  $('#thumbs').onclick=e=>{const t=e.target.closest('[data-p]');if(t){pi=+t.dataset.p;show();}};
  document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
  show();play(true);
}

/* Contact page */
if($('#cf')){
  $('#cf').addEventListener('submit',e=>{e.preventDefault();const f=e.target;
    if(!f.checkValidity()){f.classList.add('was-validated');return;}
    const d=Object.fromEntries(new FormData(f));
    $('#ok').classList.remove('d-none');
    location.href=`mailto:${FAMILY.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\nFrom: '+d.name+' ('+d.email+')')}`;});
}