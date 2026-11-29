(function(){
const D={
ar:{brand:'Asemiano',nav_lib:'المكتبة',nav_build:'منشئ البرومبت',fav:'مفضلتي',add:'+ أضف برومبت',
h1a:'برومبتات',h1b:'بجودة بريميوم',h1c:'جاهزة للنسخ',sub:'مكتبة برومبتات للصور والفيديو والكتابة، مرتبة بالفئات. انسخ بضغطة، وضيف برومبتاتك الخاصة.',
search:'دوّر: بوستر، لوجو، منتج...',s_prompts:'برومبت',s_cats:'فئة',s_mine:'برومبتاتي',all:'الكل',footer:'Asemiano · مكتبة برومبتات',
copy:'نسخ',view:'عرض',close:'إغلاق',mine:'برومبتي',empty:'مفيش نتائج',copied:'اتنسخ ✓',real:'مثال حقيقي',
ex_title:'البرومبت اللي اتولدت منه الصورة',ex_note:'الصورة دي اتولدت فعلاً من البرومبت ده (الموضوع اتحط مكان القوس).',
edit:'تعديل',del:'حذف',cancel:'إلغاء',save:'حفظ',add_t:'إضافة برومبت',edit_t:'تعديل برومبت',f_title:'العنوان',f_cat:'الفئة',f_tool:'الأداة',f_desc:'وصف قصير',f_text:'نص البرومبت',
f_title2:'العنوان باللغة التانية (اختياري)',f_text2:'النص باللغة التانية (اختياري)',
tool_img:'صور',tool_vid:'فيديو',tool_txt:'نص',export:'تصدير برومبتاتي',import:'استيراد',
gh_link:'ربط GitHub للحفظ من أي جهاز',gh_on:'(مربوط ✓)',gh_off:'(غير مربوط)',gh_ph:'الصق التوكن هنا (بيتحفظ على جهازك فقط)',gh_save:'حفظ التوكن',gh_unlink:'فصل',
gh_help:'من github.com/settings/personal-access-tokens/new: اختار Only select repositories، الريبو prompt-atelier، وصلاحية Contents: Read and write.',
need_fields:'اكتب العنوان والنص',saving_gh:'بيتحفظ على GitHub...',saved_gh:'اتحفظ على الموقع ✓ (يظهر لكل الأجهزة بعد دقيقة)',saved_local:'اتحفظ على الجهاز ✓',deleted:'اتحذف ✓',confirm_del:'تحذف البرومبت؟',token_saved:'اتحفظ التوكن ✓',unlinked:'اتفصل',imported:'اتستورد ✓',bad_file:'ملف غير صالح',
lang_btn:'EN',
b_title1:'منشئ',b_title2:'البرومبت',b_sub:'اختار فئة أو أكتر، ظبّط كل الخصائص، وخد برومبت مظبوط جاهز للنسخ.',
b_out:'البرومبت الناتج',b_words:'كلمة',b_copy:'نسخ',b_save:'احفظه في مكتبتي',b_favp:'مفضلة',b_reset:'مسح',b_out_lang:'لغة البرومبت',
b_profiles:'البروفايلات',b_profiles_s:'أشخاص وبراندات بإعداداتهم',b_none:'بدون',b_newp:'بروفايل جديد',b_hint_p:'اعمل بروفايل لشخص أو براند (ألوانه، التدرج، الستايل، الخط) وهيتطبق على أي برومبت تعمله.',
b_brand:'براند',b_person:'شخص',b_nostyle:'بدون ستايل محدد',b_edit:'تعديل',
b_favs:'المفضلة',b_favs_s:'اضغط النجمة على أي اختيار',b_favs_empty:'لسه مفيش مفضلة. اضغط النجمة جنب أي اختيار عشان يظهر هنا ويبقى في إيدك بسرعة.',
b_cats:'الفئات',b_cats_s:'اختار أكتر من واحدة',b_idea:'الفكرة الأساسية',b_subject:'الموضوع (بالإنجليزي أو العربي)',b_subject_ph:'مثال: a glass perfume bottle on black marble',
b_head:'النص اللي يظهر على التصميم (اختياري)',b_head_ph:'مثال: Summer Sale',b_notes:'ملاحظات إضافية',b_notes_ph:'أي تفاصيل تانية...',b_multi:'اختيار متعدد',
b_start:'اختار فئة وابدأ...',b_saved_lib:'اتحفظ في "برومبتاتي" ✓',b_saved_fav:'اتحفظ ومتحط في المفضلة ★',b_nocopy:'النسخ مش متاح',
p_new:'بروفايل جديد',p_edit:'تعديل البروفايل',p_type:'النوع',p_name:'الاسم',p_name_ph:'مثال: Asemiano Studio',p_colors:'الألوان والتدرج',p_c1:'أساسي',p_c2:'ثانوي',p_c3:'تمييز (اختياري)',p_dir:'اتجاه',
p_style:'الستايل المفضل',p_light:'الإضاءة المفضلة',p_font:'الخط',p_sig:'التوقيع / الهاندل (اختياري)',p_pos:'مكان التوقيع',p_notes:'ملاحظات الهوية',p_notes_ph:'مثال: clean, confident, lots of breathing room',p_save:'حفظ البروفايل',p_del:'حذف',p_need:'اكتب اسم البروفايل',p_saved:'اتحفظ البروفايل ✓',p_deleted:'اتمسح',
g_style:'الستايل',g_light:'الإضاءة',g_mood:'المزاج',g_color:'الألوان والتدرجات',g_cam:'الكاميرا والزاوية',g_bg:'الخلفية',g_comp:'التكوين',g_mat:'الخامة والملمس',g_ratio:'المقاس',g_motion:'حركة الفيديو',g_dur:'مدة الفيديو',g_tone:'نبرة الكتابة',g_len:'الطول',g_lang:'لغة الكتابة',g_plat:'المنصة',g_shape:'شكل اللوجو',g_qual:'الجودة',g_neg:'تجنّب'},
en:{brand:'Asemiano',nav_lib:'Library',nav_build:'Prompt Builder',fav:'Favorites',add:'+ Add prompt',
h1a:'Premium',h1b:'prompts',h1c:'ready to copy',sub:'A prompt library for images, video and writing, organized by category. Copy in one tap and add your own prompts.',
search:'Search: poster, logo, product...',s_prompts:'Prompts',s_cats:'Categories',s_mine:'My prompts',all:'All',footer:'Asemiano · Prompt library',
copy:'Copy',view:'View',close:'Close',mine:'Mine',empty:'No results',copied:'Copied ✓',real:'Real example',
ex_title:'The prompt this image was generated from',ex_note:'This image was actually generated from this prompt (the subject was filled in where the brackets are).',
edit:'Edit',del:'Delete',cancel:'Cancel',save:'Save',add_t:'Add a prompt',edit_t:'Edit prompt',f_title:'Title',f_cat:'Category',f_tool:'Tool',f_desc:'Short description',f_text:'Prompt text',
f_title2:'Title in the other language (optional)',f_text2:'Text in the other language (optional)',
tool_img:'Image',tool_vid:'Video',tool_txt:'Text',export:'Export my prompts',import:'Import',
gh_link:'Connect GitHub to save from any device',gh_on:'(connected ✓)',gh_off:'(not connected)',gh_ph:'Paste the token here (stored on your device only)',gh_save:'Save token',gh_unlink:'Disconnect',
gh_help:'From github.com/settings/personal-access-tokens/new: choose Only select repositories, the prompt-atelier repo, and Contents: Read and write.',
need_fields:'Enter a title and text',saving_gh:'Saving to GitHub...',saved_gh:'Saved to the site ✓ (shows on all devices in a minute)',saved_local:'Saved on this device ✓',deleted:'Deleted ✓',confirm_del:'Delete this prompt?',token_saved:'Token saved ✓',unlinked:'Disconnected',imported:'Imported ✓',bad_file:'Invalid file',
lang_btn:'عربي',
b_title1:'Prompt',b_title2:'Builder',b_sub:'Pick one or more categories, tune every property, and get a clean, ready-to-copy prompt.',
b_out:'Generated prompt',b_words:'words',b_copy:'Copy',b_save:'Save to my library',b_favp:'Favorite',b_reset:'Reset',b_out_lang:'Prompt language',
b_profiles:'Profiles',b_profiles_s:'People and brands with their settings',b_none:'None',b_newp:'New profile',b_hint_p:'Create a profile for a person or brand (colors, gradient, style, font) and it applies to every prompt you build.',
b_brand:'Brand',b_person:'Person',b_nostyle:'No set style',b_edit:'Edit',
b_favs:'Favorites',b_favs_s:'Tap the star on any option',b_favs_empty:'No favorites yet. Tap the star next to any option and it shows up here for quick access.',
b_cats:'Categories',b_cats_s:'Pick more than one',b_idea:'Core idea',b_subject:'Subject (English or Arabic)',b_subject_ph:'e.g. a glass perfume bottle on black marble',
b_head:'Text shown on the design (optional)',b_head_ph:'e.g. Summer Sale',b_notes:'Extra notes',b_notes_ph:'Any other details...',b_multi:'Multi-select',
b_start:'Pick a category to start...',b_saved_lib:'Saved to "My prompts" ✓',b_saved_fav:'Saved and added to favorites ★',b_nocopy:'Copy is not available',
p_new:'New profile',p_edit:'Edit profile',p_type:'Type',p_name:'Name',p_name_ph:'e.g. Asemiano Studio',p_colors:'Colors and gradient',p_c1:'Primary',p_c2:'Secondary',p_c3:'Accent (optional)',p_dir:'Direction',
p_style:'Preferred style',p_light:'Preferred lighting',p_font:'Font',p_sig:'Signature / handle (optional)',p_pos:'Signature position',p_notes:'Identity notes',p_notes_ph:'e.g. clean, confident, lots of breathing room',p_save:'Save profile',p_del:'Delete',p_need:'Enter a profile name',p_saved:'Profile saved ✓',p_deleted:'Deleted',
g_style:'Style',g_light:'Lighting',g_mood:'Mood',g_color:'Colors and gradients',g_cam:'Camera and angle',g_bg:'Background',g_comp:'Composition',g_mat:'Material and texture',g_ratio:'Aspect ratio',g_motion:'Video motion',g_dur:'Video length',g_tone:'Writing tone',g_len:'Length',g_lang:'Writing language',g_plat:'Platform',g_shape:'Logo shape',g_qual:'Quality',g_neg:'Avoid'}};
const CAT_EN={'بوسترات':'Posters','بورتريه':'Portraits','منتجات':'Products','لوجو وهوية':'Logo & Identity','سوشيال':'Social','مشاهد وخلفيات':'Scenes & Backgrounds','إنفوجرافيك':'Infographics','فيديو':'Video','كتابة وأفكار':'Writing & Ideas','واجهات وويب':'UI & Web','ستايلات':'Styles','متنوع':'Misc'};
const TOOL_EN={'صور':'Image','فيديو':'Video','نص':'Text'};
const DIRS={ar:'rtl',en:'ltr'};
let lang=localStorage.getItem('lang')==='en'?'en':'ar';
const I18={get lang(){return lang},T:k=>(D[lang][k]??D.ar[k]??k),TL:(l,k)=>(D[l][k]??D.ar[k]??k),
cat:c=>lang==='en'?(CAT_EN[c]||c):c,tool:t=>lang==='en'?(TOOL_EN[t]||t):t,isAr:s=>/[\u0600-\u06FF]/.test(s||''),
apply(){const d=document.documentElement;d.lang=lang;d.dir=DIRS[lang];
document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=I18.T(e.dataset.i18n));
document.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=I18.T(e.dataset.i18nPh));
const b=document.getElementById('lg');if(b)b.textContent=I18.T('lang_btn');
const t=document.querySelector('title');if(t)t.textContent=(document.body.dataset.page==='builder'?I18.T('nav_build'):I18.T('nav_lib'))+' | Asemiano'},
set(l){lang=l;localStorage.setItem('lang',l);I18.apply();window.onLang&&window.onLang()}};
window.I18=I18;window.T=I18.T;document.documentElement.lang=lang;document.documentElement.dir=DIRS[lang];
document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('lg');if(b)b.onclick=()=>I18.set(lang==='ar'?'en':'ar');I18.apply()});
})();
