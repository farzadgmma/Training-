# هفتهٔ ۲ — Python مهندسی و ساخت برنامهٔ قابل‌نگهداری

**هدف:** تبدیل اسکریپت‌های کوچک به یک پروژهٔ چندماژوله، قابل‌آزمایش و قابل‌پیکربندی؛ دریافت داده از API و مدیریت وابستگی‌ها.

**پیش‌نیاز:** تسلط عملی بر متغیر، شرط، حلقه، ساختمان داده، تابع، ماژول و فایل در هفتهٔ اول.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | OOP، کلاس و نمونه، attribute، method، constructor، self، __init__، __repr__ و dataclass | مدل‌سازی User و DatasetReport با کلاس؛ مقایسهٔ کلاس ساده و dataclass |
| ۲ | encapsulation به‌عنوان قرارداد طراحی، property، class/instance attribute، composition، inheritance، polymorphism و متدهای ویژه | مدل‌سازی اجزای یک گزارش با composition؛ انتخاب آگاهانه بین ترکیب و وراثت |
| ۳ | module، package، import، ساختار پروژه، virtual environment، pip، نسخه‌بندی و dependency pinning | تبدیل کد هفتهٔ اول به package کوچک؛ ایجاد .venv و فایل نیازمندی‌ها |
| ۴ | pathlib، JSON و CSV پیشرفته‌تر، SQLite مقدماتی، transaction، logging، config و متغیر محیطی | ذخیرهٔ خروجی گزارش در JSON و SQLite؛ ثبت خطا بدون چاپ secret |
| ۵ | HTTP client، URL، request/response، method، header، status code، JSON، timeout، pagination و API token | نوشتن client برای یک API آزمایشی یا mock محلی؛ مدیریت timeout و پاسخ نامعتبر |
| ۶ | تست واحد و یکپارچه، mock، test fixture، type checking، debugging، logging، refactoring و CI | افزودن تست برای پاسخ موفق/ناموفق API با mock؛ اجرای تست از خط فرمان |
| ۷ | یکپارچه‌سازی، بررسی کیفیت و مستندسازی | تحویل بستهٔ Python برای دریافت، اعتبارسنجی و ذخیرهٔ داده از API |

## مباحث مهندسی با جزئیات

### طراحی شیءگرا

کلاس باید مدل یک مفهوم یا مسئولیت روشن باشد. صرفاً قرار دادن چند تابع در کلاس، طراحی شیءگرا محسوب نمی‌شود. پیش از وراثت بررسی کن که آیا composition ساده‌تر و کم‌وابستگی‌تر است. از state قابل‌تغییر غیرضروری دوری کن.

### ساختار پروژه

ساختار پیشنهادی:

~~~text
api_data_tool/
├── pyproject.toml
├── README.md
├── src/
│   └── api_data_tool/
│       ├── __init__.py
│       ├── client.py
│       ├── models.py
│       ├── storage.py
│       └── cli.py
└── tests/
    ├── test_client.py
    └── test_storage.py
~~~

از نگهداری .venv، token، رمز عبور و فایل‌های محلی محرمانه در Git خودداری کن. dependencyها باید مشخص و قابل بازتولید باشند.

### کار با API

یک درخواست HTTP ممکن است با timeout، خطای شبکه، status code ناموفق، JSON نامعتبر یا schema متفاوت روبه‌رو شود. برنامه باید این موارد را از یکدیگر تفکیک کند. Token را در کد ثابت ننویس؛ در صورت نیاز از متغیر محیطی و mock آزمایشی استفاده کن.

### تست و کیفیت

تست باید رفتار مشاهده‌پذیر را بررسی کند، نه جزئیات تصادفی پیاده‌سازی را. برای API خارجی از mock استفاده کن تا تست به اینترنت یا سرویس واقعی وابسته نشود. ورودی مرزی، timeout، دادهٔ ناقص و exception را تست کن.

## پروژهٔ هفتگی: API Data Client

یک package بساز که:
1. از یک API آموزشی یا mock محلی داده دریافت کند.
2. timeout و خطای HTTP را مدیریت کند.
3. داده را به مدل‌های مشخص تبدیل و validate کند.
4. خروجی را در JSON یا SQLite ذخیره کند.
5. log قابل‌فهم بسازد؛ بدون ثبت secret.
6. حداقل ۸ تست واحد و یک تست یکپارچه داشته باشد.
7. نصب، اجرا و اجرای تست‌ها در README مستند باشد.

## ارزیابی

آزمون ۸۰٪، پروژه ۸۰/۱۰۰. هنگام دفاع از پروژه توضیح بده چرا یک کلاس یا ماژول ساخته‌ای، چرا mock استفاده کرده‌ای و خطای API چگونه به کاربر گزارش می‌شود.

## واژگان هفته

OOP، Class، Instance، Attribute، Method، Constructor، Dataclass، Encapsulation، Composition، Inheritance، Polymorphism، Module، Package، Dependency، Virtual Environment، HTTP Client، Endpoint، Timeout، Mock، Fixture، Logging، Refactoring، CI.

## منابع

- [Python Classes](https://docs.python.org/3/tutorial/classes.html)
- [Python Packaging User Guide](https://packaging.python.org/)
- [Python logging](https://docs.python.org/3/library/logging.html)
- [Python urllib](https://docs.python.org/3/library/urllib.html)
- [SQLite documentation](https://www.sqlite.org/docs.html)
- [Git Book](https://git-scm.com/book/en/v2)
