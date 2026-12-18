# هفتهٔ ۸ — مشتق، گرادیان، بهینه‌سازی و مدل‌های هوش مصنوعی

**هدف:** درک ریاضی آموزش مدل و پیاده‌سازی یک مدل ساده از پیش‌بینی تا محاسبهٔ loss و به‌روزرسانی وزن‌ها.

**پیش‌نیاز:** جبر خطی، آمار مقدماتی، بردار، ماتریس، تابع و Python.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | تابع، دامنه و برد، نمودار، نرخ تغییر، حد به‌صورت شهودی، شیب خط و مشتق | محاسبهٔ شیب و مشتق چند تابع ساده؛ تقریب مشتق با finite difference |
| ۲ | مشتق جزئی، gradient، جهت بیشترین افزایش، قاعدهٔ زنجیره‌ای و مشتق تابع مرکب | محاسبهٔ گرادیان یک تابع دو متغیره و رسم contour/سطح |
| ۳ | مدل و پارامتر، prediction، loss، MSE، MAE، cross-entropy در سطح مفهومی، regularization | محاسبهٔ دستی loss برای چند پیش‌بینی و مقایسهٔ اثر خطا |
| ۴ | Gradient Descent، learning rate، update، epoch، batch، mini-batch، SGD، همگرایی و مقیاس ویژگی‌ها | پیاده‌سازی gradient descent برای یک تابع محدب کوچک و ثبت نمودار loss |
| ۵ | Linear Regression، Logistic Regression، train/validation/test، metrics، overfitting، underfitting و data leakage | آموزش مدل خطی کوچک روی دادهٔ مصنوعی و بررسی معیارهای ارزیابی |
| ۶ | Perceptron، neuron، weights، bias، activation function، forward pass، backpropagation و پایداری عددی | پیاده‌سازی forward pass یک لایه و محاسبهٔ گرادیان در مثال کوچک |
| ۷ | جمع‌بندی و capstone | ساخت مدل کوچک با NumPy، ارزیابی روی دادهٔ نگه‌داشته‌شده و نوشتن Model Card ساده |

## مشتق و گرادیان

مشتق نرخ تغییر تابع نسبت به یک متغیر است. برای تابع چندمتغیره، گرادیان برداری از مشتق‌های جزئی است و جهت بیشترین افزایش محلی را نشان می‌دهد. در gradient descent در جهت مخالف گرادیان حرکت می‌کنیم تا مقدار تابع هدف کاهش یابد.

برای فهم شهودی مشتق، ابتدا نمودار و شیب خط مماس را ببین؛ بعد سراغ مشتق جزئی و قاعدهٔ زنجیره‌ای برو. در شبکهٔ عصبی، قاعدهٔ زنجیره‌ای به محاسبهٔ اثر پارامترهای هر لایه بر loss کمک می‌کند.

## تابع هزینه و ارزیابی مدل

Loss میزان خطای پیش‌بینی را طبق یک معیار اندازه می‌گیرد. انتخاب loss با نوع مسئله مرتبط است. معیار آموزش را با معیار ارزیابی نهایی اشتباه نگیر. دادهٔ test نباید برای تنظیم مکرر مدل استفاده شود؛ این کار ارزیابی را آلوده می‌کند.

**Overfitting** یعنی مدل به دادهٔ آموزش بیش از حد وابسته شده و روی دادهٔ تازه خوب تعمیم نمی‌دهد. **Data leakage** می‌تواند عملکرد ظاهری را غیرواقعی و بیش از حد خوش‌بینانه کند.

## پروژهٔ نهایی: Tiny AI Model

یک مدل کوچک با NumPy یا ابزار مورد تأیید دوره بساز:
1. dataset مصنوعی یا آزاد با مجوز استفادهٔ روشن انتخاب کن.
2. ویژگی‌ها و برچسب را تعریف و توضیح بده.
3. داده را به train و test تقسیم کن؛ در صورت نیاز validation هم داشته باش.
4. یک baseline ساده بساز.
5. تابع loss مناسب انتخاب کن.
6. gradient descent را با ثبت history آموزش اجرا کن.
7. loss را در طول آموزش رسم کن.
8. نتیجه را روی دادهٔ test ارزیابی کن.
9. محدودیت‌ها، سوگیری‌های احتمالی و موارد استفادهٔ نامناسب را بنویس.
10. README و Model Card ساده ارائه بده.

**محدودیت:** پروژهٔ کوچک برای درک سازوکار آموزش است، نه ساخت مدل تولیدی یا ادعای عملکرد حرفه‌ای.

## معیار ارزیابی نهایی

| معیار | امتیاز |
|---|---:|
| توضیح تابع، مشتق و گرادیان | ۱۵ |
| پیاده‌سازی و صحت محاسبات | ۲۰ |
| طراحی داده و جلوگیری از leakage | ۱۵ |
| loss و روند بهینه‌سازی | ۱۵ |
| ارزیابی روی دادهٔ جدا | ۱۵ |
| مستندات، محدودیت‌ها و مسئولیت‌پذیری | ۱۰ |
| بازتولیدپذیری اجرا | ۱۰ |
| **مجموع** | **۱۰۰** |

آزمون نهایی هفته حداقل ۸۰٪ و capstone حداقل ۸۰/۱۰۰ لازم دارد.

## واژگان هفته

Function، Domain، Range، Limit، Derivative، Partial Derivative، Gradient، Chain Rule، Parameter، Weight، Bias، Prediction، Loss Function، MSE، MAE، Cross-Entropy، Regularization، Gradient Descent، Learning Rate، Epoch، Batch، SGD، Convergence، Linear Regression، Logistic Regression، Activation Function، Perceptron، Forward Pass، Backpropagation، Overfitting، Generalization، Data Leakage، Model Card.

## منابع

- [3Blue1Brown — Essence of Calculus](https://www.3blue1brown.com/topics/calculus)
- [3Blue1Brown — Neural Networks](https://www.3blue1brown.com/topics/neural-networks)
- [NumPy Documentation](https://numpy.org/doc/stable/)
- [PyTorch Tutorials](https://docs.pytorch.org/tutorials/)
