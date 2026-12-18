# درس ۴ — توابع، ماژول‌ها و محیط مجازی

<div class="lesson-meta"><span>هفتهٔ اول</span><span>درس ۴ از ۶</span><span>زمان پیشنهادی: ۷۵ تا ۱۰۰ دقیقه</span></div>

## ۱. چرا تابع؟

**Function (تابع)** یک واحد نام‌گذاری‌شده برای اجرای یک کار است. تابع به شکستن مسئله به بخش‌های کوچک‌تر، کاهش تکرار، تست مستقل و استفادهٔ مجدد کمک می‌کند.

```python
def calculate_total(price, quantity):
    return price * quantity

total = calculate_total(12.5, 4)
print(total)
```

تعریف با `def` آغاز می‌شود. بدنه با تورفتگی مشخص می‌شود. تابع تا وقتی فراخوانی نشود، بدنه‌اش اجرا نمی‌شود.

## ۲. پارامتر، آرگومان و return

- **Parameter (پارامتر):** نامی که در تعریف تابع آمده است.
- **Argument (آرگومان):** مقداری که هنگام فراخوانی به تابع می‌دهی.
- **return:** نتیجه را به فراخواننده برمی‌گرداند و اجرای تابع را خاتمه می‌دهد.
- **print:** فقط خروجی را نمایش می‌دهد؛ جایگزین return نیست.

```python
def square(number):
    return number ** 2

result = square(5)
print(result)  # 25
```

اگر تابع به‌صورت صریح چیزی برنگرداند، نتیجهٔ آن `None` است.

## ۳. آرگومان موقعیتی و کلیدی

```python
def create_user(name, role="reader", active=True):
    return {
        "name": name,
        "role": role,
        "active": active,
    }

user_a = create_user("Sara")
user_b = create_user("Ali", role="analyst", active=False)
```

آرگومان موقعیتی با جایگاه تطبیق داده می‌شود. آرگومان کلیدی با نام پارامتر. در برنامه‌های قابل‌نگهداری، آرگومان کلیدی خوانایی را بالا می‌برد.

## ۴. مقدار پیش‌فرض و خطای رایج mutable default

مقدار پیش‌فرض پارامتر هنگام تعریف تابع ارزیابی می‌شود، نه در هر بار فراخوانی. بنابراین قرار دادن list یا dict قابل‌تغییر به‌عنوان مقدار پیش‌فرض می‌تواند داده را بین فراخوانی‌ها مشترک کند.

الگوی نامناسب:

```python
def add_item(item, items=[]):
    items.append(item)
    return items
```

الگوی مناسب:

```python
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
```

## ۵. تعداد متغیر آرگومان‌ها

`*args` آرگومان‌های موقعیتی اضافی را به‌صورت tuple دریافت می‌کند. `**kwargs` آرگومان‌های کلیدی اضافی را به‌صورت dict دریافت می‌کند.

```python
def summarize(title, *values, **metadata):
    print("عنوان:", title)
    print("مقادیر:", values)
    print("اطلاعات:", metadata)

summarize("scores", 12, 15, 19, source="lab", verified=True)
```

از آن‌ها فقط زمانی استفاده کن که انعطاف‌پذیری واقعاً لازم است؛ امضای تابع باید تا حد ممکن روشن باشد.

## ۶. Scope و نام‌های محلی

**Scope (محدودهٔ دسترسی نام)** تعیین می‌کند نام در کجا قابل‌استفاده است. قاعدهٔ رایج را با LEGB به خاطر بسپار:
1. Local: محدودهٔ تابع فعلی.
2. Enclosing: تابع بیرونی در توابع تو در تو.
3. Global: محدودهٔ ماژول.
4. Built-in: نام‌های داخلی Python.

```python
tax_rate = 0.09

def calculate_price(price):
    local_fee = 2
    return price * (1 + tax_rate) + local_fee

print(calculate_price(100))
```

تابع بهتر است وابستگی‌هایش را از طریق پارامترها دریافت کند. متغیرهای global تغییرپذیر، فهم و تست رفتار تابع را دشوارتر می‌کنند.

## ۷. Type hints و Docstring

**Type hint (راهنمای نوع)** نوع ورودی و خروجی مورد انتظار را مستند می‌کند. Python معمولاً این annotationها را در زمان اجرا به‌صورت خودکار enforce نمی‌کند؛ ابزارهای تحلیل ایستا می‌توانند آن‌ها را بررسی کنند.

