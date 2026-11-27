const app=document.getElementById('app');
const S=id=>DATA.subjects.find(s=>s.id===id);
const nb=s=>s.replace(/(<[^>]*>)|\bAl-[A-Za-z’]+/g,(m,t)=>t||`<span class="nw">${m}</span>`);
const bl=l=>l.replace(/^([^:]{1,30}):/,'<b>$1:</b>');
function sectionBody(x){
 return (x.tahun?`<span class="thn">${x.tahun}</span>`:'')+`<h3 class="jd">${x.judul}</h3>`+(x.arab?`<div class="dalil"><p class="arab" lang="ar" dir="rtl">${x.arab}</p><p><b>Artinya:</b> “${x.arti}”</p></div>`:'')+
 (x.p||[]).map(t=>`<p>${t.replace(/^Makna:/,'<b>Makna:</b>')}</p>`).join('')+(x.list?`<ol>${x.list.map(l=>`<li>${bl(l)}</li>`).join('')}</ol>`:'')+(x.ul?`<ul>${x.ul.map(l=>`<li>${bl(l)}</li>`).join('')}</ul>`:'');
}
const card=(id,i,ic,kode,judul,teks)=>`<a class="card" href="#${id}${i===''?'':'-'+i}">${ic?`<div class="ic">${ic}</div>`:''}<small>${kode}</small><h3>${judul}</h3><p>${teks}</p></a>`;
const HV=document.body.dataset.hero||'bg';
const heroText=(a=true)=>`<div class="hx-text"><h1>Rawat bumi,<br><span class="l2">wujudkan <span class="hl">iman.</span></span></h1><p class="sub">Belajar Bahasa Indonesia, PLH, dan PAIBP dalam satu tempat, dengan tema Islam, lingkungan, dan kehidupan berkelanjutan.</p>${a?ayatCard():''}</div>`;
const heroA=()=>`<section class="hx hx-a" id="beranda"><svg class="hx-leaf" viewBox="0 0 300 300" aria-hidden="true"><path d="M150 10C60 90 40 180 150 290c110-110 90-200 0-280z" fill="#2f6b34"/></svg><div class="hx-in">${heroText()}<figure class="hx-photo"><img src="images/hero.jpg" alt="Tangan menabur benih di tanah"><figcaption><a class="cap" href="#paibp-3"><span class="cap-ic">🌱</span><span><b>Menanam pohon</b><small>Hadis, HR. Bukhari dan Muslim</small></span></a></figcaption></figure></div></section>`;
const heroBg=()=>`<section class="hx hx-bg" id="beranda"><img class="hx-bg-img" src="images/hero-bg.jpg" alt="" fetchpriority="high"><div class="hx-in">${heroText(false)}${ayatCard()}</div></section>`;
const ayatCard=()=>{const d=S('paibp').sections[0];return `<aside class="ayat-card"><small class="eyebrow">Ayat pilihan</small><p class="arab" lang="ar" dir="rtl">${d.arab}</p><p class="terj">“${d.arti}”</p><a class="ayat-link" href="#paibp-0">${d.judul} &rarr;</a></aside>`};
const tentang=()=>`<section class="band" id="tentang"><div class="sec"><div class="sh"><span class="bio-eyebrow">PPBP · Tugas Kolaborasi</span><h2>Tentang Website</h2><p class="lead">Tugas Kolaborasi PPBP dibuat untuk edukasi bagi pelajar dan guru. Temanya Islam, lingkungan, dan kehidupan berkelanjutan, dengan tiga mata pelajaran: Bahasa Indonesia, Pendidikan Lingkungan Hidup, dan Pendidikan Agama Islam dan Budi Pekerti.</p></div></div></section>`;
const mapelCard=s=>`<a class="card mapel" href="#${s.id}"><img src="images/kartu-${s.id}.jpg" alt="${s.kartuAlt||''}" loading="lazy" onerror="this.remove()"><div class="mapel-body"><small>${s.kode} · ${s.sections.length} bagian</small><h3>${s.nama}</h3><p>${s.ringkas}</p><span class="more">Baca materi &rarr;</span></div></a>`;
const mapel=()=>`<section class="band alt" id="mapel"><div class="sec"><div class="sh"><span class="bio-eyebrow">Tiga mata pelajaran</span><h2>Mata Pelajaran</h2><p class="lead">Pilih satu mata pelajaran untuk membaca materinya.</p></div><div class="grid mapel-grid">${DATA.subjects.map(mapelCard).join('')}</div></div></section>`;
const kaitan=s=>`<article class="body kaitan"><h3 class="jd">Keterkaitan dengan biografi</h3><div class="tbl"><table><thead><tr><th>Ajaran dalam biografi</th><th>Dalam materi ini</th></tr></thead><tbody>${s.kaitan.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div></article>`;
const profilCard=s=>`<dl class="profil"><dt class="ph-t">Profil singkat</dt>${s.profil.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>`;
const sumberCard=s=>`<article class="body plain"><h3 class="jd">DAFTAR PUSAKA</h3><ul class="pustaka">${s.sumber.map(x=>`<li>${x}</li>`).join('')}</ul></article>`;
const materi=(s,n)=>`<section class="band msec${n%2?' rev alt':''}" id="${s.id}"><div class="sec"><div class="mhead"><figure class="mfoto" style="aspect-ratio:${s.rasio||'4/3'}"><img src="images/${s.id}.jpg" alt="${s.fotoAlt||s.nama}" onerror="this.parentElement.classList.add('kosong')"><span class="ph">${s.ikon}<small>Tempat foto ${s.kode}</small></span></figure><div><span class="pill">${s.tema}</span><h2>${s.nama}</h2><p class="lead">${s.ringkas}</p>${s.profil?profilCard(s):''}</div></div>${s.pengantar?`<p class="jembatan">${s.pengantar}</p>`:''}<div class="stack${s.timeline?' tl':''}">${s.sections.map((x,i)=>`<article class="body" id="${s.id}-${i}">${sectionBody(x)}</article>`).join('')}${s.kaitan?kaitan(s):''}${s.sumber?sumberCard(s):''}</div>${s.lanjut?`<p class="lanjut"><a class="btn dark" href="${s.lanjut.href}">${s.lanjut.teks}</a></p>`:''}</div></section>`;
const bio=s=>{const pr=Object.fromEntries(s.profil),r=s.ring;
return `<section class="band bio" id="indo"><div class="bio-hero"><div class="bio-in"><div class="bio-txt"><span class="bio-eyebrow">${s.tema} · ${s.nama}</span><h2 class="bio-name">${pr.Nama}</h2><p class="bio-role">${pr['Dikenal sebagai']}</p><span class="bio-line"></span><p class="bio-lead">${s.ringkas}</p></div><figure class="bio-photo"><img src="images/indo-cutout.webp" alt="${s.fotoAlt}"></figure></div></div>
<div class="bio-hl"><article class="bh bh-1"><h3>${r[0][0]}</h3><p>${r[0][1]}</p><img src="images/indo-cutout.webp" alt="" loading="lazy"></article><article class="bh bh-2"><img class="bg" src="images/buku-riayah.jpg" alt="Sampul buku Ri’ayah al-Bi’ah fi Syari’at al-Islam" loading="lazy"><h3>${r[1][0]}</h3><p>${r[1][1]}</p></article><article class="bh bh-2 bh-3"><img class="bg" src="images/warisan-pemikiran.jpg" alt="" loading="lazy"><h3>${r[2][0]}</h3><p>${r[2][1]}</p></article></div>
<div class="qt"><div class="qt-in"><figure class="qt-photo"><img src="images/kutipan.webp" alt="Yusuf Abdullah Al-Qaradawi" loading="lazy"></figure><blockquote class="qt-txt"><p>“Merawat lingkungan, melindunginya, memperbaikinya, dan menjaganya bukanlah sesuatu yang asing bagi ilmu-ilmu Islam dan kebudayaan Islam, serta bukan pula sesuatu yang baru diciptakan oleh Barat pada masa sekarang.”</p><cite>Yusuf Abdullah Al-Qaradawi</cite><small class="qt-src">Sumber: <i>Ri‘āyat al-Bī’ah fī Syarī‘at al-Islām</i>, Kairo: Dār al-Syurūq, 2001, hlm. 20.</small></blockquote></div></div>
<div class="bio-tl"><div class="bio-head"><span class="bio-eyebrow">Perjalanan Hidup</span><h3 class="bio-h">Kehidupan dan Karya</h3></div><div class="bio-list">${s.sections.map((x,i)=>`<article class="bio-card" id="indo-${i}"><span class="bio-date">${x.tgl}</span><h4>${x.judul}</h4><p class="bio-sub">${x.sub}</p><p class="bio-p">${x.p[0]}</p></article>`).join('')}</div><div class="stack bio-src">${sumberCard(s)}</div></div></section>`};
const MH={plh:['Materi Pembelajaran','Fikih Lingkungan dan Etika Ekologis'],paibp:['Dalil Pilihan','Al-Qur’an dan Hadis tentang Lingkungan']};
const matCard=(s,x,i)=>`<article class="bio-card" id="${s.id}-${i}"><span class="bio-date">${x.arab?(x.judul.startsWith('QS.')?'Al-Qur’an':'Hadis'):'Bagian '+(i+1)}</span><h4>${x.judul}</h4>${x.arab?`<div class="dalil"><p class="arab" lang="ar" dir="rtl">${x.arab}</p><p><b>Artinya:</b> “${x.arti}”</p></div>`:''}${(x.p||[]).map(t=>`<p class="bio-p">${t.replace(/^Makna:/,'<b>Makna:</b>')}</p>`).join('')}${x.ul?`<ul class="bio-poin">${x.ul.map(l=>`<li>${bl(l)}</li>`).join('')}</ul>`:''}${x.list?`<ul class="bio-poin num">${x.list.map(l=>`<li>${bl(l)}</li>`).join('')}</ul>`:''}</article>`;
const mat=s=>{const h=MH[s.id]||['Materi',s.nama];
return `<section class="band bio" id="${s.id}"><div class="bio-hero"><div class="bio-in"><div class="bio-txt"><span class="bio-eyebrow">${s.kode} · ${s.tema}</span><h2 class="bio-name mh-name">${s.nama}</h2><p class="bio-role">${s.ringkas}</p></div></div><figure class="mh-photo"><img src="images/${s.id}.jpg" alt="${s.fotoAlt||s.nama}"></figure></div>
<div class="bio-tl"><div class="bio-head"><span class="bio-eyebrow">${h[0]}</span><h3 class="bio-h">${h[1]}</h3></div><div class="bio-list">${s.sections.map((x,i)=>matCard(s,x,i)).join('')}</div>${(s.kaitan||s.sumber)?`<div class="stack bio-src">${s.kaitan?kaitan(s):''}${s.sumber?sumberCard(s):''}</div>`:''}</div></section>`};
const PL=['Bahasa Indonesia: ajaran','PLH: penerapan','PAIBP: dalil'];
const peta=()=>`<section class="band alt" id="peta"><div class="sec"><div class="sh"><h2>Peta Keterkaitan</h2><p class="lead">Satu ajaran Al-Qaradawi, satu penerapannya di PLH, dan satu dalilnya di PAIBP. Pilih salah satu kotak untuk membuka materinya.</p></div><div class="pt"><div class="pt-h" aria-hidden="true">${PL.map(t=>`<span>${t}</span>`).join('')}</div>${DATA.peta.map(r=>`<div class="pt-r">${[r.a,r.p,r.d].map((n,k)=>`<a class="pt-n pt-${k}" href="#${n[1]}"><small>${PL[k]}</small>${n[0]}</a>`).join('')}</div>`).join('')}</div></div></section>`;
app.innerHTML=nb((HV==='frame'?heroA:heroBg)()+'<div id="hasil"></div>'+tentang()+mapel()+DATA.subjects.map((s,n)=>s.id==='indo'?bio(s):mat(s)).join('')+peta());
const burger=document.querySelector('.burger');
const setMenu=o=>{document.body.classList.toggle('open',o);burger.setAttribute('aria-expanded',String(o));burger.textContent=o?'✕':'☰'};
burger.addEventListener('click',()=>setMenu(!document.body.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{
 if(e.target.closest('.nav a')||e.target.closest('#hasil a'))setMenu(false);
 if(e.target.id==='tutup')document.getElementById('hasil').innerHTML='';
});
const cuplik=x=>{const t=(x.p&&x.p[0])||[...(x.list||[]),...(x.ul||[])].join('; ');return t.length>110?t.slice(0,110)+'...':t};
function cari(q){const box=document.getElementById('hasil');q=q.trim().toLowerCase();
 if(!q){box.innerHTML='';return}
 const r=[];DATA.subjects.forEach(s=>s.sections.forEach((x,i)=>{
  if([s.nama,x.judul,x.arti,...(x.p||[]),...(x.list||[]),...(x.ul||[])].join(' ').toLowerCase().replace(/[’‘]/g,"'").includes(q.replace(/[’‘]/g,"'")))r.push(card(s.id,i,'',s.kode,x.judul,cuplik(x)))}));
 box.innerHTML=nb(`<section class="sec"><h2>Hasil pencarian: ${q.replace(/</g,'&lt;')}</h2><button class="hasil-x" id="tutup">Tutup hasil</button>${r.length?`<div class="grid">${r.join('')}</div>`:'<p class="empty">Tidak ada materi yang cocok. Coba kata kunci lain, misalnya “lingkungan” atau “pohon”.</p>'}</section>`);
 box.scrollIntoView({behavior:'smooth'})}
document.getElementById('cari').addEventListener('submit',e=>{e.preventDefault();cari(document.getElementById('q').value)});
document.getElementById('q').addEventListener('input',e=>{if(!e.target.value)cari('')});


/* Ukuran teks materi */
(function(){
 const steps=[.9,1,1.15,1.3,1.5];let i=1;
 try{const v=parseInt(localStorage.getItem('ppbp-fs'),10);if(v>=0&&v<steps.length)i=v}catch(e){}
 const apply=()=>{document.documentElement.style.setProperty('--fs',steps[i]);
  document.querySelectorAll('.fs [data-fs]').forEach(b=>{const k=+b.dataset.fs;b.disabled=(k<0&&i===0)||(k>0&&i===steps.length-1)});
  try{localStorage.setItem('ppbp-fs',i)}catch(e){}};
 document.querySelector('.fs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    const k=+b.dataset.fs;i=k===0?1:Math.max(0,Math.min(steps.length-1,i+k));apply()});
 apply();
})();
