# NUGS — راهنمای بازیابی زمینه و کدهای منبع

## اصل بازیابی
برای بازیابی یک مرحله، فقط به عنوان یا توضیح متنی تکیه نکن. فایل‌های کامل index.html، CSS و JS، manifest، blob SHA و commit متناظر باید با هم استفاده شوند.

## نقاط بازیابی این کار
- پیش از اعمال Zone/Monochrome:
  NUGS-ANIM-ZONE-TRACKING-BASE-001
  در آرشیو: 03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIM-ZONE-TRACKING-BASE-20261223-STEPSTOP010/
- پس از اعمال Zone/Monochrome:
  03-PROJECT-ARCHIVES/NUGS/2026/NUGS-ANIM-ZONE-TRACKING-POST-20261223-539368df/
  Merge commit: 539368df072ae62f3cd47131a614f090a42e736d
  PR: https://github.com/mobinabinshun-beep/NUGS/pull/15

## فایل‌های منبع فعال
- index.html
- src/runtime/nu-scene-experience.css
- src/runtime/nu-scene-experience.js

## عملیات بازیابی
1. snapshot مقصد را در مخزن آرشیو باز کن.
2. سه فایل منبع را از snapshot بخوان.
3. برای هر فایل فعال در NUGS، blob SHA فعلی را fetch کن.
4. هر سه فایل را در یک branch بازیابی کن؛ فایل HTML باید cache-buster متناسب با CSS و JS همان snapshot را داشته باشد.
5. source read-back انجام بده و محتوا/blobها را با snapshot تطبیق بده.
6. PR بساز و پس از بررسی merge کن.
7. منتظر GitHub Pages deployment بمان.
8. نمایش مرورگر را جداگانه بررسی کن؛ موفقیت CI به معنی تأیید بصری نیست.

## اطلاعات حیاتی مرحلهٔ فعلی
- دو مربع: .nu-ring-square-a و .nu-ring-square-b
- کادر مختصات: کل viewport از #nu-entry-gate
- zone classifier مشترک: NUSceneExperience.classifyViewportPoint(x,y)
- zone event: nu:entry-object-zone
- رنگ اشیا: #e5e5e5 تک‌رنگ و بدون سایه/لبه
- zone radii: dead .12 / soft .34 / frame .48 / prewarm .62
- حرکت قبلی حفظ شده و نباید آن را Step-Stop واقعی نامید.
