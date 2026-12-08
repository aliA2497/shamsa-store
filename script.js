var S={
 ali:['علي بابا','ع','#ff6f5e','https://www.alibaba.com','/trade/search?SearchText='],
 aex:['علي إكسبريس','ع','#0e9aa7','https://www.aliexpress.com','/wholesale?SearchText='],
 amu:['أمازون أمريكا','أ','#f9b300','https://www.amazon.com','/s?k='],
 ame:['أمازون مصر','أ','#ff8a1f','https://www.amazon.eg','/s?k='],
 noon:['سوق نون','ن','#e6c200','https://www.noon.com/egypt-ar/','search/?q='],
 jum:['جوميا','ج','#f68b1e','https://www.jumia.com.eg','/catalog/?q=']
};
/* روابط الأفلييت: ضع كود حسابك لكل متجر هنا، مثال: ame:'&tag=YOURTAG-21' */
var AFF={ame:'&tag=shamsastore70-21'},HM={ame:'/?tag=shamsastore70-21'};function hm(k){return S[k][3]+(HM[k]||'')}
/* [name, emoji, store, search, price, price source] */
var PR={
 'HP 15 Laptop':['17,500 – 29,000 ج.م','الوطن'],
 'Acer Aspire 3':['16,000 – 24,000 ج.م','الوطن'],
 'ASUS TUF Gaming A14':['57,999 ج.م','MYXPRS (ضمان الوكيل)'],
 'Samsung Smart TV 43 inch':['14,000 – 19,500 ج.م','جوميا · B.Tech · MYXPRS'],
 'Samsung Smart TV 55 inch 4K':['≈ 21,999 ج.م','B.Tech'],
 'TP-Link Archer C64':['1,399 ج.م','2B'],
 'Anker Soundcore K20i':['1,698 ج.م (حزمة مع باور بانك)','B.Tech'],
 'Kingston DataTraveler 64GB':['149 – 399 ج.م','عالم الأسعار · 2B'],
 'SanDisk 64GB USB Flash Drive':['≈ 479 ج.م','عالم الأسعار'],
 'Samsung Galaxy S26':['54,499 ج.م','نون عبر Pricena'],
 'Samsung Galaxy A56 5G':['23,999 ج.م','MYXPRS (ضمان الوكيل)'],
 'Samsung Galaxy A36 5G':['17,999 – 18,888 ج.م','MYXPRS (ضمان الوكيل)'],
 'Samsung Galaxy A26 5G':['13,555 – 16,666 ج.م','MYXPRS (ضمان الوكيل)'],
 'Samsung Galaxy A27 5G':['18,720 ج.م','MobileMasr (أكتوبر 2026)'],
 'Samsung Galaxy A37':['22,500 ج.م','MobileMasr (أكتوبر 2026)'],
 'Samsung Galaxy A16':['≈ 10,000 ج.م','صدى البلد'],
 'iPhone 17':['62,500 ج.م (سعر رسمي · 256GB)','MobileMasr'],
 'Casio Men Watch':['1,129 – 2,199 ج.م','عالم الأسعار'],
 'Fossil Gen 6':['≈ 8,999 ج.م','عالم الأسعار (2025)'],
 'Nike Tanjun':['≈ 1,650 ج.م','عالم الأسعار'],
 'Ted Lapidus Rumba':['≈ 395 ج.م (100مل)','عالم الأسعار']};
