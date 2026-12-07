---
title: "کانفیگ‌ها"
desc: "قالب پروفایل SKIPI: بخش‌ها، کلیدها، گروه‌های سرور و لینک‌های وارد کردن."
order: 2
group: reference
---

پروفایل (کانفیگ) یک فایل متنی است که شامل قوانین مسیریابی، گروه‌های سرور، DNS و تنظیمات می‌شود. قالب آن از Shadowrocket گرفته شده است: بخش‌هایی در کروشه و خط‌هایی در داخل آن‌ها. SKIPI برای هر چیزی که در Shadowrocket نیست، بخش اختصاصی `[SKIPI]` را اضافه کرده است. فایل را می‌توان دستی نوشت، در برنامه ویرایش کرد یا از اشتراک تحویل داد.

## ساختار کلی

```
# profile-name: My profile

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Host]
router.lan = 192.168.1.1

[Proxy Group]
Auto = url-test, Server A, Server B, url=https://www.gstatic.com/generate_204, interval=300

[Rule]
GEOIP,private,DIRECT
GEOIP,ir,DIRECT
FINAL,Auto

[SKIPI]
profile-name = My profile
sniffing = true
```

- خطوطی که با `#` یا `;` شروع شوند توضیح (کامنت) هستند.
- هر چیزِ بدون نام بخش که بالای اولین `[Section]` باشد نادیده گرفته می‌شود.
- نام بخش‌ها به حروف بزرگ و کوچک حساس نیستند.
- بخش‌هایی که SKIPI اعمال نمی‌کند (`[MITM]`، `[Script]`، `[Header Rewrite]`) هنگام ویرایش بدون تغییر حفظ می‌شوند. پروفایلی که از Shadowrocket آمده باشد با ویرایش در SKIPI این بخش‌ها را از دست نمی‌دهد.
- ویرایش‌ها در برنامه نقطه‌ای هستند: فقط یک خط تغییر می‌کند و کامنت‌ها و بخش‌های دیگر سر جای خود می‌مانند.
- خطی که تجزیه نشود به‌صورت متن حفظ می‌شود و در تشخیص‌ها هشدار نشان داده می‌شود.

<figure class="doc-shot">
<img src="../../../shots/config_editor.webp" alt="ویرایشگر پروفایل در برنامه" width="640" height="1428" loading="lazy" decoding="async" />
<figcaption>ویرایشگر پروفایل در برنامه</figcaption>
</figure>

## [General]

| کلید | مقدار |
|---|---|
| `dns-server` | سرورهای DNS با کاما جدا می‌شوند. مقدار `system` نادیده گرفته می‌شود |
| `ipv6` | `true` یا `false`: آیا از IPv6 استفاده شود |
| `prefer-ipv6` | `true` یا `false`: هنگام انتخاب آدرس IPv6 ترجیح داده شود |

مقادیر منطقی همه‌جا به شکل `true`، `yes`، `1` و `false`، `no`، `0` پذیرفته می‌شوند. مقدار نامفهوم با تنظیم برنامه جایگزین می‌شود.

سرورهای DNS به شکل آدرس IP و DoH (`https://.../dns-query`) پشتیبانی می‌شوند. هستهٔ Xray از DNS-over-TLS و DNS-over-QUIC پشتیبانی نمی‌کند، بنابراین چنین ورودی‌هایی کار نخواهند کرد.

## [Host]

آدرس‌های ثابت برای نام‌ها - معادل فایل hosts:

```
[Host]
router.lan = 192.168.1.1
example.com = server:93.184.216.34
```

پیشوند `server:` در مقدار حذف می‌شود. اگر همین داده‌ها با کلید `dns-hosts` در `[SKIPI]` هم تعیین شده باشند، آن کلید اولویت دارد.

## [Rule]

قوانین مسیریابی. راهنمای کامل انواع، سیاست‌ها و ترتیب در بخش [مسیریابی](../routing/) است.

## [Proxy Group]

گروه از میان چند سرور یکی را انتخاب می‌کند. نحو:

```
Name = type, member, member, key=value, ...
```

اعضا نام سرورهای اشتراک‌ها و سرورهای دستی شما هستند (بدون حساسیت به حروف بزرگ و کوچک). نامی که کاما داشته باشد کار نمی‌کند: کاما مقادیر را از هم جدا می‌کند.

### انواع

