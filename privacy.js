/* Private encrypted mode. Prompts are encrypted in the browser (AES-256-GCM, key from PBKDF2-SHA256 600k iterations)
   and stored as ciphertext only in private.json. The passphrase and key live in memory only, never in storage. */
(function(){
const AR=()=>I18.lang==='ar';
const S={
 title:['🔒 خاص (مشفّر)','🔒 Private (encrypted)'],
 sub:['محفوظ مشفّر بكلمة سر انت بس اللي تعرفها. مش بيظهر لأي حد تاني.','Stored encrypted with a passphrase only you know. Nobody else can read it.'],
 open:['🔒 الخاص','🔒 Private'],lock:['قفل','Lock'],add:['+ برومبت خاص','+ Private prompt'],
 setT:['إنشاء كلمة سر للوضع الخاص','Create a passphrase for private mode'],
 setW:['لو نسيت كلمة السر مفيش أي طريقة لاسترجاع البرومبتات الخاصة. اكتبها في مكان آمن.','If you forget the passphrase, private prompts can NOT be recovered. Keep it somewhere safe.'],
 unT:['افتح الوضع الخاص','Unlock private mode'],pw:['كلمة السر','Passphrase'],pw2:['أعد كتابة كلمة السر','Repeat passphrase'],
 go:['تأكيد','Confirm'],cancel:['إلغاء','Cancel'],short:['كلمة السر لازم تكون 12 حرف على الأقل (الأفضل جملة طويلة).','Passphrase must be at least 12 characters (a long phrase is best).'],
 mism:['كلمتي السر مش متطابقتين','Passphrases do not match'],wrong:['كلمة السر غلط','Wrong passphrase'],
 working:['جاري المعالجة…','Working…'],tok:['لازم تربط توكن GitHub الأول من نافذة الإضافة (+ أضف برومبت).','Link your GitHub token first (from the add dialog).'],
 saved:['اتحفظ مشفّر ✓','Saved encrypted ✓'],pub:['⚠ عام: أي برومبت بتحفظه من هنا بيظهر لأي حد على النت. للحاجات الخاصة استخدم زر 🔒 الخاص.','⚠ PUBLIC: anything saved here is readable by anyone on the internet. For private items use the 🔒 Private button.'],
 empty:['مفيش برومبتات خاصة لسه.','No private prompts yet.'],del:['حذف','Delete'],edit:['تعديل','Edit'],copy:['نسخ','Copy'],
 ftitle:['العنوان','Title'],ftext:['نص البرومبت','Prompt text'],fcat:['التصنيف','Category'],save:['حفظ مشفّر','Save encrypted'],
 conf:['تمسح البرومبت الخاص ده؟','Delete this private prompt?'],stale:['الملف اتغير من مكان تاني. افتح الخاص تاني.','Remote file changed elsewhere. Re-unlock.'],
 noacc:['مفيش وضع خاص لسه. أنشئ كلمة سر.','No private store yet. Create a passphrase.']
};
const t=k=>S[k][AR()?0:1], e=s=>esc(s);
const b64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ITER=600000, enc=new TextEncoder(), dec=new TextDecoder();
let st={key:null,salt:null,iter:ITER,list:[],remote:null,timer:null};
async function derive(pass,salt,iter){const m=await crypto.subtle.importKey('raw',enc.encode(pass.normalize('NFKC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(list){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},st.key,enc.encode(JSON.stringify(list)));return {v:1,kdf:'PBKDF2-SHA256',iter:st.iter,salt:b64(st.salt),alg:'AES-256-GCM',iv:b64(iv),ct:b64(ct)}}
async function unseal(f,key){const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb(f.iv)},key,unb(f.ct));return JSON.parse(dec.decode(pt))}
async function fetchPublic(){const r=await fetch('private.json?'+Date.now(),{cache:'no-store'});if(!r.ok)return null;try{return await r.json()}catch(x){return null}}
async function api(){return `https://api.github.com/repos/${GH.o}/${GH.r}/contents/private.json`}
async function ghWrite(file){const a=await api(),h={Authorization:'Bearer '+token(),Accept:'application/vnd.github+json'};
 let sha,cur=null;const g=await fetch(a+'?ref=main&t='+Date.now(),{headers:h,cache:'no-store'});
 if(g.ok){const j=await g.json();sha=j.sha;cur=j.content?atob(j.content.replace(/\n/g,'')):null}else if(g.status!=404)throw new Error('Token error ('+g.status+')');
 if(st.remote&&cur&&JSON.parse(cur).ct!==st.remote.ct)throw new Error(t('stale'));
 const body=btoa(JSON.stringify(file,null,1));
 const p=await fetch(a+'?t='+Date.now(),{method:'PUT',headers:{...h,'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({message:'Update private store',content:body,sha,branch:'main'})});
 if(!p.ok){let m='';try{m=': '+(await p.json()).message}catch(x){}throw new Error('Save failed ('+p.status+')'+m)}
 st.remote=file}
async function persist(){const f=await seal(st.list);await ghWrite(f)}
function lockNow(){st.key=null;st.list=[];st.remote=null;clearTimeout(st.timer);renderPv();}
function arm(){clearTimeout(st.timer);st.timer=setTimeout(lockNow,15*60*1000)}
function dlg(h){open(h)}
async function askPass(){const f=await fetchPublic();
 if(!f){dlg(`<h2>${t('setT')}</h2><p style="color:#fbbf24">${t('setW')}</p><label>${t('pw')}</label><input id="pp1" type="password" autocomplete="new-password"><label>${t('pw2')}</label><input id="pp2" type="password" autocomplete="new-password"><div class="acts" style="margin-top:14px"><button class="pri" data-pvset>${t('go')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`);return}
 dlg(`<h2>${t('unT')}</h2><label>${t('pw')}</label><input id="pp1" type="password" autocomplete="current-password"><div class="acts" style="margin-top:14px"><button class="pri" data-pvun>${t('go')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`);setTimeout(()=>{const i=$('#pp1');i&&i.focus()},50)}
const msg=m=>{const x=$('#pvm');if(x)x.textContent=m};
async function doSet(){const a=$('#pp1').value,b=$('#pp2').value;if(a.length<12)return msg(t('short'));if(a!==b)return msg(t('mism'));if(!token())return msg(t('tok'));
 msg(t('working'));st.salt=crypto.getRandomValues(new Uint8Array(16));st.iter=ITER;st.key=await derive(a,st.salt,ITER);st.list=[];
 try{await persist();}catch(x){st.key=null;return msg(x.message)}close();arm();renderPv();toast(t('saved'))}
async function doUnlock(){const a=$('#pp1').value;msg(t('working'));const f=await fetchPublic();if(!f)return msg(t('noacc'));
 const salt=unb(f.salt);const key=await derive(a,salt,f.iter);let list;try{list=await unseal(f,key)}catch(x){return msg(t('wrong'))}
 st.key=key;st.salt=salt;st.iter=f.iter;st.list=list;st.remote=f;close();arm();renderPv()}
function pvForm(p){p=p||{};dlg(`<h2>🔒 ${t('add')}</h2><p style="color:var(--b)">${t('sub')}</p><label>${t('ftitle')}</label><input id="pf1" dir="auto" value="${e(p.title||'')}"><label>${t('fcat')}</label><input id="pf2" dir="auto" value="${e(p.cat||'')}"><label>${t('ftext')}</label><textarea id="pf3" dir="auto" style="min-height:160px">${e(p.text||'')}</textarea><div class="acts" style="margin-top:14px"><button class="pri" data-pvsv="${p.id||''}">${t('save')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`)}
async function doSave(id){const title=$('#pf1').value.trim(),text=$('#pf3').value.trim(),cat=$('#pf2').value.trim();if(!title||!text)return msg('…');
 const old=st.list;const list=old.map(x=>({...x}));if(id){const x=list.find(y=>y.id==id);Object.assign(x,{title,text,cat})}else list.unshift({id:'p'+Date.now(),title,text,cat});
 msg(t('working'));const keep=st.list;st.list=list;try{await persist()}catch(x){st.list=keep;return msg(x.message)}close();arm();renderPv();toast(t('saved'))}
function renderPv(){let box=$('#pvsec');if(!box){box=document.createElement('section');box.id='pvsec';const m=$('main');m.insertBefore(box,$('#chips'))}
 const css='border:2px dashed #8b6cff;border-radius:18px;padding:16px;margin:18px 0;background:color-mix(in srgb,var(--a) 8%,transparent)';box.setAttribute('style',css);
 if(!st.key){box.innerHTML=`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>${t('title')}</b><span style="color:var(--mu);font-size:14px">${t('sub')}</span><span class="sp" style="flex:1"></span><button class="pri" data-pvopen>${t('open')}</button></div>`;return}
 box.innerHTML=`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>${t('title')}</b><span style="color:var(--mu);font-size:14px">${t('sub')}</span><span style="flex:1"></span><button class="pri" data-pvadd>${t('add')}</button><button data-pvlock>${t('lock')}</button></div><div style="margin-top:12px">${st.list.length?st.list.map(p=>`<article class="card"><div class="top"><span class="tag">🔒 ${e(p.cat||'')}</span></div><h3>${e(p.title)}</h3><div class="pv" dir="auto">${e(p.text)}</div><div class="acts"><button class="pri" data-pvcp="${p.id}">${t('copy')}</button><button data-pved="${p.id}">${t('edit')}</button><button data-pvdel="${p.id}">${t('del')}</button></div></article>`).join(''):`<div class="empty">${t('empty')}</div>`}</div>`}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-pvopen],[data-pvadd],[data-pvlock],[data-pvset],[data-pvun],[data-pvsv],[data-pvcp],[data-pved],[data-pvdel]');if(!b)return;const d=b.dataset;
 try{if('pvopen' in d)askPass();else if('pvadd' in d){arm();pvForm()}else if('pvlock' in d)lockNow();else if('pvset' in d)await doSet();else if('pvun' in d)await doUnlock();else if('pvsv' in d)await doSave(d.pvsv);
 else if('pvcp' in d){arm();const p=st.list.find(x=>x.id==d.pvcp);try{await navigator.clipboard.writeText(p.text)}catch(x){}toast(T('copied'))}
 else if('pved' in d){arm();pvForm(st.list.find(x=>x.id==d.pved))}
 else if('pvdel' in d){if(confirm(t('conf'))){const keep=st.list;st.list=keep.filter(x=>x.id!=d.pvdel);try{await persist();renderPv();toast(t('saved'))}catch(x){st.list=keep;toast(x.message)}}}}catch(x){msg(x.message)}});
const _open=open;open=function(h){if(typeof h==='string'&&h.includes('id="f1"'))h=`<div style="background:#7f1d1d;color:#fff;padding:10px 14px;border-radius:12px;margin-bottom:10px;font-weight:700">${t('pub')}</div>`+h;return _open(h)};
const _ol=window.onLang;window.onLang=()=>{_ol&&_ol();renderPv()};
renderPv();
})();
