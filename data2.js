(function(){
const styles=[
["Pixar 3D","stylized 3D animation look, soft subsurface scattering, big expressive eyes, warm cinematic lighting, pastel background"],
["Anime","clean anime illustration, cel shading, vibrant colors, dynamic angle, detailed sky background"],
["Vintage Egyptian film poster","1960s Egyptian cinema poster, hand-painted look, bold brush lettering area, warm faded colors, dramatic characters"],
["Flat vector","flat vector illustration, limited 5 color palette, geometric shapes, no outlines, clean negative space"],
["Isometric","isometric 3D scene, tiny details, soft shadows, pastel palette, clean white background"],
["Neon cyberpunk","neon cyberpunk, wet streets, magenta and cyan glow, haze, high contrast, cinematic"],
["Watercolor","delicate watercolor painting, paper texture, soft bleeding edges, light airy palette"],
["Paper cut","layered paper-cut diorama, depth shadows between layers, handcrafted look, soft studio light"],
["Clay","claymation style, fingerprints on clay, soft rounded forms, bright playful colors, macro lens"],
["Retro 80s","retro 80s synthwave, chrome lettering space, sunset grid horizon, purple and orange gradient"],
["Line art","single continuous line art, thin black stroke, white background, minimal, elegant"],
["Brutalist graphic","brutalist graphic design, oversized grotesk type area, harsh black and white with one red accent, grainy print texture"],
["Islamic geometric","Islamic geometric pattern composition, interlocking stars, gold on deep emerald, symmetrical, refined"],
["Comic book","comic book pop art, halftone dots, bold ink outlines, speech-bubble space, saturated primary colors"]];
const L=styles.map((s,i)=>({id:"s"+i,cat:"ستايلات",title:"ستايل "+s[0],tool:"صور",desc:"طبّق ستايل "+s[0]+" على أي موضوع. غيّر [SUBJECT] بفكرتك.",text:"[SUBJECT], "+s[1]+", highly detailed, balanced composition, no text, no watermark."}));
const more=[
["بوسترات","بوستر حدث / مؤتمر","Event poster for [EVENT], bold geometric shapes, modern gradient, strong visual hierarchy with clear zones for title, date and venue, clean grid, 3:4, no text."],
["بوسترات","بوستر رياضي","Dynamic sports poster, athlete mid-action frozen at peak, motion streaks, dramatic stadium lights, high contrast black and electric yellow, space for title, 4:5, no text."],
["بوسترات","بوستر مطعم / أكل","Appetizing food poster of [DISH], steam rising, rich warm tones, rustic wooden table, shallow depth of field, close-up hero shot, empty space for menu text, 4:5."],
["بوسترات","بوستر ثلاثي الأبعاد لمنتج تقني","Futuristic tech product poster, [PRODUCT] emerging from a glowing light ring, dark background, cyan accents, glass reflections, 4:5, no text."],
["بورتريه","صورة غلاف لينكدإن","Professional LinkedIn portrait of the person in the reference, same face, smart casual outfit, blurred modern office background, soft natural light, friendly confident look."],
["بورتريه","بورتريه أبيض وأسود","Black and white fine art portrait of the person in the reference, same identity, dramatic side light, deep shadows, film grain, timeless editorial look."],
["بورتريه","شخصية بستايل لعبة فيديو","Turn the person in the reference into a video game character splash art, keep the face recognizable, armor with glowing details, dynamic pose, painterly digital art."],
["بورتريه","صورة عائلية بستايل ستوديو قديم","Warm vintage studio family portrait, soft sepia tones, painted backdrop, retro clothing, gentle film grain, keep every face from the reference accurate."],
["منتجات","منتج في الطبيعة","[PRODUCT] on a mossy rock beside a stream, morning light, dew drops, lush green background, organic lifestyle photography, shallow depth of field."],
["منتجات","ستايل لايف ستايل","Lifestyle shot of [PRODUCT] on a breakfast table, hands holding it naturally, sunlight through curtains, cozy home, authentic look, 4:5."],
["منتجات","صورة مجوهرات فاخرة","Macro luxury photo of [JEWELRY] on black velvet, sparkling highlights, tiny reflections, shallow focus, elegant dark mood."],
["منتجات","مشروب بارد منعش","Ice-cold [DRINK] in a tall glass, condensation drops, ice cubes splashing, bright colored backdrop matching the drink, high-speed flash look, 4:5."],
["لوجو وهوية","أيقونة تطبيق","App icon for [APP], rounded square, single bold symbol, soft gradient, subtle depth and highlight, clean modern, 1:1, no text."],
["لوجو وهوية","نمط (Pattern) للبراند","Seamless brand pattern for [BRAND], small geometric icons related to [INDUSTRY], two-tone palette [COLORS], even spacing, flat vector, tileable."],
["لوجو وهوية","ستيكر باك","Sticker sheet of 12 playful designs for [THEME], thick white die-cut borders, vibrant colors, consistent style, white background."],
["سوشيال","غلاف فيسبوك لصفحة","Facebook cover for a [NICHE] page, wide 16:9 composition, key elements pushed to the center-right, soft gradient background, clean left space for the page name."],
["سوشيال","بوست عرض / خصم","Sale announcement post background, bold diagonal shapes, high-energy colors [COLORS], big clear area for discount number, 1:1, no text."],
["سوشيال","بوست تهنئة","Celebration post for [OCCASION], confetti and soft light, warm friendly palette, centered space for greeting text, 1:1, no text."],
["مشاهد وخلفيات","خلفية صحراء وغروب","Egyptian desert dunes at golden hour, long shadows, a lone camel silhouette, warm haze, ultra wide, cinematic photography, 21:9."],
["مشاهد وخلفيات","سوق شرقي قديم","Old Cairo Khan el-Khalili alley at night, hanging lanterns, warm glow, busy atmosphere, rich details, wide cinematic frame."],
["مشاهد وخلفيات","فضاء ونجوم","Deep space nebula with a distant planet and rings, vivid purple and teal gas clouds, tiny stars, ultra sharp, wallpaper 16:9."],
["إنفوجرافيك","مقارنة قبل وبعد","Before and after split layout infographic for [TOPIC], clear dividing line, matching icons on both sides, muted left, vibrant right, flat design."],
["إنفوجرافيك","جدول زمني Timeline","Horizontal timeline infographic with 6 milestones, circular nodes, thin connecting line, small icons, minimal palette, wide 16:9, placeholder text blocks."],
["فيديو","مشهد طبيعة هادئ","Calm drone shot slowly rising over misty mountains at sunrise, soft golden light, gentle clouds drifting, cinematic, 8 seconds."],
["فيديو","منتج يدور على خلفية ملونة","Product spins slowly on a rotating pedestal, vivid color gradient background shifting hue, soft reflections on the floor, smooth loop, 6 seconds."],
["فيديو","نص يظهر بحركة","Kinetic typography animation of the phrase '[PHRASE]', letters sliding in with smooth easing, bold sans-serif, dark background, accent color highlight, 5 seconds."],
["كتابة وأفكار","سكربت ريلز 30 ثانية","اكتب سكربت ريلز مدته 30 ثانية عن [الموضوع]. ابدأ بهوك قوي في أول 3 ثواني، 3 نقاط سريعة، وخاتمة بدعوة لإجراء. اكتب بالعامية المصرية وبجمل قصيرة، وحدد لقطات الفيديو بين أقواس."],
["كتابة وأفكار","أفكار أسماء براند","اقترح 20 اسم براند لـ [المجال]، مصري الطابع وسهل النطق. لكل اسم: المعنى، وهل اسم الدومين محتمل، ونبرة البراند اللي بيعبر عنها. رتب أفضل 5."],
["كتابة وأفكار","رد على تعليق سلبي","اكتب 3 ردود محترمة وهادئة على التعليق ده على صفحة براند: [التعليق]. الأول اعتذار، التاني توضيح، التالت دعوة للتواصل خاص. من غير دفاعية ومن غير كليشيهات."],
["كتابة وأفكار","خطة محتوى أسبوع","اعمل خطة محتوى لمدة 7 أيام لصفحة [النوع] على انستجرام: لكل يوم نوع البوست، الفكرة، الكابشن، وأفضل وقت نشر. وزّع بين تعليمي وترفيهي وبيعي."],
["كتابة وأفكار","وصف منتج جذاب","اكتب وصف منتج لـ [المنتج] في 3 فقرات قصيرة: المشكلة، الحل، المميزات في نقاط. نبرة ودودة، بدون مبالغات، وكلمات بحث مناسبة للمتجر."]
];
const M=more.map((m,i)=>({id:"x"+i,cat:m[0],title:m[1],tool:m[0]=="فيديو"?"فيديو":m[0]=="كتابة وأفكار"?"نص":"صور",desc:"برومبت جاهز، بدّل الكلمات بين الأقواس [ ] بفكرتك.",text:m[2]}));
PROMPTS.push(...M,...L);
CATS.push("ستايلات");
})();
