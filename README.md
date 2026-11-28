# TACT — الموقع الرسمي (أساس المرحلة 02)

نسخة أولية (scaffold) لموقع TACT: عربي RTL وإنجليزي LTR، مبني على Next.js App Router.

## التشغيل
```bash
npm install
npm run dev     # http://localhost:3000/ar
npm run build
```

## البنية
- `app/[locale]/` صفحات اللغة (ar, en) — الصفحة الرئيسية وصفحة الخدمات.
- `components/` Header, Footer, ServiceGrid, SystemDiagram.
- `lib/services.ts` نموذج الخدمات والمشاريع (مصدر واحد للبيانات).
- `i18n/` نصوص الواجهة لكل لغة.
- `app/globals.css` نظام التصميم (Tokens + مكونات) — انظر `docs/DESIGN_SYSTEM.md`.
- `docs/DECISIONS.md` سجل القرارات، و`docs/CONTENT_RULES.md` قواعد المحتوى.

## الحالة
- ✅ هيكل ثنائي اللغة، نظام تصميم، بيانات الخدمات، صفحات رئيسية وخدمات.
- ⏳ صفحات: من نحن، أعمالنا، المدونة، تواصل (نموذج + Turnstile)، سياسة الخصوصية.
- ⏳ نموذج التواصل والتحليلات وsitemap/robots/structured data.
- ⛔ لا دمج على main ولا نشر قبل اعتماد المالك.

## ملاحظات
- لا أسرار في الكود؛ المتغيرات في `.env.local` أو لوحة الاستضافة.
- الشعار والصور تُضاف لاحقًا بعد اعتماد الهوية.