function L(e,t){return t.split('|').map(function(x){var a=x.split('~');return {n:a[0],q:a[1]||a[0],e:e,b:a.length<2}})}
var P=[
 ['dev','أجهزة',L('💻','HP 15 Laptop|HP Pavilion 15|HP Victus 15|HP 250 G10|Acer Aspire 3|Acer Aspire 5|Acer Nitro V 15|Lenovo IdeaPad Slim 3|Lenovo IdeaPad 1|Lenovo LOQ 15|Lenovo ThinkPad E14|ASUS Vivobook Go 15|ASUS Vivobook 16|ASUS TUF Gaming A15|ASUS TUF Gaming A14|ASUS ROG Strix G16|Dell Inspiron 15|Dell Vostro 3520|Dell XPS 13|Dell Latitude 5440|MSI Thin 15|MSI Katana 15|MacBook Air M3|MacBook Pro 14|Samsung Smart TV 43 inch|Samsung Smart TV 55 inch 4K|LG Smart TV 55 inch|Sony Bravia 55 inch|TCL Smart TV 50 inch|Hisense Smart TV 55 inch|Xiaomi TV A 43|Dell 24 Monitor|LG UltraGear Monitor|Samsung Odyssey Monitor|Canon EOS R50|Nikon Z50|Sony Alpha a6400|GoPro Hero 13|HP LaserJet Printer|Canon PIXMA Printer|Epson EcoTank Printer|Brother Laser Printer|PlayStation 5|Xbox Series X|Nintendo Switch|iPad 10th generation|Samsung Galaxy Tab A9|Lenovo Tab M10|Xiaomi Pad 6')],
 ['mob','موبايلات',L('📱','Samsung Galaxy S26|Samsung Galaxy S25 Ultra|Samsung Galaxy S25 FE|Samsung Galaxy A56 5G|Samsung Galaxy A36 5G|Samsung Galaxy A26 5G|Samsung Galaxy A27 5G|Samsung Galaxy A37|Samsung Galaxy A16|Samsung Galaxy A17|Samsung Galaxy Z Flip7|Samsung Galaxy Z Fold7|iPhone 17|iPhone 17 Pro|iPhone 17 Pro Max|iPhone 16|iPhone 15|Xiaomi 15|Redmi Note 14|Redmi Note 14 Pro|Redmi 14C|Redmi A5|POCO X7 Pro|POCO F7|OPPO Reno 14|OPPO A5|OPPO Find X8|realme 14 Pro|realme C75|realme GT 7|HONOR 400|HONOR X8c|Infinix Hot 50|Infinix Note 50|Infinix Zero 40|TECNO Spark 30|TECNO Camon 40|vivo V50|vivo Y29|Google Pixel 10|Google Pixel 9a|Motorola Edge 60|Motorola Moto G85|OnePlus 13|Nothing Phone 3a')],
 ['tech','تكنولوجيا',L('🔌','Anker Power Bank 10000mAh|Anker PowerCore 20000|Xiaomi Power Bank 20000mAh|Baseus Power Bank|TP-Link Archer C64|TP-Link Archer AX55|TP-Link Deco Mesh|Huawei 4G Router|Tenda Router|Xiaomi Smart Band 9|Apple Watch Series 10|Samsung Galaxy Watch 7|Huawei Watch Fit 4|Apple AirPods Pro 2|Apple AirPods 4|Samsung Galaxy Buds3|Anker Soundcore K20i|JBL Tune 520BT|JBL Flip 6|JBL Go 4|Sony WH-1000XM5|Sony WH-CH520|Logitech MX Master 3S|Logitech G102|Logitech K380|Razer DeathAdder|Redragon Gaming Keyboard|SanDisk 64GB USB Flash Drive|Kingston DataTraveler 64GB|SanDisk Extreme SSD 1TB|Samsung T7 Portable SSD|Seagate Backup Plus 2TB|WD My Passport 1TB|USB-C Cable 100W|Anker 65W Charger|Samsung 25W Charger|Apple 20W Charger|Ring Light 10 inch|LED Strip Lights|Smart Plug|Dash Cam|Mi Home Security Camera')],
 ['clothes','ملابس',L('👕','قميص بولو رجالي~Men Polo Shirt|قميص رسمي رجالي~Men Formal Shirt|تيشيرت قطن رجالي~Men Cotton T-Shirt|جينز رجالي~Men Slim Fit Jeans|بنطلون كاجوال رجالي~Men Chino Pants|بنطلون كارجو رجالي~Men Cargo Pants|هودي رجالي~Men Hoodie|جاكيت رجالي~Men Bomber Jacket|معطف شتوي رجالي~Men Winter Coat|بدلة رياضية رجالي~Men Tracksuit|بدلة رجالي~Men Suit|شورت رجالي~Men Shorts|طقم ملابس داخلية رجالي~Men Underwear Set|جلابية رجالي~Men Galabeya|فستان نسائي~Women Dress|عباءة~Women Abaya|حجاب~Women Hijab|بلوزة نسائية~Women Blouse|تنورة~Women Skirt|جينز نسائي~Women Jeans|هودي نسائي~Women Hoodie|جامبسوت نسائي~Women Jumpsuit|كارديجان نسائي~Women Cardigan|بيجامة نسائية~Women Pajamas|طقم رياضي نسائي~Women Sportswear Set|فستان سهرة~Women Evening Dress|وشاح نسائي~Women Scarf|معطف نسائي~Women Coat|تيشيرت أطفال~Kids T-Shirt|جينز أطفال~Kids Jeans|فستان أطفال~Kids Dress|بيجامة أطفال~Kids Pajamas|بدلة رياضية أطفال~Kids Tracksuit|بودي أطفال رضع~Baby Bodysuit|زي مدرسي~School Uniform|Adidas Originals Hoodie|Nike Tech Fleece|Puma T-Shirt|H&M Basics T-Shirt|Zara Shirt|Levis 501 Jeans|Tommy Hilfiger Polo|Lacoste Polo|Under Armour Shirt|The North Face Jacket')],
 ['shoes','أحذية',L('👟','Nike Air Force 1|Nike Air Max 90|Nike Dunk Low|Nike Tanjun|Nike Revolution 7|Nike Pegasus 41|Adidas Samba|Adidas Gazelle|Adidas Superstar|Adidas Stan Smith|Adidas Ultraboost|Adidas Duramo|Puma Suede Classic|Puma Palermo|Puma RS-X|New Balance 530|New Balance 574|New Balance 9060|Skechers Go Walk|Skechers DLites|Converse Chuck Taylor|Vans Old Skool|Reebok Classic|ASICS Gel-Kayano|Crocs Classic Clog|Birkenstock Arizona|Timberland Boots|Dr Martens 1460|Hoka Clifton 9|On Cloud 5|حذاء رسمي رجالي~Men Formal Shoes|صندل نسائي~Women Sandals|بوت جلد~Leather Boots|حذاء أطفال~Kids Shoes|شبشب~Slippers|حذاء كعب عالي~High Heels|حذاء رياضي نسائي~Women Sneakers|حذاء سلامة~Safety Shoes')],
 ['acc','إكسسوارات',L('💍','Ray-Ban Wayfarer|Ray-Ban Aviator|Oakley Holbrook|Polaroid Sunglasses|Pandora Bracelet|Swarovski Necklace|خاتم فضة~Silver Ring|سلسلة مطلية بالذهب~Gold Plated Chain|حزام جلد~Leather Belt|محفظة جلد رجالي~Men Leather Wallet|حقيبة يد نسائية~Women Handbag|حقيبة كروس~Crossbody Bag|حقيبة ظهر~Backpack|حقيبة لابتوب~Laptop Bag|حقيبة سفر~Travel Suitcase|إكسسوارات شعر~Hair Accessories|طقم حلق~Earrings Set|ربطة عنق~Men Tie|أزرار أكمام~Cufflinks|كاب~Baseball Cap|قبعة صوف~Beanie Hat|قفازات شتوية~Winter Gloves|ميدالية مفاتيح~Keychain|جراب آيفون~iPhone Case|جراب سامسونج~Samsung Phone Case|حامل موبايل للسيارة~Car Phone Holder|Apple AirTag|حزام ساعة أبل~Apple Watch Band|حزام ساعة ذكية~Smartwatch Strap')],
 ['watch','ساعات',L('⌚','Casio Men Watch|Casio G-Shock GA-2100|Casio Vintage A168|Casio Edifice|Casio F-91W|Casio Baby-G|Seiko 5 Sports|Seiko Presage|Citizen Eco-Drive|Orient Bambino|Fossil Gen 6|Fossil Grant|Tissot PRX|Tissot Gentleman|Swatch Sistem51|Daniel Wellington Classic|MVMT Watch|Timex Weekender|Invicta Pro Diver|Michael Kors Watch|Guess Watch|Emporio Armani Watch|Garmin Forerunner 265|Garmin Venu 3|Amazfit GTR 4|Amazfit Bip 5|Huawei Watch GT 5|Apple Watch SE|Samsung Galaxy Watch FE|Xiaomi Watch S4|ساعة نسائية~Women Watch|ساعة أطفال ذكية~Kids Smart Watch')],
 ['perf','عطور',L('🧴','Dior Sauvage|Bleu de Chanel|Chanel Coco Mademoiselle|Chanel No 5|YSL Libre|YSL Y|Armani Acqua di Gio|Armani Stronger With You|Versace Eros|Versace Dylan Blue|Paco Rabanne 1 Million|Paco Rabanne Phantom|Jean Paul Gaultier Le Male|Carolina Herrera Good Girl|Carolina Herrera 212 VIP|Lancome La Vie Est Belle|Calvin Klein Eternity|Hugo Boss Bottled|Tom Ford Oud Wood|Creed Aventus|Montblanc Explorer|Azzaro Wanted|Burberry Her|Gucci Bloom|Lattafa Asad|Lattafa Khamrah|Al Haramain Amber Oud|Rasasi Hawas|Arabian Oud Kalemat|Ajmal Evoke|Swiss Arabian Shaghaf Oud|Ted Lapidus Rumba|عود~Oud Perfume Oil|مسك أبيض~White Musk|بخور~Bakhoor Incense|دهن عود~Dehn Al Oud|ماء ورد~Rose Water')]
];
var SRC={
 dev:[['Notebookcheck','https://www.notebookcheck.net'],['RTINGS','https://www.rtings.com'],['PCMag','https://www.pcmag.com'],['Pricena مصر','https://eg.pricena.com']],
 tech:[['GSMArena','https://www.gsmarena.com'],['TechRadar','https://www.techradar.com'],['The Verge','https://www.theverge.com'],['عالم الأسعار','https://www.pricesworld.net']],
 mob:[['GSMArena','https://www.gsmarena.com'],['MobileMasr','https://mobilemasr.com'],['Phones7 مصر','https://phones7.com/eg/mobiles-prices-in-egypt'],['Pricena مصر','https://eg.pricena.com']],
 clothes:[['Pricena مصر','https://eg.pricena.com'],['Good On You','https://goodonyou.eco'],['Namshi','https://www.namshi.com']],
 perf:[['Fragrantica','https://www.fragrantica.com'],['Parfumo','https://www.parfumo.com'],['Basenotes','https://basenotes.com']],
 acc:[['Chrono24','https://www.chrono24.com'],['Hodinkee','https://www.hodinkee.com'],['عالم الأسعار','https://www.pricesworld.net']],
 shoes:[['RunRepeat','https://runrepeat.com'],['Pricena مصر','https://eg.pricena.com'],['عالم الأسعار','https://www.pricesworld.net']]
};
var G=[
 ['المتصفحات',[['Tor','https://www.torproject.org'],['Shodan','https://www.shodan.io'],['Ahmia','https://ahmia.fi'],['Firefox','https://www.mozilla.org/firefox/'],['DuckDuckGo','https://duckduckgo.com']]],
 ['الكتب والمراجع',[['Open Library','https://openlibrary.org'],['Project Gutenberg','https://www.gutenberg.org'],['Internet Archive','https://archive.org'],['نور بوك','https://www.noor-book.com'],['Free Programming Books','https://github.com/EbookFoundation/free-programming-books']]]
];
var R=[
 ['البرمجة',[['freeCodeCamp','https://www.freecodecamp.org'],['MDN Web Docs','https://developer.mozilla.org'],['W3Schools','https://www.w3schools.com'],['Harvard CS50','https://cs50.harvard.edu'],['Codecademy','https://www.codecademy.com'],['GitHub','https://github.com'],['أكاديمية حسوب','https://academy.hsoub.com'],['إدراك','https://www.edraak.org'],['رواق','https://www.rwaq.org'],['The Odin Project','https://www.theodinproject.com'],['roadmap.sh','https://roadmap.sh'],['LeetCode','https://leetcode.com']]],
 ['كتب ومراجع',[['Open Library','https://openlibrary.org'],['Project Gutenberg','https://www.gutenberg.org'],['Internet Archive','https://archive.org'],['Free Programming Books','https://github.com/EbookFoundation/free-programming-books'],['نور بوك','https://www.noor-book.com'],['المكتبة الشاملة','https://shamela.ws'],['ويكي مصدر','https://ar.wikisource.org'],['DOAJ','https://doaj.org'],['Khan Academy','https://www.khanacademy.org']]],
 ['تكنولوجيا المعلومات',[['Coursera','https://www.coursera.org'],['edX','https://www.edx.org'],['IBM SkillsBuild','https://skillsbuild.org'],['Cisco Networking Academy','https://www.netacad.com'],['Microsoft Learn','https://learn.microsoft.com'],['AWS Skill Builder','https://skillbuilder.aws'],['Google Career Certificates','https://grow.google/certificates'],['Professor Messer','https://www.professormesser.com']]],
 ['الأمن السيبراني',[['TryHackMe','https://tryhackme.com'],['Hack The Box','https://www.hackthebox.com'],['OWASP','https://owasp.org'],['Cybrary','https://www.cybrary.it'],['PortSwigger Academy','https://portswigger.net/web-security'],['picoCTF','https://picoctf.org'],['OverTheWire','https://overthewire.org'],['MITRE ATT&CK','https://attack.mitre.org']]],
 ['التسويق الإلكتروني',[['HubSpot Academy','https://academy.hubspot.com'],['Google Digital Garage','https://learndigital.withgoogle.com/digitalgarage'],['Google Skillshop','https://skillshop.withgoogle.com'],['Moz Learn SEO','https://moz.com/learn/seo'],['Meta Blueprint','https://www.facebook.com/business/learn'],['Semrush Academy','https://www.semrush.com/academy/'],['Ahrefs Blog','https://ahrefs.com/blog']]],
 ['الفري لانسر',[['Upwork','https://www.upwork.com'],['Fiverr','https://www.fiverr.com'],['Freelancer','https://www.freelancer.com'],['مستقل','https://mostaql.com'],['خمسات','https://khamsat.com'],['نفذلي','https://nafezly.com'],['PeoplePerHour','https://www.peopleperhour.com'],['Fiverr Learn','https://learn.fiverr.com']]]
];
function $(i){return document.getElementById(i)}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;return e}
function link(t,u){var a=el('a');a.href=u;a.target='_blank';a.rel=(u.indexOf('tag=shamsastore70-21')>-1?'sponsored nofollow noopener':'noopener');a.textContent=t;return a}

function acc(box,title,fill,cb){
 var d=el('div','g'),b=el('button','row','<span>'+title+'</span><i>+</i>'),u=el('div','subl');
 fill(u);
 b.onclick=function(){var o=d.classList.contains('open');
  box.querySelectorAll('.g.open').forEach(function(x){x.classList.remove('open');x.firstChild.lastChild.textContent='+'});
  if(!o){d.classList.add('open');b.lastChild.textContent='−'}
  if(cb)cb()};
 d.appendChild(b);d.appendChild(u);box.appendChild(d);return d}
function groups(box,list){list.forEach(function(g){acc(box,g[0],function(u){g[1].forEach(function(l){u.appendChild(link(l[0],l[1]))})})})}
groups($('rG'),R);groups($('lG'),G);

