# موقع MASTER - تعليمات الإعداد

## نظرة عامة
موقع MASTER هو موقع متطور لتحميل التطبيقات والبرامج مع تصميم أنيق باللونين الأسود والذهبي.

## هيكل الموقع
```
MASTER-website/
├── index.html                    # الصفحة الرئيسية
├── apps.html                     # صفحة التطبيقات
├── websites.html                 # صفحة المواقع
├── master-qr-app.html           # صفحة تطبيق MASTER QR
├── master-converter-app.html    # صفحة تطبيق MASTER CONVERTER
├── master-qr-website.html       # صفحة موقع MASTER QR
├── master-converter-website.html # صفحة موقع MASTER CONVERTER
├── master-organizer-website.html # صفحة موقع MASTER ORGANIZER
├── css/
│   └── style.css                # ملف التصميم الرئيسي
├── js/
│   └── script.js                # ملف JavaScript للتفاعلات
├── images/                      # مجلد الصور
└── apps/                        # مجلد التطبيقات
    ├── master-qr.apk           # تطبيق MASTER QR (وهمي)
    └── master-converter.apk    # تطبيق MASTER CONVERTER (وهمي)
```

## خطوات إضافة التطبيقات الحقيقية

### 1. استبدال الملفات الوهمية
- انتقل إلى مجلد `apps/`
- احذف الملفات الوهمية الموجودة:
  - `master-qr.apk`
  - `master-converter.apk`

### 2. إضافة التطبيقات الحقيقية
- انسخ ملف تطبيق MASTER QR الحقيقي إلى مجلد `apps/` باسم `master-qr.apk`
- انسخ ملف تطبيق MASTER CONVERTER الحقيقي إلى مجلد `apps/` باسم `master-converter.apk`

### 3. التأكد من الأسماء
تأكد من أن أسماء الملفات تطابق ما هو موجود في الكود:
- `apps/master-qr.apk` - لتطبيق MASTER QR
- `apps/master-converter.apk` - لتطبيق MASTER CONVERTER

### 4. اختبار التحميل
- افتح الموقع في المتصفح
- اضغط على أزرار "تحميل للأندرويد" للتأكد من عمل التحميل

## المميزات الموجودة

### التصميم
- ✅ تصميم أسود وذهبي أنيق
- ✅ مؤثرات بصرية متقدمة
- ✅ تصميم متجاوب لجميع الأجهزة
- ✅ رسوم متحركة ناعمة

### الوظائف
- ✅ صفحة رئيسية مع عرض التطبيقات والمواقع
- ✅ صفحات منفردة لكل تطبيق وموقع
- ✅ أزرار تحميل تعمل تلقائياً
- ✅ روابط للمواقع الخارجية
- ✅ تنقل سلس بين الصفحات

### التطبيقات المدعومة
1. **MASTER QR** - تطبيق قراءة وإنشاء الباركود
2. **MASTER CONVERTER** - تطبيق التحويل الشامل

### المواقع المدعومة
1. **MASTER QR** - https://master-zer.github.io/MASTER-QR/
2. **MASTER CONVERT** - https://master-zer.github.io/MASTER-CONVERTER/
3. **MASTER ORGANIZER** - https://master-zer.github.io/-Master-Organizer/

## تشغيل الموقع محلياً
1. افتح ملف `index.html` في المتصفح
2. أو استخدم خادم ويب محلي مثل Live Server

## نشر الموقع
يمكن نشر الموقع على أي خدمة استضافة ويب مثل:
- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

## ملاحظات مهمة
- تأكد من أن ملفات التطبيقات بصيغة `.apk` وتعمل بشكل صحيح
- اختبر جميع الروابط قبل النشر
- تأكد من أن المجلدات والملفات في المكان الصحيح

## الدعم الفني
إذا واجهت أي مشاكل، تأكد من:
1. صحة أسماء الملفات
2. وجود الملفات في المجلدات الصحيحة
3. عمل الروابط الخارجية
4. اختبار الموقع على متصفحات مختلفة

