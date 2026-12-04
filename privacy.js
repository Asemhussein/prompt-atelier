/* Private encrypted mode (v2). Prompts are encrypted in the browser with a random data key (AES-256-GCM).
   The data key is stored wrapped twice: once under a key derived from the passphrase and once under a key derived
   from a recovery code. Only ciphertext is ever stored (private.json). Passphrase, recovery code and keys live in memory only. */
(function(){
const AR=()=>I18.lang==='ar';
const S={
 title:['🔒 خاص (مشفّر)','🔒 Private (encrypted)'],
 sub:['محفوظ مشفّر بكلمة سر انت بس اللي تعرفها. مش بيظهر لأي حد تاني.','Stored encrypted with a passphrase only you know. Nobody else can read it.'],
 open:['🔒 الخاص','🔒 Private'],lock:['قفل','Lock'],add:['+ برومبت خاص','+ Private prompt'],
 setT:['إنشاء كلمة سر للوضع الخاص','Create a passphrase for private mode'],
 setW:['لو نسيت كلمة السر هتقدر تفتح بكود الاسترجاع اللي هيظهرلك بعد كده. من غيرهم مفيش استرجاع.','If you forget the passphrase you can use the recovery code shown next. Without both, nothing can be recovered.'],
 unT:['افتح الوضع الخاص','Unlock private mode'],pw:['كلمة السر','Passphrase'],pw2:['أعد كتابة كلمة السر','Repeat passphrase'],
 go:['تأكيد','Confirm'],cancel:['إلغاء','Cancel'],short:['كلمة السر لازم تكون 12 حرف على الأقل (الأفضل جملة طويلة).','Passphrase must be at least 12 characters (a long phrase is best).'],
 mism:['كلمتي السر مش متطابقتين','Passphrases do not match'],wrong:['كلمة السر غلط','Wrong passphrase'],
 working:['جاري المعالجة…','Working…'],tok:['لازم تربط توكن GitHub الأول من نافذة الإضافة (+ أضف برومبت).','Link your GitHub token first (from the add dialog).'],
 saved:['اتحفظ مشفّر ✓','Saved encrypted ✓'],pub:['⚠ عام: أي برومبت بتحفظه من هنا بيظهر لأي حد على النت. للحاجات الخاصة استخدم زر 🔒 الخاص.','⚠ PUBLIC: anything saved here is readable by anyone on the internet. For private items use the 🔒 Private button.'],
 empty:['مفيش برومبتات خاصة لسه.','No private prompts yet.'],del:['حذف','Delete'],edit:['تعديل','Edit'],copy:['نسخ','Copy'],
 ftitle:['العنوان','Title'],ftext:['نص البرومبت','Prompt text'],fcat:['التصنيف','Category'],save:['حفظ مشفّر','Save encrypted'],
 conf:['تمسح البرومبت الخاص ده؟','Delete this private prompt?'],stale:['الملف اتغير من مكان تاني. افتح الخاص تاني.','Remote file changed elsewhere. Re-unlock.'],
 noacc:['مفيش وضع خاص لسه. أنشئ كلمة سر.','No private store yet. Create a passphrase.'],
 rcT:['كود الاسترجاع بتاعك','Your recovery code'],
 rcW:['اتعرض مرة واحدة بس ومش بيتخزن في أي مكان. احفظه برّه السايت (درايف بتاعك أو ورقة). أي حد معاه الكود ده يقدر يقرأ برومبتاتك الخاصة، فمتحطوش في الريبو ولا جنب السايت.','Shown once and stored nowhere. Save it OFF the site (your own Drive or paper). Anyone holding this code can read your private prompts, so never put it in the repo or next to the site.'],
 rcCopy:['نسخ الكود','Copy code'],rcOk:['حفظت الكود في مكان آمن','I saved the code somewhere safe'],rcCont:['متابعة','Continue'],rcNeed:['علّم إنك حفظت الكود الأول','Tick the box first'],
 forgot:['نسيت كلمة السر؟','Forgot the passphrase?'],
 fgT:['استرجاع بكود الاسترجاع','Recover with your recovery code'],rcIn:['كود الاسترجاع','Recovery code'],npw:['كلمة سر جديدة','New passphrase'],
 rcBad:['الكود غلط','Wrong recovery code'],recDone:['اتغيّرت كلمة السر وبرومبتاتك رجعت ✓','Passphrase changed, prompts restored ✓'],
 wipeB:['معنديش الكود: امسح الوضع الخاص وابدأ من الأول','No code: wipe private store and start over'],
 wipeT:['مسح الوضع الخاص','Wipe the private store'],
 wipeW:['ده هيمسح كل برومبتاتك الخاصة نهائيًا ومفيش رجوع. اكتب DELETE للتأكيد.','This permanently deletes ALL private prompts. Type DELETE to confirm.'],
 wipeGo:['امسح نهائيًا','Wipe permanently'],wipeDone:['اتمسح. ابدأ بكلمة سر جديدة.','Wiped. Start with a new passphrase.'],
 newCode:['كود استرجاع جديد','New recovery code'],newCodeW:['الكود القديم هيبطل يشتغل.','The old code will stop working.'],
 mig:['تم ترقية التخزين وإنشاء كود استرجاع','Store upgraded; recovery code created']
};
const t=k=>S[k][AR()?0:1], e=s=>esc(s);
const b64=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
const unb=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ITER=600000, enc=new TextEncoder(), dec=new TextDecoder(), rnd=n=>crypto.getRandomValues(new Uint8Array(n));
let st={dk:null,wp:null,wr:null,list:[],remote:null,timer:null};
async function kdf(secret,salt,iter){const m=await crypto.subtle.importKey('raw',enc.encode(secret),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:iter,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const normP=p=>p.normalize('NFKC');
const normC=c=>c.toUpperCase().replace(/[^A-Z2-7]/g,'');
function genCode(){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567',r=rnd(32);let s='';for(const x of r)s+=A[x&31];return s.match(/.{4}/g).join('-')}
async function wrap(secret,norm,dkRaw){const salt=rnd(16),iv=rnd(12),k=await kdf(norm(secret),salt,ITER);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,dkRaw);return {iter:ITER,salt:b64(salt),iv:b64(iv),ct:b64(ct)}}
async function unwrap(secret,norm,w){const k=await kdf(norm(secret),unb(w.salt),w.iter);return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb(w.iv)},k,unb(w.ct)))}
const dkKey=raw=>crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
async function seal(list){const iv=rnd(12);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},await dkKey(st.dk),enc.encode(JSON.stringify(list)));return {v:2,alg:'AES-256-GCM',wp:st.wp,wr:st.wr,iv:b64(iv),ct:b64(ct)}}
async function unsealData(f,raw){const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb(f.iv)},await dkKey(raw),unb(f.ct));return JSON.parse(dec.decode(pt))}
async function fetchPublic(){const r=await fetch('private.json?'+Date.now(),{cache:'no-store'});if(!r.ok)return null;try{return await r.json()}catch(x){return null}}
const apiUrl=()=>`https://api.github.com/repos/${GH.o}/${GH.r}/contents/private.json`;
const hdr=()=>({Authorization:'Bearer '+token(),Accept:'application/vnd.github+json'});
async function remoteInfo(){const g=await fetch(apiUrl()+'?ref=main&t='+Date.now(),{headers:hdr(),cache:'no-store'});if(g.status==404)return {sha:undefined,cur:null};if(!g.ok)throw new Error('Token error ('+g.status+')');const j=await g.json();return {sha:j.sha,cur:j.content?JSON.parse(atob(j.content.replace(/\n/g,''))):null}}
async function ghWrite(file,force){const {sha,cur}=await remoteInfo();
 if(!force&&st.remote&&cur&&cur.ct!==st.remote.ct)throw new Error(t('stale'));
 const p=await fetch(apiUrl()+'?t='+Date.now(),{method:'PUT',headers:{...hdr(),'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({message:'Update private store',content:btoa(JSON.stringify(file,null,1)),sha,branch:'main'})});
 if(!p.ok){let m='';try{m=': '+(await p.json()).message}catch(x){}throw new Error('Save failed ('+p.status+')'+m)}
 st.remote=file}
async function ghDelete(){const {sha}=await remoteInfo();if(!sha)return;const p=await fetch(apiUrl(),{method:'DELETE',headers:{...hdr(),'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({message:'Wipe private store',sha,branch:'main'})});if(!p.ok)throw new Error('Delete failed ('+p.status+')');st.remote=null}
const persist=async(force)=>ghWrite(await seal(st.list),force);
function lockNow(){st={dk:null,wp:null,wr:null,list:[],remote:null,timer:null};renderPv()}
function arm(){clearTimeout(st.timer);st.timer=setTimeout(lockNow,15*60*1000)}
const dlg=h=>open(h), msg=m=>{const x=$('#pvm');if(x)x.textContent=m}, val=id=>$(id).value;
async function askPass(){const f=await fetchPublic();
 if(!f||!f.ct){dlg(`<h2>${t('setT')}</h2><p style="color:#fbbf24">${t('setW')}</p><label>${t('pw')}</label><input id="pp1" type="password" autocomplete="new-password"><label>${t('pw2')}</label><input id="pp2" type="password" autocomplete="new-password"><div class="acts" style="margin-top:14px"><button class="pri" data-pvset>${t('go')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`);return}
 dlg(`<h2>${t('unT')}</h2><label>${t('pw')}</label><input id="pp1" type="password" autocomplete="current-password"><div class="acts" style="margin-top:14px"><button class="pri" data-pvun>${t('go')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p><p style="margin-top:14px"><a href="#" data-pvforgot style="color:var(--b)">${t('forgot')}</a></p>`);setTimeout(()=>{const i=$('#pp1');i&&i.focus()},50)}
function showCode(code,next){window.__rcNext=next;dlg(`<h2>🔑 ${t('rcT')}</h2><p style="color:#fbbf24">${t('rcW')}</p><pre dir="ltr" id="rcv" style="font-size:20px;text-align:center;letter-spacing:1px;user-select:all">${code}</pre><div class="acts"><button data-pvrccopy="${code}">${t('rcCopy')}</button></div><label style="display:flex;gap:8px;align-items:center;margin-top:14px"><input id="rcchk" type="checkbox" style="width:auto"> ${t('rcOk')}</label><div class="acts" style="margin-top:14px"><button class="pri" data-pvrcgo>${t('rcCont')}</button></div><p id="pvm" style="color:#f87171"></p>`)}
async function doSet(){const a=val('#pp1'),b=val('#pp2');if(a.length<12)return msg(t('short'));if(a!==b)return msg(t('mism'));if(!token())return msg(t('tok'));
 msg(t('working'));const dk=rnd(32),code=genCode();const wp=await wrap(a,normP,dk),wr=await wrap(code,normC,dk);
 showCode(code,async()=>{st.dk=dk;st.wp=wp;st.wr=wr;st.list=[];try{await persist(true)}catch(x){st.dk=null;msg(x.message);throw x}close();arm();renderPv();toast(t('saved'))})}
async function doUnlock(){const a=val('#pp1');msg(t('working'));const f=await fetchPublic();if(!f)return msg(t('noacc'));
 if(f.v===1){let key;try{key=await kdf(normP(a),unb(f.salt),f.iter);const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb(f.iv)},key,unb(f.ct));const list=JSON.parse(dec.decode(pt));
  const dk=rnd(32),code=genCode();const wp=await wrap(a,normP,dk),wr=await wrap(code,normC,dk);
  showCode(code,async()=>{st.dk=dk;st.wp=wp;st.wr=wr;st.list=list;st.remote=f;await persist();close();arm();renderPv();toast(t('mig'))});return}catch(x){return msg(t('wrong'))}}
 let dk;try{dk=await unwrap(a,normP,f.wp)}catch(x){return msg(t('wrong'))}
 st.dk=dk;st.wp=f.wp;st.wr=f.wr;st.remote=f;try{st.list=await unsealData(f,dk)}catch(x){st.dk=null;return msg(t('wrong'))}close();arm();renderPv()}
function forgotDlg(){dlg(`<h2>${t('fgT')}</h2><label>${t('rcIn')}</label><input id="rc1" dir="ltr" autocomplete="off"><label>${t('npw')}</label><input id="pp1" type="password" autocomplete="new-password"><label>${t('pw2')}</label><input id="pp2" type="password" autocomplete="new-password"><div class="acts" style="margin-top:14px"><button class="pri" data-pvrec>${t('go')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p><hr style="border-color:var(--bd);margin:18px 0"><button data-pvwipe style="color:#f87171">${t('wipeB')}</button>`)}
async function doRecover(){const c=val('#rc1'),a=val('#pp1'),b=val('#pp2');if(a.length<12)return msg(t('short'));if(a!==b)return msg(t('mism'));if(!token())return msg(t('tok'));
 msg(t('working'));const f=await fetchPublic();if(!f||f.v!==2)return msg(t('noacc'));let dk;try{dk=await unwrap(c,normC,f.wr)}catch(x){return msg(t('rcBad'))}
 let list;try{list=await unsealData(f,dk)}catch(x){return msg(t('rcBad'))}
 st.dk=dk;st.wr=f.wr;st.wp=await wrap(a,normP,dk);st.list=list;st.remote=f;try{await persist()}catch(x){lockNow();return msg(x.message)}close();arm();renderPv();toast(t('recDone'))}
function wipeDlg(){dlg(`<h2 style="color:#f87171">${t('wipeT')}</h2><p>${t('wipeW')}</p><input id="wp1" dir="ltr" autocomplete="off"><div class="acts" style="margin-top:14px"><button data-pvwipego style="color:#f87171">${t('wipeGo')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`)}
async function doWipe(){if(val('#wp1').trim()!=='DELETE')return msg(t('wipeW'));if(!token())return msg(t('tok'));msg(t('working'));try{await ghDelete()}catch(x){return msg(x.message)}lockNow();close();toast(t('wipeDone'));askPass()}
async function doNewCode(){const code=genCode();st.wr=await wrap(code,normC,st.dk);showCode(code,async()=>{await persist();close();arm();renderPv();toast(t('saved'))})}
function pvForm(p){p=p||{};dlg(`<h2>🔒 ${t('add')}</h2><p style="color:var(--b)">${t('sub')}</p><label>${t('ftitle')}</label><input id="pf1" dir="auto" value="${e(p.title||'')}"><label>${t('fcat')}</label><input id="pf2" dir="auto" value="${e(p.cat||'')}"><label>${t('ftext')}</label><textarea id="pf3" dir="auto" style="min-height:160px">${e(p.text||'')}</textarea><div class="acts" style="margin-top:14px"><button class="pri" data-pvsv="${p.id||''}">${t('save')}</button><button data-x>${t('cancel')}</button></div><p id="pvm" style="color:#f87171"></p>`)}
async function doSave(id){const title=val('#pf1').trim(),text=val('#pf3').trim(),cat=val('#pf2').trim();if(!title||!text)return msg('…');
 const list=st.list.map(x=>({...x}));if(id){Object.assign(list.find(y=>y.id==id),{title,text,cat})}else list.unshift({id:'p'+Date.now(),title,text,cat});
 msg(t('working'));const keep=st.list;st.list=list;try{await persist()}catch(x){st.list=keep;return msg(x.message)}close();arm();renderPv();toast(t('saved'))}
function renderPv(){let box=$('#pvsec');if(!box){box=document.createElement('section');box.id='pvsec';$('main').insertBefore(box,$('#chips'))}
 box.setAttribute('style','border:2px dashed #8b6cff;border-radius:18px;padding:16px;margin:18px 0;background:color-mix(in srgb,var(--a) 8%,transparent)');
 if(!st.dk){box.innerHTML=`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>${t('title')}</b><span style="color:var(--mu);font-size:14px">${t('sub')}</span><span style="flex:1"></span><button class="pri" data-pvopen>${t('open')}</button></div>`;return}
 box.innerHTML=`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><b>${t('title')}</b><span style="color:var(--mu);font-size:14px">${t('sub')}</span><span style="flex:1"></span><button class="pri" data-pvadd>${t('add')}</button><button data-pvnewcode>🔑 ${t('newCode')}</button><button data-pvlock>${t('lock')}</button></div><div style="margin-top:12px">${st.list.length?st.list.map(p=>`<article class="card"><div class="top"><span class="tag">🔒 ${e(p.cat||'')}</span></div><h3>${e(p.title)}</h3><div class="pv" dir="auto">${e(p.text)}</div><div class="acts"><button class="pri" data-pvcp="${p.id}">${t('copy')}</button><button data-pved="${p.id}">${t('edit')}</button><button data-pvdel="${p.id}">${t('del')}</button></div></article>`).join(''):`<div class="empty">${t('empty')}</div>`}</div>`}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-pvopen],[data-pvadd],[data-pvlock],[data-pvset],[data-pvun],[data-pvsv],[data-pvcp],[data-pved],[data-pvdel],[data-pvforgot],[data-pvrec],[data-pvwipe],[data-pvwipego],[data-pvrccopy],[data-pvrcgo],[data-pvnewcode]');if(!b)return;ev.preventDefault();const d=b.dataset;
 try{if('pvopen' in d)askPass();else if('pvadd' in d){arm();pvForm()}else if('pvlock' in d)lockNow();else if('pvset' in d)await doSet();else if('pvun' in d)await doUnlock();else if('pvsv' in d)await doSave(d.pvsv);
 else if('pvforgot' in d)forgotDlg();else if('pvrec' in d)await doRecover();else if('pvwipe' in d)wipeDlg();else if('pvwipego' in d)await doWipe();else if('pvnewcode' in d){arm();await doNewCode()}
 else if('pvrccopy' in d){try{await navigator.clipboard.writeText(d.pvrccopy)}catch(x){}toast(T('copied'))}
 else if('pvrcgo' in d){if(!$('#rcchk').checked)return msg(t('rcNeed'));msg(t('working'));await window.__rcNext();window.__rcNext=null}
 else if('pvcp' in d){arm();const p=st.list.find(x=>x.id==d.pvcp);try{await navigator.clipboard.writeText(p.text)}catch(x){}toast(T('copied'))}
 else if('pved' in d){arm();pvForm(st.list.find(x=>x.id==d.pved))}
 else if('pvdel' in d){if(confirm(t('conf'))){const keep=st.list;st.list=keep.filter(x=>x.id!=d.pvdel);try{await persist();renderPv();toast(t('saved'))}catch(x){st.list=keep;toast(x.message)}}}}catch(x){msg(x.message)}});
const _open=open;open=function(h){if(typeof h==='string'&&h.includes('id="f1"'))h=`<div style="background:#7f1d1d;color:#fff;padding:10px 14px;border-radius:12px;margin-bottom:10px;font-weight:700">${t('pub')}</div>`+h;return _open(h)};
const _ol=window.onLang;window.onLang=()=>{_ol&&_ol();renderPv()};
renderPv();
})();