/* أقسام كل متجر + صفحات التواصل الرسمية (تم التحقق منها بالبحث) */
var CAT=[['عطور','perfume','عطور'],['إكسسوارات نسائية','women accessories','إكسسوارات نسائية'],['إكسسوارات رجالية','men accessories','إكسسوارات رجالية'],['أجهزة','electronics','أجهزة إلكترونية'],['ملابس نسائية','women clothing','ملابس نسائية'],['ملابس رجالية','men clothing','ملابس رجالية'],['أحذية','shoes','أحذية'],['حقائب','bags','حقائب'],['موبايلات','smartphone','موبايل'],['لابتوبات','laptop','لابتوب'],['ساعات','watches','ساعات'],['كاميرات','camera','كاميرا'],['سماعات','headphones','سماعات'],['أجهزة منزلية','home appliances','أجهزة منزلية'],['مستحضرات تجميل','makeup','مستحضرات تجميل'],['ملابس أطفال','kids clothing','ملابس أطفال'],['ألعاب','toys','ألعاب أطفال'],['رياضة','sports equipment','مستلزمات رياضية'],['أثاث','furniture','أثاث'],['سيارات','car accessories','إكسسوارات سيارات'],['أدوات السيارات','car tools','أدوات سيارات'],['آلات ومعدات','machinery equipment','آلات ومعدات'],['أدوات منزلية','household tools','أدوات منزلية'],['أجهزة صحية','health care devices','أجهزة صحية']];
var SOC={
 ali:[['فيسبوك','https://www.facebook.com/Alibaba.comGlobal/'],['إنستجرام','https://www.instagram.com/alibaba.com_official/'],['Threads','https://www.threads.com/@alibaba.com_official']],
 aex:[['فيسبوك','https://www.facebook.com/aliexpress'],['إنستجرام','https://www.instagram.com/aliexpress/'],['X','https://x.com/AliExpress_EN'],['يوتيوب','https://www.youtube.com/channel/UChQr9A5-7MdpypJwxDGLKMQ']],
 amu:[['فيسبوك','https://www.facebook.com/Amazon'],['إنستجرام','https://www.instagram.com/amazon/'],['X','https://x.com/amazon']],
 ame:[['فيسبوك','https://www.facebook.com/amazon.eg/'],['إنستجرام','https://www.instagram.com/amazon.eg/']],
 noon:[['فيسبوك (مصر)','https://www.facebook.com/noon.eg/'],['إنستجرام (مصر)','https://www.instagram.com/noon.eg/'],['X (نون السعودية)','https://x.com/noon'],['يوتيوب','https://www.youtube.com/channel/UCNc3FuAaZ_SInaQgWLrKYYQ']],
 jum:[['فيسبوك (مجموعة جوميا)','https://www.facebook.com/jumiagroup'],['إنستجرام (مصر)','https://www.instagram.com/jumiaegypt/'],['X (مصر)','https://x.com/JUMIAEgypt'],['يوتيوب (مصر)','https://www.youtube.com/c/JumiaEg']]
};
var AR={noon:1,jum:1,ame:1};
function sl(k,q){var t=S[k];return t[3]+t[4]+encodeURIComponent(q)+(AFF[k]||'')}
Object.keys(S).forEach(function(k){var t=S[k];
 acc($('lS'),'<i class="av">'+t[1]+'</i>'+t[0],function(u){
  u.appendChild(el('div','sl','تصفّح أقسام '+t[0]));
  var c=el('div','dc');CAT.forEach(function(x){c.appendChild(link(x[0],sl(k,AR[k]?x[2]:x[1])))});u.appendChild(c);
  u.appendChild(el('div','sl','تواصل مع '+t[0]));
  var w=el('div','dc');SOC[k].forEach(function(x){w.appendChild(link(x[0],x[1]))});w.appendChild(link('زيارة الموقع',hm(k)));u.appendChild(w)})});

/* نافذة منبثقة */
function mo(h){$('mc').innerHTML=h;$('md').classList.add('on')}
function cm(){$('md').classList.remove('on')}
$('md').onclick=function(e){if(e.target===this)cm()};
function pick(p){
 var h='<button class="x2" onclick="cm()">✕</button><h3>تصفّح «'+p.n+'» في:</h3><div class="mg">';
 Object.keys(S).forEach(function(k){var t=S[k];h+='<a href="'+sl(k,AR[k]?p.n:p.q)+'" target="_blank" rel="noopener"><i class="av" style="background:'+t[2]+'">'+t[1]+'</i>'+t[0]+'</a>'});
 mo(h+'</div>')}

/* جهات تعليمية: [الاسم, النوع, العنوان, المجالات, الموقع] */
var I=[
 ['جامعات وكليات عالمية',[
  ['MIT','جامعة','كامبريدج، ماساتشوستس، الولايات المتحدة','علوم الحاسب والذكاء الاصطناعي والهندسة، ومساقات OpenCourseWare مجانية','https://www.mit.edu'],
  ['Stanford University','جامعة','ستانفورد، كاليفورنيا، الولايات المتحدة','علوم الحاسب والأمن والذكاء الاصطناعي','https://www.stanford.edu'],
  ['Harvard University','جامعة','كامبريدج، ماساتشوستس، الولايات المتحدة','علوم الحاسب، ومنها مساق CS50 المجاني','https://www.harvard.edu'],
  ['Carnegie Mellon University','جامعة','بيتسبرغ، بنسلفانيا، الولايات المتحدة','علوم الحاسب والأمن السيبراني والروبوتات','https://www.cmu.edu'],
  ['UC Berkeley – EECS','كلية','بيركلي، كاليفورنيا، الولايات المتحدة','هندسة الكهرباء وعلوم الحاسب','https://eecs.berkeley.edu'],
  ['Georgia Tech','جامعة','أتلانتا، جورجيا، الولايات المتحدة','علوم الحاسب والأمن السيبراني، وبرنامج ماجستير عن بُعد','https://www.gatech.edu'],
  ['Oxford – Computer Science','كلية','أكسفورد، المملكة المتحدة','علوم الحاسب والأمن والذكاء الاصطناعي','https://www.cs.ox.ac.uk'],
  ['Cambridge – Computer Lab','كلية','كامبريدج، المملكة المتحدة','علوم الحاسب والتقنية','https://www.cst.cam.ac.uk'],
  ['Imperial College London','جامعة','لندن، المملكة المتحدة','الحوسبة والهندسة والأمن السيبراني','https://www.imperial.ac.uk'],
  ['ETH Zurich','جامعة','زيورخ، سويسرا','علوم الحاسب وأمن المعلومات','https://ethz.ch'],
  ['NUS – School of Computing','كلية','سنغافورة','علوم الحاسب وأمن المعلومات','https://www.comp.nus.edu.sg']]],
 ['جامعات ومعاهد عربية',[
  ['كلية الحاسبات والذكاء الاصطناعي – جامعة القاهرة','كلية','الجيزة، مصر','علوم الحاسب ونظم المعلومات والذكاء الاصطناعي','https://www.cu.edu.eg'],
  ['كلية الحاسبات والمعلومات – جامعة عين شمس','كلية','العباسية، القاهرة، مصر','علوم الحاسب ونظم المعلومات','https://www.cis.asu.edu.eg'],
  ['كلية الحاسبات وعلوم البيانات – جامعة الإسكندرية','كلية','الإسكندرية، مصر','الحاسبات وعلوم البيانات','https://www.alexu.edu.eg'],
  ['معهد تكنولوجيا المعلومات (ITI)','معهد','القرية الذكية، الجيزة، مصر','برامج تدريبية في البرمجة والأمن السيبراني والذكاء الاصطناعي','https://iti.gov.eg'],
  ['جامعة النيل','جامعة','الشيخ زايد، الجيزة، مصر','علوم الحاسب وأمن المعلومات والهندسة','https://www.nu.edu.eg'],
  ['الجامعة الأمريكية بالقاهرة (AUC)','جامعة','القاهرة الجديدة، مصر','علوم الحاسب والهندسة','https://www.aucegypt.edu'],
  ['مدينة زويل للعلوم والتكنولوجيا','جامعة','6 أكتوبر، الجيزة، مصر','علوم وهندسة الحاسب','https://www.zewailcity.edu.eg'],
  ['الجامعة المصرية اليابانية (E-JUST)','جامعة','برج العرب، الإسكندرية، مصر','هندسة الحاسب والاتصالات','https://www.ejust.edu.eg'],
  ['الأكاديمية العربية للعلوم والتكنولوجيا','أكاديمية','الإسكندرية، مصر','هندسة وعلوم الحاسب','https://aast.edu'],
  ['جامعة الملك عبدالله (KAUST)','جامعة','ثول، السعودية','الحوسبة والذكاء الاصطناعي والبحث العلمي','https://www.kaust.edu.sa'],
  ['جامعة الملك فهد للبترول والمعادن','جامعة','الظهران، السعودية','علوم الحاسب والأمن السيبراني','https://www.kfupm.edu.sa'],
  ['جامعة الملك سعود','جامعة','الرياض، السعودية','كلية علوم الحاسب والمعلومات','https://ksu.edu.sa'],
  ['أكاديمية طويق','أكاديمية','الرياض، السعودية','معسكرات تدريبية في البرمجة والأمن السيبراني والبيانات','https://tuwaiq.edu.sa'],
  ['جامعة محمد بن زايد للذكاء الاصطناعي','جامعة','أبوظبي، الإمارات','الذكاء الاصطناعي وتعلّم الآلة','https://mbzuai.ac.ae'],
  ['جامعة خليفة','جامعة','أبوظبي، الإمارات','الحوسبة والأمن السيبراني والهندسة','https://www.ku.ac.ae'],
  ['جامعة حمد بن خليفة','جامعة','الدوحة، قطر','علوم الحوسبة والأمن السيبراني','https://www.hbku.edu.qa'],
  ['الجامعة الأمريكية في بيروت','جامعة','بيروت، لبنان','علوم الحاسب والهندسة','https://www.aub.edu.lb'],
  ['جامعة العلوم والتكنولوجيا الأردنية','جامعة','إربد، الأردن','تقنية المعلومات وعلوم الحاسب','https://www.just.edu.jo'],
  ['جامعة الأميرة سمية للتكنولوجيا','جامعة','عمّان، الأردن','تقنية المعلومات والأمن السيبراني','https://www.psut.edu.jo'],
  ['جامعة بيرزيت','جامعة','بيرزيت، رام الله، فلسطين','علوم الحاسب وهندسة الحاسوب','https://www.birzeit.edu'],
  ['جامعة النجاح الوطنية','جامعة','نابلس، فلسطين','هندسة الحاسوب وتقنية المعلومات','https://www.najah.edu'],
  ['جامعة بوليتكنك فلسطين','جامعة','الخليل، فلسطين','علوم الحاسب والهندسة','https://www.ppu.edu'],
  ['الجامعة الإسلامية – غزة','جامعة','غزة، فلسطين','تقنية المعلومات وهندسة الحاسوب','https://www.iugaza.edu.ps']]],
 ['الأمن السيبراني والشهادات المهنية',[
  ['SANS Institute','معهد تدريب','ولاية ماريلاند، الولايات المتحدة','تدريب وشهادات GIAC في الأمن السيبراني','https://www.sans.org'],
  ['ISC2','منظمة شهادات','ولاية فيرجينيا، الولايات المتحدة','شهادة CISSP وغيرها في أمن المعلومات','https://www.isc2.org'],
  ['EC-Council','منظمة شهادات','ولاية نيو مكسيكو، الولايات المتحدة','شهادة CEH للاختراق الأخلاقي','https://www.eccouncil.org'],
  ['CompTIA','منظمة شهادات','ولاية إلينوي، الولايات المتحدة','شهادات A+ وNetwork+ وSecurity+','https://www.comptia.org'],
  ['ISACA','منظمة مهنية','ولاية إلينوي، الولايات المتحدة','التدقيق والحوكمة والأمن (CISA وCISM)','https://www.isaca.org'],
  ['OWASP Foundation','مؤسسة غير ربحية','ولاية ماريلاند، الولايات المتحدة','أمن تطبيقات الويب ومعايير OWASP Top 10','https://owasp.org'],
  ['Cisco Networking Academy','أكاديمية','سان خوسيه، كاليفورنيا، الولايات المتحدة','الشبكات والأمن السيبراني ودورات CCNA','https://www.netacad.com'],
  ['Microsoft Learn','منصة تعلم','ريدموند، واشنطن، الولايات المتحدة','السحابة والبرمجة والأمن','https://learn.microsoft.com'],
  ['Google Career Certificates','شهادات مهنية','ماونتن فيو، كاليفورنيا، الولايات المتحدة','الدعم التقني وتحليل البيانات والأمن السيبراني','https://grow.google/certificates'],
  ['AWS Training','أكاديمية','سياتل، واشنطن، الولايات المتحدة','الحوسبة السحابية','https://aws.amazon.com/training/']]],
 ['منصات وأكاديميات تعلّم والعمل الحر',[
  ['Coursera','منصة','ماونتن فيو، كاليفورنيا، الولايات المتحدة','دورات جامعية وشهادات مهنية','https://www.coursera.org'],
  ['edX','منصة','ولاية ماساتشوستس، الولايات المتحدة','مساقات من جامعات عالمية','https://www.edx.org'],
  ['Udemy','منصة','سان فرانسيسكو، كاليفورنيا، الولايات المتحدة','دورات برمجة وتسويق وعمل حر','https://www.udemy.com'],
  ['Khan Academy','منظمة غير ربحية','ماونتن فيو، كاليفورنيا، الولايات المتحدة','الرياضيات وعلوم الحاسب','https://www.khanacademy.org'],
  ['freeCodeCamp','منظمة غير ربحية','عبر الإنترنت','تعلّم تطوير الويب مجانًا','https://www.freecodecamp.org'],
  ['إدراك (Edraak)','منصة','عمّان، الأردن','دورات عربية مجانية','https://www.edraak.org'],
  ['رواق (Rwaq)','منصة','السعودية','دورات عربية','https://www.rwaq.org'],
  ['أكاديمية حسوب','أكاديمية','عبر الإنترنت','دورات ودروس برمجة بالعربية','https://academy.hsoub.com'],
  ['Fiverr Learn','منصة','عبر الإنترنت','دورات للمستقلين','https://learn.fiverr.com'],
  ['مستقل','منصة عمل حر','عبر الإنترنت','مشاريع ودورات للمستقلين العرب','https://mostaql.com']]]
];
function info(t){
 var h='<button class="x2" onclick="cm()">✕</button><h3>'+t[0]+'</h3><p class="ir"><b>النوع:</b> '+t[1]+'</p><p class="ir"><b>العنوان:</b> '+t[2]+'</p><p class="ir"><b>المجالات:</b> '+t[3]+'</p>'+
 '<a class="ib f" href="'+t[4]+'" target="_blank" rel="noopener">الموقع الرسمي</a>';
 if(t[2].indexOf('الإنترنت')<0)h+='<a class="ib" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(t[0]+' '+t[2])+'" target="_blank" rel="noopener">عرض على الخريطة</a>';
 h+='<a class="ib" href="'+gs(t[0]+' contact us')+'" target="_blank" rel="noopener">صفحة التواصل (بحث)</a>';mo(h+'<p class="note">العنوان على مستوى المدينة أو الولاية، ولم أضع أرقام هواتف أو بريدًا لأنني لم أتحقق منها؛ خذها من الموقع الرسمي أو من صفحة التواصل.</p>')}
