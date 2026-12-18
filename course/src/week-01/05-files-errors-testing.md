# درس ۵ — فایل‌ها، خطاها و تست‌نویسی

<div class="lesson-meta"><span>هفتهٔ اول</span><span>درس ۵ از ۶</span><span>زمان پیشنهادی: ۷۵ تا ۱۰۰ دقیقه</span></div>

## ۱. خطاها بخشی از طراحی برنامه‌اند

سه دستهٔ مفهومی را از هم جدا کن:
- **Syntax error:** ساختار کد از نظر دستور زبان معتبر نیست؛ برنامه پیش از اجرای عادی متوقف می‌شود.
- **Runtime exception:** هنگام اجرا رخ می‌دهد؛ مانند تقسیم بر صفر یا فایل ناموجود.
- **Logic bug:** برنامه اجرا می‌شود، اما جواب اشتباه می‌دهد. این نوع خطا ممکن است بدون exception باقی بماند.

Traceback مسیر رخ‌دادن exception را نشان می‌دهد. معمولاً آخرین خط، نوع exception و پیام آن را مشخص می‌کند.

## ۲. مدیریت exception

از `try/except` برای مدیریت خطاهای قابل‌انتظار استفاده کن. فقط exception مشخص را بگیر؛ گرفتن همهٔ خطاها و نادیده‌گرفتن آن‌ها عیب‌یابی را سخت می‌کند.

```python
raw = input("یک عدد صحیح وارد کن: ")

try:
    number = int(raw)
except ValueError:
    print("ورودی عدد صحیح معتبر نیست.")
else:
    print("عدد:", number)
finally:
    print("پایان عملیات ورودی")
```

- `try`: کدی که ممکن است exception ایجاد کند.
- `except`: مدیریت نوع مشخص exception.
- `else`: فقط وقتی اجرا می‌شود که در try خطایی رخ نداده باشد.
- `finally`: در پایان اجرا می‌شود؛ برای پاک‌سازی منابع مناسب است.

برای خطای دامنهٔ ورودی می‌توانی exception مناسب ایجاد کنی:

```python
def set_age(age: int) -> int:
    if age < 0:
        raise ValueError("سن نمی‌تواند منفی باشد")
    return age
```

استفادهٔ درست از exception یعنی خطا را در سطحی مدیریت کنی که بتوانی تصمیم مفید بگیری؛ خطا را بی‌صدا حذف نکن.

## ۳. خواندن و نوشتن فایل با pathlib

**Path** نمایش شیءمحور مسیر فایل و پوشه است. برای مسیرها از الحاق رشته‌ای دستی استفاده نکن؛ از عملگر / در pathlib بهره ببر.

```python
from pathlib import Path

file_path = Path("notes.txt")
file_path.write_text("Python lab\n", encoding="utf-8")

content = file_path.read_text(encoding="utf-8")
print(content)
```

برای فایل‌هایی که باز و بسته می‌شوند، الگوی `with` را ترجیح بده. این الگو از باقی‌ماندن handle باز در شرایط خطا جلوگیری می‌کند.

```python
from pathlib import Path

path = Path("records.txt")
with path.open("w", encoding="utf-8") as file:
    file.write("first line\n")
    file.write("second line\n")

with path.open("r", encoding="utf-8") as file:
    for line in file:
        print(line.rstrip())
```

حالت‌های رایج:
- `"r"` خواندن.
- `"w"` نوشتن و جایگزینی محتوای قبلی.
- `"a"` افزودن به انتهای فایل.
- `"x"` ایجاد فایل جدید و خطا در صورت وجود فایل.
- `"rb"` و `"wb"` حالت باینری.

برای متن فارسی و داده‌های متنی، encoding را صریح مشخص کن؛ معمولاً `utf-8` انتخاب مناسبی است.

## ۴. فرمت JSON

JSON قالب متنی رایج برای تبادل داده است. ماژول استاندارد `json` تبدیل دیکشنری و فهرست Python به JSON و بالعکس را فراهم می‌کند.

```python
import json

record = {
    "name": "Sara",
    "score": 18.5,
    "active": True,
}

text = json.dumps(record, ensure_ascii=False, indent=2)
print(text)

restored = json.loads(text)
print(restored["name"])
```

برای ذخیره در فایل:

```python
import json
from pathlib import Path

data = {"model": "baseline", "epochs": 10}
path = Path("config.json")
path.write_text(
    json.dumps(data, indent=2),
    encoding="utf-8",
)
```

