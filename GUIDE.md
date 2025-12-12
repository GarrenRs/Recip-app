# AI Ingredients - دليل التطبيق

## نظرة عامة | Overview

AI Ingredients هو تطبيق Expo React Native يحول صور المكونات المتوفرة لديك إلى وصفات طعام شهية ومحلية. يدعم التطبيق اللغة العربية بشكل كامل مع تصميم RTL، ويعمل بدون اتصال بالإنترنت افتراضياً.

AI Ingredients is an Expo React Native app that transforms photos of your available ingredients into delicious, localized recipes. The app fully supports Arabic with RTL layout and works offline by default.

## المميزات الرئيسية | Key Features

### 1. مسح المكونات | Ingredient Scanning
- التقاط صور للمكونات باستخدام الكاميرا
- اختيار الصور من المعرض
- تحليل محلي للصور (بدون خدمات مدفوعة)

### 2. تحرير المكونات | Ingredient Editing
- تعديل قائمة المكونات المكتشفة
- إضافة مكونات يدوياً
- تحديد الكميات لكل مكون

### 3. توليد الوصفات | Recipe Generation
- وصفات مخصصة لبلدك
- تصفية حسب الميزانية
- دعم التفضيلات الغذائية (حلال، نباتي، إلخ)

### 4. تفاصيل الوصفة | Recipe Details
- خطوات تحضير واضحة بالعربية
- تعديل عدد الحصص مع إعادة حساب الكميات
- اقتراحات البدائل للمكونات المفقودة

### 5. قائمة التسوق | Shopping List
- إضافة المكونات المفقودة تلقائياً
- تتبع التكلفة التقديرية
- تحديد العناصر المشتراة

### 6. سجل الوصفات | Recipe History
- حفظ الوصفات المفضلة
- الوصول السريع للوصفات السابقة

---

## التشغيل | Running the App

### متطلبات التشغيل | Requirements
- Node.js 18+
- npm or yarn
- Expo Go app on your mobile device

### خطوات التشغيل | Setup Steps

```bash
# تثبيت الاعتمادات | Install dependencies
npm install

# تشغيل خادم التطوير | Start development server
npm run dev
```

### الاختبار على الهاتف | Testing on Device

1. حمّل تطبيق Expo Go من متجر التطبيقات
2. امسح رمز QR من شريط URL في Replit
3. سيفتح التطبيق في Expo Go

---

## تفعيل Gemini AI (اختياري) | Enabling Gemini AI (Optional)

بشكل افتراضي، يعمل التطبيق بدون أي خدمات مدفوعة باستخدام قاعدة بيانات وصفات محلية.

By default, the app works without any paid services using a local recipe database.

### لتفعيل Gemini AI:

1. احصل على مفتاح API من [Google AI Studio](https://makersuite.google.com/app/apikey)

2. أضف المتغيرات البيئية التالية:
```
GEMINI_API_KEY=your_api_key_here
GEMINI_ENABLED=true
```

3. في التطبيق، اذهب إلى الإعدادات وفعّل خيار "Gemini AI"

### ملاحظات مهمة:
- سيتم إرسال الصور إلى خوادم Google للتحليل
- تأكد من موافقتك على سياسة خصوصية Gemini
- الاستخدام قد يخضع لرسوم من Google

---

## البنية التقنية | Technical Architecture

### الهيكل الرئيسي | Main Structure

```
client/
├── components/        # مكونات قابلة لإعادة الاستخدام
├── constants/         # الثوابت والألوان والخطوط
├── context/          # سياق التطبيق وإدارة الحالة
├── hooks/            # Hooks مخصصة
├── lib/              # مكتبات ووظائف مساعدة
│   ├── analyzer.ts   # تحليل الصور محلياً
│   ├── gemini.ts     # محول Gemini AI
│   ├── i18n.ts       # الترجمة والتوطين
│   ├── recipes.ts    # قاعدة بيانات الوصفات
│   └── types.ts      # أنواع TypeScript
├── navigation/       # هيكل التنقل
└── screens/          # شاشات التطبيق
```

### إدارة الحالة | State Management

يستخدم التطبيق Context API مع useReducer لإدارة:
- إعدادات المستخدم
- قائمة المكونات
- الوصفات الحالية
- قائمة التسوق
- الوصفات المحفوظة

### التخزين المحلي | Local Storage

يستخدم AsyncStorage لتخزين:
- إعدادات المستخدم
- قائمة التسوق
- الوصفات المحفوظة

---

## التخصيص | Customization

### إضافة وصفات جديدة | Adding New Recipes

عدّل ملف `client/lib/recipes.ts` وأضف وصفات جديدة إلى `localRecipeDatabase`:

```typescript
{
  id: "unique-id",
  titleEn: "Recipe Name",
  titleAr: "اسم الوصفة",
  cuisineTag: "North African",
  countryCode: "DZ",
  // ... باقي التفاصيل
}
```

### إضافة لغات جديدة | Adding Languages

عدّل ملف `client/lib/i18n.ts` وأضف ترجمات جديدة.

---

## الخصوصية | Privacy

- **المعالجة المحلية**: تُعالج الصور محلياً على جهازك افتراضياً
- **لا تتبع**: لا نجمع أي بيانات شخصية
- **التخزين المحلي**: جميع البيانات مخزنة على جهازك فقط
- **Gemini اختياري**: إرسال البيانات لـ Google يتطلب موافقة صريحة

---

## استكشاف الأخطاء | Troubleshooting

### الكاميرا لا تعمل
- تأكد من منح إذن الكاميرا
- على الويب، استخدم خيار اختيار الصور من المعرض

### لا تظهر وصفات
- تأكد من إضافة مكونات كافية
- جرب إضافة مكونات شائعة مثل الطماطم والبصل

### مشاكل الترجمة
- أعد تشغيل التطبيق بعد تغيير اللغة

---

## الرخصة | License

MIT License

---

## المساهمة | Contributing

نرحب بالمساهمات! يرجى فتح issue أو pull request على GitHub.

---

تم بناء هذا التطبيق بـ ❤️ باستخدام Expo و React Native
