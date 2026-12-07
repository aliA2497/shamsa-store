دالة صور وأسعار أمازون (worker.js)
=====================================
وظيفتها: جلب صورة المنتج وسعره من أمازون مصر عبر Creators API الرسمية وعرضهما على بطاقات الموقع.
الدالة اختيارية: بدونها يعمل الموقع بالرسوم والأسعار المكتوبة في script.js.

1) إنشاء الدالة
   - Cloudflare Dashboard > Workers & Pages > Create > Create Worker (باسم جديد، مثل shamsa-api).
   - Edit code: الصق محتوى worker.js ثم Deploy.

2) المتغيرات والأسرار (Settings > Variables and Secrets)
   لا تكتب المفاتيح داخل أي ملف ولا ترفعها على GitHub أبدًا.
   - CREDENTIAL_ID      : معرّف الاعتماد (Secret)
   - CREDENTIAL_SECRET  : سر الاعتماد (Secret)
   - CREDENTIAL_VERSION : 3.2  (أوروبا والشرق الأوسط، مناسب لأمازون مصر)
   - PARTNER_TAG        : كود شريك أمازون (Associate Tag)
   - MARKETPLACE        : www.amazon.eg
   - ALLOWED_ORIGIN     : https://shamsa-store70.ali7000you.workers.dev
                          (رابط موقعك، حتى لا يستخدم غيرك الدالة)

3) ربطها بالموقع
   - انسخ رابط الدالة بعد النشر، وضعه في images.js:
       window.SHAMSA_API='https://shamsa-api.YOURNAME.workers.dev';
   - affiliate.js يبدأ العمل تلقائيًا عند وجود الرابط، ويخزّن النتائج في المتصفح فقط خلال الجلسة.

4) ملاحظات
   - الدالة تخزّن النتيجة 6 ساعات فقط، لأن أمازون تمنع الاحتفاظ بالأسعار طويلًا.
   - يجب أن يظهر في الموقع نص: As an Amazon Associate I earn from qualifying purchases (يضيفه affiliate.js).
   - روابط أفلييت المتاجر الأخرى: في script.js، المتغير AFF، مثال: ame:'&tag=YOURTAG-21'