| نوع | کاربرد |
|---|---|
| `select` | خودتان دستی انتخاب می‌کنید |
| `url-test` | خودش سروری با بهترین پاسخ را برمی‌دارد |
| `fallback` | بر اساس تأخیر انتخاب می‌کند؛ تا وقتی نتیجهٔ بررسی نیست، اولین سرور فهرست را به کار می‌برد |
| `least-load` | در حال حاضر آن هم کم‌تأخیرترین سرور را برمی‌دارد |
| `load-balance` | انتخاب تصادفی از فهرست |
| `round-robin` | به‌نوبت |

نام‌های معادل: `leastping` برای `url-test`، `random` برای `load-balance`، `leastload` برای `least-load` و `roundrobin` برای `round-robin`. نوع ناشناخته `select` خوانده می‌شود. همهٔ گروه‌های خودکار پروفایل یک بررسی سلامت مشترک دارند: اولین `url` تعیین‌شده و کوتاه‌ترین `interval`. در `url-test`، `fallback` و `least-load` حداکثر ۱۶ سرور سریع‌تر شرکت می‌کنند. در `fallback` اولین سرور فهرست همیشه در گروه می‌ماند.

### پارامترهای بررسی

برای همهٔ انواع به‌جز `select` لازم هستند:

| کلید | معنی |
|---|---|
| `url` | آدرسی که برای سنجش پاسخ بررسی می‌شود، مثلاً `https://www.gstatic.com/generate_204` |
| `interval` | هر چند وقت یک بار بررسی شود، بر حسب ثانیه |
| `timeout` | از ۱ تا ۳۰ ثانیه (پیش‌فرض ۵). مقدار ذخیره می‌شود، اما Xray فعلاً همیشه ۵ ثانیه منتظر می‌ماند |

### پارامترهای SKIPI

| کلید | معنی |
|---|---|
| `skipi-display` | گروه کجا در صفحهٔ اصلی نشان داده شود: `never` (پیش‌فرض)، `always`، `active_config` (فقط وقتی این پروفایل فعال است) |
| `skipi-burst-probe` | `true` (پیش‌فرض) یا `false`. در پروفایل ذخیره می‌شود ولی فعلاً اثری بر تونل ندارد |

گروه را می‌توان به‌عنوان سیاست در هر قانون به کار برد:

```
[Rule]
GEOSITE,openai,Auto
```

## [SKIPI]

بخشی برای تنظیماتی که در Shadowrocket نیست. قالب همان است: `key = value`. کلیدی که چند بار بیاید به ترتیب فایل می‌ماند، و برای مقادیر تکی آخرین مقدار معتبر است. فهرست‌ها (مثلاً بسته‌های برنامه) با تکرار کلید تعیین می‌شوند.

اگر کلیدی نباشد، تنظیم برنامه به کار می‌رود. وقتی SKIPI پروفایل را ذخیره می‌کند، مقادیر فعلی را به‌طور کامل در `[SKIPI]` می‌نویسد.

### پروفایل و به‌روزرسانی

| کلید | مقدار |
|---|---|
| `profile-name` | نام پروفایل |
| `profile-update-url` | آدرسی که پروفایل از آن به‌روز می‌شود |
| `profile-update-locked` | `true`: به‌روزرسانی پروفایل از آدرس قفل شود |
| `profile-auto-update` | `true` یا `false`: به‌طور خودکار به‌روز شود |
| `profile-update-interval` | فاصلهٔ به‌روزرسانی بر حسب ساعت |

### برنامه‌ها (اندروید)

| کلید | مقدار |
|---|---|
| `per-app-mode` | `global` (همهٔ ترافیک)، `blacklist` (به‌جز برنامه‌های انتخاب‌شده)، `whitelist` (فقط برنامه‌های انتخاب‌شده) |
| `per-app-package` | شناسهٔ بسته، مثلاً `org.telegram.messenger`. کلید برای هر برنامه تکرار می‌شود |

### ترافیک

| کلید | پیش‌فرض | مقدار |
|---|---|---|
| `sniffing` | `true` | تشخیص پروتکل و دامنه از روی بسته‌های اول |
| `sniffing-route-only` | `true` | نتیجه فقط برای مسیریابی به کار رود و آدرس مقصد عوض نشود |
| `mux` | `false` | چندگانه‌سازی اتصال‌ها |
| `mux-concurrency` | `8` | تعداد جریان‌ها در یک اتصال |
| `mux-xudp-concurrency` | `16` | همان برای XUDP |
| `mux-udp-443` | `0` | حالت UDP روی پورت 443 |
| `fragment` | `false` | تکه‌تکه کردن بسته‌های دست‌دهی |
| `fragment-packets` | `tlshello` | کدام بسته‌ها تکه شوند |
| `fragment-length` | `100-200` | اندازهٔ تکه‌ها |
| `fragment-interval` | `10-20` | مکث بین تکه‌ها، میلی‌ثانیه |
| `route-domain-strategy` | `AsIs` | `AsIs`، `IPIfNonMatch`، `IPOnDemand`، به [مسیریابی](../routing/) نگاه کنید |

