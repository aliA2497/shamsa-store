/* مظهر المنتجات: رسم يناسب شكل كل منتج (جوال، لابتوب، حذاء، ساعة، عطر...) + شعار العلامة التجارية الحقيقية.
   الشعار يُجلب من Simple Icons ثم من أيقونة موقع العلامة، وإن لم يوجد لا يظهر شعار ويبقى الرسم. */
(function(){
var DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
 [['gM','#f6f8fa','#aeb8c3'],['gD','#3d4654','#11151b'],['gS','#46c1ff','#1d5bff'],['gG','#fff3b8','#d4a017'],['gR','#ff8272','#d3392a'],['gB','#6db4ff','#1f5fd1'],['gW','#ffffff','#dde4ec'],['gK','#eab983','#b8763b'],['gGr','#7bdc96','#1f9a52'],['gP','#cdeeff','#7fc0ea'],['gDn','#6c93c4','#2c4c78']].map(function(c){return '<linearGradient id="'+c[0]+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient>'}).join('')+'</defs></svg>';
document.body.insertAdjacentHTML('afterbegin',DEFS);
var P=function(x){return '<svg class="pi" viewBox="0 0 64 64" stroke-linejoin="round" stroke-linecap="round">'+x+'</svg>'};
var U=function(i){return 'url(#'+i+')'};
var GL='<path d="M0 0" />';
var I={
phone:'<rect x="19" y="5" width="26" height="54" rx="6" fill="url(#gD)"/><rect x="22" y="9" width="20" height="44" rx="3" fill="url(#gS)"/><path d="M22 9h20L22 31z" fill="#fff" opacity=".2"/><circle cx="32" cy="12" r="1.2" fill="#0b0f14"/>',
tablet:'<rect x="8" y="12" width="48" height="40" rx="5" fill="url(#gD)"/><rect x="12" y="16" width="40" height="32" rx="2" fill="url(#gS)"/><path d="M12 16h40L12 38z" fill="#fff" opacity=".18"/>',
laptop:'<rect x="14" y="12" width="36" height="28" rx="3" fill="url(#gD)"/><rect x="17" y="15" width="30" height="21" rx="1" fill="url(#gS)"/><path d="M17 15h30L17 31z" fill="#fff" opacity=".2"/><path d="M5 43h54l-5 9H10z" fill="url(#gM)" stroke="#9aa6b2"/><rect x="26" y="45" width="12" height="2" rx="1" fill="#8b95a1"/>',
tv:'<rect x="4" y="10" width="56" height="36" rx="3" fill="url(#gD)"/><rect x="7" y="13" width="50" height="30" fill="url(#gS)"/><path d="M7 13h50L7 36z" fill="#fff" opacity=".18"/><path d="M20 54h24l-4-8H24z" fill="url(#gM)" stroke="#9aa6b2"/>',
camera:'<rect x="5" y="20" width="54" height="31" rx="6" fill="url(#gD)"/><path d="M22 20l3-7h14l3 7z" fill="url(#gM)"/><circle cx="32" cy="36" r="12" fill="url(#gM)"/><circle cx="32" cy="36" r="9" fill="#10161e"/><circle cx="32" cy="36" r="4.5" fill="url(#gS)"/><circle cx="50" cy="27" r="2.2" fill="#ff6b5e"/>',
printer:'<rect x="16" y="6" width="32" height="16" fill="url(#gW)" stroke="#9aa6b2"/><rect x="6" y="22" width="52" height="26" rx="5" fill="url(#gM)" stroke="#9aa6b2"/><rect x="14" y="38" width="36" height="20" fill="url(#gW)" stroke="#9aa6b2"/><circle cx="48" cy="30" r="2.2" fill="#2fbf71"/><path d="M19 45h26M19 50h20" stroke="#9aa6b2" stroke-width="1.5"/>',
console:'<path d="M17 22h30a11 11 0 0 1 11 13l-3 12a5.5 5.5 0 0 1-10 1l-3-6H22l-3 6a5.5 5.5 0 0 1-10-1L6 35a11 11 0 0 1 11-13z" fill="url(#gD)"/><path d="M19 28v9M14.500 32.500h9" stroke="#e6edf5" stroke-width="2.800"/><circle cx="44" cy="29" r="2.600" fill="url(#gR)"/><circle cx="49" cy="34" r="2.600" fill="url(#gGr)"/><circle cx="39" cy="34" r="2.600" fill="url(#gB)"/>',
headphones:'<path d="M12 40v-8a20 20 0 0 1 40 0v8" fill="none" stroke="url(#gD)" stroke-width="5.500"/><rect x="6" y="36" width="13" height="21" rx="6" fill="url(#gD)"/><rect x="45" y="36" width="13" height="21" rx="6" fill="url(#gD)"/><rect x="9" y="40" width="4" height="13" rx="2" fill="#fff" opacity=".3"/><rect x="48" y="40" width="4" height="13" rx="2" fill="#fff" opacity=".3"/>',
earbuds:'<ellipse cx="22" cy="20" rx="10" ry="11" fill="url(#gW)" stroke="#aab4be"/><rect x="19" y="27" width="6.500" height="27" rx="3.200" fill="url(#gW)" stroke="#aab4be"/><ellipse cx="43" cy="20" rx="10" ry="11" fill="url(#gW)" stroke="#aab4be"/><rect x="40" y="27" width="6.500" height="27" rx="3.200" fill="url(#gW)" stroke="#aab4be"/>',
speaker:'<rect x="14" y="5" width="36" height="54" rx="10" fill="url(#gD)"/><circle cx="32" cy="40" r="12" fill="#0d1218"/><circle cx="32" cy="40" r="5.500" fill="#2b3340"/><circle cx="32" cy="17" r="4.500" fill="#2b3340"/>',
powerbank:'<rect x="16" y="4" width="32" height="56" rx="7" fill="url(#gB)"/><rect x="21" y="9" width="22" height="9" rx="2" fill="#fff" opacity=".85"/><path d="M35 25l-8 14h7l-4 12" stroke="#fff" stroke-width="3.200" fill="none"/>',
router:'<rect x="5" y="36" width="54" height="17" rx="5" fill="url(#gD)"/><path d="M16 36L12 11M48 36l4-25M32 36V7" stroke="#2b3340" stroke-width="3.500"/><circle cx="16" cy="44.500" r="2" fill="#2fbf71"/><circle cx="24" cy="44.500" r="2" fill="#2fbf71"/><circle cx="32" cy="44.500" r="2" fill="#ffb020"/>',
mouse:'<rect x="18" y="5" width="28" height="54" rx="14" fill="url(#gD)"/><path d="M32 5v21" stroke="#667180" stroke-width="2"/><rect x="29.500" y="12" width="5" height="10" rx="2.500" fill="url(#gR)"/>',
keyboard:'<rect x="3" y="17" width="58" height="32" rx="5" fill="url(#gD)"/><path d="M10 25h4M17 25h4M24 25h4M31 25h4M38 25h4M45 25h4M12 33h4M19 33h4M26 33h4M33 33h4M40 33h4M17 41h30" stroke="#e6edf5" stroke-width="3.200" stroke-linecap="round"/>',
usb:'<rect x="22" y="3" width="20" height="17" fill="url(#gM)" stroke="#9aa6b2"/><rect x="26" y="8" width="4" height="4" fill="#4a5360"/><rect x="34" y="8" width="4" height="4" fill="#4a5360"/><rect x="16" y="20" width="32" height="40" rx="6" fill="url(#gB)"/><rect x="22" y="27" width="20" height="9" rx="2" fill="#fff" opacity=".75"/>',
charger:'<rect x="14" y="14" width="36" height="36" rx="7" fill="url(#gW)" stroke="#aab4be"/><rect x="23" y="4" width="4.500" height="10" fill="url(#gM)" stroke="#9aa6b2"/><rect x="36.500" y="4" width="4.500" height="10" fill="url(#gM)" stroke="#9aa6b2"/><rect x="28" y="50" width="8" height="11" rx="3" fill="url(#gD)"/>',
bulb:'<path d="M32 4a18 18 0 0 0-10 33v7h20v-7A18 18 0 0 0 32 4z" fill="url(#gG)" stroke="#c9a017"/><rect x="23" y="44" width="18" height="6" rx="3" fill="url(#gM)" stroke="#9aa6b2"/><rect x="25" y="51" width="14" height="6" rx="3" fill="url(#gD)"/>',
smartwatch:'<rect x="22" y="2" width="20" height="16" rx="4" fill="url(#gD)"/><rect x="22" y="46" width="20" height="16" rx="4" fill="url(#gD)"/><rect x="15" y="13" width="34" height="38" rx="11" fill="url(#gM)" stroke="#9aa6b2"/><rect x="18" y="16" width="28" height="32" rx="8" fill="url(#gD)"/><rect x="20" y="18" width="24" height="28" rx="6" fill="url(#gS)"/><path d="M32 25v8l6 3" stroke="#fff" stroke-width="2.200" fill="none"/>',
watch:'<rect x="24" y="1" width="16" height="15" rx="3" fill="url(#gD)"/><rect x="24" y="48" width="16" height="15" rx="3" fill="url(#gD)"/><circle cx="32" cy="32" r="18" fill="url(#gG)" stroke="#c9a017"/><circle cx="32" cy="32" r="14" fill="#f7f9fb"/><path d="M32 23v9l6 4" stroke="#222" stroke-width="2.600" fill="none"/><circle cx="32" cy="32" r="2" fill="#222"/><path d="M32 19v3M32 42v3M19 32h3M42 32h3" stroke="#555" stroke-width="1.500"/>',
sneaker:'<path d="M3 38c0-5 3-8 7-9l9-2 6 5h13c9 0 15 3 19 9v7H3z" fill="url(#gW)" stroke="#9aa6b2"/><path d="M3 45h58v7H3z" fill="url(#gR)"/><path d="M19 27l-2 7M25 31l-2 7M31 33l-2 6" stroke="#9aa6b2" stroke-width="2"/><path d="M10 34c7 0 11 4 18 4" stroke="#d3392a" stroke-width="3.200" fill="none"/>',
boot:'<path d="M15 4h22v26l14 8c4 2 9 5 9 10v8H8V4z" fill="url(#gK)" stroke="#8a5a2c"/><path d="M8 52h52v6H8z" fill="url(#gD)"/><path d="M15 13h22M15 19h22M15 25h22" stroke="#8a5a2c" stroke-width="1.600"/>',
sandal:'<path d="M5 47h54l-2 9H7z" fill="url(#gK)"/><path d="M12 47c0-15 11-23 23-23 11 0 17 9 21 23" fill="none" stroke="url(#gR)" stroke-width="6.500"/><path d="M26 27v20M39 27v20" stroke="url(#gR)" stroke-width="5.500"/>',
heel:'<path d="M6 6h14c0 14 8 22 22 26l16 5v7H46l-4 15h-7l2-15C16 41 6 29 6 6z" fill="url(#gR)"/><path d="M8 8h11c1 6 4 12 8 17" stroke="#fff" opacity=".4" stroke-width="2.200" fill="none"/>',
shirt:'<path d="M22 6L5 15l8 14 7-4v33h24V25l7 4 8-14-17-9c-2 4-6 6-10 6s-8-2-10-6z" fill="url(#gB)"/><path d="M26 6c2 4 6 6 6 6s4-2 6-6" stroke="#fff" opacity=".7" stroke-width="2" fill="none"/>',
hoodie:'<path d="M20 8c2 6 6 8 12 8s10-2 12-8l15 9-7 14-7-3v27H19V28l-7 3-7-14z" fill="url(#gM)" stroke="#9aa6b2"/><path d="M24 17c2 10 14 10 16 0" fill="none" stroke="#7d8896" stroke-width="2"/><path d="M28 28v10M36 28v10" stroke="#7d8896" stroke-width="2"/><rect x="24" y="42" width="16" height="9" rx="2" fill="#fff" opacity=".4"/>',
jacket:'<path d="M22 4L5 14l8 17 7-3v33h38V28l7 3 8-17-17-10-5 7H27z" fill="url(#gD)"/><path d="M32 11v50" stroke="#c9d1da" stroke-width="2.200"/><path d="M20 40h8M36 40h8" stroke="#667180" stroke-width="2"/>',
dress:'<path d="M23 3h18l-2 17 15 41H9l15-41z" fill="url(#gR)"/><path d="M23 3h18l-1 9H24z" fill="#fff" opacity=".25"/><path d="M26 22h12" stroke="#fff" stroke-width="2" opacity=".6"/>',
jeans:'<path d="M16 3h32l6 58H38l-6-33-6 33H10z" fill="url(#gDn)"/><path d="M16 12h32" stroke="#e9c36a" stroke-width="2.200"/><path d="M32 12v17" stroke="#1e3a5e" stroke-width="1.600"/><circle cx="32" cy="16" r="1.800" fill="#e9c36a"/>',
bag:'<path d="M19 24v-6a13 13 0 0 1 26 0v6" fill="none" stroke="#8a5a2c" stroke-width="4"/><rect x="6" y="22" width="52" height="38" rx="7" fill="url(#gK)"/><rect x="26" y="33" width="12" height="9" rx="2" fill="url(#gG)" stroke="#c9a017"/>',
wallet:'<rect x="4" y="13" width="56" height="40" rx="7" fill="url(#gK)"/><path d="M40 27h20v14H40a7 7 0 0 1 0-14z" fill="#7a4a22"/><circle cx="46" cy="34" r="2.400" fill="url(#gG)"/>',
glasses:'<rect x="3" y="23" width="26" height="20" rx="9" fill="url(#gD)"/><rect x="35" y="23" width="26" height="20" rx="9" fill="url(#gD)"/><path d="M29 30h6" stroke="#2b3340" stroke-width="3.500"/><path d="M8 28l9-3M40 28l9-3" stroke="#fff" opacity=".35" stroke-width="2.200"/>',
ring:'<circle cx="32" cy="41" r="15" fill="none" stroke="url(#gG)" stroke-width="7.500"/><path d="M23 21l9-15 9 15-9 9z" fill="url(#gP)" stroke="#6fb7e6" stroke-width="1.600"/>',
perfume:'<rect x="17" y="26" width="30" height="34" rx="7" fill="url(#gP)" stroke="#6fb7e6"/><rect x="25" y="13" width="14" height="13" fill="url(#gG)" stroke="#c9a017"/><rect x="22" y="4" width="20" height="10" rx="3" fill="url(#gD)"/><rect x="22" y="34" width="20" height="13" rx="2" fill="#fff" opacity=".75"/><path d="M21 31v25" stroke="#fff" opacity=".6" stroke-width="3"/>',
wrench:'<path d="M44 5a14 14 0 0 0-13 18L7 47l10 10 24-24a14 14 0 0 0 18-13l-10 10-8-3-3-9z" fill="url(#gM)" stroke="#8b95a1"/>',
car:'<path d="M5 40l8-16c1-3 4-4 7-4h24c3 0 6 1 7 4l8 16v13H5z" fill="url(#gR)"/><path d="M17 25h30l5 11H12z" fill="url(#gS)" opacity=".9"/><circle cx="18" cy="53" r="8" fill="url(#gD)"/><circle cx="46" cy="53" r="8" fill="url(#gD)"/><circle cx="18" cy="53" r="3.500" fill="url(#gM)"/><circle cx="46" cy="53" r="3.500" fill="url(#gM)"/>',
drill:'<path d="M5 10h38a7 7 0 0 1 7 7v10H5z" fill="url(#gG)" stroke="#c9a017"/><path d="M17 27l-5 31h16l5-31z" fill="url(#gD)"/><rect x="50" y="15" width="12" height="7" fill="url(#gM)" stroke="#9aa6b2"/>',
pot:'<path d="M9 24h46v22a10 10 0 0 1-10 10H19A10 10 0 0 1 9 46z" fill="url(#gM)" stroke="#9aa6b2"/><rect x="2" y="28" width="9" height="6" rx="3" fill="url(#gD)"/><rect x="53" y="28" width="9" height="6" rx="3" fill="url(#gD)"/><path d="M11 24c0-8 42-8 42 0z" fill="url(#gD)"/><circle cx="32" cy="14" r="3.500" fill="url(#gD)"/>',
vacuum:'<circle cx="21" cy="46" r="13" fill="url(#gB)"/><circle cx="21" cy="46" r="5.500" fill="url(#gD)"/><path d="M34 46h22M38 44L52 7h8" stroke="#2b3340" stroke-width="4.500" fill="none"/>',
fan:'<path d="M32 22c-3-13 11-14 12-5-2 3-7 5-12 5zM38 28c13-3 14 11 5 12-3-2-5-7-5-12zM32 34c3 13-11 14-12 5 2-3 7-5 12-5zM26 28c-13 3-14-11-5-12 3 2 5 7 5 12z" fill="url(#gB)" stroke="#1f5fd1"/><circle cx="32" cy="28" r="5" fill="url(#gD)"/><path d="M32 33v25M22 58h20" stroke="#8b95a1" stroke-width="4.500"/>',
thermo:'<path d="M25 5h14v33a12 12 0 1 1-14 0z" fill="#fff" stroke="#aab4be" stroke-width="2"/><circle cx="32" cy="47" r="8.500" fill="url(#gR)"/><rect x="30" y="16" width="4" height="30" rx="2" fill="url(#gR)"/>',
bp:'<rect x="5" y="11" width="36" height="34" rx="6" fill="url(#gW)" stroke="#aab4be"/><rect x="10" y="16" width="26" height="13" rx="2" fill="#1f2a37"/><path d="M13 23h6l2-4 4 8 2-4h6" stroke="#6fd38b" stroke-width="1.600" fill="none"/><path d="M41 28h8a8 8 0 0 1 8 8v15H33" fill="none" stroke="url(#gB)" stroke-width="7"/><circle cx="23" cy="37" r="3.500" fill="url(#gR)"/>',
scale:'<rect x="6" y="9" width="52" height="46" rx="10" fill="url(#gW)" stroke="#aab4be"/><rect x="19" y="17" width="26" height="13" rx="3" fill="#1f2a37"/><path d="M23 24h18" stroke="#6fd38b" stroke-width="2.200"/><circle cx="32" cy="44" r="4.500" fill="#cfd6de"/>',
firstaid:'<rect x="5" y="20" width="54" height="38" rx="7" fill="url(#gR)"/><path d="M23 20v-8h18v8" fill="none" stroke="#8a2a20" stroke-width="3.500"/><rect x="28" y="28" width="8" height="22" fill="#fff"/><rect x="21" y="35" width="22" height="8" fill="#fff"/>'
};
/* ترتيب التصنيف مهم: الأدق أولًا */
var T=[
['car',/(^| )car |tire|tyre|wiper|jumper|obd|sun shade|seat cover|floor mat|engine oil|michelin|bridgestone|pirelli|goodyear|castrol|سيارة|إطارات|زيت محرك/],
['drill',/drill|grinder|saw|screwdriver|sander|heat gun|welding|compressor|pressure washer|generator|water pump|laser level|laser distance|مثقاب|صاروخ|منشار|مفك|سنفرة|لحام|ضاغط|مولد|مضخة|ميزان ليزر|متر ليزر/],
['wrench',/tool set|tool kit|wrench|3d printer|sewing machine|photocopier|coffee machine|عدة|ماكينة|طابعة ثلاثية/],
['pot',/(^| )(pot|pan)( |$)|cookware|air fryer|blender|food processor|mixer|toaster|pressure cooker|microwave|dinnerware|knife set|kitchen|kettle|moulinex|tefal|حلة|طاسة|قلاية|خلاط|محضر|عجان|محمصة|ميكروويف|مطبخ|سكاكين|مائدة|غلاية/],
['vacuum',/vacuum|steam iron|dyson|مكنسة|مكواة/],
['fan',/(^| )fan |electric fan|heater|air conditioner|water heater|washing machine|refrigerator|gas cooker|water filter|مروحة|مدفأة|مكيف|سخان|غسالة|ثلاجة|بوتجاز|فلتر/],
['thermo',/thermometer|oximeter|nebulizer|ميزان حرارة|أكسجين|بخار/],
['bp',/blood pressure|glucose|glucometer|omron|accu-chek|stethoscope|جهاز قياس|سماعة طبية/],
['scale',/body scale|bathroom scale|massage|heating pad|physiotherapy|support|beurer|sonicare|ميزان وزن|مساج|وسادة|دعامة|حزام ظهر/],
['firstaid',/first aid|face mask|sanitizer|إسعافات|كمامات|معقم/],
['smartwatch',/apple watch|galaxy watch|watch fit|smart band|amazfit|garmin|watch s4|watch gt|smart watch|kids smart|watch band|smartwatch strap/],
['watch',/watch|casio|seiko|citizen|orient|fossil|tissot|swatch|wellington|mvmt|timex|invicta|michael kors|guess/],
['tablet',/ipad|galaxy tab|lenovo tab|xiaomi pad/],
['phone',/iphone|galaxy [saz]\d|galaxy z|redmi|poco|oppo|realme|honor|infinix|tecno|vivo|pixel|motorola|moto g|oneplus|nothing phone|xiaomi 1|case|phone holder/],
['laptop',/laptop|macbook|pavilion|victus|hp 250|aspire|nitro|ideapad|loq|thinkpad|vivobook|tuf gaming|rog strix|inspiron|vostro|xps|latitude|msi|katana/],
['tv',/ tv|tv |bravia|monitor/],
['camera',/canon eos|nikon|alpha|gopro|dash cam|security camera/],
['printer',/printer|laserjet|pixma|ecotank/],
['console',/playstation|xbox|nintendo/],
['earbuds',/airpods|galaxy buds|soundcore|k20i/],
['headphones',/wh-|headphone|tune 520|ch520/],
['speaker',/flip|go 4|speaker/],
['powerbank',/power bank|powercore/],
['router',/router|archer|deco mesh|tenda/],
['mouse',/mouse|mx master|g102|deathadder/],
['keyboard',/keyboard|k380|redragon/],
['usb',/usb flash|datatraveler|ssd|passport|backup plus|portable/],
['charger',/charger/],
['bulb',/led strip|ring light|smart plug/],
['bulb',/لمبة/],
['heel',/heel|كعب/],
['sandal',/sandal|slipper|crocs|birkenstock|صندل|شبشب/],
['boot',/boot|timberland|martens|safety|بوت|سلامة/],
['sneaker',/nike|adidas|puma|new balance|skechers|converse|vans|reebok|asics|hoka|on cloud|sneaker|shoes|حذاء/],
['glasses',/ray-ban|oakley|polaroid|sunglass/],
['ring',/ring|necklace|bracelet|pandora|swarovski|earring|chain|خاتم|سلسلة|حلق/],
['wallet',/wallet|محفظة/],
['bag',/bag|backpack|suitcase|حقيبة/],
['hoodie',/hoodie|tech fleece|هودي/],
['jacket',/jacket|coat|north face|cardigan|جاكيت|معطف|كارديجان/],
['dress',/dress|abaya|jumpsuit|skirt|فستان|عباءة|تنورة|جامبسوت/],
['jeans',/jeans|pants|shorts|cargo|chino|tracksuit|بنطلون|جينز|شورت|رياضية/],
['shirt',/shirt|polo|blouse|tee|hijab|scarf|pajama|bodysuit|galabeya|uniform|suit|قميص|تيشيرت|بلوزة|حجاب|وشاح|بيجامة|جلابية|زي|بدلة/],
['perfume',/perfume|dior|chanel|ysl|armani|versace|rabanne|gaultier|herrera|lancome|klein|boss|ford|creed|montblanc|azzaro|burberry|gucci|lattafa|haramain|rasasi|arabian oud|ajmal|swiss arabian|lapidus|oud|musk|dehn|rose water|bakhoor|incense|عطر|عود|مسك|بخور|ماء ورد|دهن/]
];
/* العلامات: [اسم الشعار في Simple Icons, نطاق موقع العلامة] */
var M={'hp':['hp','hp.com'],'acer':['acer','acer.com'],'lenovo':['lenovo','lenovo.com'],'asus':['asus','asus.com'],'dell':['dell','dell.com'],'msi':['msi','msi.com'],'macbook':['apple','apple.com'],'ipad':['apple','apple.com'],'iphone':['apple','apple.com'],'apple':['apple','apple.com'],'samsung':['samsung','samsung.com'],'lg':['lg','lg.com'],'sony':['sony','sony.com'],'tcl':['tcl','tcl.com'],'hisense':['hisense','hisense.com'],'xiaomi':['xiaomi','mi.com'],'redmi':['xiaomi','mi.com'],'poco':['poco','po.co'],'mi home':['xiaomi','mi.com'],'canon':['canon','canon.com'],'nikon':['nikon','nikon.com'],'gopro':['gopro','gopro.com'],'epson':['epson','epson.com'],'brother':['brother','brother.com'],'playstation':['playstation','playstation.com'],'xbox':['xbox','xbox.com'],'nintendo':['nintendo','nintendo.com'],'oppo':['oppo','oppo.com'],'realme':['realme','realme.com'],'honor':['honor','honor.com'],'infinix':['infinix','infinixmobility.com'],'tecno':['tecno','tecno-mobile.com'],'vivo':['vivo','vivo.com'],'google':['google','google.com'],'motorola':['motorola','motorola.com'],'oneplus':['oneplus','oneplus.com'],'nothing':['nothing','nothing.tech'],'anker':['anker','anker.com'],'baseus':['','baseus.com'],'tp-link':['tplink','tp-link.com'],'huawei':['huawei','huawei.com'],'jbl':['jbl','jbl.com'],'logitech':['logitech','logitech.com'],'razer':['razer','razer.com'],'sandisk':['sandisk','sandisk.com'],'kingston':['kingston','kingston.com'],'seagate':['seagate','seagate.com'],'wd ':['westerndigital','westerndigital.com'],'adidas':['adidas','adidas.com'],'nike':['nike','nike.com'],'puma':['puma','puma.com'],'h&m':['handm','hm.com'],'zara':['zara','zara.com'],'levis':['levis','levi.com'],'tommy hilfiger':['tommyhilfiger','tommy.com'],'lacoste':['lacoste','lacoste.com'],'under armour':['underarmour','underarmour.com'],'north face':['thenorthface','thenorthface.com'],'new balance':['newbalance','newbalance.com'],'skechers':['skechers','skechers.com'],'converse':['converse','converse.com'],'vans':['vans','vans.com'],'reebok':['reebok','reebok.com'],'asics':['asics','asics.com'],'crocs':['crocs','crocs.com'],'birkenstock':['birkenstock','birkenstock.com'],'timberland':['timberland','timberland.com'],'dr martens':['drmartens','drmartens.com'],'hoka':['hoka','hoka.com'],'on cloud':['on','on-running.com'],'ray-ban':['rayban','ray-ban.com'],'oakley':['oakley','oakley.com'],'polaroid':['polaroid','polaroid.com'],'pandora':['pandora','pandora.net'],'swarovski':['swarovski','swarovski.com'],'casio':['casio','casio.com'],'seiko':['seiko','seikowatches.com'],'citizen':['citizen','citizenwatch.com'],'orient':['','orient-watch.com'],'fossil':['fossil','fossil.com'],'tissot':['tissot','tissotwatches.com'],'swatch':['swatch','swatch.com'],'daniel wellington':['danielwellington','danielwellington.com'],'mvmt':['','mvmt.com'],'timex':['timex','timex.com'],'invicta':['','invictawatch.com'],'michael kors':['michaelkors','michaelkors.com'],'guess':['guess','guess.com'],'emporio armani':['armani','armani.com'],'garmin':['garmin','garmin.com'],'amazfit':['amazfit','amazfit.com'],'dior':['dior','dior.com'],'bleu de chanel':['chanel','chanel.com'],'chanel':['chanel','chanel.com'],'ysl':['yvessaintlaurent','yslbeauty.com'],'armani':['armani','armani.com'],'versace':['versace','versace.com'],'paco rabanne':['pacorabanne','rabanne.com'],'jean paul gaultier':['jeanpaulgaultier','jeanpaulgaultier.com'],'carolina herrera':['carolinaherrera','carolinaherrera.com'],'lancome':['lancome','lancome.com'],'calvin klein':['calvinklein','calvinklein.com'],'hugo boss':['hugoboss','hugoboss.com'],'tom ford':['tomford','tomford.com'],'montblanc':['montblanc','montblanc.com'],'burberry':['burberry','burberry.com'],'gucci':['gucci','gucci.com'],'bosch':['bosch','bosch.com'],'makita':['makita','makita.com'],'dewalt':['dewalt','dewalt.com'],'black+decker':['','blackanddecker.com'],'karcher':['karcher','kaercher.com'],'philips':['philips','philips.com'],'omron':['','omron.com'],'tefal':['','tefal.com'],'moulinex':['','moulinex.com'],'braun':['braun','braun.com'],'dyson':['dyson','dyson.com'],'castrol':['castrol','castrol.com'],'michelin':['michelin','michelin.com'],'bridgestone':['bridgestone','bridgestone.com'],'pirelli':['pirelli','pirelli.com'],'goodyear':['goodyear','goodyear.com'],'3m':['3m','3m.com'],'stanley':['stanley','stanleytools.com'],'carters':['','carters.com'],'mothercare':['','mothercare.com'],'creality':['','creality.com'],'accu-chek':['','accu-chek.com'],'beurer':['','beurer.com']};
var K=Object.keys(M).sort(function(a,b){return b.length-a.length});
var st=document.createElement('style');
st.textContent='.pe{position:relative;height:76px!important;background:#fffdf6!important}.pe svg.pi{height:60px;width:auto;filter:drop-shadow(0 3px 3px rgba(0,0,0,.28))}.pe .bl{position:absolute;top:4px;left:4px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #cfe8ec;display:flex;align-items:center;justify-content:center;overflow:hidden}.pe .bl img{width:18px;height:18px;object-fit:contain}.pe.ph{height:116px!important;background:#fff!important}.pe img.ph{max-height:104px;max-width:92%;object-fit:contain}';
document.head.appendChild(st);
function decorate(){
 document.querySelectorAll('#grid .pc').forEach(function(c){
  if(c.getAttribute('data-lg'))return;
  c.setAttribute('data-lg','1');
  var pe=c.querySelector('.pe'),b=c.querySelector('b');
  if(!pe||!b)return;
  var name=b.textContent,n=name.toLowerCase().replace(/^the /,'')+' ';
  for(var i=0;i<T.length;i++){if(T[i][1].test(n)){pe.innerHTML=P(I[T[i][0]]);break}}
  var ph=(window.PRODUCT_IMAGES||{})[name];
  if(ph){var pi=new Image();pi.className='ph';pi.alt=name;
   pi.onload=function(){Array.prototype.slice.call(pe.childNodes).forEach(function(x){if(!(x.classList&&x.classList.contains('bl')))pe.removeChild(x)});pe.classList.add('ph');pe.insertBefore(pi,pe.firstChild)};
   pi.src=ph}
  if(!c.querySelector('.st'))return;
  var hit=null;
  for(var k=0;k<K.length;k++){if(n.indexOf(K[k])===0){hit=M[K[k]];break}}
  if(!hit)return;
  var img=new Image(),step=hit[0]?0:1;
  img.alt=name;
  function next(){
   if(step===0){step=1;img.src='https://cdn.simpleicons.org/'+hit[0]}
   else if(step===1&&hit[1]){step=2;img.src='https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&url=https://'+hit[1]+'&size=128'}
  }
  img.onerror=next;
  img.onload=function(){var s=document.createElement('span');s.className='bl';s.appendChild(img);pe.appendChild(s)};
  next();
 });
}
if(typeof window.show==='function'){var _s=window.show;window.show=function(){var r=_s.apply(this,arguments);decorate();return r}}
decorate();
})();
