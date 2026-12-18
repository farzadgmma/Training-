# درس ۲ — شرط‌ها، منطق و حلقه‌ها

<div class="lesson-meta"><span>هفتهٔ اول</span><span>درس ۲ از ۶</span><span>زمان پیشنهادی: ۶۰ تا ۹۰ دقیقه</span></div>

## ۱. جریان کنترل (Control Flow)

به‌طور پیش‌فرض، دستورات Python از بالا به پایین اجرا می‌شوند. **Control flow** تعیین می‌کند کدام دستور، در چه شرایطی و چند بار اجرا شود. سه ابزار پایه داریم: شرط، حلقه و فراخوانی تابع.

## ۲. مقدار منطقی و Truthiness

شرط باید به مقدار منطقی ارزیابی شود. در Python مقدارهای زیر falsy هستند:
- `False`
- `None`
- صفر عددی مانند `0` و `0.0`
- رشتهٔ خالی `""`
- مجموعه‌های خالی مانند `[]`، `()`، `{}` و `set()`

بسیاری از مقدارهای دیگر truthy هستند. برای نمونه، رشتهٔ `"0"` خالی نیست و truthy است.

```python
name = input("نام: ")
if name:
    print(f"سلام {name}")
else:
    print("نام خالی وارد شد")
```

## ۳. عملگرهای منطقی و کوتاه‌مداری

- `and`: اگر سمت چپ falsy باشد، سمت راست ارزیابی نمی‌شود.
- `or`: اگر سمت چپ truthy باشد، سمت راست ارزیابی نمی‌شود.
- `not`: نتیجهٔ منطقی را معکوس می‌کند.

```python
age = 20
has_permission = True

if age >= 18 and has_permission:
    print("شرط برقرار است")
```

**Short-circuit evaluation (ارزیابی کوتاه‌مدار)** فقط یک بهینه‌سازی نیست؛ می‌تواند از اجرای عبارتی نامعتبر جلوگیری کند:

```python
items = []
if items and items[0] == "admin":
    print("اولین عضو admin است")
```

چون `items` خالی است، بخش دوم اجرا نمی‌شود.

## ۴. شرط if / elif / else

```python
score = 84

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "Needs practice"

print(grade)
```

بلوک‌های Python با **indentation (تورفتگی)** مشخص می‌شوند. معمولاً چهار فاصله استاندارد است. تورفتگی ناسازگار یا اشتباه می‌تواند خطا یا منطق نادرست ایجاد کند.

**Guard clause** یعنی شرط نامعتبر را زود تشخیص بدهی و از ادامهٔ مسیر اصلی جلوگیری کنی:

```python
def average(total, count):
    if count <= 0:
        raise ValueError("count must be positive")
    return total / count
```

در این مثال دستور `raise` را فعلاً در حد آشنایی ببین؛ مدیریت خطا در درس پنجم کامل می‌شود.

## ۵. match / case

از Python 3.10 به بعد می‌توان برای تطبیق الگو از `match` استفاده کرد. برای چند مقدار ثابت خوانایی خوبی دارد:

```python
command = "status"

match command:
    case "start":
        print("شروع")
    case "stop":
        print("توقف")
    case "status":
        print("وضعیت")
    case _:
        print("فرمان ناشناخته")
```

برای شرط‌های عددی و بازه‌ای، `if/elif` اغلب ساده‌تر است.

## ۶. حلقهٔ for

`for` روی اعضای یک iterable حرکت می‌کند؛ iterable می‌تواند رشته، فهرست، tuple، دیکشنری یا بازه باشد.

```python
for letter in "AI":
    print(letter)

for number in range(5):
    print(number)  # 0 تا 4
```

`range(stop)` عدد stop را شامل نمی‌شود. شکل‌های دیگر:

```python
range(5)          # 0, 1, 2, 3, 4
range(2, 6)       # 2, 3, 4, 5
range(10, 0, -2)  # 10, 8, 6, 4, 2
```

برای دریافت هم‌زمان اندیس و مقدار از `enumerate` استفاده کن:

```python
names = ["Ali", "Sara", "Nima"]
for index, name in enumerate(names, start=1):
    print(index, name)
```

