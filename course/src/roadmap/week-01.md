# هفتهٔ ۱ — Python پایه و تفکر برنامه‌نویسی

**هدف:** تبدیل مسئله به برنامهٔ کوچک، فهم نوع داده‌ها و جریان کنترل، انتخاب ساختمان داده و نوشتن توابع قابل‌آزمایش.

**زمان:** ۷ روز، روزانه ۲ تا ۳ ساعت. **پروژه:** Dataset Inspector برای تحلیل مقدماتی کیفیت CSV.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | نصب و نسخهٔ Python، مفسر، Runtime، اسکریپت، Terminal، متغیر/Name، Object، int/float/str/bool/None، ورودی و خروجی | ساخت پوشهٔ تمرین؛ اجرای اسکریپت؛ دریافت نام و مقدار؛ تبدیل نوع و بررسی خروجی type |
| ۲ | عملگرهای ریاضی و مقایسه، تقدم عملگرها، رشته، f-string، truthiness و دقت float | ماشین‌حساب ساده با جمع، تفریق، ضرب و تقسیم؛ آزمایش ورودی صفر و اعشاری |
| ۳ | if/elif/else، منطق and/or/not، حلقهٔ for/while، range، break/continue، enumerate/zip، مفهوم Big-O | تشخیص عدد اول، محاسبهٔ مجموع و شمارش؛ تحلیل تعداد تکرار یک حلقه |
| ۴ | list/tuple/dict/set، اندیس و slice، mutable/immutable، aliasing و copy، membership و comprehension | تحلیل نمره‌ها و دادهٔ دانشجو؛ انتخاب ساختار مناسب برای lookup و حذف تکراری |
| ۵ | تعریف تابع، پارامتر/آرگومان، return، scope، LEGB، default argument، args/kwargs، docstring و type hints | ساخت ماژول calculator؛ جداسازی منطق از ورودی/خروجی؛ نوشتن توابع کوچک و مستقل |
| ۶ | ماژول‌ها، pathlib، فایل متنی، UTF-8، JSON، CSV، exception، traceback و unittest | خواندن CSV و JSON؛ مدیریت فایل ناموجود و ورودی نامعتبر؛ نوشتن تست برای تابع اعتبارسنجی |
| ۷ | مرور، refactor، تست، مستندسازی و ارزیابی | تکمیل Dataset Inspector، اجرای تست‌ها، نوشتن README و آزمون جامع |

## مفاهیم کلیدی که باید مسلط شوی

- تفاوت assignment با equality و تفاوت == با is.
- تفاوت print() با return و فرق پارامتر با آرگومان.
- تفاوت list و tuple و تفاوت set و dict.
- تفاوت sort() درجا با sorted() که خروجی تازه می‌سازد.
- مفهوم mutable default و الگوی امن استفاده از None.
- تفاوت Syntax Error، Runtime Exception و Logic Bug.
- چرایی استفاده از with برای فایل و چرا نباید متن ورودی را با eval() اجرا کرد.
- تفاوت Unit Test، Integration Test و End-to-End Test.

## پروژهٔ هفتگی: Dataset Inspector

ابزاری با کتابخانهٔ استاندارد Python بساز که CSV را دریافت کند و تعداد ردیف/ستون، مقدارهای خالی، مقدارهای یکتا و نوع مقدماتی ستون‌ها را گزارش دهد.

**شرط‌های پروژه:**
1. مسیر فایل از آرگومان خط فرمان گرفته شود.
2. فایل با encoding مناسب باز شود و CSV با csv.DictReader خوانده شود.
3. header خالی یا تکراری تشخیص داده شود.
4. مقدار خالی از مقدار صفر تفکیک شود.
5. ستون عددی، متنی، خالی و مخلوط مشخص شود.
6. فایل ناموجود یا خراب پیام روشن داشته باشد.
7. منطق تحلیل از نمایش گزارش جدا باشد.
8. دست‌کم ۵ تست خودکار داشته باشد.

**توسعهٔ اختیاری:** میانگین/کمینه/بیشینهٔ ستون‌های عددی، خروجی JSON، هشدار درصد مقدار گمشده و پردازش جریانی فایل بزرگ.

## آزمون و معیار قبولی

- آزمون مفهومی: حداقل ۸۰٪.
- پروژه: حداقل ۸۰ از ۱۰۰.
- بتوانی کد خود را خط‌به‌خط توضیح بدهی و یک تغییر کوچک را بدون راهنمای آماده اعمال کنی.

## واژگان هفته

Interpreter، Runtime، Object، Dynamic Typing، Expression، Statement، Truthiness، Iterable، Mutable، Immutable، Hashable، Comprehension، Function، Scope، Exception، Traceback، Serialization، Unit Test، Big-O.

## منابع

- [Python Tutorial](https://docs.python.org/3/tutorial/)
- [Built-in Types](https://docs.python.org/3/library/stdtypes.html)
- [Errors and Exceptions](https://docs.python.org/3/tutorial/errors.html)
- [Python unittest](https://docs.python.org/3/library/unittest.html)

**درس‌های تفصیلی این هفته در سایت فعال‌اند:** [ورود به هفتهٔ اول](../week-01/index.md)
