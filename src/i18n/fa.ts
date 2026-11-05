import type ru from './ru';

const fa: typeof ru = {
  meta: {
    title: 'SKIPI - کلاینت پراکسی و تونل',
    description:
      'SKIPI یک کلاینت متن‌باز برای پراکسی و تونل است: VLESS Reality، Hysteria 2، WireGuard و AmneziaWG. زنجیره سرورها، قوانین مسیریابی، اندروید، ویندوز، لینوکس و macOS.',
  },
  nav: { features: 'امکانات', protocols: 'پروتکل‌ها', themes: 'تم‌ها', download: 'دانلود', source: 'سورس', docs: 'مستندات' },
  hero: {
    title: 'مسیری آزاد\nبرای هر بسته',
    lead: 'VLESS، Hysteria 2، WireGuard و AmneziaWG در یک برنامه. سرورها زنجیره می‌شوند و قوانین تعیین می‌کنند کدام ترافیک از پراکسی برود.',
    ctaPrimary: 'دانلود SKIPI',
    ctaSecondary: 'داخلش چیست',
  },
  protocols: {
    title: 'هفت پروتکل، یک کلاینت',
    lead: 'سرورها با لینک یا اشتراک وارد می‌شوند. بعد از آن، با هر پروتکلی که باشند، یکسان با آن‌ها کار می‌کنید.',
    items: [
      { name: 'VLESS', note: 'Reality، XTLS Vision، TLS' },
      { name: 'VMess', note: 'TCP، WebSocket، gRPC، HTTP/2، mKCP' },
      { name: 'Trojan', note: 'TLS روی TCP، WebSocket، gRPC' },
      { name: 'Shadowsocks', note: 'رمزهای AEAD و SS-2022 مبتنی بر blake3' },
      { name: 'Hysteria 2', note: 'UDP و QUIC' },
      { name: 'WireGuard', note: 'تونل ساده UDP' },
      { name: 'AmneziaWG', note: 'هدرهای دلخواه و بسته‌های زائد در برابر DPI' },
    ],
    extra: 'همچنین SOCKS5، HTTP و پیکربندی‌های دلخواه Xray با JSON.',
  },
  chains: {
    title: 'زنجیره سرورها و انتخاب خودکار',
    lead: 'سرورها را می‌توان زنجیره کرد: ترافیک پشت سر هم از چند گره می‌گذرد. گروه خودش سروری با کمترین تأخیر را انتخاب می‌کند.',
    you: 'شما',
    hop1: 'سرور A',
    hop2: 'سرور B',
    site: 'سایت',
    groupTitle: 'گروه "خودکار"',
    groupNote: 'انتخاب بر اساس تأخیر',
    unit: 'ms',
  },
  routing: {
    rulesTitle: 'قوانین',
    trafficTitle: 'درخواست‌ها',
    lanes: { DIRECT: 'مستقیم', PROXY: 'از پراکسی', REJECT: 'مسدود' },
    points: [
      'قالب Shadowrocket (.conf)، فهرست دامنه‌ها، GeoIP و GeoSite.',
      'ویرایشگر بصری و قوانین AND و OR.',
      'وارد کردن قوانین از v2rayNG.',
    ],
  },
  showcase: {
    title: 'ظاهر برنامه',
    tags: ['v2rayNG', 'Clash', 'Clash Meta', 'Base64'],
    steps: [
      { title: 'سرورها و اشتراک‌ها', text: 'اشتراک را با یک لینک وارد کنید. تأخیر هر سرور نمایش داده می‌شود و ترافیک و تاریخ انقضا روی کارت اشتراک است.' },
      { title: 'قوانین مسیریابی', text: 'هر درخواست از بالا به پایین با فهرست قوانین مقایسه می‌شود و از اولین قانون منطبق پیروی می‌کند.' },
      { title: 'ظاهر', text: 'تم‌ها و رنگ‌های تأکیدی، و در اندروید نماد برنامه هم. روی یک رنگ بزنید: برنامه هم همین‌طور تغییر رنگ می‌دهد، و این سایت هم.' },
      { title: 'درباره', text: 'نسخه، کانال به‌روزرسانی و پیوند سورس. در تنظیمات بین stable و nightly جابه‌جا شوید.' },
    ],
  },
  themes: {
    names: { lime: 'لیمویی', emerald: 'زمرد', cyber: 'سایبر', nordic: 'نوردیک', sunset: 'غروب', stealth: 'استیلث' },
  },
  more: {
    title: 'جز اتصال چه کار دیگری می‌کند',
    items: [
      { title: 'فقط برنامه‌های انتخابی', text: 'در اندروید فقط برنامه‌هایی که علامت بزنید از پراکسی می‌گذرند.' },
      { title: 'TUN یا پراکسی سیستم', text: 'در ویندوز، لینوکس و macOS ترافیک از رابط TUN یا پراکسی سیستم می‌گذرد. از نوار سیستم هم می‌توان وصل شد.' },
      { title: 'بررسی‌ها', text: 'تأخیر سرور، سرعت، نشت DNS و IP خارجی.' },
      { title: 'خودکارسازی', text: 'اتصال خودکار بر اساس شبکه و به‌روزرسانی زمان‌بندی‌شده اشتراک‌ها و پایگاه‌های جغرافیایی.' },
      { title: 'پراکسی محلی', text: 'SOCKS و HTTP روی درگاه‌های جدا، هرکدام با حالت احراز هویت خودش.' },
      { title: 'پشتیبان‌گیری', text: 'پشتیبان‌گیری و بازیابی داده‌ها.' },
    ],
  },
  download: {
    title: 'دانلود SKIPI',
    lead: 'رایگان و بدون ثبت‌نام. نسخه‌ها در بخش Releases گیت‌هاب منتشر می‌شوند.',
    platforms: { android: 'Android', windows: 'Windows', linux: 'Linux', macos: 'macOS' },
    notes: {
      android: 'Android 7.0 و بالاتر',
      windows: 'TUN و پراکسی سیستم',
      linux: 'TUN و پراکسی سیستم',
      macos: 'Apple Silicon، نسخه هنوز امضا نشده است',
    },
    recommended: 'برای سیستم شما',
    get: 'دانلود',
    channels: 'کانال stable نسخه‌های آزمایش‌شده دارد و کانال nightly نسخه‌های پیش‌نمایش.',
    releases: 'همه نسخه‌ها در GitHub',
    telegram: 'کانال تلگرام',
  },
  docs: {
    metaTitle: 'مستندات SKIPI',
    metaDesc: 'راهنمای نصب و پیکربندی SKIPI.',
    title: 'مستندات',
    lead: 'راهنمای نصب و پیکربندی SKIPI.',
    soon: 'به‌زودی',
    menu: 'بخش‌ها',
    overview: 'نمای کلی',
    home: 'صفحه اصلی',
    sections: [
      { title: 'شروع سریع', text: 'نصب و اولین اتصال' },
      { title: 'سرورها و اشتراک‌ها', text: 'وارد کردن با لینک، قالب‌های اشتراک' },
      { title: 'مسیریابی', text: 'قوانین، GeoIP و GeoSite، ویرایشگر' },
      { title: 'برنامه‌ها', text: 'تونل جداگانه برای هر برنامه در اندروید' },
      { title: 'Windows، Linux، macOS', text: 'TUN، پراکسی سیستم، نوار سیستم' },
      { title: 'پراکسی محلی', text: 'SOCKS و HTTP، احراز هویت' },
      { title: 'پرسش‌های متداول', text: 'مشکلات رایج' },
    ],
  },
  footer: {
    tagline: 'کلاینتی متن‌باز برای پراکسی و تونل.',
    license: 'مجوز GPL-3.0',
    rights: 'سورس باز است و نسخه‌ها در GitHub منتشر می‌شوند.',
  },
};
export default fa;