I.push(
 ['الصحف والمواقع الإخبارية العالمية',[
  ['The Washington Post','صحيفة','واشنطن العاصمة، الولايات المتحدة','أخبار سياسية وعالمية','https://www.washingtonpost.com'],
  ['The Wall Street Journal','صحيفة','نيويورك، الولايات المتحدة','أخبار الأعمال والمال','https://www.wsj.com'],
  ['The New York Times','صحيفة','نيويورك، الولايات المتحدة','أخبار عالمية وتحقيقات','https://www.nytimes.com'],
  ['Bloomberg','وكالة أنباء','نيويورك، الولايات المتحدة','الاقتصاد والأسواق والتقنية','https://www.bloomberg.com'],
  ['CNN','قناة إخبارية','أتلانتا، الولايات المتحدة','أخبار عاجلة وعالمية','https://www.cnn.com'],
  ['The Guardian','صحيفة','لندن، المملكة المتحدة','أخبار وتحليلات عالمية','https://www.theguardian.com'],
  ['BBC News','هيئة إعلامية','لندن، المملكة المتحدة','أخبار عالمية، ولها خدمة عربية','https://www.bbc.com/news'],
  ['Financial Times','صحيفة','لندن، المملكة المتحدة','الاقتصاد والأسواق','https://www.ft.com'],
  ['The Economist','مجلة','لندن، المملكة المتحدة','تحليلات اقتصادية وسياسية','https://www.economist.com'],
  ['Reuters','وكالة أنباء','لندن (المقر التحريري)','أخبار عالمية واقتصادية','https://www.reuters.com'],
  ['Le Monde','صحيفة','باريس، فرنسا','أخبار فرنسية وعالمية','https://www.lemonde.fr'],
  ['DER SPIEGEL','مجلة','هامبورغ، ألمانيا','أخبار وتحقيقات','https://www.spiegel.de'],
  ['El País','صحيفة','مدريد، إسبانيا','أخبار إسبانية ولاتينية','https://elpais.com'],
  ['South China Morning Post','صحيفة','هونغ كونغ','أخبار الصين وآسيا','https://www.scmp.com'],
  ['الجزيرة','قناة وموقع إخباري','الدوحة، قطر','أخبار عربية وعالمية','https://www.aljazeera.net'],
  ['العربية','قناة وموقع إخباري','دبي، الإمارات','أخبار عربية واقتصادية','https://www.alarabiya.net'],
  ['الشرق الأوسط','صحيفة','لندن، المملكة المتحدة','صحيفة عربية دولية','https://aawsat.com'],
  ['الأهرام','صحيفة','القاهرة، مصر','أخبار مصرية وعربية','https://www.ahram.org.eg']]],
 ['الشحن البري والطرود',[
  ['DHL','شحن وطرود','بون، ألمانيا','طرود وشحن بري ودولي','https://www.dhl.com'],
  ['FedEx','شحن وطرود','ممفيس، تينيسي، الولايات المتحدة','طرود وشحن بري وجوي','https://www.fedex.com'],
  ['UPS','شحن وطرود','أتلانتا، جورجيا، الولايات المتحدة','طرود وشحن بري وجوي','https://www.ups.com'],
  ['Kuehne+Nagel','لوجستيات','شيندلليغي، سويسرا','شحن بري وبحري وجوي','https://www.kuehne-nagel.com'],
  ['DSV','لوجستيات','هيدهوسه، الدنمارك','شحن بري وبحري وجوي','https://www.dsv.com'],
  ['Aramex','شحن وطرود','دبي، الإمارات','طرود وشحن عربي ودولي','https://www.aramex.com'],
  ['Bosta','توصيل ولوجستيات','القاهرة، مصر','توصيل طرود التجار داخل مصر','https://bosta.co'],
  ['Mylerz','لوجستيات','القاهرة، مصر','توصيل ولوجستيات للتجارة الإلكترونية','https://mylerz.com'],
  ['Egypt Post – البريد المصري','بريد حكومي','القاهرة، مصر','البريد والطرود','https://www.egyptpost.gov.eg'],
  ['SMSA Express','شحن وطرود','الرياض، السعودية','توصيل داخل السعودية والخليج','https://www.smsaexpress.com'],
  ['Naqel Express','شحن وطرود','الرياض، السعودية','توصيل داخل السعودية ودوليًا','https://www.naqelexpress.com'],
  ['Saudi Post (SPL)','بريد حكومي','الرياض، السعودية','البريد والطرود','https://splonline.com.sa']]],
 ['الشحن البحري',[
  ['Maersk','خط ملاحي','كوبنهاغن، الدنمارك','حاويات وشحن بحري ولوجستيات','https://www.maersk.com'],
  ['MSC','خط ملاحي','جنيف، سويسرا','حاويات وشحن بحري','https://www.msc.com'],
  ['CMA CGM','خط ملاحي','مرسيليا، فرنسا','حاويات وشحن بحري','https://www.cma-cgm.com'],
  ['Hapag-Lloyd','خط ملاحي','هامبورغ، ألمانيا','حاويات وشحن بحري','https://www.hapag-lloyd.com'],
  ['COSCO Shipping','خط ملاحي','شنغهاي، الصين','حاويات وشحن بحري','https://lines.coscoshipping.com'],
  ['Evergreen Line','خط ملاحي','تايبيه، تايوان','حاويات وشحن بحري','https://www.evergreen-line.com'],
  ['ONE – Ocean Network Express','خط ملاحي','سنغافورة','حاويات وشحن بحري','https://www.one-line.com'],
  ['Bahri','شحن بحري','الرياض، السعودية','شحن بحري وناقلات','https://www.bahri.sa'],
  ['DP World','موانئ ولوجستيات','دبي، الإمارات','موانئ وخدمات لوجستية','https://www.dpworld.com'],
  ['هيئة قناة السويس','هيئة ملاحية','الإسماعيلية، مصر','المجرى الملاحي والخدمات','https://www.suezcanal.gov.eg']]],
 ['الشحن الجوي',[
  ['Emirates SkyCargo','شحن جوي','دبي، الإمارات','شحن جوي دولي','https://www.skycargo.com'],
  ['Qatar Airways Cargo','شحن جوي','الدوحة، قطر','شحن جوي دولي','https://www.qrcargo.com'],
  ['Etihad Cargo','شحن جوي','أبوظبي، الإمارات','شحن جوي دولي','https://www.etihadcargo.com'],
  ['Saudia Cargo','شحن جوي','جدة، السعودية','شحن جوي دولي','https://www.saudiacargo.com'],
  ['EgyptAir – مصر للطيران','طيران وشحن','القاهرة، مصر','شحن جوي من وإلى مصر','https://www.egyptair.com'],
  ['Turkish Cargo','شحن جوي','إسطنبول، تركيا','شحن جوي دولي','https://www.turkishcargo.com'],
  ['Lufthansa Cargo','شحن جوي','فرانكفورت، ألمانيا','شحن جوي دولي','https://lufthansa-cargo.com'],
  ['Cargolux','شحن جوي','لوكسمبورغ','شحن جوي دولي','https://www.cargolux.com'],
  ['DHL Express','شحن جوي سريع','بون، ألمانيا','طرود وشحن جوي سريع','https://www.dhl.com'],
  ['FedEx Express','شحن جوي سريع','ممفيس، تينيسي، الولايات المتحدة','طرود وشحن جوي سريع','https://www.fedex.com']]],
 ['الموردون والموزعون: علي بابا أولًا',[
  ['Alibaba.com – موردون ومصنّعون','منصة موردين','هانغتشو، الصين','تصفح الموردين والمصنّعين وطلب عروض الأسعار','https://www.alibaba.com'],
  ['1688.com','سوق جملة صيني','هانغتشو، الصين','سوق الجملة الصيني (بالصينية)','https://www.1688.com'],
  ['Made-in-China.com','منصة موردين','نانجينغ، الصين','مصنّعون وموردون صينيون','https://www.made-in-china.com'],
  ['DHgate','منصة جملة','بكين، الصين','جملة وتجزئة','https://www.dhgate.com'],
  ['Global Sources','منصة موردين','هونغ كونغ','موردون ومعارض تجارية','https://www.globalsources.com'],
  ['Taager','منصة دروبشيبنج مصرية','القاهرة، مصر','منتجات وشحن وتحصيل للتجار في مصر والسعودية والإمارات','https://www.taager.com']]],
 ['شركات الشحن والبريد في الدول العربية',[
  ['Aramex','شحن وطرود','دبي، الإمارات','طرود وشحن عربي ودولي','https://www.aramex.com'],
  ['Emirates Post','بريد حكومي','دبي، الإمارات','البريد والطرود','https://www.emiratespost.ae'],
  ['Qatar Post','بريد حكومي','الدوحة، قطر','البريد والطرود','https://qatarpost.qa'],
  ['Jordan Post','بريد حكومي','عمّان، الأردن','البريد والطرود','https://www.jordanpost.com.jo'],
  ['Libanpost','بريد','بيروت، لبنان','البريد والطرود','https://www.libanpost.com'],
  ['SMSA Express','شحن وطرود','الرياض، السعودية','توصيل داخل السعودية والخليج','https://www.smsaexpress.com'],
  ['Naqel Express','شحن وطرود','الرياض، السعودية','توصيل داخل السعودية ودوليًا','https://www.naqelexpress.com'],
  ['Bosta','توصيل ولوجستيات','القاهرة، مصر','توصيل طرود التجار داخل مصر','https://bosta.co'],
  ['Mylerz','لوجستيات','القاهرة، مصر','توصيل ولوجستيات للتجارة الإلكترونية','https://mylerz.com']]]
);
I.forEach(function(g){acc($('rI'),g[0],function(u){g[1].forEach(function(t){
 var b=el('button','inst',t[0]+'<small>'+t[2]+'</small>');b.onclick=function(){info(t)};u.appendChild(b)})})});
