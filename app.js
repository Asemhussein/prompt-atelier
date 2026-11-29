const $=s=>document.querySelector(s),KEY='mine',FK='favs';
let mine=JSON.parse(localStorage.getItem(KEY)||'[]'),favs=new Set(JSON.parse(localStorage.getItem(FK)||'[]')),cat='الكل',favOnly=false;
let custom=[];
const IMGS=new Set(['p1','p2','p4','p10','p12','p14','p21','p22','p24','p25','s2','s7']);
PROMPTS.forEach(p=>{if(window.IMGDATA&&IMGDATA[p.id])p.img=IMGDATA[p.id]});
const all=()=>[...custom,...mine,...PROMPTS];
const GH={o:location.hostname.split('.')[0],r:location.pathname.split('/')[1]||''};
const token=()=>localStorage.getItem('gh_token')||'';
const strip=x=>({id:x.id,cat:x.cat,title:x.title,tool:x.tool,desc:x.desc,text:x.text});
async function loadCustom(){try{const r=await fetch('custom.json?'+Date.now());if(r.ok)custom=(await r.json()).map(x=>({...x,mine:true,remote:true}))}catch(e){}render()}
async function ghSave(list){const api=`https://api.github.com/repos/${GH.o}/${GH.r}/contents/custom.json`,h={Authorization:'Bearer '+token(),Accept:'application/vnd.github+json'};
 let sha;const g=await fetch(api+'?ref=main&t='+Date.now(),{headers:h});if(g.ok)sha=(await g.json()).sha;else if(g.status!=404)throw new Error('التوكن غير صالح ('+g.status+')');
 const body=btoa(unescape(encodeURIComponent(JSON.stringify(list,null,1))));
 const p=await fetch(api,{method:'PUT',headers:{...h,'Content-Type':'application/json'},body:JSON.stringify({message:'Update prompts',content:body,sha,branch:'main'})});
 if(!p.ok)throw new Error('فشل الحفظ ('+p.status+')')}
