# هفتهٔ ۳ — مبانی شبکه و ارتباط سامانه‌ها

**هدف:** فهم مسیر حرکت داده از برنامه تا شبکه و توانایی توضیح آدرس IP، subnet، DNS، port، TCP، UDP و routing.

**پیش‌نیاز:** هفتهٔ اول و دوم؛ آشنایی با فایل، ترمینال و خط فرمان.

## برنامهٔ روزانه

| روز | مطالعهٔ مفهومی | تمرین و خروجی روز |
|---|---|---|
| ۱ | بیت و بایت، binary و hexadecimal، packet/frame/segment، encapsulation، مدل OSI و TCP/IP | رسم مسیر سادهٔ داده از برنامه تا کارت شبکه؛ تطبیق لایه‌ها و پروتکل‌ها |
| ۲ | Ethernet، MAC address، switch، broadcast domain، ARP و مفهوم شبکهٔ بی‌سیم | مشاهدهٔ اطلاعات آداپتور خودت؛ مستندسازی تفاوت MAC و IP |
| ۳ | IPv4، ساختار چهار اکتت، binary، subnet mask، CIDR، network/broadcast/host، private/public و آشنایی IPv6 | تبدیل چند IPv4 به دودویی و حل مسائل subnet با ورودی‌های تمرینی |
| ۴ | routing، default gateway، routing table، NAT، static/dynamic route و مفهوم TTL | مشاهدهٔ جدول مسیریابی سیستم خودت و رسم مسیر مفهومی ارتباط محلی |
| ۵ | TCP و UDP، port، socket، handshake، reliability، flow control و تفاوت اتصال‌گرا/بدون اتصال | مشاهدهٔ پورت‌های listening دستگاه خودت و ساخت سرویس سادهٔ محلی برای فهم client/server |
| ۶ | DNS، DHCP، HTTP/HTTPS، TLS، caching و troubleshooting | بررسی تنظیمات DNS سیستم و اجرای ابزارهای تشخیصی فقط روی دستگاه/دامنهٔ مجاز |
| ۷ | مرور، مستندسازی و آزمایشگاه | تهیهٔ نقشهٔ شبکهٔ محلی و گزارش یک مشاهدهٔ ترافیک متعلق به خودت |

## ابزارهای مشاهدهٔ شبکهٔ خودت

در Windows، این فرمان‌ها برای مشاهدهٔ اطلاعات محلی مناسب‌اند:

~~~powershell
ipconfig /all
route print
netstat -ano
Resolve-DnsName localhost
Test-NetConnection localhost -Port 80
~~~

در Linux:

~~~bash
ip address
ip route
ss -tuln
getent hosts localhost
~~~

این فرمان‌ها برای مشاهده و عیب‌یابی دستگاه خودت هستند. نیازی به اسکن گستردهٔ شبکه یا امتحان‌کردن آدرس‌های ناشناس نیست.

## محاسبات Subnet

باید بتوانی این مفاهیم را توضیح بدهی:
- هر بیت mask چه معنایی دارد؟
- /24 یا /26 اندازهٔ بخش شبکه و میزبان را چگونه تعیین می‌کند؟
- چرا 192.168.0.0/16 در محدودهٔ خصوصی IPv4 قرار می‌گیرد؟
- تفاوت آدرس شبکه، آدرس میزبان و broadcast چیست؟
- چرا IPv6 ساختار آدرس متفاوتی دارد؟

برای IPv4، تبدیل به binary و عمل AND بین IP و mask را با چند مثال دستی تمرین کن. نتیجه را با ماشین‌حساب شبکه مقایسه کن، اما ابتدا خودت محاسبه کن.

## آزمایشگاه هفتگی: Network Notebook

یک دفترچهٔ فنی بساز که شامل موارد زیر باشد:
1. نمودار سادهٔ اجزای شبکهٔ آزمایشگاهی خودت.
2. آدرس IP محلی و subnet mask دستگاه خودت؛ اطلاعات حساس را پیش از انتشار عمومی حذف کن.
3. توضیح default gateway، DNS و MAC.
4. دو مثال subnet با محاسبهٔ دستی.
5. تفاوت TCP و UDP با یک سناریوی واقعی.
6. گزارش مشاهدهٔ ترافیک تولیدشده توسط خودت در محیط محلی؛ هیچ ترافیک خصوصی دیگران را ضبط نکن.
7. نتیجه‌گیری و محدودیت‌های ابزارهای استفاده‌شده.

## ارزیابی

آزمون ۸۰٪، پروژه ۸۰/۱۰۰. برای قبولی باید بتوانی یک مسیر ارتباطی را از نام دامنه تا برنامهٔ مقصد به زبان ساده ترسیم و لایه‌های اصلی آن را توضیح بدهی.

## واژگان هفته

Packet، Frame، Segment، Encapsulation، OSI، TCP/IP، MAC Address، ARP، Switch، Router، IPv4، IPv6، CIDR، Subnet Mask، Gateway، NAT، DNS، DHCP، Port، Socket، TCP، UDP، TLS، Routing Table.

## منابع

- [RFC Editor](https://www.rfc-editor.org/) — استانداردهای پروتکل‌ها
- [RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 768 — UDP](https://www.rfc-editor.org/rfc/rfc768)
- [RFC 1035 — DNS](https://www.rfc-editor.org/rfc/rfc1035)
- [Wireshark User Guide](https://www.wireshark.org/docs/wsug_html_chunked/) — فقط برای مشاهدهٔ ترافیک متعلق به خودت