JSON نوع‌هایی مثل tuple، set یا اشیای سفارشی Python را به‌شکل مستقیم حفظ نمی‌کند؛ باید آن‌ها را به نوع‌های پشتیبانی‌شده تبدیل کرد.

## ۵. فایل CSV

CSV دادهٔ جدولی را به‌صورت متن نگه می‌دارد. از ماژول استاندارد `csv` استفاده کن، نه split ساده بر اساس کاما؛ چون فیلد ممکن است خودش کاما یا کوتیشن داشته باشد.

```python
import csv
from pathlib import Path

path = Path("people.csv")
with path.open("w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["name", "age"])
    writer.writerow(["Sara", 17])

with path.open("r", newline="", encoding="utf-8") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row["name"], row["age"])
```

`newline=""` برای کار با ماژول csv توصیه می‌شود تا مدیریت newline به خود ماژول سپرده شود.

## ۶. تست‌نویسی

**Test** بررسی می‌کند برنامه برای ورودی‌های مشخص، رفتار مورد انتظار را دارد یا نه.

سه سطح تست:
- Unit test: یک تابع یا واحد کوچک را بررسی می‌کند.
- Integration test: تعامل چند جزء را بررسی می‌کند.
- End-to-end test: جریان کامل کاربر یا سامانه را بررسی می‌کند.

در این هفته با `unittest` تست واحد می‌نویسیم.

```python
import unittest

def square(number):
    return number * number

class SquareTests(unittest.TestCase):
    def test_positive_number(self):
        self.assertEqual(square(4), 16)

    def test_zero(self):
        self.assertEqual(square(0), 0)

if __name__ == "__main__":
    unittest.main()
```

اجرا:

```powershell
python -m unittest -v
```

Assertionهای مهم: `assertEqual`، `assertTrue`، `assertFalse`، `assertRaises` و `assertIn`.

تفاوت مهم: از دستور `assert` برای بررسی فرض‌های داخلی در توسعه استفاده کن، نه برای اعتبارسنجی ورودی کاربر یا کنترل دسترسی؛ اجرای Python با optimization می‌تواند assertها را حذف کند.

## ۷. اصول ایمنی هنگام کار با فایل و داده

این اصول از همان ابتدا باید بخشی از عادت کدنویسی باشند:

1. ورودی کاربر را قابل‌اعتماد فرض نکن. نوع، اندازه و قالب را بررسی کن.
2. از `eval` برای تبدیل متن ورودی به کد اجرایی استفاده نکن. برای JSON از `json.loads` بهره ببر.
3. مسیر فایل را با مسیرهای مجاز پروژه محدود کن؛ ورودی مسیر می‌تواند به فایل‌های خارج از پوشهٔ موردنظر اشاره کند.
4. فایل‌های حساس، رمز عبور، API key و token را داخل کد یا Git commit قرار نده.
5. خطا را با جزئیات کافی ثبت کن، اما secret یا دادهٔ خصوصی را داخل log چاپ نکن.
6. هنگام خواندن فایل بزرگ، به حافظهٔ موردنیاز توجه کن؛ خواندن کامل فایل همیشه بهترین انتخاب نیست.

## ۸. تمرین عملی

برنامه‌ای بساز که:
- از یک فایل JSON بخواند.
- اگر فایل وجود نداشت، پیام مناسب بدهد.
- اگر JSON خراب بود، exception را کنترل کند.
- بررسی کند کلید `name` و `score` وجود دارند.
- نمره باید عددی و در بازهٔ ۰ تا ۲۰ باشد.
- درستی تابع اعتبارسنجی را با حداقل چهار unit test بررسی کند.

## واژگان این درس

| اصطلاح | معنی |
|---|---|
| Exception | رخداد خطا در زمان اجرا |
| Traceback | مسیر رخ‌دادن خطا |
| File handle | دستگیرهٔ فایل باز |
| Context manager | مدیریت چرخهٔ عمر منبع |
| Encoding | روش تبدیل متن و بایت |
| Serialization | تبدیل داده به قالب قابل‌ذخیره/انتقال |
| JSON / CSV | قالب دادهٔ متنی |
| Unit test | آزمون واحد |
| Assertion | بررسی شرط مورد انتظار |
| Validation | اعتبارسنجی ورودی |
| Secret | دادهٔ محرمانه مانند token |

<div class="lesson-checkpoint" data-lesson="w1-l5"></div>