acc($('rX'),'خيارات إضافية',function(u){
 u.appendChild(link('زيارة موقع علي بابا',S.ali[3]));
 Object.keys(S).slice(1).forEach(function(k){u.appendChild(link('زيارة موقع '+S[k][0],hm(k)))})});

/* شعارات منصات التعلم */
var LL=[['اللغات',[['Duolingo','#58cc02','D','https://www.duolingo.com'],['British Council','#c8102e','BC','https://learnenglish.britishcouncil.org'],['BBC Learning English','#bb1919','BBC','https://www.bbc.co.uk/learningenglish']]],
 ['البرمجة',[['freeCodeCamp','#0a0a23','fCC','https://www.freecodecamp.org'],['Codecademy','#1f4056','C','https://www.codecademy.com'],['W3Schools','#04aa6d','W3','https://www.w3schools.com'],['Khan Academy','#14bf96','K','https://www.khanacademy.org'],['GitHub Skills','#24292f','GH','https://skills.github.com']]],
 ['التسويق',[['HubSpot Academy','#ff7a59','H','https://academy.hubspot.com'],['Google Digital Garage','#4285f4','G','https://learndigital.withgoogle.com/digitalgarage'],['Semrush Academy','#ff642d','S','https://www.semrush.com/academy/'],['Meta Blueprint','#0866ff','M','https://www.facebook.com/business/learn']]],
 ['الأمن السيبراني',[['TryHackMe','#c11111','THM','https://tryhackme.com'],['Hack The Box','#9fef00','HTB','https://www.hackthebox.com','#000'],['OWASP','#1c1c1c','OW','https://owasp.org'],['Cisco NetAcad','#049fd9','C','https://www.netacad.com']]]];
var lh='';LL.forEach(function(g){lh+='<div class="llh">'+g[0]+'</div><div class="ll">';
 g[1].forEach(function(t){lh+='<a href="'+t[3]+'" target="_blank" rel="noopener"><i style="background:'+t[1]+(t[4]?';color:'+t[4]:'')+'">'+t[2]+'</i>'+t[0]+'</a>'});lh+='</div>'});
$('lh').innerHTML=lh;
/* تطبيقات التواصل */
var CA=[['أمريكية (مقرها الولايات المتحدة)',[['WhatsApp','#25d366','W','https://www.whatsapp.com'],['Messenger','#0084ff','M','https://www.messenger.com'],['Signal','#3a76f0','S','https://signal.org'],['Snapchat','#fffc00','S','https://www.snapchat.com','#000'],['Discord','#5865f2','D','https://discord.com'],['Slack','#4a154b','S','https://slack.com'],['Zoom','#0b5cff','Z','https://zoom.us'],['X','#000000','X','https://x.com']]],
 ['أوروبية (مقرها سويسرا وألمانيا وبريطانيا)',[['Threema','#1c1c1c','T','https://threema.ch'],['Wire','#2d2d2d','W','https://wire.com'],['Element','#0dbd8b','E','https://element.io'],['Proton Mail','#6d4aff','P','https://proton.me/mail'],['Tuta','#850122','T','https://tuta.com'],['Mastodon','#6364ff','M','https://joinmastodon.org']]],['تطبيقات أخرى (مقر Telegram في دبي، وViber مملوك لشركة يابانية)',[['Telegram','#229ed9','T','https://telegram.org'],['Viber','#7360f2','V','https://www.viber.com']]]];
var ch='';CA.forEach(function(g){ch+='<div class="llh">'+g[0]+'</div><div class="ll">';
 g[1].forEach(function(t){ch+='<a href="'+t[3]+'" target="_blank" rel="noopener"><i style="background:'+t[1]+(t[4]?';color:'+t[4]:'')+'">'+t[2]+'</i>'+t[0]+'</a>'});ch+='</div>'});
$('ca').innerHTML=ch;