### DNS

| کلید | پیش‌فرض | مقدار |
|---|---|---|
| `proxy-dns` | `https://8.8.8.8/dns-query` | DNS برای ترافیکی که از پراکسی می‌گذرد. چند مقدار با کاما |
| `direct-dns` | `https://1.1.1.1/dns-query`، `https://8.8.8.8/dns-query` | DNS برای ترافیک مستقیم |
| `direct-dns-domains` | خالی | دامنه‌هایی که همیشه با `direct-dns` تفکیک می‌شوند. قالب‌ها: `domain:x`، `full:x`، `keyword:x`، `regexp:x`، `geosite:x`، `ext:...` یا نام ساده |
| `dns-hosts` | خالی | آدرس‌های دائمی `domain: address[,address]`. کلید تکرار می‌شود |
| `tun-dns` | `8.8.8.8` | آدرس DNS داخل تونل |
| `vpn-local-dns` | `true` | سرور DNS محلی داخل VPN |
| `fake-dns` | `false` | FakeDNS: آدرس‌های ساختگی بدهد تا از روی آن‌ها دامنه شناخته شود |
| `fake-dns-ip-pool` | `198.18.0.0/15` | بازهٔ آدرس‌های FakeDNS |
| `fake-dns-pool-size` | `65535` | اندازهٔ استخر |
| `resolve-proxy-server-domain` | `true` | در پروفایل ذخیره می‌شود، اما فعلاً اثری ندارد |
| `direct-dns-fallback-proxy` | `true` | در پروفایل ذخیره می‌شود، اما فعلاً اثری ندارد |

اگر `proxy-dns` یا `direct-dns` در `[SKIPI]` تعیین شده باشند، بر `dns-server` در `[General]` مقدم هستند.

هر دامنه با همان DNSی تفکیک می‌شود که با مسیر ترافیکش در قوانین جور است. دامنه‌ای که در قانونی با `DIRECT` آمده به `direct-dns` می‌رود و دامنه‌ای که در قانونی با پراکسی یا گروه آمده به `proxy-dns`. اگر قوانین با `FINAL,DIRECT` تمام شوند، بقیهٔ دامنه‌ها هم با `direct-dns` تفکیک می‌شوند. به این ترتیب ارائه‌دهندهٔ اینترنت نام سایت‌هایی را که از پراکسی می‌روند نمی‌بیند و سایت‌هایی که مستقیم می‌روند نشانی‌های منطقهٔ شما را می‌گیرند.

فقط قوانین دامنه حساب می‌شوند. اگر قانونی فقط بخشی از ترافیک یک دامنه را مستقیم بفرستد (پورت، نوع شبکه یا پروتکل دارد)، دامنه باز هم با `proxy-dns` تفکیک می‌شود، چون بخشی از اتصال‌هایش ممکن است از پراکسی برود.

### شبکه

| کلید | مقدار |
|---|---|
| `network-activation` | `true`: این پروفایل در شبکهٔ انتخاب‌شده به‌طور خودکار روشن شود |
| `network-transport` | `wifi` یا `cellular` (همچنین `mobile`) |

### فایل‌های geosite و geoip

| کلید | مقدار |
|---|---|
| `resource-source` | شمارهٔ منبع: `0` Loyalsoldier، `1` v2fly، `2` Chocolate4U، `3` RunetFreedom، `4` Roscomvpn، `5` آدرس‌های دلخواه |
| `resource-geoip-url`، `resource-geosite-url` | آدرس فایل‌ها وقتی `resource-source = 5` است |
| `resource-geoip-cn-private-url` | آدرس geoip سبک |
| `resource-direct-cidr-ipv4-url`، `resource-direct-cidr-ipv6-url` | فهرست زیرشبکه‌ها برای ترافیک مستقیم |
| `resource-user-agent` | User-Agent هنگام دانلود |
| `resource-auto-update` | به‌روزرسانی خودکار |
| `resource-update-interval` | فاصله بر حسب ساعت (پیش‌فرض 24) |
| `resource-custom-file` | فایل دلخواه شما برای `ext:`. کلید تکرار می‌شود |

## لینک‌های وارد کردن

پروفایل با لینکی اضافه می‌شود که می‌توان آن را در QR، دکمهٔ یک وب‌سایت یا هدر اشتراک گذاشت.

