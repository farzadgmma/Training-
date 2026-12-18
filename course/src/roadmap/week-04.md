# هفتهٔ ۴ — سیستم‌عامل، Linux و اصول امنیت

**هدف:** فهم فرایندها، کاربران، مجوزها و سرویس‌ها؛ شناخت پایه‌ای محرمانگی، یکپارچگی، دسترس‌پذیری، احراز هویت و رمزنگاری.

**پیش‌نیاز:** هفتهٔ سوم و توانایی استفاده از ترمینال.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | Kernel، Shell، User Space، File System، مسیر مطلق/نسبی، pipe و redirection | راه‌اندازی WSL2 یا ماشین مجازی آموزشی؛ پیمایش پوشه‌ها و خواندن فایل‌های متنی |
| ۲ | user، group، ownership، permission، rwx، umask، اصل least privilege | ایجاد کاربر آزمایشی و بررسی مجوز فایل‌های تمرینی؛ ثبت تغییرات |
| ۳ | process، PID، parent/child، signal، service، daemon، scheduler و resource usage | مشاهدهٔ پردازه‌ها و سرویس‌های سیستم آزمایشگاهی؛ بررسی logهای غیرحساس |
| ۴ | package manager، update، shell script، environment variable، SSH و مدیریت کلید در سطح مفهومی | نوشتن اسکریپت محلی برای تهیهٔ گزارش وضعیت سیستم؛ بررسی به‌روزرسانی‌ها |
| ۵ | CIA Triad، threat، vulnerability، risk، attack surface، threat modeling، authentication و authorization | تحلیل تهدید یک برنامهٔ ساختگی؛ تعیین دارایی، مرز اعتماد، ریسک و کنترل |
| ۶ | encoding، hashing، encryption، symmetric/asymmetric cryptography، digital signature، certificate، TLS و password hashing | مقایسهٔ hash و encryption با دادهٔ آزمایشی؛ رسم زنجیرهٔ اعتماد گواهی |
| ۷ | مرور امنیت، hardening و گزارش | سخت‌سازی پایهٔ ماشین آزمایشگاهی و تهیهٔ چک‌لیست قبل/بعد |

## مفاهیم امنیتی ضروری

**CIA Triad:** محرمانگی (Confidentiality)، یکپارچگی (Integrity) و دسترس‌پذیری (Availability) سه هدف پایهٔ امنیت اطلاعات هستند.

**Authentication در برابر Authorization:** اولی پاسخ می‌دهد «چه کسی هستی؟» و دومی «چه اجازه‌ای داری؟». ورود موفق به سیستم به معنی داشتن مجوز همهٔ عملیات نیست.

**Hashing در برابر Encryption:** hash یک‌طرفه برای تطبیق/تمامیت و برخی روش‌های نگهداری مشتق‌شدهٔ رمز عبور استفاده می‌شود؛ encryption با کلید مناسب قابلیت رمزگشایی دارد. Encoding به‌تنهایی امنیت یا محرمانگی ایجاد نمی‌کند.

**رمز عبور:** برای ذخیرهٔ password از hash سریع عمومی مانند SHA-256 به‌تنهایی استفاده نمی‌شود؛ سامانه‌های واقعی به password hashing اختصاصی با salt و پارامتر هزینه نیاز دارند. الگوریتم را خودت طراحی نکن و از پیاده‌سازی معتبر استفاده کن.

## آزمایشگاه هفتگی: Linux Baseline

روی ماشین مجازی یا WSL متعلق به خودت:
1. نسخهٔ سیستم و kernel را ثبت کن.
2. کاربرها و گروه‌های آزمایشی را بررسی کن.
3. فایل‌های پروژه را با حداقل مجوز لازم تنظیم کن.
4. پردازه‌ها و سرویس‌های در حال اجرا را مستند کن.
5. به‌روزرسانی‌های موجود را بررسی کن.
6. سیاست پشتیبان‌گیری از فایل آزمایشی را تعریف کن.
7. چک‌لیست قبل/بعد و محدودیت‌های تغییرات را بنویس.

روی دستگاه اصلی یا سیستم سازمانی بدون پشتیبان و اجازه تنظیمات حساس را تغییر نده. برای آزمایش از snapshot ماشین مجازی استفاده کن.

## ارزیابی

آزمون ۸۰٪، پروژه ۸۰/۱۰۰. باید بتوانی برای هر کنترل امنیتی توضیح بدهی از کدام دارایی در برابر چه تهدیدی محافظت می‌کند.

## واژگان هفته

Kernel، Shell، Process، PID، Service، Daemon، File System، Permission، Ownership، Group، Least Privilege، CIA Triad، Threat، Vulnerability، Risk، Authentication، Authorization، Hash، Encryption، Salt، Digital Signature، Certificate، TLS، Hardening.

## منابع

- [The Linux Documentation Project](https://tldp.org/)
- [Linux man-pages](https://man7.org/linux/man-pages/)
- [NIST Computer Security Resource Center](https://csrc.nist.gov/)
- [OpenSSH Manual](https://www.openssh.com/manual.html)