/* تغيير اللغة: العربية والإنجليزية وبقية اللغات عبر ترجمة جوجل (تعمل بعد رفع الموقع على استضافتك) */
var LANGS=[['ar','العربية'],['en','English'],['fr','Français'],['es','Español'],['de','Deutsch'],['tr','Türkçe'],['ru','Русский'],['zh-CN','中文 (简体)'],['zh-TW','中文 (繁體)'],['ja','日本語'],['ko','한국어'],['hi','हिन्दी'],['ur','اردو'],['fa','فارسی'],['pt','Português'],['it','Italiano'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['nl','Nederlands'],['pl','Polski'],['uk','Українська'],['iw','עברית'],['el','Ελληνικά'],['sv','Svenska'],['no','Norsk'],['da','Dansk'],['fi','Suomi'],['cs','Čeština'],['ro','Română'],['hu','Magyar'],['bg','Български'],['sr','Српски'],['hr','Hrvatski'],['sk','Slovenčina'],['sl','Slovenščina'],['lt','Lietuvių'],['lv','Latviešu'],['et','Eesti'],['is','Íslenska'],['ga','Gaeilge'],['mt','Malti'],['sq','Shqip'],['hy','Հայերեն'],['ka','ქართული'],['az','Azərbaycan'],['kk','Қазақша'],['uz','Oʻzbekcha'],['ku','Kurdî'],['ps','پښتو'],['sd','سنڌي'],['th','ไทย'],['vi','Tiếng Việt'],['tl','Filipino'],['bn','বাংলা'],['ta','தமிழ்'],['te','తెలుగు'],['mr','मराठी'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['pa','ਪੰਜਾਬੀ'],['ne','नेपाली'],['si','සිංහල'],['my','မြန်မာ'],['km','ខ្មែរ'],['sw','Kiswahili'],['am','አማርኛ'],['ha','Hausa'],['yo','Yorùbá'],['zu','isiZulu'],['so','Soomaali'],['af','Afrikaans']];
var RTL={ar:1,fa:1,ur:1,iw:1,ps:1,sd:1};
function gcl(){var m=document.cookie.match(/googtrans=\/[^\/]*\/([^;]+)/);return m?decodeURIComponent(m[1]):'ar'}
var cl=gcl();
document.documentElement.lang=cl;document.documentElement.dir=RTL[cl]?'rtl':'ltr';
function setLang(c){
 var past='expires=Thu, 01 Jan 1970 00:00:00 GMT',v=c==='ar'?'':'/ar/'+c,h=location.hostname;
 try{document.cookie='googtrans='+v+';'+(c==='ar'?past+';':'')+'path=/';
  if(h.indexOf('.')>0)document.cookie='googtrans='+v+';'+(c==='ar'?past+';':'')+'path=/;domain='+h}catch(e){}
 location.reload()}
LANGS.forEach(function(l){var b=el('button',l[0]===cl?'cur':'',l[1]);b.onclick=function(){setLang(l[0])};$('lm').appendChild(b);if(l[0]===cl)$('lc').textContent=l[1]});
$('lb').onclick=function(e){e.stopPropagation();$('lm').classList.toggle('on')};
document.addEventListener('click',function(){$('lm').classList.remove('on')});
if(cl!=='ar'){
 window.googleTranslateElementInit=function(){new google.translate.TranslateElement({pageLanguage:'ar',autoDisplay:false},'gt')};
 var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';document.head.appendChild(sc)}

/* نسخة سطح المكتب: ثانوية. الوضع الافتراضي هو العرض العادي، وعلى الشاشات العريضة جدًا تظهر القائمتان ثابتتين */
function isD(){return document.documentElement.classList.contains('desk')}
function layout(){
 var fm='';try{fm=sessionStorage.getItem('mode')||''}catch(x){}document.documentElement.classList.toggle('desk',fm==='desk'||(fm!=='mob'&&screen.width>=800));
 $('dk').style.display=screen.width>=800?'none':'';
 $('dk').textContent=isD()?'📱 عرض الجوال':'🖥️ عرض سطح المكتب';
 closeAll()}
$('dk').onclick=function(e){e.stopPropagation();try{sessionStorage.setItem('mode',isD()?'mob':'desk')}catch(x){}location.reload()};


function gs(q){return 'https://www.google.com/search?q='+encodeURIComponent(q)}

/* القائمة العلوية */
document.querySelectorAll('[data-go]').forEach(function(a){a.onclick=function(e){e.preventDefault();var t=$(a.getAttribute('data-go'));if(t)t.scrollIntoView({behavior:'smooth'})}});
var GD=[['قبل أي شراء','قارن السعر النهائي (المنتج + الشحن + الجمارك) في أكثر من متجر، واقرأ تقييمات المشترين وصورهم، وتأكد من اسم البائع وتقييمه، واحتفظ بالفاتورة ورقم الطلب.'],['علي بابا','منصة بيع بالجملة غالبًا: انتبه للحد الأدنى للطلب، وتحقق من حالة المورد، واطلب عينة قبل الكميات الكبيرة، واستخدم خيارات الحماية الظاهرة في الطلب إن وُجدت.'],['علي إكسبريس','اطّلع على مدة التسليم المقدرة وتقييم المتجر وعدد المبيعات، وتحقق من سياسة حماية المشتري ومواعيدها قبل تأكيد الاستلام.'],['أمازون أمريكا وأمازون مصر','تأكد أن المنتج يُشحن إلى بلدك، وانظر من البائع ومن يتولى الشحن، وراجع سياسة الإرجاع والضمان.'],['نون وجوميا','انظر هل الضمان من الوكيل، وهل الدفع عند الاستلام متاح، وتحقق من سياسة الاسترجاع ومدتها.'],['الشحن الدولي والجمارك','الرسوم تختلف حسب البلد وقيمة الشحنة ونوعها، فاسأل الجهة الجمركية المحلية أو شركة الشحن قبل الطلب، وأدخل الرسوم في حاسبة المقارنة.']];
$('ng').onclick=function(e){e.preventDefault();
 mo('<button class="x2" onclick="cm()">✕</button><h3>أدلة الشراء</h3>'+GD.map(function(g){return '<p class="ir"><b>'+g[0]+'</b></p><p class="ir">'+g[1]+'</p>'}).join('')+'<p class="note">معلومات عامة للتوعية وليست نصيحة قانونية أو مالية؛ راجع شروط كل متجر.</p>')};

/* حاسبة مقارنة الأسعار */
$('nc').onclick=function(e){e.preventDefault();
 mo('<button class="x2" onclick="cm()">✕</button><h3>حاسبة مقارنة الأسعار</h3><p class="note">اكتب سعر المنتج نفسه في كل موقع (والشحن إن وُجد) لتعرف الأرخص بعد الجمارك. الجمارك تُحسب على (السعر + الشحن). لا تُحفظ الأرقام.</p><div class="cf"><label>سعر صرف الدولار بالجنيه<input id="cx" type="number" min="0" step="0.01" inputmode="decimal"></label><label>الجمارك والضرائب %<input id="cc" type="number" min="0" step="0.1" value="0" inputmode="decimal"></label></div><div id="cr"></div><div id="cs" class="cs"></div>');
 var box=$('cr');
 Object.keys(S).forEach(function(k){var t=S[k],intl=!AR[k],r=el('div','cw');
  r.innerHTML='<b>'+t[0]+'</b><input type="number" min="0" step="0.01" placeholder="السعر" data-k="'+k+'" data-f="p" inputmode="decimal"><input type="number" min="0" step="0.01" placeholder="الشحن" data-k="'+k+'" data-f="s" inputmode="decimal"><select data-k="'+k+'" data-f="c"><option>EGP</option><option'+(intl?' selected':'')+'>USD</option></select><label><input type="checkbox" data-k="'+k+'" data-f="t"'+(intl?' checked':'')+'> جمارك</label>';
  box.appendChild(r)});
 function run(){
  var x=parseFloat($('cx').value)||0,c=parseFloat($('cc').value)||0,rows=[],bad=[];
  Object.keys(S).forEach(function(k){
   function g(f){return box.querySelector('[data-k="'+k+'"][data-f="'+f+'"]')}
   var p=parseFloat(g('p').value),sh=parseFloat(g('s').value)||0;
   if(!(p>0))return;
   var usd=g('c').value==='USD';
   if(usd&&!x){bad.push(S[k][0]);return}
   var t=(p+sh)*(usd?x:1);if(g('t').checked)t*=1+c/100;
   rows.push({n:S[k][0],t:t})});
  rows.sort(function(a,b){return a.t-b.t});
  var h='';
  rows.forEach(function(r,i){var d=i?' (+'+Math.round(r.t-rows[0].t).toLocaleString('en-US')+' ج.م · +'+((r.t/rows[0].t-1)*100).toFixed(1)+'%)':' ← الأرخص';
   h+='<div'+(i?'':' class="best"')+'><span>'+r.n+'</span><span>'+Math.round(r.t).toLocaleString('en-US')+' ج.م'+d+'</span></div>'});
  if(bad.length)h+='<p class="note">اكتب سعر صرف الدولار لحساب: '+bad.join('، ')+'</p>';
  $('cs').innerHTML=h}
 box.addEventListener('input',run);box.addEventListener('change',run);$('cx').oninput=run;$('cc').oninput=run};

/* اشترِ الآن */
$('buy').onclick=function(){
 var h='<button class="x2" onclick="cm()">✕</button><h3>اشترِ الآن من:</h3><div class="mg">';
 Object.keys(S).forEach(function(k){var t=S[k];h+='<a href="'+hm(k)+'" target="_blank" rel="noopener"><i class="av" style="background:'+t[2]+'">'+t[1]+'</i>'+t[0]+'</a>'});
 mo(h+'</div>')};

/* بحث وكلاء وشركات الشحن */
$('shipf').onsubmit=function(e){e.preventDefault();
 var q=$('sq').value.trim(),en=$('se').value,t='وكيل شحن أو شركة شحن '+(q||'دولي'),
  u=en==='b'?'https://www.bing.com/search?q=':en==='d'?'https://duckduckgo.com/?q=':'https://www.google.com/search?q=';
 window.open(u+encodeURIComponent(t),'_blank','noopener')};

/* السوق المصري */
var EG=[['Engezny','E','',''],['Mkasb','M','',''],['Taager','T','https://www.taager.com','القاهرة، مصر']];
EG.forEach(function(x){
 acc($('lE'),'<i class="av">'+x[1]+'</i>'+x[0],function(u){
  if(x[2]){u.appendChild(link('زيارة الموقع الرسمي',x[2]));u.appendChild(el('div','sl','المقر: '+x[3]))}
  else{u.appendChild(el('div','sl','لم أتمكن من التأكد من الموقع الرسمي لهذه المنصة. أرسل لي رابطها لأضعه، أو ابحث عنها:'));u.appendChild(link('بحث عن الموقع الرسمي',gs(x[0]+' مصر الموقع الرسمي')))}
  u.appendChild(el('div','sl','تواصل مع '+x[0]));
  var w=el('div','dc');[['فيسبوك','facebook'],['إنستجرام','instagram'],['واتساب','whatsapp'],['تيليجرام','telegram']].forEach(function(c){w.appendChild(link(c[0]+' (بحث)',gs(x[0]+' '+c[1])))});u.appendChild(w)})});

/* التواصل مع المتاجر */
var CT={ali:[gs('Alibaba.com contact customer service'),'https://www.alibabagroup.com/en-US/about-alibaba'],aex:[gs('AliExpress contact customer service'),gs('AliExpress about us')],amu:['https://www.amazon.com/gp/help/customer/contact-us','https://www.aboutamazon.com'],ame:['https://www.amazon.eg/gp/help/customer/display.html','https://www.aboutamazon.com'],noon:[gs('noon Egypt contact us customer care'),gs('noon about us')],jum:[gs('Jumia Egypt contact us customer service'),'https://group.jumia.com']};
Object.keys(S).forEach(function(k){var t=S[k],r=el('div','str');
 var h='<a class="sb" href="'+CT[k][0]+'" target="_blank" rel="noopener">تواصل مع '+t[0]+'</a>';
 [['فيسبوك','f','#1877F2'],['X','X','#000000'],['إنستجرام','IG','#c13584']].forEach(function(c){
  var f=SOC[k].filter(function(z){return z[0].indexOf(c[0])===0})[0];
  h+=f?'<a class="so" style="background:'+c[2]+'" href="'+f[1]+'" target="_blank" rel="noopener" aria-label="'+c[0]+'">'+c[1]+'</a>':'<span class="so off" style="background:'+c[2]+'">'+c[1]+'</span>'});
 h+='<a class="sb" href="'+CT[k][1]+'" target="_blank" rel="noopener">من نحن</a>';
 r.innerHTML=h;$('stt').appendChild(r)});

/* فيديوهات تسويقية: روابط بحث في يوتيوب، بلا أرقام مشاهدات */
[['ali','علي بابا','Alibaba.com'],['aex','علي إكسبريس','AliExpress'],['amu','أمازون أمريكا','Amazon'],['ame','أمازون مصر','Amazon Egypt']].forEach(function(v){
 var a=link('','https://www.youtube.com/results?search_query='+encodeURIComponent(v[2]+' product videos'));a.className='vc';
 a.innerHTML='<div class="vp">▶</div><b>فيديوهات منتجات '+v[1]+'</b><span>نتائج يوتيوب لفيديوهات المنتجات والمراجعات</span><span class="vo">مشاهدة على يوتيوب</span>';$('vd').appendChild(a)});
var yc=link('','https://www.youtube.com/channel/UChQr9A5-7MdpypJwxDGLKMQ');yc.className='vc';yc.innerHTML='<div class="vp">▶</div><b>قناة علي إكسبريس الرسمية</b><span>القناة الرسمية على يوتيوب</span><span class="vo">فتح القناة</span>';$('vd').appendChild(yc);


var cur=-1,PS=24;
function hue(t){var h=0;for(var k=0;k<t.length;k++)h=(h*31+t.charCodeAt(k))%360;return h}
function show(i,pn){
 cur=i;pn=pn||1;
 var all=[];if(i<0){P.forEach(function(p){all=all.concat(p[2])})}else all=P[i][2];
 var tot=all.length,pages=Math.ceil(tot/PS);
 $('ptitle').textContent='المنتجات: '+(i<0?'كل الأقسام':P[i][1]);
 $('chips').querySelectorAll('button').forEach(function(b,j){b.classList.toggle('on',j===i+1)});
 $('lP').querySelectorAll('.row').forEach(function(b,j){b.classList.toggle('cur',j===i)});
 var g=$('grid');g.innerHTML='';
 all.slice((pn-1)*PS,pn*PS).forEach(function(p){
  var a=el('a','pc'),pr=PR[p.q],br=p.b?p.q.replace(/^The /,'').split(' ')[0]:'';
  a.href='#';a.onclick=function(e){e.preventDefault();pick(p)};a.setAttribute('data-q',p.q);
 function ic(n,e){var s=(n||'').toLowerCase();if(/laptop|macbook|pavilion|victus|inspiron|ideapad|nitro|vivobook|zenbook|thinkpad|probook|latitude|xps|katana|thin/.test(s))return'💻';if(/iphone|galaxy|pixel|redmi|realme|oneplus|xiaomi|huawei|oppo|vivo|phone|mobile/.test(s))return'📱';if(/watch|band/.test(s))return'⌚';if(/shoe|sneaker|boot|sandal|slipper|heel|loafer|nike|adidas|puma|vans|converse|reebok|asics|crocs|birkenstock|timberland|hoka|skechers/.test(s))return'👟';if(/bag|backpack|handbag|crossbody|wallet|suitcase|luggage/.test(s))return'👜';if(/sunglass|glasses|ray-ban|oakley|polaroid/.test(s))return'🕶️';if(/cap|hat|beanie|glove|scarf|tie|belt/.test(s))return'🧢';if(/shirt|t-shirt|hoodie|jacket|coat|dress|jeans|pants|shorts|polo|cardigan|pajamas|uniform|suit|sweater/.test(s))return'👕';if(/perfume|fragrance|cologne|eau|makeup|lipstick|mascara|cream|serum/.test(s))return'✨';if(/camera|lens|gopro|canon|nikon|sony/.test(s))return'📷';if(/headphone|earbud|airpods|speaker|jbl|bose/.test(s))return'🎧';return e||'🛍️'}

 a.innerHTML='<div class="pe">'+ic(p.n,p.e)+'</div><b>'+p.n+'</b>'+

   (pr?'<span class="pr">'+pr[0]+'</span><span class="src">'+pr[1]+'</span>':'<span class="pr no">قارن الأسعار ←</span>')+
   (br?'<span class="st"><i class="av" style="background:hsl('+hue(br)+',55%,40%)">'+br.charAt(0).toUpperCase()+'</i>'+br+'</span>':'');
  g.appendChild(a)});
 $('cnt').textContent='عرض '+((pn-1)*PS+1)+'–'+Math.min(pn*PS,tot)+' من '+tot+' منتج';
 var pg=$('pg');pg.innerHTML='';
 function pb(t,n,on){var b=el('button',on?'on':'',t);b.onclick=function(){show(i,n);$('products').scrollIntoView()};pg.appendChild(b)}
 if(pn>1)pb('السابق',pn-1);
 for(var n=1;n<=pages;n++)pb(n,n,n===pn);
 if(pn<pages)pb('التالي',pn+1);
 var r=$('srcs');r.innerHTML='';
 SRC[i<0?'all':P[i][0]].forEach(function(l){r.appendChild(link(l[0],l[1]))})}
P.push(
 ['cars','أدوات السيارات',L('🚗','شاحن سيارة~Car Charger|جاك سيارة~Car Jack|مضخة هواء إطارات~Tire Inflator|بطارية جامبر~Car Jump Starter|مكنسة سيارة~Car Vacuum Cleaner|حساس ركن~Parking Sensor|أغطية مقاعد~Car Seat Covers|سجاد سيارة~Car Floor Mats|غطاء سيارة~Car Cover|معطر سيارة~Car Air Freshener|ممسحة زجاج~Windshield Wiper|مصابيح LED للسيارة~Car LED Headlights|مقياس ضغط الإطارات~Tire Pressure Gauge|عدة أدوات سيارة~Car Tool Kit|كابلات جامبر~Jumper Cables|جهاز فحص OBD2~OBD2 Scanner|ستارة شمس للسيارة~Car Sun Shade|طقم تنظيف سيارة~Car Cleaning Kit|شمع سيارة~Car Wax|زيت محرك~Engine Oil|Castrol Engine Oil|Michelin Tires|Bridgestone Tires|Pirelli Tires|Goodyear Tires|Bosch Wiper Blades|Karcher Pressure Washer|3M Car Care')],
 ['kids','ملابس الأطفال',L('🧒','تيشيرت أولاد~Boys T-Shirt|بنطلون أولاد~Boys Pants|جينز بنات~Girls Jeans|فستان بنات~Girls Dress|بدلة رياضية أطفال~Kids Tracksuit|بيجامة أطفال~Kids Pajamas|جاكيت أطفال~Kids Jacket|هودي أطفال~Kids Hoodie|طقم مواليد~Newborn Clothing Set|بودي رضع~Baby Bodysuit|رومبر رضع~Baby Romper|شراب أطفال~Kids Socks|ملابس داخلية أطفال~Kids Underwear|قبعة أطفال~Kids Hat|حذاء رياضي أطفال~Kids Sneakers|بدلة عيد أولاد~Boys Suit|فستان سهرة بنات~Girls Party Dress|زي مدرسي~School Uniform|ملابس سباحة أطفال~Kids Swimwear|معطف شتوي أطفال~Kids Winter Coat|Adidas Kids Tracksuit|Nike Kids T-Shirt|Puma Kids Sneakers|H&M Kids T-Shirt|Zara Kids Jacket|Carters Baby Set|Mothercare Baby Clothes')],
 ['mach','الآلات والمعدات',L('⚙️','مثقاب كهربائي~Electric Drill|مثقاب شحن~Cordless Drill|صاروخ قطع~Angle Grinder|منشار كهربائي~Electric Saw|منشار دائري~Circular Saw|مفك كهربائي~Electric Screwdriver|سنفرة~Sander|مسدس حرارة~Heat Gun|ماكينة لحام~Welding Machine|ضاغط هواء~Air Compressor|غسالة ضغط عالي~Pressure Washer|مولد كهرباء~Electric Generator|مضخة مياه~Water Pump|ماكينة خياطة~Sewing Machine|ماكينة قهوة~Coffee Machine|طابعة ثلاثية الأبعاد~3D Printer|طقم أدوات يدوية~Hand Tool Set|ميزان ليزر~Laser Level|متر ليزر~Laser Distance Meter|Bosch Cordless Drill|Makita Angle Grinder|DeWalt Drill|Black+Decker Drill|Karcher Pressure Washer|Stanley Tool Set|Brother Sewing Machine|Creality 3D Printer')],
 ['home','أدوات منزلية',L('🏠','قلاية هوائية~Air Fryer|خلاط~Blender|محضر طعام~Food Processor|عجان~Stand Mixer|محمصة~Toaster|غلاية كهربائية~Electric Kettle|ميكروويف~Microwave Oven|حلة ضغط~Pressure Cooker|طقم حلل~Cookware Set|طاسة تيفال~Non-stick Pan|مكنسة كهربائية~Vacuum Cleaner|مكواة بخار~Steam Iron|مروحة~Electric Fan|مدفأة كهربائية~Electric Heater|مكيف هواء~Air Conditioner|سخان مياه~Water Heater|غسالة~Washing Machine|ثلاجة~Refrigerator|بوتجاز~Gas Cooker|فلتر مياه~Water Filter|طقم سكاكين~Knife Set|أدوات مائدة~Dinnerware Set|منظم مطبخ~Kitchen Organizer|مكنسة روبوت~Robot Vacuum|Philips Air Fryer|Tefal Pan|Moulinex Blender|Dyson Vacuum Cleaner|Xiaomi Robot Vacuum|Braun Steam Iron')],
 ['health','أدوات وأجهزة صحية',L('🩺','جهاز قياس الضغط~Blood Pressure Monitor|جهاز قياس السكر~Blood Glucose Meter|ميزان حرارة رقمي~Digital Thermometer|ميزان حرارة بالأشعة~Infrared Thermometer|جهاز قياس الأكسجين~Pulse Oximeter|جهاز بخار~Nebulizer|ميزان وزن رقمي~Bathroom Scale|جهاز مساج~Massage Gun|وسادة تدفئة~Heating Pad|حقيبة إسعافات أولية~First Aid Kit|كمامات~Face Masks|معقم أيدي~Hand Sanitizer|دعامة معصم~Wrist Support|حزام ظهر~Back Support Belt|دعامة ركبة~Knee Support|نظارة قراءة~Reading Glasses|سماعة طبية~Stethoscope|كرسي مساج~Massage Chair|Omron Blood Pressure Monitor|Accu-Chek Glucometer|Philips Sonicare Toothbrush|Braun Thermometer|Xiaomi Body Scale|Beurer Massager')]
);
var QS={dev:['electronics','أجهزة إلكترونية'],mob:['smartphone','موبايل'],tech:['tech gadgets','إكسسوارات تقنية'],clothes:['clothes','ملابس'],shoes:['shoes','أحذية'],acc:['accessories','إكسسوارات'],watch:['watches','ساعات'],perf:['perfume','عطور'],cars:['car tools','أدوات سيارات'],kids:['kids clothes','ملابس أطفال'],mach:['machinery equipment','آلات ومعدات'],home:['household tools','أدوات منزلية'],health:['health care devices','أجهزة صحية']};
SRC.watch=SRC.acc;
SRC.cars=[['Car and Driver','https://www.caranddriver.com'],['Pricena مصر','https://eg.pricena.com'],['عالم الأسعار','https://www.pricesworld.net']];
SRC.kids=[['Pricena مصر','https://eg.pricena.com'],['Mothercare','https://www.mothercare.com'],['Good On You','https://goodonyou.eco']];
SRC.mach=[['Pricena مصر','https://eg.pricena.com'],['Bosch Professional','https://www.bosch-professional.com'],['Popular Mechanics','https://www.popularmechanics.com']];
SRC.home=[['Pricena مصر','https://eg.pricena.com'],['Wirecutter','https://www.nytimes.com/wirecutter/'],['RTINGS','https://www.rtings.com']];
SRC.health=[['Mayo Clinic','https://www.mayoclinic.org'],['منظمة الصحة العالمية','https://www.who.int/ar'],['Pricena مصر','https://eg.pricena.com']];
SRC.all=[['Pricena مصر','https://eg.pricena.com'],['عالم الأسعار','https://www.pricesworld.net'],['GSMArena','https://www.gsmarena.com'],['RTINGS','https://www.rtings.com'],['Fragrantica','https://www.fragrantica.com'],['RunRepeat','https://runrepeat.com']];
var c0=el('button','','الكل');c0.onclick=function(){show(-1)};$('chips').appendChild(c0);
P.forEach(function(p,i){
 var c=el('button','',p[1]);c.onclick=function(){show(i)};$('chips').appendChild(c);
 acc($('lP'),p[1],function(u){
  u.appendChild(el('div','sl','تصفّح القسم في:'));
  var g=el('div','lg6');
  Object.keys(S).forEach(function(k){var t=S[k],a=link('',sl(k,QS[p[0]][AR[k]?1:0]));a.innerHTML='<i class="av">'+t[1]+'</i>'+t[0];g.appendChild(a)});
  u.appendChild(g);
  var bt=el('button','go2','عرض منتجات '+p[1]+' في الصفحة');
  bt.onclick=function(){closeAll();show(i);setTimeout(function(){$('products').scrollIntoView()},120)};
  u.appendChild(bt)},function(){show(i)})});
show(-1);

var ov=$('ov'),dl=$('dl'),dr=$('dr'),B=document.body;
function closeAll(){dl.classList.remove('open');dr.classList.remove('open');ov.classList.remove('on');B.classList.remove('oL','oR')}
function open(d){closeAll();d.classList.add('open');ov.classList.add('on');B.classList.add(d===dl?'oL':'oR')}
$('tl').onclick=function(){if(isD()){B.classList.toggle('cL')}else{dl.classList.contains('open')?closeAll():open(dl)}};
$('tr').onclick=function(){if(isD()){B.classList.toggle('cR')}else{dr.classList.contains('open')?closeAll():open(dr)}};
ov.onclick=closeAll;
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();cm()}});
var sx=0,sy=0;
document.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',function(e){
 var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
 if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.6)return;
 if(dl.classList.contains('open')){if(dx<0)closeAll();return}
 if(dr.classList.contains('open')){if(dx>0)closeAll();return}
 if(dx>0&&sx<80)open(dl);else if(dx<0&&sx>innerWidth-80)open(dr)},{passive:true});

