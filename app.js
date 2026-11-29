const $=s=>document.querySelector(s),KEY='mine',FK='favs',T=I18.T;
let mine=JSON.parse(localStorage.getItem(KEY)||'[]'),favs=new Set(JSON.parse(localStorage.getItem(FK)||'[]')),cat='الكل',favOnly=false;
let custom=[];
const EXR=window.EX||{};
PROMPTS.forEach(p=>{const e=EXR[p.id];if(e&&window.IMGDATA&&IMGDATA[e.img]){p.img=IMGDATA[e.img];p.exPrompt=e.prompt}});
const all=()=>[...custom,...mine,...PROMPTS];
const GH={o:location.hostname.split('.')[0],r:location.pathname.split('/')[1]||''};
const token=()=>localStorage.getItem('gh_token')||'';
const strip=x=>({id:x.id,cat:x.cat,title:x.title,tool:x.tool,desc:x.desc,text:x.text,title2:x.title2||'',text2:x.text2||''});
async function loadCustom(){try{const r=await fetch('custom.json?'+Date.now());if(r.ok)custom=(await r.json()).map(x=>({...x,mine:true,remote:true}))}catch(e){}render()}
async function ghSave(list){const api=`https://api.github.com/repos/${GH.o}/${GH.r}/contents/custom.json`,h={Authorization:'Bearer '+token(),Accept:'application/vnd.github+json'};
 let sha;const g=await fetch(api+'?ref=main&t='+Date.now(),{headers:h});if(g.ok)sha=(await g.json()).sha;else if(g.status!=404)throw new Error('Token error ('+g.status+')');
 const body=btoa(unescape(encodeURIComponent(JSON.stringify(list,null,1))));
 const p=await fetch(api,{method:'PUT',headers:{...h,'Content-Type':'application/json'},body:JSON.stringify({message:'Update prompts',content:body,sha,branch:'main'})});
 if(!p.ok)throw new Error('Save failed ('+p.status+')')}