برای پیمایش هم‌زمان چند iterable از `zip` استفاده می‌شود. به‌صورت پیش‌فرض تا کوتاه‌ترین iterable پیش می‌رود.

```python
names = ["Ali", "Sara"]
scores = [17, 19]
for name, score in zip(names, scores):
    print(name, score)
```

## ۷. حلقهٔ while

وقتی تعداد تکرار از قبل معلوم نیست، `while` مفید است. شرط باید در نهایت امکان تغییر به False را داشته باشد، وگرنه حلقهٔ بی‌نهایت ایجاد می‌شود.

```python
attempts = 0
while attempts < 3:
    print("تلاش", attempts + 1)
    attempts += 1
```

در برنامه‌های تعاملی، همیشه راه خروج و شرایط توقف را مشخص کن.

## ۸. break، continue و pass

- `break`: حلقهٔ فعلی را تمام می‌کند.
- `continue`: ادامهٔ بدنهٔ فعلی را رد می‌کند و به تکرار بعدی می‌رود.
- `pass`: دستور تهی است؛ جای‌نگهدار نحوی است.

```python
for number in range(1, 8):
    if number == 3:
        continue
    if number == 6:
        break
    print(number)
```

## ۹. else در حلقه

بخش `else` در حلقهٔ `for` یا `while` زمانی اجرا می‌شود که حلقه با `break` متوقف نشده باشد.

```python
target = 7
for number in [2, 4, 6, 8]:
    if number == target:
        print("پیدا شد")
        break
else:
    print("پیدا نشد")
```

این الگو برای جست‌وجو کاربردی است، اما اگر خوانایی را کاهش داد، از متغیر نتیجه یا تابع استفاده کن.

## ۱۰. پیچیدگی زمانی در حد مقدماتی

**Time complexity (پیچیدگی زمانی)** رشد تعداد عملیات را با افزایش اندازهٔ ورودی توصیف می‌کند؛ زمان واقعی به سخت‌افزار و پیاده‌سازی نیز بستگی دارد.

- پیمایش یک فهرست با n عضو: معمولاً `O(n)`.
- دو حلقهٔ تو در تو که هرکدام n بار اجرا شوند: معمولاً `O(n²)`.
- اجرای یک دستور ثابت مستقل از اندازهٔ ورودی: `O(1)`.

```python
numbers = [3, 5, 8, 10]
for number in numbers:
    print(number)  # یک بار به ازای هر عضو
```

در تحلیل داده و AI، هزینهٔ پردازش با بزرگ‌شدن تعداد نمونه‌ها مهم می‌شود.

## ۱۱. تمرین عملی

برنامه‌ای بنویس که عدد صحیح مثبت بگیرد و:
1. اگر ورودی صفر یا منفی بود پیام خطا بدهد.
2. با حلقهٔ `for` اعداد ۱ تا آن عدد را نمایش دهد.
3. مجموع اعداد زوج را محاسبه کند.
4. تعداد اعداد فرد را بشمارد.
5. با شرط مشخص کند عدد ورودی اول است یا مرکب. برای تشخیص اول‌بودن، کافی است مقسوم‌علیه‌ها را تا ریشهٔ دوم عدد بررسی کنی؛ عددهای کوچک‌تر از ۲ اول نیستند.

ورودی‌های آزمایشی: `1`، `2`، `9`، `17` و `0`.

## واژگان این درس

| اصطلاح | معنی |
|---|---|
| Control flow | مسیر اجرای دستورات |
| Condition | شرط |
| Boolean | مقدار منطقی |
| Truthy / falsy | قابل ارزیابی به درست / نادرست |
| Short-circuit | ارزیابی کوتاه‌مدار |
| Iteration | یک دور تکرار |
| Iterable | شیء قابل پیمایش |
| Infinite loop | حلقهٔ بی‌نهایت |
| Guard clause | بررسی زودهنگام شرط خروج |
| Time complexity | رشد هزینهٔ زمانی با اندازهٔ ورودی |

<div class="lesson-checkpoint" data-lesson="w1-l2"></div>