```python
def normalize_name(name: str) -> str:
    """حذف فاصله‌های ابتدا و انتهای نام و یکسان‌سازی حروف."""
    return name.strip().title()
```

Docstring توضیح کوتاه تابع، کلاس یا ماژول است و ابزارهای مستندسازی می‌توانند از آن استفاده کنند.

## ۸. طراحی تابع قابل‌اعتماد

تابع خوب معمولاً:
- یک مسئولیت روشن دارد.
- نام معنادار دارد.
- ورودی‌ها و خروجی‌هایش قابل پیش‌بینی‌اند.
- اثر جانبی غیرضروری ندارد.
- برای ورودی مرزی و نامعتبر رفتار تعریف‌شده دارد.

**Pure function (تابع خالص)** برای ورودی یکسان، خروجی یکسان دارد و state بیرونی را تغییر نمی‌دهد. خالص‌بودن تست را ساده‌تر می‌کند.

```python
def is_valid_score(score: float) -> bool:
    return 0 <= score <= 20
```

## ۹. ماژول و import

**Module (ماژول)** معمولاً یک فایل Python است که کد قابل‌استفادهٔ مجدد دارد. برای استفاده از آن:

```python
import math
from pathlib import Path

print(math.sqrt(81))
print(Path.cwd())
```

ماژول‌های استاندارد مانند `math`، `statistics`، `json`، `csv`، `pathlib` و `unittest` همراه Python هستند و نصب جداگانه نمی‌خواهند.

وقتی یک فایل را مستقیم اجرا می‌کنی، مقدار `__name__` آن برابر `"__main__"` است. این الگو اجازه می‌دهد تعریف توابع از اجرای برنامه جدا باشد:

```python
def main():
    print("برنامه از اینجا شروع می‌شود")

if __name__ == "__main__":
    main()
```

## ۱۰. محیط مجازی و pip

**Virtual environment (محیط مجازی)** وابستگی‌های هر پروژه را از پروژه‌های دیگر جدا می‌کند. این کار از تعارض نسخهٔ کتابخانه‌ها جلوگیری می‌کند.

در ویندوز:

```powershell
cd E:\Python-Lab
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip --version
```

در Linux/macOS:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip --version
```

`pip` مدیر بستهٔ Python است. برای نصب یک بستهٔ خارجی در آینده:

```bash
python -m pip install PACKAGE_NAME
```

برای هفتهٔ اول بستهٔ خارجی لازم نداریم. نام `PACKAGE_NAME` فقط جای‌نگهدار است؛ آن را عیناً اجرا نکن.

## ۱۱. ساختار پروژهٔ ساده

```text
my_project/
├── .venv/
├── main.py
├── data_tools.py
└── README.md
```

- `main.py` نقطهٔ شروع برنامه.
- `data_tools.py` توابع قابل‌استفادهٔ مجدد.
- `README.md` توضیحات نصب و اجرا.
- `.venv` محیط مجازی محلی؛ معمولاً نباید در Git commit شود.

## ۱۲. تمرین عملی

فایل `calculator.py` بساز و این توابع را پیاده‌سازی کن:
1. `add(a, b)`
2. `subtract(a, b)`
3. `multiply(a, b)`
4. `divide(a, b)` که تقسیم بر صفر را به‌طور روشن مدیریت کند.
5. `calculate(a, operator, b)` که بر اساس عملگر مناسب تابع را صدا بزند.

سپس بخش اجرای مستقیم با `if __name__ == "__main__":` اضافه کن. حداقل ۸ فراخوانی مختلف را آزمایش کن و برای هر تابع یک docstring و type hint بنویس.

## واژگان این درس

| اصطلاح | معنی |
|---|---|
| Function | تابع |
| Parameter / argument | پارامتر / آرگومان |
| Return value | مقدار بازگشتی |
| Scope | محدودهٔ دسترسی نام |
| LEGB | ترتیب جست‌وجوی نام |
| Type hint | راهنمای نوع |
| Docstring | مستندات درون کد |
| Module / package | ماژول / بسته |
| Import | واردکردن ماژول |
| Virtual environment | محیط مجازی |
| Dependency | وابستگی نرم‌افزاری |
| Side effect | اثر جانبی |

<div class="lesson-checkpoint" data-lesson="w1-l4"></div>