const cats=()=>['الكل',...new Set([...CATS,...mine.map(p=>p.cat)])];
const save=()=>{localStorage.setItem(KEY,JSON.stringify(mine));localStorage.setItem(FK,JSON.stringify([...favs]))};
const ART={'بوسترات':['#8b6cff','#22d3ee','🎬'],'بورتريه':['#f472b6','#fb923c','📸'],'منتجات':['#34d399','#22d3ee','🛍️'],'لوجو وهوية':['#fbbf24','#f97316','✦'],'سوشيال':['#60a5fa','#a78bfa','📱'],'مشاهد وخلفيات':['#818cf8','#2dd4bf','🏙️'],'إنفوجرافيك':['#38bdf8','#4ade80','📊'],'فيديو':['#f43f5e','#fb923c','🎞️'],'كتابة وأفكار':['#a3e635','#22d3ee','✍️'],'ستايلات':['#e879f9','#facc15','🎨']};
const ICO={"بوسترات": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 15l3-4 2 3 2-2 2 3\"/>", "بورتريه": "<circle cx=\"12\" cy=\"9\" r=\"4\"/><path d=\"M4 21c1-5 5-7 8-7s7 2 8 7\"/>", "منتجات": "<path d=\"M4 8l8-4 8 4v9l-8 4-8-4z\"/><path d=\"M4 8l8 4 8-4M12 12v9\"/>", "لوجو وهوية": "<path d=\"M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z\"/>", "سوشيال": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", "مشاهد وخلفيات": "<path d=\"M3 19h18M5 19V9l4-3v13M13 19V5l6 4v10\"/>", "إنفوجرافيك": "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>", "فيديو": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>", "كتابة وأفكار": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/><path d=\"M14 7l3 3\"/>", "ستايلات": "<path d=\"M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3C20 7 16 3 12 3z\"/><circle cx=\"8\" cy=\"11\" r=\"1\"/><circle cx=\"12\" cy=\"7.5\" r=\"1\"/><circle cx=\"16\" cy=\"11\" r=\"1\"/>"};
const art=(c,img)=>{if(img)return `<div class="art img"><img src="${img}" alt="" loading="lazy"></div>`;const a=ART[c]||['#8b6cff','#22d3ee'];return `<div class="art" style="background:linear-gradient(135deg,${a[0]},${a[1]})"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICO[c]||ICO['لوجو وهوية']}</svg></div>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=$('#t');t.textContent=m;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),1600)}
async function copy(id){const p=all().find(x=>x.id==id);try{await navigator.clipboard.writeText(p.text)}catch(e){const a=document.createElement('textarea');a.value=p.text;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('اتنسخ ✓')}
function render(){
 $('#chips').innerHTML=cats().map(c=>`<button class="chip ${c==cat&&!favOnly?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
 const q=$('#q').value.trim().toLowerCase();
 const list=all().filter(p=>(favOnly?favs.has(p.id):(cat=='الكل'||p.cat==cat))&&(!q||(p.title+p.desc+p.text+p.cat).toLowerCase().includes(q)));
 $('#grid').innerHTML=list.length?list.map((p,i)=>`<article class="card" style="animation-delay:${Math.min(i,12)*30}ms">${art(p.cat,p.img)}<div class="top"><span class="tag">${esc(p.cat)}</span><span class="tag">${esc(p.tool||'')}</span>${p.mine?'<span class="tag mine">برومبتي</span>':''}<span class="sp"></span><button class="fav ${favs.has(p.id)?'on':''}" data-f="${p.id}">♥</button></div><h3>${esc(p.title)}</h3><p>${esc(p.desc||'')}</p><div class="pv">${esc(p.text)}</div><div class="acts"><button class="pri" data-cp="${p.id}">نسخ</button><button data-o="${p.id}">عرض</button></div></article>`).join(''):'<div class="empty">مفيش نتائج</div>';
 $('#favN').textContent=favs.size;$('#sN').textContent=all().length;$('#sC').textContent=cats().length-1;$('#sM').textContent=mine.length;
}
function open(h){$('#mb').innerHTML=h;$('#m').classList.add('open')}
const close=()=>$('#m').classList.remove('open');
function view(id){const p=all().find(x=>x.id==id);open(`<h2>${esc(p.title)}</h2><p>${esc(p.desc||'')}</p><pre>${esc(p.text)}</pre><div class="acts"><button class="pri" data-cp="${p.id}">نسخ</button>${p.mine?`<button data-e="${p.id}">تعديل</button><button data-d="${p.id}">حذف</button>`:''}<button data-x>إغلاق</button></div>`)}
function form(p){p=p||{};open(`<h2>${p.id?'تعديل':'إضافة'} برومبت</h2><label>العنوان</label><input id="f1" value="${esc(p.title||'')}"><label>الفئة</label><input id="f2" list="cl" value="${esc(p.cat||'')}"><datalist id="cl">${cats().slice(1).map(c=>`<option value="${esc(c)}">`).join('')}</datalist><label>الأداة</label><select id="f3">${['صور','فيديو','نص'].map(x=>`<option ${p.tool==x?'selected':''}>${x}</option>`).join('')}</select><label>وصف قصير</label><input id="f4" value="${esc(p.desc||'')}"><label>نص البرومبت</label><textarea id="f5">${esc(p.text||'')}</textarea><div class="acts" style="margin-top:14px"><button class="pri" data-sv="${p.id||''}">حفظ</button><button data-x>إلغاء</button></div><hr style="border-color:var(--bd);margin:18px 0"><div class="acts"><button data-ex>تصدير برومبتاتي</button><button data-im>استيراد</button></div><hr style="border-color:var(--bd);margin:18px 0"><label>ربط GitHub للحفظ من أي جهاز ${token()?'(مربوط ✓)':'(غير مربوط)'}</label><input id="tk" type="password" placeholder="الصق التوكن هنا (بيتحفظ على جهازك فقط)"><div class="acts" style="margin-top:8px"><button data-tk>حفظ التوكن</button><button data-tkx>فصل</button></div><p style="color:var(--mu);font-size:13px">من github.com/settings/personal-access-tokens/new: اختار Only select repositories، الريبو prompt-atelier، وصلاحية Contents: Read and write.</p>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-c],[data-f],[data-cp],[data-o],[data-x],[data-e],[data-d],[data-sv],[data-ex],[data-im],[data-tk],[data-tkx]');
 if(e.target.id=='m')return close();if(!t)return;const d=t.dataset;
 if('c'in d){cat=d.c;favOnly=false;render()}
 else if('f'in d){favs.has(d.f)?favs.delete(d.f):favs.add(d.f);save();render()}
 else if('cp'in d)copy(d.cp);else if('o'in d)view(d.o);else if('x'in d)close();
 else if('e'in d)form(custom.find(x=>x.id==d.e)||mine.find(x=>x.id==d.e));
 else if('d'in d){if(confirm('تحذف البرومبت؟')){if(custom.some(x=>x.id==d.d)){ghSave(custom.filter(x=>x.id!=d.d).map(strip)).then(()=>{custom=custom.filter(x=>x.id!=d.d);close();render();toast('اتحذف ✓')}).catch(e=>toast(e.message))}else{mine=mine.filter(x=>x.id!=d.d);save();close();render()}}}
 else if('sv'in d){const o={title:$('#f1').value.trim(),cat:$('#f2').value.trim()||'متنوع',tool:$('#f3').value,desc:$('#f4').value.trim(),text:$('#f5').value.trim(),mine:true};
  if(!o.title||!o.text)return toast('اكتب العنوان والنص');
  const remote=token()&&(!d.sv||custom.some(x=>x.id==d.sv));
  if(remote){const list=custom.map(strip);if(d.sv){Object.assign(list.find(x=>x.id==d.sv),strip({...o,id:d.sv}))}else{o.id='c'+Date.now();list.unshift(strip(o))}
   toast('بيتحفظ على GitHub...');ghSave(list).then(()=>{custom=list.map(x=>({...x,mine:true,remote:true}));close();render();toast('اتحفظ على الموقع ✓ (يظهر لكل الأجهزة بعد دقيقة)')}).catch(e=>toast(e.message));return}
  if(d.sv){Object.assign(mine.find(x=>x.id==d.sv),o)}else{o.id='m'+Date.now();mine.unshift(o)}
  save();close();render();toast('اتحفظ على الجهاز ✓')}
 else if('tk'in d){const v=$('#tk').value.trim();if(v){localStorage.setItem('gh_token',v);toast('اتحفظ التوكن ✓');form()}}
 else if('tkx'in d){localStorage.removeItem('gh_token');toast('اتفصل');form()}
 else if('ex'in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(mine,null,2)],{type:'application/json'}));a.download='my-prompts.json';a.click()}
 else if('im'in d){const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const a=JSON.parse(await i.files[0].text());a.forEach(x=>{x.mine=true;x.id=x.id||'m'+Math.random();if(!mine.some(m=>m.id==x.id))mine.push(x)});save();close();render();toast('اتستورد ✓')}catch(_){toast('ملف غير صالح')}};i.click()}
});
$('#q').oninput=render;$('#addBtn').onclick=()=>form();
$('#favBtn').onclick=()=>{favOnly=!favOnly;render()};
$('#th').onclick=()=>{const n=document.documentElement.dataset.theme=='light'?'dark':'light';document.documentElement.dataset.theme=n;localStorage.setItem('theme',n)};
document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
render();loadCustom();