var Z=[['فلسطين','Asia/Gaza'],['مصر','Africa/Cairo'],['السعودية','Asia/Riyadh'],['إسبانيا','Europe/Madrid'],['باريس','Europe/Paris'],['الصين','Asia/Shanghai']],CK=[];
Z.forEach(function(z){
 var d=el('div','ck'),t='';
 for(var i=0;i<12;i++)t+='<line x1="50" y1="11" x2="50" y2="'+(i%3?15:19)+'" transform="rotate('+i*30+' 50 50)" stroke="#f6e27a" stroke-width="'+(i%3?1.2:2.2)+'"/>';
 d.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="url(#gb)"/><circle cx="50" cy="50" r="42" fill="#0b0b0b"/>'+t+
  '<line class="hh" x1="50" y1="50" x2="50" y2="29" stroke="#f6e27a" stroke-width="3.2" stroke-linecap="round"/>'+
  '<line class="mh" x1="50" y1="50" x2="50" y2="19" stroke="#f6e27a" stroke-width="2.2" stroke-linecap="round"/>'+
  '<line class="sh" x1="50" y1="56" x2="50" y2="15" stroke="#ff5a4d" stroke-width="1.1"/><circle cx="50" cy="50" r="3" fill="#ff5a4d"/></svg><b>'+z[0]+'</b><span></span>';
 $('clocks').appendChild(d);
 CK.push({d:d,f:new Intl.DateTimeFormat('en-GB',{timeZone:z[1],hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})})});