const cats=()=>['الكل',...new Set([...CATS,...mine.map(p=>p.cat)])];
const save=()=>{localStorage.setItem(KEY,JSON.stringify(mine));localStorage.setItem(FK,JSON.stringify([...favs]))};
// bilingual content getters. Base fields: title/desc are Arabic, text is English (or Arabic for text prompts); TR holds the other language.
const GEN_AR='برومبت جاهز، بدّل الكلمات بين الأقواس [ ] بفكرتك.',GEN_EN='Ready prompt. Replace the bracketed words with your idea.';
const tr=p=>(window.TR&&TR[p.id])||null;
function title(p){const L=I18.lang;if(p.mine){const a=I18.isAr(p.title);return (a===(L==='ar')||!p.title2)?p.title:p.title2}const t=tr(p);return L==='ar'?p.title:(t?t[0]:p.title)}
function desc(p){const L=I18.lang;if(p.mine)return p.desc||'';if(L==='ar')return p.desc||'';const t=tr(p);if(t&&t[1])return t[1];if(p.desc===GEN_AR)return GEN_EN;const m=/^طبّق ستايل (.+) على أي موضوع/.exec(p.desc||'');if(m)return `Apply the ${m[1]} style to any subject. Replace [SUBJECT] with your idea.`;return p.desc||''}
function text(p){const L=I18.lang,a=I18.isAr(p.text);if(a===(L==='ar'))return p.text;if(p.mine)return p.text2||p.text;const t=tr(p);return t?t[2]:p.text}
const hasLang=p=>p.mine?true:true;
const ART={'بوسترات':['#8b6cff','#22d3ee','🎬'],'بورتريه':['#f472b6','#fb923c','📸'],'منتجات':['#34d399','#22d3ee','🛍️'],'لوجو وهوية':['#fbbf24','#f97316','✦'],'سوشيال':['#60a5fa','#a78bfa','📱'],'مشاهد وخلفيات':['#818cf8','#2dd4bf','🏙️'],'إنفوجرافيك':['#38bdf8','#4ade80','📊'],'فيديو':['#f43f5e','#fb923c','🎞️'],'كتابة وأفكار':['#a3e635','#22d3ee','✍️'],'ستايلات':['#e879f9','#facc15','🎨']};
const ICO={"بوسترات": "<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"M8 15l3-4 2 3 2-2 2 3\"/>", "بورتريه": "<circle cx=\"12\" cy=\"9\" r=\"4\"/><path d=\"M4 21c1-5 5-7 8-7s7 2 8 7\"/>", "منتجات": "<path d=\"M4 8l8-4 8 4v9l-8 4-8-4z\"/><path d=\"M4 8l8 4 8-4M12 12v9\"/>", "لوجو وهوية": "<path d=\"M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z\"/>", "سوشيال": "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>", "مشاهد وخلفيات": "<path d=\"M3 19h18M5 19V9l4-3v13M13 19V5l6 4v10\"/>", "إنفوجرافيك": "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>", "فيديو": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>", "كتابة وأفكار": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/><path d=\"M14 7l3 3\"/>", "ستايلات": "<path d=\"M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3C20 7 16 3 12 3z\"/><circle cx=\"8\" cy=\"11\" r=\"1\"/><circle cx=\"12\" cy=\"7.5\" r=\"1\"/><circle cx=\"16\" cy=\"11\" r=\"1\"/>"};
const art=(c,img)=>{if(img)return `<div class="art img"><img src="${img}" alt="" loading="lazy"><span class="badge-real">${esc(T('real'))}</span></div>`;const a=ART[c]||['#8b6cff','#22d3ee'];return `<div class="art" style="background:linear-gradient(135deg,${a[0]},${a[1]})"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICO[c]||ICO['لوجو وهوية']}</svg></div>`};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(m){const t=$('#t');t.textContent=m;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),1600)}
async function copy(id){const p=all().find(x=>x.id==id),tx=text(p);try{await navigator.clipboard.writeText(tx)}catch(e){const a=document.createElement('textarea');a.value=tx;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast(T('copied'))}
const pvDir=s=>I18.isAr(s)?'rtl':'ltr';
function render(){
 $('#chips').innerHTML=cats().map(c=>`<button class="chip ${c==cat&&!favOnly?'on':''}" data-c="${esc(c)}">${esc(c=='الكل'?T('all'):I18.cat(c))}</button>`).join('');
 const q=$('#q').value.trim().toLowerCase();
 const hay=p=>{const t=tr(p);return [p.title,p.desc,p.text,p.cat,I18.cat(p.cat),p.title2,p.text2,t?t.join(' '):''].join(' ').toLowerCase()};
 const list=all().filter(p=>(favOnly?favs.has(p.id):(cat=='الكل'||p.cat==cat))&&(!q||hay(p).includes(q)));
 $('#grid').innerHTML=list.length?list.map((p,i)=>{const tx=text(p);return `<article class="card" style="animation-delay:${Math.min(i,12)*30}ms">${art(p.cat,p.img)}<div class="top"><span class="tag">${esc(I18.cat(p.cat))}</span><span class="tag">${esc(I18.tool(p.tool||''))}</span>${p.mine?`<span class="tag mine">${esc(T('mine'))}</span>`:''}<span class="sp"></span><button class="fav ${favs.has(p.id)?'on':''}" data-f="${p.id}">♥</button></div><h3>${esc(title(p))}</h3><p>${esc(desc(p))}</p><div class="pv" dir="${pvDir(tx)}">${esc(tx)}</div><div class="acts"><button class="pri" data-cp="${p.id}">${esc(T('copy'))}</button><button data-o="${p.id}">${esc(T('view'))}</button></div></article>`}).join(''):`<div class="empty">${esc(T('empty'))}</div>`;
 $('#favN').textContent=favs.size;$('#sN').textContent=all().length;$('#sC').textContent=cats().length-1;$('#sM').textContent=mine.length;
}
function open(h){$('#mb').innerHTML=h;$('#m').classList.add('open')}
const close=()=>$('#m').classList.remove('open');
function view(id){const p=all().find(x=>x.id==id),tx=text(p);
 const ex=p.img&&p.exPrompt?`<img class="mimg" src="${p.img}" alt=""><span class="badge-real" style="margin-bottom:6px">${esc(T('real'))}</span><p class="exnote">${esc(T('ex_note'))}</p><b>${esc(T('ex_title'))}</b><pre dir="ltr">${esc(p.exPrompt)}</pre>`:'';
 open(`<h2>${esc(title(p))}</h2><p>${esc(desc(p))}</p><pre class="${I18.isAr(tx)?'rtl':''}" dir="${pvDir(tx)}">${esc(tx)}</pre>${ex}<div class="acts"><button class="pri" data-cp="${p.id}">${esc(T('copy'))}</button>${p.mine?`<button data-e="${p.id}">${esc(T('edit'))}</button><button data-d="${p.id}">${esc(T('del'))}</button>`:''}<button data-x>${esc(T('close'))}</button></div>`)}
function form(p){p=p||{};open(`<h2>${p.id?T('edit_t'):T('add_t')}</h2><label>${T('f_title')}</label><input id="f1" dir="auto" value="${esc(p.title||'')}"><label>${T('f_title2')}</label><input id="f6" dir="auto" value="${esc(p.title2||'')}"><label>${T('f_cat')}</label><input id="f2" list="cl" value="${esc(p.cat||'')}"><datalist id="cl">${cats().slice(1).map(c=>`<option value="${esc(c)}">`).join('')}</datalist><label>${T('f_tool')}</label><select id="f3">${[['صور','tool_img'],['فيديو','tool_vid'],['نص','tool_txt']].map(x=>`<option value="${x[0]}" ${p.tool==x[0]?'selected':''}>${T(x[1])}</option>`).join('')}</select><label>${T('f_desc')}</label><input id="f4" dir="auto" value="${esc(p.desc||'')}"><label>${T('f_text')}</label><textarea id="f5" dir="auto">${esc(p.text||'')}</textarea><label>${T('f_text2')}</label><textarea id="f7" dir="auto">${esc(p.text2||'')}</textarea><div class="acts" style="margin-top:14px"><button class="pri" data-sv="${p.id||''}">${T('save')}</button><button data-x>${T('cancel')}</button></div><hr style="border-color:var(--bd);margin:18px 0"><div class="acts"><button data-ex>${T('export')}</button><button data-im>${T('import')}</button></div><hr style="border-color:var(--bd);margin:18px 0"><label>${T('gh_link')} ${token()?T('gh_on'):T('gh_off')}</label><input id="tk" type="password" placeholder="${esc(T('gh_ph'))}"><div class="acts" style="margin-top:8px"><button data-tk>${T('gh_save')}</button><button data-tkx>${T('gh_unlink')}</button></div><p style="color:var(--mu);font-size:13px">${T('gh_help')}</p>`)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-c],[data-f],[data-cp],[data-o],[data-x],[data-e],[data-d],[data-sv],[data-ex],[data-im],[data-tk],[data-tkx]');
 if(e.target.id=='m')return close();if(!t)return;const d=t.dataset;
 if('c'in d){cat=d.c;favOnly=false;render()}
 else if('f'in d){favs.has(d.f)?favs.delete(d.f):favs.add(d.f);save();render()}
 else if('cp'in d)copy(d.cp);else if('o'in d)view(d.o);else if('x'in d)close();
 else if('e'in d)form(custom.find(x=>x.id==d.e)||mine.find(x=>x.id==d.e));
 else if('d'in d){if(confirm(T('confirm_del'))){if(custom.some(x=>x.id==d.d)){ghSave(custom.filter(x=>x.id!=d.d).map(strip)).then(()=>{custom=custom.filter(x=>x.id!=d.d);close();render();toast(T('deleted'))}).catch(e=>toast(e.message))}else{mine=mine.filter(x=>x.id!=d.d);save();close();render()}}}
 else if('sv'in d){const o={title:$('#f1').value.trim(),title2:$('#f6').value.trim(),cat:$('#f2').value.trim()||'متنوع',tool:$('#f3').value,desc:$('#f4').value.trim(),text:$('#f5').value.trim(),text2:$('#f7').value.trim(),mine:true};
  if(!o.title||!o.text)return toast(T('need_fields'));
  const remote=token()&&(!d.sv||custom.some(x=>x.id==d.sv));
  if(remote){const list=custom.map(strip);if(d.sv){Object.assign(list.find(x=>x.id==d.sv),strip({...o,id:d.sv}))}else{o.id='c'+Date.now();list.unshift(strip(o))}
   toast(T('saving_gh'));ghSave(list).then(()=>{custom=list.map(x=>({...x,mine:true,remote:true}));close();render();toast(T('saved_gh'))}).catch(e=>toast(e.message));return}
  if(d.sv){Object.assign(mine.find(x=>x.id==d.sv),o)}else{o.id='m'+Date.now();mine.unshift(o)}
  save();close();render();toast(T('saved_local'))}
 else if('tk'in d){const v=$('#tk').value.trim();if(v){localStorage.setItem('gh_token',v);toast(T('token_saved'));form()}}
 else if('tkx'in d){localStorage.removeItem('gh_token');toast(T('unlinked'));form()}
 else if('ex'in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(mine,null,2)],{type:'application/json'}));a.download='my-prompts.json';a.click()}
 else if('im'in d){const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const a=JSON.parse(await i.files[0].text());a.forEach(x=>{x.mine=true;x.id=x.id||'m'+Math.random();if(!mine.some(m=>m.id==x.id))mine.push(x)});save();close();render();toast(T('imported'))}catch(_){toast(T('bad_file'))}};i.click()}
});
$('#q').oninput=render;$('#addBtn').onclick=()=>form();
$('#favBtn').onclick=()=>{favOnly=!favOnly;render()};
$('#th').onclick=()=>{const n=document.documentElement.dataset.theme=='light'?'dark':'light';document.documentElement.dataset.theme=n;localStorage.setItem('theme',n)};
document.addEventListener('keydown',e=>{if(e.key=='Escape')close()});
window.onLang=()=>{close();render()};
render();loadCustom();
