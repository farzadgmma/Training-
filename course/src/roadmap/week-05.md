# هفتهٔ ۵ — امنیت برنامه‌های وب

**هدف:** فهم چرخهٔ درخواست و پاسخ وب، session و cookie، احراز هویت، کنترل دسترسی، اعتبارسنجی ورودی و اصول طراحی امن API.

**پیش‌نیاز:** Python مهندسی، HTTP، DNS، TLS و مفاهیم پایهٔ امنیت.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | معماری client/server، URL، HTTP request/response، method، header، status code، HTTPS و REST API | مشاهدهٔ درخواست‌های خودت در Developer Tools و رسم چرخهٔ یک درخواست به برنامهٔ آزمایشی |
| ۲ | Cookie، Session، session lifecycle، Same-Origin Policy، CORS، CSRF، local/session storage و secure cookie flags | طراحی جریان ورود/خروج برای برنامهٔ نمونه؛ نوشتن جدول ویژگی‌های cookie |
| ۳ | اعتبارسنجی ورودی، output encoding، parameterized query، SQL injection و XSS در سطح مفهوم و دفاع | اصلاح کد نمونهٔ ناامنِ ساختگی با query پارامتری و قالب‌سازی امن |
| ۴ | Access Control، IDOR/BOLA، SSRF و path traversal در سطح شناخت ریسک و کنترل‌های دفاعی؛ authorization در server-side | نوشتن test case برای مالکیت منابع و بررسی دسترسی با حساب‌های کاملاً آزمایشی |
| ۵ | Security headers، CSP، HSTS، rate limiting، مدیریت token، TLS و سیاست CORS | تهیهٔ checklist پیکربندی امن برای برنامهٔ محلی |
| ۶ | Secure Design، software supply chain، dependency updates، logging، exception handling و تست امنیتی | بررسی dependencyهای برنامهٔ تمرینی و افزودن تست‌های منفی و ثبت رویداد امن |
| ۷ | یکپارچه‌سازی و بازبینی | تکمیل برنامهٔ وب محلی با کنترل‌های امنیتی و گزارش تست دفاعی |

## چارچوب مرجع: OWASP Top 10:2025

برنامه با نسخهٔ ۲۰۲۵ این فهرست هماهنگ شده است. دسته‌های اصلی عبارت‌اند از:

1. A01 — Broken Access Control
2. A02 — Security Misconfiguration
3. A03 — Software Supply Chain Failures
4. A04 — Cryptographic Failures
5. A05 — Injection
6. A06 — Insecure Design
7. A07 — Authentication Failures
8. A08 — Software or Data Integrity Failures
9. A09 — Security Logging and Alerting Failures
10. A10 — Mishandling of Exceptional Conditions

این فهرست یک سند آگاهی و اولویت‌بندی ریسک است، نه فهرست کامل تمام آسیب‌پذیری‌های ممکن. برای طراحی تست، از راهنمای پایدار OWASP WSTG نیز استفاده می‌کنیم.

## پروژهٔ هفتگی: Secure Local Web App

یک برنامهٔ کوچک محلی با دادهٔ ساختگی بساز یا از نمونهٔ آموزشی خود دوره استفاده کن. موارد زیر را پیاده‌سازی و تست کن:
- اعتبارسنجی ورودی در سمت سرور.
- کنترل دسترسی برای هر منبع، نه فقط مخفی‌کردن دکمه در UI.
- مدیریت امن session و cookie.
- پرس‌وجوی پایگاه داده با پارامتر.
- خروجی HTML با escaping مناسب.
- مدیریت خطا بدون افشای stack trace یا secret به کاربر.
- log رویدادهای مفید بدون ثبت password، token یا دادهٔ حساس.
- تست برای نقش مجاز/غیرمجاز و ورودی مرزی.

تمام حساب‌ها و داده‌ها ساختگی و برنامه فقط روی localhost باشد. این پروژه به معنای مجوز تست هیچ سایت عمومی نیست.

## ارزیابی

آزمون ۸۰٪، پروژه ۸۰/۱۰۰. بتوانی برای هر خطر، پیش‌شرط، اثر احتمالی، کنترل دفاعی و تست بازآزمایی را توضیح بدهی.

## واژگان هفته

HTTP، HTTPS، Request، Response، Header، Status Code، Cookie، Session، Same-Origin Policy، CORS، CSRF، Authentication، Authorization، Input Validation، Output Encoding، SQL Injection، XSS، IDOR، BOLA، SSRF، CSP، HSTS، Rate Limiting، Secure Design.

## منابع رسمی

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) — نسخهٔ پایدار ۴.۲
- [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [MDN Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)
- [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