| لینک | عمل |
|---|---|
| `skipi://conf/add/<data>` | افزودن پروفایل |
| `skipi://conf/onadd/<data>` | افزودن و فعال کردن |
| `skipi://routing/add/<data>`، `skipi://routing/onadd/<data>` | همان با نام دیگر |
| `skipi://add/<address>` | افزودن اشتراک یا سرور |
| `skipi://import/<address>` | همان |
| `skipi://open`، `skipi://close` | باز کردن برنامه، بستن آن |
| `skipi://connect`، `skipi://disconnect`، `skipi://toggle` | روشن کردن، خاموش کردن، تغییر حالت |
| `skipi://theme/<کد>` | افزودن پوستهٔ رنگی (پس از تأیید) |

`skipi://close` هم فقط وقتی کنترل خارجی روشن باشد اجرا می‌شود. [اندروید](../android/) و [کامپیوتر](../desktop/) را ببینید.

`<data>` یعنی Base64 محتوای پروفایل، یا آدرس `http(s)://` که پروفایل از آن دانلود می‌شود، یا خود متن. اگر داده شبیه Base64 باشد رمزگشایی می‌شود، وگرنه همان‌طور که هست برداشته می‌شود. علامت `+` در داده به فاصله تبدیل نمی‌شود.

دستوراتی که محتوای برنامه را تغییر می‌دهند (`add`، `import`، `conf`، `routing`) همیشه نیاز به تأیید دارند: هر وب‌سایتی می‌تواند چنین لینکی بفرستد و کاربر باید ببیند از کجا آمده است. دستورات کنترل تونل (`connect`، `disconnect`، `toggle`) فقط وقتی اجرا می‌شوند که در تنظیمات کنترل خارجی فعال باشد: روی کامپیوتر «کنترل خارجی» و روی اندروید «کنترل پخش».

## قالب‌هایی که به پروفایل تبدیل می‌شوند

علاوه بر قالب SKIPI، می‌توان در کادر وارد کردن این‌ها را چسباند:

- کل یک پروفایل Shadowrocket؛
- JSON مسیریابی Happ و Incy (با کلید `RouteOrder` و یکی از `DirectSites`، `ProxySites`، `BlockSites`، `DirectIp`، `ProxyIp`، `BlockIp` شناخته می‌شود)؛
- آرایهٔ قوانین v2rayNG.

قالب به‌طور خودکار تشخیص داده می‌شود. چگونگی تبدیل قوانین در [مسیریابی](../routing/) شرح داده شده است.

### JSON مربوط به Happ و Incy

فیلدهایی که SKIPI می‌خواند:

| فیلد | به کجا می‌رود |
|---|---|
| `Name` | `profile-name` |
| `RouteOrder` | ترتیب گروه‌ها، مثلاً `block-proxy-direct` |
| `GlobalProxy` | با `true` (پیش‌فرض) `FINAL,PROXY` و با `false` `FINAL,DIRECT` |
| `BlockSites`، `ProxySites`، `DirectSites`، `BlockIp`، `ProxyIp`، `DirectIp` | قوانین `[Rule]` |
| `RemoteDNSType`، `RemoteDNSDomain`، `RemoteDNSIP`، `RemoteDns` | `proxy-dns` |
| `DomesticDNSType`، `DomesticDNSDomain`، `DomesticDNSIP`، `DomesticDns` | `direct-dns` |
| `DnsHosts` | `dns-hosts` |
| `FakeDNS` | `fake-dns` |
| `DomainStrategy` | `route-domain-strategy` |
| `Geoipurl`، `Geositeurl` | `resource-geoip-url`، `resource-geosite-url` (منبع مناسب یا آدرس‌های دلخواه انتخاب می‌شود) |

سرورهای DNS که هستهٔ Xray نمی‌تواند به کار ببرد (DoT، و DoQ بدون آدرس مستقیم) منتقل نمی‌شوند: به‌جای آن‌ها یک آدرس IP معمولی از همان بلوک گرفته می‌شود.

## پروفایل حداقلی

```
[Rule]
GEOIP,private,DIRECT
FINAL,PROXY
```

همین کافی است. بقیهٔ موارد مقادیر پیش‌فرض هستند.

## پروفایل «فقط ایران مستقیم»

```
# profile-name: Iran direct

[General]
dns-server = 94.140.14.14,94.140.15.15
ipv6 = true

[Rule]
GEOIP,private,DIRECT
NETWORK,udp,REJECT // No QUIC
GEOSITE,category-ads-all,REJECT
GEOIP,ir,DIRECT
FINAL,PROXY

[SKIPI]
profile-name = Iran direct
route-domain-strategy = IPIfNonMatch
```
