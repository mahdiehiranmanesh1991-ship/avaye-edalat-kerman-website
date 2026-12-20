# موسسه حقوقی آوای عدالت کریمان

برنامهٔ فارسی و راست‌به‌چپ با Next.js App Router، TypeScript و قلم محلی وزیرمتن.

## ساختار پروژه

```
src/
├─ app/                      # App Router
│  ├─ layout.tsx             # لایه‌ی ریشه (فونت‌ها، متادیتا، هدر/فوتر)
│  ├─ page.tsx               # صفحه‌ی اصلی (ترکیب بخش‌ها)
│  ├─ globals.css            # استایل سراسری
│  ├─ not-found.tsx          # صفحه‌ی ۴۰۴
│  ├─ articles/
│  │  ├─ page.tsx            # آرشیو مقالات
│  │  └─ [slug]/page.tsx     # صفحه‌ی هر مقاله (SSG)
│  └─ lawyers/
│     └─ [slug]/page.tsx     # صفحه‌ی رزومه‌ی هر وکیل (SSG)
├─ components/
│  ├─ layout/                # Header، Footer، Topbar
│  ├─ sections/              # Hero، Services، Team، Contact و …
│  ├─ articles/              # ArticleCard
│  └─ ui/                    # ScrollEffects، BackToTop، WhatsappFloat
├─ lib/                      # لایه‌ی داده و پیکربندی
│  ├─ site.ts                # اطلاعات تماس، منو، تنظیمات سایت
│  ├─ content.ts             # خدمات، مزیت‌ها، فرآیند، نظرات، سوالات متداول
│  ├─ lawyers.ts             # داده‌ی وکلا
│  ├─ articles.ts            # داده‌ی مقالات
│  └─ asset.ts               # helper مسیر دارایی‌ها (basePath)
├─ types/                    # تایپ‌های مشترک
public/assets/               # تصاویر، لوگو، آواتارها، favicon
```

## اجرا در محیط توسعه

```bash
npm install
npm run dev      # http://localhost:3000
```

## ساخت نسخه‌ی نهایی (static export)

```bash
npm run build
npm start
```

## افزودن مقاله‌ی جدید

یک شیء جدید به ابتدای آرایه‌ی `articles` در `src/lib/articles.ts` اضافه کنید:

```ts
{
  slug: "نام-انگلیسی-یکتا",
  title: "عنوان مقاله",
  date: "۱۴۰۵/۰۴/۰۱",
  category: "حقوق خانواده",
  excerpt: "خلاصه کوتاه برای کارت.",
  body: `<p>متن…</p><h2>تیتر</h2><ul><li>مورد</li></ul>`,
}
```

صفحه‌ی مقاله به‌صورت خودکار در مسیر `/articles/نام-انگلیسی-یکتا` ساخته می‌شود.

## افزودن یا ویرایش وکیل

داده‌ی وکلا در `src/lib/lawyers.ts` است؛ هر وکیل صفحه‌ی رزومه‌ی اختصاصی در `/lawyers/{slug}` دارد.

برای هر وکیل، عکس عمودی را در public/assets بگذارید و مقدار avatar را به مسیر عمومی مانند /assets/iranmanesh.webp تغییر دهید.

## استقرار روی لیارا

با Node.js 22 و npm ci وابستگی‌ها را نصب کنید. پیش از build، متغیر NEXT_PUBLIC_SITE_URL را روی نشانی کامل دامنه با https تنظیم کنید. مقدار پیش‌فرض محلی است. برنامه با npm start روی پورت تعیین‌شده در PORT اجرا می‌شود.

برای CONSULTATION_DIR مسیر دیسک دائمی خصوصی و قابل‌نوشتن خارج از public را تعیین کنید. پیش‌فرض پوشهٔ data است. مسیر POST /api/consultations هر درخواست معتبر را در فایل مستقل ذخیره می‌کند. داشبورد قبلی همچنان از داده‌های محلی مرورگر استفاده می‌کند.

برای اعلان، CONSULTATION_WEBHOOK را روی نشانی HTTPS خصوصی دفتر تنظیم کنید. سرور شناسه، شماره تماس و روش مشاوره را به صورت JSON ارسال می‌کند. در صورت نبود تنظیم یا شکست ارسال، شناسه در گزارش سرور و فایل با پسوند .pending.json برای پیگیری دستی باقی می‌ماند. پاسخ موفق وب‌هوک پسوند را به .json تغییر می‌دهد.