function tick(){var now=new Date();CK.forEach(function(c){
 var o={};c.f.formatToParts(now).forEach(function(p){o[p.type]=+p.value});
 var h=o.hour,m=o.minute,s=o.second;
 c.d.querySelector('.hh').setAttribute('transform','rotate('+((h%12+m/60)*30)+' 50 50)');
 c.d.querySelector('.mh').setAttribute('transform','rotate('+((m+s/60)*6)+' 50 50)');
 c.d.querySelector('.sh').setAttribute('transform','rotate('+(s*6)+' 50 50)');
 function f(n){return(n<10?'0':'')+n}
 c.d.querySelector('span').textContent=f(h)+':'+f(m)+':'+f(s)})}
tick();setInterval(tick,1000);
window.addEventListener('resize',layout);layout();

/* القوائم الجانبية: أقسام منسدلة */
(function(){
 ['dl','dr'].forEach(function(id){
  var d=document.getElementById(id);if(!d)return;
  var labs=Array.prototype.slice.call(d.querySelectorAll(':scope > .lab'));
  labs.forEach(function(lab,i){
   var box=document.createElement('div');box.className='sect';
   var n=lab.nextSibling;
   while(n&&!(n.nodeType===1&&n.classList.contains('lab'))){var nx=n.nextSibling;box.appendChild(n);n=nx}
   lab.parentNode.insertBefore(box,lab.nextSibling);
   lab.setAttribute('role','button');lab.setAttribute('tabindex','0');
   if(i>0)lab.classList.add('shut');
   var t=function(){lab.classList.toggle('shut')};
   lab.onclick=t;
   lab.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}};
  });
 });
})();

/* زرّان واضحان لفتح القائمتين الرئيسيتين */
(function(){
 var tops=document.querySelector('.tops');if(!tops)return;
 var bar=document.createElement('div');bar.className='mbar';
 var bl=document.createElement('button');bl.type='button';bl.id='mbl';bl.innerHTML='<span>الأقسام</span><i>▾</i>';
 var br=document.createElement('button');br.type='button';br.id='mbr';br.innerHTML='<span>التعلم</span><i>▾</i>';
 bl.onclick=function(){document.getElementById('tl').click()};
 br.onclick=function(){document.getElementById('tr').click()};
 bar.appendChild(bl);bar.appendChild(br);tops.parentNode.insertBefore(bar,tops);
 function sync(){var b=document.body;
  bl.classList.toggle('on',b.classList.contains('oL'));
  br.classList.toggle('on',b.classList.contains('oR'))}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
 sync();
})();
