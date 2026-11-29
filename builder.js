const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P={poster:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 15l3-3 3 3 2-2 3 3M9 8h.01"/>',
portrait:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
product:'<path d="M6 7h12l1 13H5zM9 7a3 3 0 016 0"/>',
logo:'<path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>',
social:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
scene:'<path d="M3 18l6-9 4 6 3-4 5 7zM17 6h.01"/>',
info:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
write:'<path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/>',
ui:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
style:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-6-4-11-8-11zM8 11h.01M12 7h.01M16 10h.01"/>',
light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
mood:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.5 3 4 3s3-1 4-3M9 9h.01M15 9h.01"/>',
color:'<path d="M12 3c4 5 7 8 7 11a7 7 0 01-14 0c0-3 3-6 7-11z"/>',
cam:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',
ratio:'<rect x="4" y="6" width="16" height="12" rx="1"/><path d="M4 6l3 3M20 18l-3-3"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
ban:'<circle cx="12" cy="12" r="9"/><path d="M5.5 5.5l13 13"/>',
text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
note:'<path d="M5 3h10l4 4v14H5zM8 12h8M8 16h6"/>',
copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
save:'<path d="M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7"/>',
reset:'<path d="M3 12a9 9 0 109-9 9 9 0 00-7 3.5M3 4v5h5"/>',
spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
move:'<path d="M5 12h14M13 6l6 6-6 6"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
film:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
moon:'<path d="M20 14A8 8 0 1110 4a7 7 0 0010 10z"/>',
sunset:'<path d="M4 18h16M7 18a5 5 0 0110 0M12 6v3M5 10l1.5 1.5M19 10l-1.5 1.5"/>',
flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
zap:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
cloud:'<path d="M7 18a4 4 0 010-8 5 5 0 019.5 1A3.5 3.5 0 0116 18z"/>',
leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-13 15zM5 19l8-8"/>',
city:'<path d="M4 21V9h6v12M10 21V4h6v17M16 21v-8h4v8M7 12h.01M13 8h.01M13 12h.01"/>',
gem:'<path d="M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l-2 5 5 11 5-11-2-5"/>',
crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
ghost:'<path d="M5 20V10a7 7 0 0114 0v10l-3-2-2 2-2-2-2 2-2-2zM9.5 10h.01M14.5 10h.01"/>',
brush:'<path d="M18 3l3 3-9 9-3-3zM9 12c-3 0-4 2-4 4s-1 3-2 4c3 1 8 0 8-4z"/>',
cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
layers:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
circle:'<circle cx="12" cy="12" r="8"/>',
triangle:'<path d="M12 4l9 16H3z"/>',
square:'<rect x="5" y="5" width="14" height="14" rx="2"/>',
frame:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/>',
aperture:'<circle cx="12" cy="12" r="9"/><path d="M12 3l4 7M20 8l-8 2M19 17l-6-5M12 21l-4-7M4 16l7-4M5 7l6 5"/>',
wind:'<path d="M3 8h10a3 3 0 10-3-3M3 12h15a3 3 0 11-3 3M3 16h7"/>',
snow:'<path d="M12 3v18M4 7.5l16 9M4 16.5l16-9"/>',
coffee:'<path d="M5 8h11v6a4 4 0 01-4 4H9a4 4 0 01-4-4zM16 9h2a2 2 0 010 4h-2M8 3v2M12 3v2"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.5-4 3-6 7-6s6.5 2 7 6M16 4.5a3.5 3.5 0 010 7M18 14c2 .5 3.5 2.5 4 6"/>',
tag:'<path d="M3 12V4h8l10 10-8 8zM7.5 8h.01"/>',
gift:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/>',
music:'<path d="M9 18V5l11-2v13M9 18a3 3 0 11-3-3 3 3 0 013 3zM20 16a3 3 0 11-3-3 3 3 0 013 3z"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 000-18z"/>',
pen:'<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
plane:'<path d="M21 3L3 10l7 3 3 7zM10 13l11-10"/>',
code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
blur:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" stroke-dasharray="2 3"/>',
waves:'<path d="M2 9c3-3 5 3 8 0s5 3 8 0 4 2 4 2M2 15c3-3 5 3 8 0s5 3 8 0 4 2 4 2"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
building:'<path d="M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3"/>',
check:'<path d="M5 12l5 5 9-10"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
lines:'<path d="M4 6h16M4 12h10M4 18h16"/>',
sliders:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/>',
bolt2:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
book:'<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3"/>',
shirt:'<path d="M8 3l-5 4 3 3 2-1v12h8V9l2 1 3-3-5-4a4 4 0 01-8 0z"/>'};
const I=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]||P.spark}</svg>`;
const CATS=[['poster','بوستر','poster'],['portrait','بورتريه','portrait'],['product','منتج','product shot'],['logo','لوجو','logo design'],['social','سوشيال','social media post'],['scene','مشهد وخلفية','scene / wallpaper'],['info','إنفوجرافيك','infographic'],['video','فيديو','video clip'],['write','كتابة وأفكار','written content'],['ui','واجهة ويب','web / app UI']];
const VIS=['poster','portrait','product','logo','social','scene','info','video','ui'];
// option: [label, value, icon] ; palette: [label, value, c1, c2]
const G=[
{k:'style',t:'الستايل',i:'style',vis:1,o:[['سينمائي','cinematic film still','film'],['واقعي جداً','hyper-realistic photography','eye'],['3D','polished 3D render','cube'],['رسم رقمي','digital illustration','brush'],['مينيمال','clean minimalist design','square'],['فيلم قديم','vintage 35mm film look','film'],['أنمي','anime-inspired art','sparkle'],['ألوان مائية','soft watercolor','color'],['سايبر بانك','cyberpunk futurism','zap'],['فخم/لاكشري','editorial luxury','crown'],['كولاج','mixed-media collage','layers'],['إسلامي هندسي','Islamic geometric pattern art','grid'],['ريترو 80s','retro 80s synthwave','music'],['خط رسم','clean line art','pen']]},
{k:'light',t:'الإضاءة',i:'light',vis:1,o:[['استوديو ناعمة','soft studio lighting','light'],['الساعة الذهبية','golden hour light','sunset'],['حواف درامية','dramatic rim lighting','contrast'],['نيون','neon glow lighting','zap'],['نافذة طبيعية','natural window light','square'],['إضاءة خافتة','moody low-key lighting','moon'],['ضباب حجمي','volumetric light rays','cloud'],['ضوء الغروب','warm sunset glow','flame'],['إضاءة سينمائية','cinematic three-point lighting','film'],['ضوء القمر','cool moonlight','moon']]},
{k:'mood',t:'المزاج',i:'mood',o:[['هادي','calm and serene mood','leaf'],['جريء','bold and energetic mood','flame'],['فخم','luxurious, premium mood','gem'],['مرح','playful and joyful mood','mood'],['غامض','mysterious, atmospheric mood','ghost'],['دافئ','warm and inviting mood','coffee'],['حماسي','epic and heroic mood','bolt2'],['رومانسي','romantic, dreamy mood','heart'],['مستقبلي','futuristic, high-tech mood','rocket'],['نوستالجيا','nostalgic mood','clock']]},
{k:'color',t:'الألوان والتدرجات',i:'color',vis:1,pal:1,o:[['بنفسجي وسيان','violet and cyan gradient palette','#8b6cff','#22d3ee'],['ذهبي دافئ','warm gold palette','#f5c451','#b8741a'],['أحادي','monochrome palette','#e5e5ea','#3a3a44'],['باستيل','soft pastel palette','#ffd1e8','#c9e4ff'],['كحلي وذهبي','deep navy and gold palette','#0d1b4c','#d4a437'],['تيل وبرتقالي','teal and orange palette','#14b8a6','#fb923c'],['وردي وبرتقالي','pink-to-orange sunset gradient','#f472b6','#fb923c'],['أخضر زمردي','emerald green palette','#047857','#6ee7b7'],['أحمر وأسود','red and black high-contrast palette','#e11d48','#111118'],['أزرق جليدي','icy blue palette','#bfe6ff','#2a6fdb'],['ترابي','earthy terracotta palette','#c2693b','#e9d3b4'],['نيون ميامي','miami neon pink and blue','#ff3cac','#2b86c5']]},
{k:'cam',t:'الكاميرا والزاوية',i:'cam',vis:1,only:['poster','portrait','product','scene','video','social'],o:[['كلوز أب','close-up shot','target'],['واسعة','wide establishing shot','frame'],['من فوق','top-down view','grid'],['مستوى العين 35mm','35mm eye-level framing','cam'],['ماكرو','macro detail shot','aperture'],['زاوية منخفضة','low-angle hero shot','triangle'],['عدسة 85mm','85mm portrait lens, shallow depth of field','blur'],['من الجنب','three-quarter angle','cube'],['عين الطائر','aerial drone view','plane'],['سيمتري','symmetrical centered framing','square']]},
{k:'bg',t:'الخلفية',i:'scene',vis:1,o:[['استوديو سادة','seamless studio backdrop','square'],['غامقة بتدرج','dark gradient backdrop','contrast'],['رخام','black marble surface','layers'],['مدينة ليلاً','night city skyline','city'],['طبيعة','lush natural landscape','leaf'],['صحراء','desert dunes','mountain'],['بحر','ocean waves','waves'],['فضاء','deep space and stars','spark'],['نمط هندسي','geometric pattern backdrop','grid'],['ضباب','soft fog atmosphere','cloud']]},
{k:'comp',t:'التكوين',i:'frame',vis:1,o:[['عنصر في النص','subject centered','target'],['قاعدة الأتلات','rule-of-thirds placement','grid'],['مساحة فاضية للنص','generous negative space for text','text'],['إطار متماثل','symmetrical balanced layout','square'],['عمق طبقات','layered foreground and background depth','layers'],['ملء الكادر','tight full-frame crop','frame']]},
{k:'mat',t:'الخامة والملمس',i:'layers',vis:1,o:[['زجاج','glass and transparent reflections','square'],['معدن','brushed metal','cube'],['قماش','soft fabric texture','shirt'],['ورق','paper texture','note'],['لمعان جلوسي','glossy finish','gem'],['مات','matte finish','circle'],['خشب','natural wood grain','leaf'],['ذهب سائل','liquid gold','drop']]},
{k:'ratio',t:'المقاس',i:'ratio',vis:1,o:[['1:1 مربع','1:1','square'],['4:5 بوست','4:5','social'],['9:16 ستوري','9:16','social'],['16:9 عريض','16:9','video'],['3:2','3:2','cam'],['2:3 بوستر','2:3','poster']]},
{k:'motion',t:'حركة الفيديو',i:'move',only:['video'],o:[['دولي بطيء','slow dolly-in','move'],['دوران حول العنصر','smooth orbit around the subject','aperture'],['كاميرا محمولة','subtle handheld movement','cam'],['ثابتة','locked-off static camera','square'],['زوم سريع','fast snap zoom','zap'],['تتبع','smooth tracking shot','plane']]},
{k:'dur',t:'مدة الفيديو',i:'clock',only:['video'],o:[['5 ثواني','5 seconds','clock'],['8 ثواني','8 seconds','clock'],['10 ثواني','10 seconds','clock'],['15 ثانية','15 seconds','clock']]},
{k:'tone',t:'نبرة الكتابة',i:'text',only:['write'],o:[['احترافية','professional','building'],['ودودة','friendly and conversational','smile'],['مقنعة','persuasive','target'],['فكاهية','witty','mood'],['ملهمة','inspiring','rocket'],['رسمية','formal','book']]},
{k:'len',t:'الطول',i:'lines',only:['write'],o:[['قصير','under 80 words','lines'],['متوسط','about 200 words','lines'],['طويل','about 500 words','lines']]},
{k:'lang',t:'لغة الكتابة',i:'globe',only:['write'],o:[['عربي','Arabic','globe'],['إنجليزي','English','globe'],['مصري عامي','Egyptian Arabic','globe']]},
{k:'plat',t:'المنصة',i:'ui',only:['ui'],o:[['موقع','desktop web page','ui'],['تطبيق موبايل','mobile app screen','social'],['داشبورد','analytics dashboard','info'],['لاندينج','marketing landing page','rocket']]},
{k:'shape',t:'شكل اللوجو',i:'logo',only:['logo'],o:[['رمز فقط','symbol-only mark','logo'],['شعار نصي','wordmark','text'],['رمز مع نص','combination mark','layers'],['مونوجرام','letter monogram','pen'],['إيموبلم','badge emblem','crown']]}];
P.smile=P.mood;P.drop=P.color;P.sparkle=P.spark;P.rocket=P.rocket||P.plane;
const MULTI=[{k:'qual',t:'الجودة',i:'star',vis:1,o:[['تفاصيل عالية','ultra detailed','sparkle'],['حدة عالية','sharp focus','target'],['دقة 8K','8K resolution','frame'],['ألوان متوازنة','balanced color grading','color'],['تكوين احترافي','professional composition','grid'],['ظلال واقعية','realistic shadows and reflections','contrast'],['خامات دقيقة','fine material detail','layers'],['تقييم فني عالي','award-winning quality','crown']]},
{k:'neg',t:'تجنّب',i:'ban',vis:1,o:[['نص مشوّه','distorted or garbled text','text'],['أيادي مشوّهة','malformed hands','ban'],['علامات مائية','watermarks','ban'],['ضبابية','blur and noise','blur'],['تشبّع زايد','oversaturation','color'],['عناصر زيادة','cluttered extra objects','square']]}];
const ALL=[...G,...MULTI];
const styL=v=>{const o=ALL[0].o.find(x=>x[1]===v);return o?lab(ALL[0],o):v};
const T=I18.T,UL=()=>I18.lang;
const BX={ar:{ol_en:'English',ol_ar:'عربي',untitled:'برومبت مخصص',fromb:'تم إنشاؤه من منشئ البرومبت',dir:'اتجاه'},en:{ol_en:'English',ol_ar:'Arabic',untitled:'Custom prompt',fromb:'Created with the prompt builder',dir:'Direction'}};
const X=k=>BX[UL()][k];
const cap=v=>v?v.charAt(0).toUpperCase()+v.slice(1):v;
const RATIO_EN={'1:1':'1:1 Square','4:5':'4:5 Post','9:16':'9:16 Story','16:9':'16:9 Wide','3:2':'3:2','2:3':'2:3 Poster'};
const enL=(g,o)=>g.k==='ratio'?(RATIO_EN[o[1]]||o[1]):cap(String(o[1]).replace(/ palette$/,''));
const lab=(g,o)=>UL()==='ar'?o[0]:enL(g,o);
const OLK='bol';const st_ol=()=>localStorage.getItem(OLK)==='ar'?'ar':'en';
const gtitle=g=>T('g_'+g.k);
const CATEN={poster:'Poster',portrait:'Portrait',product:'Product',logo:'Logo',social:'Social',scene:'Scene',info:'Infographic',video:'Video',write:'Writing',ui:'UI'};
const catLab=c=>UL()==='ar'?c[1]:CATEN[c[0]];
const typLab=o=>UL()==='ar'?o[0]:cap(o[1]);
const TYPO=[['خط عريض','bold modern sans-serif'],['سيريف أنيق','elegant serif'],['هندسي','clean geometric sans-serif'],['خط يد','expressive handwritten script'],['خط عربي ثلث','Arabic thuluth calligraphy'],['خط عربي كوفي','Arabic kufic lettering']];
const POS=[['فوق يمين','top-right'],['فوق شمال','top-left'],['تحت يمين','bottom-right'],['تحت شمال','bottom-left'],['تحت في النص','bottom-center']];
const lsg=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const st={cats:new Set(['poster']),sel:{},multi:{qual:new Set(['ultra detailed','sharp focus']),neg:new Set(['distorted or garbled text','watermarks'])},subject:'',head:'',notes:'',fav:new Set(lsg('bfav',[])),profs:lsg('bprofs',[]),prof:localStorage.getItem('bprof')||'',edit:null};
const saveProfs=()=>{localStorage.setItem('bprofs',JSON.stringify(st.profs))};
const rel=g=>!g.only||g.only.some(c=>st.cats.has(c));
const showVis=()=>VIS.some(c=>st.cats.has(c));
const secH=(i,t,s)=>`<h3><span class="ic">${I(i)}</span>${t}${s?`<small>${s}</small>`:''}</h3>`;
const cur=()=>st.profs.find(p=>p.id===st.prof);
const optKey=(k,v)=>k+'|'+v;
const isOn=(g,v)=>st.multi[g.k]?st.multi[g.k].has(v):st.sel[g.k]===v;
const optBtn=(g,o)=>{const on=isOn(g,o[1]),f=st.fav.has(optKey(g.k,o[1]));
const ic=g.pal?`<i class="sw" style="background:linear-gradient(135deg,${o[2]},${o[3]})"></i>`:`<span class="oi">${I(o[2])}</span>`;
return `<div class="opt${on?' on':''}" role="button" tabindex="0" data-g="${g.k}" data-v="${esc(o[1])}">${ic}<span class="ol">${esc(lab(g,o))}</span><span class="fv${f?' fon':''}" data-fk="${g.k}" data-fv="${esc(o[1])}" title="${esc(T('fav'))}">${I('star')}</span></div>`};
function profBlock(){const p=cur();
let h=`<div class="sec prof">${secH('users',T('b_profiles'),T('b_profiles_s'))}<div class="plist">
<button class="pchip${!p?' on':''}" data-p=""><i class="av none">${I('x')}</i>${T('b_none')}</button>`;
h+=st.profs.map(x=>`<button class="pchip${x.id===st.prof?' on':''}" data-p="${x.id}"><i class="av" style="background:linear-gradient(${x.ang||135}deg,${x.c1},${x.c2})">${I(x.type==='brand'?'building':'user')}</i>${esc(x.name)}</button>`).join('');
h+=`<button class="pchip add" id="padd"><i class="av none">${I('plus')}</i>${T('b_newp')}</button></div>`;
if(p)h+=`<div class="pinfo"><div class="pgrad" style="background:linear-gradient(${p.ang||135}deg,${p.c1},${p.c2})"></div><div class="pm"><b>${esc(p.name)}</b><span>${p.type==='brand'?T('b_brand'):T('b_person')} · ${esc(p.style?styL(p.style):T('b_nostyle'))}</span><div class="dots"><i style="background:${p.c1}"></i><i style="background:${p.c2}"></i>${p.c3?`<i style="background:${p.c3}"></i>`:''}</div></div><button id="pedit">${I('edit')}${T('b_edit')}</button></div>`;
else h+=`<p class="hint">${T('b_hint_p')}</p>`;
return h+'</div>'}
function favBlock(){const items=[];ALL.forEach(g=>g.o.forEach(o=>{if(st.fav.has(optKey(g.k,o[1])))items.push([g,o])}));
return `<div class="sec favs">${secH('star',T('b_favs'),T('b_favs_s'))}${items.length?`<div class="opts">${items.map(([g,o])=>optBtn(g,o)).join('')}</div>`:`<p class="hint">${T('b_favs_empty')}</p>`}</div>`}
function build(){let h=profBlock()+favBlock();
h+=`<div class="sec">${secH('spark',T('b_cats'),T('b_cats_s'))}<div class="cats">${CATS.map(c=>`<button class="cat${st.cats.has(c[0])?' on':''}" data-c="${c[0]}">${I(c[0])}<span>${catLab(c)}</span></button>`).join('')}</div></div>`;
h+=`<div class="sec">${secH('note',T('b_idea'))}<div class="f"><label>${I('note')}${T('b_subject')}</label><input class="t" dir="auto" id="subject" placeholder="${esc(T('b_subject_ph'))}" value="${esc(st.subject)}"></div>`;
if(st.cats.has('poster')||st.cats.has('social')||st.cats.has('logo'))h+=`<div class="f"><label>${I('text')}${T('b_head')}</label><input class="t" dir="auto" id="head" placeholder="${esc(T('b_head_ph'))}" value="${esc(st.head)}"></div>`;
h+='</div>';
const gs=ALL.filter(g=>g.only?rel(g):(!g.vis||showVis()));
h+=gs.map(g=>`<div class="sec">${secH(g.i,gtitle(g),st.multi[g.k]?T('b_multi'):'')}<div class="opts">${g.o.map(o=>optBtn(g,o)).join('')}</div></div>`).join('');
h+=`<div class="sec">${secH('note',T('b_notes'))}<textarea class="t" dir="auto" id="notes" placeholder="${esc(T('b_notes_ph'))}">${esc(st.notes)}</textarea></div>`;
$('#form').innerHTML=h;wire();gen()}
const NAMES=[['red',[225,29,72]],['orange',[251,146,60]],['gold',[212,164,55]],['yellow',[245,220,70]],['green',[34,170,90]],['emerald',[4,120,87]],['teal',[20,184,166]],['cyan',[34,211,238]],['sky blue',[70,150,230]],['blue',[40,90,220]],['navy',[13,27,76]],['violet',[139,108,255]],['purple',[130,60,190]],['magenta',[220,50,170]],['pink',[244,114,182]],['brown',[130,80,50]],['white',[245,245,245]],['light gray',[190,190,200]],['gray',[110,110,120]],['black',[15,15,20]]];
function cname(h){const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return h;const n=parseInt(m[1],16),c=[n>>16,n>>8&255,n&255];let b=NAMES[0],d=1e9;NAMES.forEach(x=>{const e=(x[1][0]-c[0])**2+(x[1][1]-c[1])**2+(x[1][2]-c[2])**2;if(e<d){d=e;b=x}});return `${b[0]} (${h.toLowerCase()})`}
function profText(){const p=cur();if(!p)return'';let t=`\nBrand identity for ${p.name}: primary color ${cname(p.c1)}, secondary ${cname(p.c2)}`;if(p.c3)t+=`, accent ${cname(p.c3)}`;t+=`; smooth gradient from ${cname(p.c1)} to ${cname(p.c2)} at ${p.ang||135} degrees`;
if(p.style)t+=`; signature style: ${p.style}`;if(p.typo)t+=`; typography: ${p.typo}`;
if(p.sig)t+=`; place the signature "${p.sig}" at the ${p.pos||'bottom-right'} corner, small and tidy`;
if(p.notes)t+=`; ${p.notes}`;return t+'.'}
function lead(){const names=CATS.filter(c=>st.cats.has(c[0])).map(c=>c[2]);return names.length<2?(names[0]||''):names.slice(0,-1).join(', ')+' and '+names[names.length-1]}

const ARN={red:'أحمر',orange:'برتقالي',gold:'ذهبي',yellow:'أصفر',green:'أخضر',emerald:'زمردي',teal:'تيل',cyan:'سيان','sky blue':'أزرق سماوي',blue:'أزرق',navy:'كحلي',violet:'بنفسجي',purple:'أرجواني',magenta:'ماجنتا',pink:'وردي',brown:'بني',white:'أبيض','light gray':'رمادي فاتح',gray:'رمادي',black:'أسود'};
function cnameAr(h){const m=/^#?([0-9a-f]{6})$/i.exec(h||'');if(!m)return h;const n=parseInt(m[1],16),c=[n>>16,n>>8&255,n&255];let b=NAMES[0],d=1e9;NAMES.forEach(x=>{const e=(x[1][0]-c[0])**2+(x[1][1]-c[1])**2+(x[1][2]-c[2])**2;if(e<d){d=e;b=x}});return `${ARN[b[0]]||b[0]} (${h.toLowerCase()})`}
const AL=(k,v)=>{const g=ALL.find(x=>x.k===k),o=g&&g.o.find(x=>x[1]===v);return o?(k==='ratio'?v:o[0]):v};
const alist=(k,set)=>[...set].map(v=>AL(k,v));
const TL_=(list,v)=>{const o=list.find(x=>x[1]===v);return o?o[0]:v};
function profAr(){const p=cur();if(!p)return'';let t=`\nهوية ${p.name}: اللون الأساسي ${cnameAr(p.c1)}، الثانوي ${cnameAr(p.c2)}`;if(p.c3)t+=`، لون التمييز ${cnameAr(p.c3)}`;t+=`؛ تدرج ناعم من ${cnameAr(p.c1)} إلى ${cnameAr(p.c2)} بزاوية ${p.ang||135} درجة`;
if(p.style)t+=`؛ الستايل المميز: ${AL('style',p.style)}`;if(p.typo)t+=`؛ الخط: ${TL_(TYPO,p.typo)}`;
if(p.sig)t+=`؛ ضع التوقيع "${p.sig}" بحجم صغير ومرتب، مكانه: ${TL_(POS,p.pos||"bottom-right")}`;
if(p.notes)t+=`؛ ${p.notes}`;return t+'.'}
function genAr(){const s=st.sel,c=st.cats;let out='';const A=k=>s[k]?AL(k,s[k]):'';
if(c.has('write')&&c.size==1){
out=`اكتب ${A('len')||'نص مختصر'} باللغة ${A('lang')||'العربية'} عن: ${st.subject||'[الموضوع]'}.\nالنبرة: ${A('tone')||'احترافية'}. ابدأ بجملة افتتاحية قوية، وبنية واضحة، وختام فيه دعوة للتصرف.`;
const pp=cur();if(pp)out+=`\nاكتب بأسلوب ${pp.name}${pp.notes?': '+pp.notes:''}.`;return out}
const w=c.has('write'),names=CATS.filter(x=>c.has(x[0])).map(x=>x[1]).join(' و');
out=`صمّم ${names}: ${st.subject||'[الموضوع]'}.`;
const d=['style','light','mood','color','mat','cam'].map(A).filter(Boolean);if(d.length)out+=`\nالاتجاه الفني: ${d.join('، ')}.`;
const sc=['bg','comp'].map(A).filter(Boolean);if(sc.length)out+=`\nالمشهد: ${sc.join('، ')}.`;
out+=profAr();
if(c.has('portrait'))out+=`\nحافظ على الوجه ولون البشرة والشعر للشخص في الصورة المرجعية تماماً كما هم.`;
if(c.has('logo'))out+=`\nاللوجو: ${A('shape')||'علامة بسيطة لا تُنسى'}، أشكال فيكتور بسيطة، واضح في الأحجام الصغيرة، في المنتصف على خلفية سادة.`;
if(c.has('ui'))out+=`\nالواجهة: ${A('plat')||'صفحة ويب'}، تسلسل بصري واضح، مسافات منتظمة، خطوط مقروءة.`;
if(c.has('video'))out+=`\nالحركة: ${A('motion')||'حركة كاميرا ناعمة'}، المدة ${A('dur')||'5 ثواني'}، حركة طبيعية بدون وميض.`;
if(c.has('info'))out+=`\nالتخطيط: إنفوجرافيك نظيف بأقسام واضحة وأيقونات بسيطة وترتيب قراءة قوي.`;
if(st.head&&(c.has('poster')||c.has('social')||c.has('logo')))out+=`\nالنص على التصميم: "${st.head}"، واضح وبدون أخطاء إملائية.`;
else if(c.has('poster')||c.has('social'))out+=`\nاترك مساحة فاضية نظيفة للعنوان.`;
if(w)out+=`\nواكتب كمان النص المناسب بلغة ${A('lang')||'عربية'}، بنبرة ${A('tone')||'احترافية'}.`;
if(st.multi.qual.size)out+=`\nالجودة: ${alist('qual',st.multi.qual).join('، ')}.`;
if(s.ratio)out+=`\nالمقاس: ${s.ratio}.`;
if(st.notes.trim())out+=`\nإضافي: ${st.notes.trim()}`;
if(st.multi.neg.size)out+=`\nتجنّب: ${alist('neg',st.multi.neg).join('، ')}.`;
return out}
function gen(){const s=st.sel,c=st.cats;let out='';
if(st_ol()==='ar'&&c.size){out=genAr()}else if(!c.size){out='';}else if(c.has('write')&&c.size==1){
out=`Write ${s.len||'a concise piece'} in ${s.lang||'English'} about: ${st.subject||'[TOPIC]'}.\nTone: ${s.tone||'professional'}. Use a strong opening line, clear structure, and a confident closing call to action.`;
const pp=cur();if(pp)out+=`\nWrite in the voice of ${pp.name}${pp.notes?': '+pp.notes:''}.`;
}else{const w=c.has('write');
out=`Create a ${lead()} concept: ${st.subject||'[SUBJECT]'}.`;
const d=[];['style','light','mood','color','mat','cam'].forEach(k=>{if(s[k])d.push(s[k])});
if(d.length)out+=`\nArt direction: ${d.join(', ')}.`;
const sc=[];['bg','comp'].forEach(k=>{if(s[k])sc.push(s[k])});if(sc.length)out+=`\nScene: ${sc.join(', ')}.`;
out+=profText();
if(c.has('portrait'))out+=`\nKeep the face, skin tone and hair of the person in the reference image exactly the same.`;
if(c.has('logo'))out+=`\nLogo: ${s.shape||'clean memorable mark'}, simple vector shapes, works at small sizes, centered on a plain background.`;
if(c.has('ui'))out+=`\nInterface: ${s.plat||'web page'}, clear visual hierarchy, consistent spacing grid, readable type.`;
if(c.has('video'))out+=`\nMotion: ${s.motion||'smooth camera movement'}, duration ${s.dur||'5 seconds'}, natural motion, no flicker.`;
if(c.has('info'))out+=`\nLayout: clean infographic with clear sections, simple icons, and a strong reading order.`;
if(st.head&&(c.has('poster')||c.has('social')||c.has('logo')))out+=`\nText on design: "${st.head}", crisp and perfectly spelled.`;
else if(c.has('poster')||c.has('social'))out+=`\nLeave clean empty space for the title.`;
if(w)out+=`\nAlso write the matching copy in ${s.lang||'English'}, ${s.tone||'professional'} tone.`;
if(st.multi.qual.size)out+=`\nQuality: ${[...st.multi.qual].join(', ')}.`;
if(s.ratio)out+=`\nAspect ratio: ${s.ratio}.`;
if(st.notes.trim())out+=`\nExtra: ${st.notes.trim()}`;
if(st.multi.neg.size)out+=`\nAvoid: ${[...st.multi.neg].join(', ')}.`}
st.out=out;const r=$('#res');r.dir=st_ol()==='ar'?'rtl':'ltr';r.textContent=out||T('b_start');r.classList.toggle('empty',!out);$('#cnt').textContent=out?out.split(/\s+/).length+' '+T('b_words'):''}
function applyProf(p){if(!p)return;const sty=ALL[0].o.find(o=>o[1]===p.style);if(sty)st.sel.style=p.style;const lt=G[1].o.find(o=>o[1]===p.light);if(lt)st.sel.light=p.light}
function openEdit(p){st.edit=p?{...p}:{id:'p'+Date.now(),type:'brand',name:'',c1:'#8b6cff',c2:'#22d3ee',c3:'',ang:135,style:'',light:'',typo:'',sig:'',pos:'bottom-right',notes:'',isNew:true};renderEdit()}
const chipLab=(name,o)=>name==='typo'||name==='pos'?typLab(o):(name==='style'?lab(ALL[0],o):lab(G[1],o));
function chips(name,list,val,valIdx=1){return `<div class="opts">${list.map(o=>`<div class="opt${val===o[valIdx]?' on':''}" role="button" data-e="${name}" data-v="${esc(o[valIdx])}"><span class="ol">${esc(chipLab(name,o))}</span></div>`).join('')}</div>`}
function renderEdit(){const e=st.edit,m=$('#pm');if(!e){m.classList.remove('show');return}
const inp=(k,l,ph)=>`<div class="f"><label>${l}</label><input class="t" dir="auto" data-ei="${k}" placeholder="${ph||''}" value="${esc(e[k])}"></div>`;
const col=(k,l)=>`<label class="cp"><input type="color" data-ei="${k}" value="${e[k]||'#8b6cff'}"><span>${l}</span></label>`;
m.innerHTML=`<div class="pbox"><div class="pbh"><b>${e.isNew?T('p_new'):T('p_edit')}</b><button id="pclose">${I('x')}</button></div>
<div class="f"><label>${T('p_type')}</label><div class="opts"><div class="opt${e.type==='person'?' on':''}" role="button" data-e="type" data-v="person"><span class="oi">${I('user')}</span><span class="ol">${T('b_person')}</span></div><div class="opt${e.type==='brand'?' on':''}" role="button" data-e="type" data-v="brand"><span class="oi">${I('building')}</span><span class="ol">${T('b_brand')}</span></div></div></div>
${inp('name',T('p_name'),T('p_name_ph'))}
<div class="f"><label>${T('p_colors')}</label><div class="cps">${col('c1',T('p_c1'))}${col('c2',T('p_c2'))}${col('c3',T('p_c3'))}</div><div id="gprev" class="pgrad big" style="background:linear-gradient(${e.ang||135}deg,${e.c1},${e.c2})"></div>
<div class="opts" style="margin-top:8px">${[[ '↘',135],['↓',180],['→',90],['↗',45]].map(a=>`<div class="opt${+e.ang===a[1]?' on':''}" role="button" data-e="ang" data-v="${a[1]}"><span class="ol">${X('dir')} ${a[0]}</span></div>`).join('')}</div></div>
<div class="f"><label>${T('p_style')}</label>${chips('style',ALL[0].o,e.style)}</div>
<div class="f"><label>${T('p_light')}</label>${chips('light',G[1].o,e.light)}</div>
<div class="f"><label>${T('p_font')}</label>${chips('typo',TYPO,e.typo)}</div>
${inp('sig',T('p_sig'),'@asemiano')}
<div class="f"><label>${T('p_pos')}</label>${chips('pos',POS,e.pos)}</div>
<div class="f"><label>${T('p_notes')}</label><textarea class="t" dir="auto" data-ei="notes" placeholder="${esc(T('p_notes_ph'))}">${esc(e.notes)}</textarea></div>
<div class="acts"><button class="pri" id="psave">${I('save')}${T('p_save')}</button>${e.isNew?'':`<button id="pdel" class="danger">${I('trash')}${T('p_del')}</button>`}</div></div>`;
m.classList.add('show');
m.querySelectorAll('[data-ei]').forEach(i=>i.oninput=()=>{e[i.dataset.ei]=i.value;const g=$('#gprev');if(g)g.style.background=`linear-gradient(${e.ang||135}deg,${e.c1},${e.c2})`});
m.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const k=b.dataset.e;e[k]=(k==='ang')?+b.dataset.v:(e[k]===b.dataset.v&&k!=='type'&&k!=='ang'?'':b.dataset.v);const sc=m.querySelector('.pbox').scrollTop;renderEdit();m.querySelector('.pbox').scrollTop=sc});
$('#pclose').onclick=()=>{st.edit=null;renderEdit()};
$('#psave').onclick=()=>{if(!e.name.trim()){toast(T('p_need'));return}const o={...e};delete o.isNew;const i=st.profs.findIndex(x=>x.id===o.id);i<0?st.profs.push(o):st.profs[i]=o;saveProfs();st.prof=o.id;localStorage.setItem('bprof',o.id);applyProf(o);st.edit=null;renderEdit();build();toast(T('p_saved'))};
const dl=$('#pdel');if(dl)dl.onclick=()=>{st.profs=st.profs.filter(x=>x.id!==e.id);saveProfs();if(st.prof===e.id){st.prof='';localStorage.setItem('bprof','')}st.edit=null;renderEdit();build();toast(T('p_deleted'))}}
function wire(){document.querySelectorAll('.cat').forEach(b=>b.onclick=()=>{const k=b.dataset.c;st.cats.has(k)?st.cats.delete(k):st.cats.add(k);build()});
document.querySelectorAll('.opt[data-g]').forEach(b=>b.onclick=ev=>{const f=ev.target.closest('.fv');const k=b.dataset.g,v=b.dataset.v;
if(f){const key=optKey(k,v);st.fav.has(key)?st.fav.delete(key):st.fav.add(key);localStorage.setItem('bfav',JSON.stringify([...st.fav]));const sy=scrollY;build();scrollTo(0,sy);return}
if(st.multi[k]){st.multi[k].has(v)?st.multi[k].delete(v):st.multi[k].add(v)}else st.sel[k]=st.sel[k]===v?undefined:v;
const sy=scrollY;build();scrollTo(0,sy)});
[['subject'],['head'],['notes']].forEach(([k])=>{const e=document.getElementById(k);if(e)e.oninput=()=>{st[k]=e.value;gen()}});
document.querySelectorAll('.pchip[data-p]').forEach(b=>b.onclick=()=>{st.prof=b.dataset.p;localStorage.setItem('bprof',st.prof);applyProf(cur());build()});
const a=$('#padd');if(a)a.onclick=()=>openEdit();const ed=$('#pedit');if(ed)ed.onclick=()=>openEdit(cur())}
const toast=m=>{const t=$('#t');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1800)};
$('#ico-out').innerHTML=I('spark');
function statics(){$('#copy').innerHTML=I('copy')+T('b_copy');$('#save').innerHTML=I('save')+T('b_save');$('#favp').innerHTML=I('star')+T('b_favp');$('#reset').innerHTML=I('reset')+T('b_reset');const ob=$('#olang');if(ob){ob.querySelectorAll('[data-ol]').forEach(b=>{b.classList.toggle('on',b.dataset.ol===st_ol());b.textContent=BX[UL()]['ol_'+b.dataset.ol]})}}
statics();
$('#copy').onclick=()=>{if(!st.out)return;navigator.clipboard.writeText(st.out).then(()=>toast(T('copied')),()=>toast(T('b_nocopy')))};
function saveLib(fav){if(!st.out)return;const m=JSON.parse(localStorage.getItem('mine')||'[]'),cn=CATS.find(c=>st.cats.has(c[0])),id='b'+Date.now();
m.unshift({id,cat:cn?(UL()==='ar'?cn[1]:cn[1]):'متنوع',title:(st.subject||X('untitled')).slice(0,50),tool:'',desc:X('fromb')+(cur()?' · '+cur().name:''),text:st.out,mine:true});localStorage.setItem('mine',JSON.stringify(m));
if(fav){const f=new Set(JSON.parse(localStorage.getItem('favs')||'[]'));f.add(id);localStorage.setItem('favs',JSON.stringify([...f]))}toast(fav?T('b_saved_fav'):T('b_saved_lib'))}
$('#save').onclick=()=>saveLib(false);$('#favp').onclick=()=>saveLib(true);
$('#reset').onclick=()=>{st.cats=new Set(['poster']);st.sel={};st.subject=st.head=st.notes='';st.multi.qual=new Set(['ultra detailed','sharp focus']);st.multi.neg=new Set(['distorted or garbled text','watermarks']);build()};
$('#th').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='light'?'dark':'light';d.dataset.theme=n;localStorage.setItem('theme',n)};
if(cur())applyProf(cur());
build();

$('#olang').querySelectorAll('[data-ol]').forEach(b=>b.onclick=()=>{localStorage.setItem(OLK,b.dataset.ol);statics();gen()});
window.onLang=()=>{statics();if(st.edit)renderEdit();build()};
