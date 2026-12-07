// Строки для скачивания, поиска, инструментов, истории версий и страницы 404.
import type { Lang } from './index';

const ru = {
  dl: {
    version: 'Версия', other: 'Другие файлы', whatsNew: 'Что нового',
    helpTitle: 'Если система предупреждает при установке',
    help: [
      { title: 'Windows SmartScreen', text: 'Установщик пока не подписан. В окне «Система Windows защитила ваш компьютер» нажмите «Подробнее», затем «Выполнить в любом случае».' },
      { title: 'macOS Gatekeeper', text: 'Сборка не подписана и не нотаризована. Попробуйте открыть приложение, затем зайдите в «Системные настройки», «Конфиденциальность и безопасность» и нажмите «Всё равно открыть». Если macOS пишет, что приложение повреждено, выполните в терминале:', code: 'xattr -cr /Applications/SKIPI.app' },
      { title: 'Android', text: 'Система попросит разрешить установку из этого источника: разрешите её для браузера, которым скачан файл.' },
      { title: 'Проверка файла', text: 'Сравните SHA-256 скачанного файла со значением из списка «Другие файлы».', code: 'certutil -hashfile ФАЙЛ SHA256   # Windows\nsha256sum ФАЙЛ                   # Linux\nshasum -a 256 ФАЙЛ               # macOS' },
    ],
  },
  docs: {
    search: 'Поиск по документации', empty: 'Ничего не найдено', toc: 'На этой странице', copy: 'Копировать', copied: 'Скопировано',
    edit: 'Править эту страницу на GitHub', anchor: 'Ссылка на раздел',
    groups: { start: 'Начало', app: 'Приложение', reference: 'Конфиги и провайдерам' },
  },
  tools: {
    nav: 'инструменты', metaTitle: 'Инструменты SKIPI', metaDesc: 'Конструктор профиля маршрутизации и генератор ссылок SKIPI. Всё считается в вашем браузере.',
    title: 'Инструменты', lead: 'Всё считается в вашем браузере: введённые адреса никуда не отправляются.',
    builder: 'Конструктор профиля', builderLead: 'Выберите, что куда отправлять, и получите профиль для SKIPI.',
    name: 'Название', lan: 'Локальная сеть напрямую', ads: 'Блокировать рекламу', quic: 'Блокировать QUIC (UDP 443)',
    torrent: 'BitTorrent', torrentOff: 'как остальной трафик', direct: 'напрямую', block: 'блокировать',
    country: 'Страна напрямую', none: 'нет', countries: { ru: 'Россия', cn: 'Китай', ir: 'Иран' },
    customDirect: 'Свои адреса напрямую', customProxy: 'Свои адреса через прокси', customBlock: 'Свои адреса блокировать',
    customHint: 'По одному в строке: домен или подсеть', rest: 'Весь остальной трафик', viaProxy: 'через прокси',
    skipped: 'Пропущены строки, которые не похожи на домен или подсеть:',
    result: 'Профиль', link: 'Ссылка для импорта', download: 'Открыть в SKIPI', save: 'Копировать профиль', copy: 'Копировать ссылку',
    qrBig: 'Профиль слишком большой для QR-кода. Используйте ссылку.',
    links: 'Генератор ссылок', linksLead: 'Для сервисов и тех, кто раздаёт подписку: ссылка «добавить в один клик» и QR-код.',
    url: 'Адрес подписки', subName: 'Название (для ссылки Clash)', badUrl: 'Введите адрес, который начинается с https:// или http://',
    httpWarn: 'Android принимает ссылки из внешних источников только с https.',
    skipiLink: 'Ссылка SKIPI', clashLink: 'Ссылка Clash (SKIPI тоже её понимает)',
  },
  changelog: { nav: 'что нового', metaTitle: 'Что нового в SKIPI', title: 'Что нового', lead: 'Последние версии из релизов на GitHub. Тексты приведены как есть.', pre: 'предварительная', files: 'Файлы релиза', none: 'Список релизов сейчас недоступен.', all: 'Все релизы на GitHub' },
  notFound: { title: 'Страница не найдена', text: 'Такого адреса нет. Возможно, страницу перенесли.', home: 'На главную', docs: 'Документация' },
};

export type Extra = typeof ru;

const en: Extra = {
  dl: {
    version: 'Version', other: 'Other files', whatsNew: "What's new",
    helpTitle: 'If your system warns you during installation',
    help: [
      { title: 'Windows SmartScreen', text: 'The installer is not signed yet. In the "Windows protected your PC" window press "More info", then "Run anyway".' },
      { title: 'macOS Gatekeeper', text: 'The build is not signed or notarized. Try to open the app, then go to "System Settings", "Privacy & Security" and press "Open Anyway". If macOS says the app is damaged, run this in the terminal:', code: 'xattr -cr /Applications/SKIPI.app' },
      { title: 'Android', text: 'The system asks to allow installation from this source: allow it for the browser that downloaded the file.' },
      { title: 'Verify the file', text: 'Compare the SHA-256 of the downloaded file with the value in "Other files".', code: 'certutil -hashfile FILE SHA256   # Windows\nsha256sum FILE                   # Linux\nshasum -a 256 FILE               # macOS' },
    ],
  },
  docs: {
    search: 'Search the docs', empty: 'Nothing found', toc: 'On this page', copy: 'Copy', copied: 'Copied',
    edit: 'Edit this page on GitHub', anchor: 'Link to this section',
    groups: { start: 'Getting started', app: 'The app', reference: 'Configs and providers' },
  },
  tools: {
    nav: 'tools', metaTitle: 'SKIPI tools', metaDesc: 'SKIPI routing profile builder and link generator. Everything runs in your browser.',
    title: 'Tools', lead: 'Everything runs in your browser: the addresses you type are not sent anywhere.',
    builder: 'Profile builder', builderLead: 'Choose what goes where and get a profile for SKIPI.',
    name: 'Name', lan: 'Local network direct', ads: 'Block ads', quic: 'Block QUIC (UDP 443)',
    torrent: 'BitTorrent', torrentOff: 'like other traffic', direct: 'direct', block: 'block',
    country: 'Country direct', none: 'none', countries: { ru: 'Russia', cn: 'China', ir: 'Iran' },
    customDirect: 'Your addresses: direct', customProxy: 'Your addresses: proxy', customBlock: 'Your addresses: block',
    customHint: 'One per line: a domain or a subnet', rest: 'All other traffic', viaProxy: 'through the proxy',
    skipped: 'Skipped lines that do not look like a domain or subnet:',
    result: 'Profile', link: 'Import link', download: 'Open in SKIPI', save: 'Copy profile', copy: 'Copy link',
    qrBig: 'The profile is too large for a QR code. Use the link.',
    links: 'Link generator', linksLead: 'For services and anyone sharing a subscription: a one-click add link and a QR code.',
    url: 'Subscription address', subName: 'Name (for the Clash link)', badUrl: 'Enter an address starting with https:// or http://',
    httpWarn: 'Android accepts links from outside the app only with https.',
    skipiLink: 'SKIPI link', clashLink: 'Clash link (SKIPI understands it too)',
  },
  changelog: { nav: "what's new", metaTitle: "What's new in SKIPI", title: "What's new", lead: 'Recent versions from the GitHub releases. Texts are shown as published.', pre: 'pre-release', files: 'Release files', none: 'The release list is unavailable right now.', all: 'All releases on GitHub' },
  notFound: { title: 'Page not found', text: 'There is nothing at this address. The page may have moved.', home: 'Home', docs: 'Documentation' },
};

const zh: Extra = {
  dl: {
    version: '版本', other: '其他文件', whatsNew: '更新内容',
    helpTitle: '安装时系统弹出警告怎么办',
    help: [
      { title: 'Windows SmartScreen', text: '安装程序尚未签名。在“Windows 已保护你的电脑”窗口中点击“更多信息”，再点击“仍要运行”。' },
      { title: 'macOS Gatekeeper', text: '安装包未签名、未公证。先尝试打开应用，然后进入“系统设置”的“隐私与安全性”，点击“仍要打开”。如果提示应用已损坏，请在终端执行：', code: 'xattr -cr /Applications/SKIPI.app' },
      { title: 'Android', text: '系统会请求允许安装来自此来源的应用：请对下载文件所用的浏览器授权。' },
      { title: '校验文件', text: '将下载文件的 SHA-256 与“其他文件”中的值对比。', code: 'certutil -hashfile 文件 SHA256   # Windows\nsha256sum 文件                   # Linux\nshasum -a 256 文件               # macOS' },
    ],
  },
  docs: {
    search: '搜索文档', empty: '没有结果', toc: '本页内容', copy: '复制', copied: '已复制',
    edit: '在 GitHub 上编辑本页', anchor: '本节链接',
    groups: { start: '入门', app: '应用', reference: '配置与服务商' },
  },
  tools: {
    nav: '工具', metaTitle: 'SKIPI 工具', metaDesc: 'SKIPI 路由配置生成器与链接生成器，全部在浏览器中完成。',
    title: '工具', lead: '全部在你的浏览器中计算：输入的地址不会发送到任何地方。',
    builder: '配置生成器', builderLead: '选择流量去向，生成 SKIPI 配置。',
    name: '名称', lan: '局域网直连', ads: '拦截广告', quic: '阻止 QUIC（UDP 443）',
    torrent: 'BitTorrent', torrentOff: '与其他流量相同', direct: '直连', block: '拦截',
    country: '国家直连', none: '无', countries: { ru: '俄罗斯', cn: '中国', ir: '伊朗' },
    customDirect: '自定义地址：直连', customProxy: '自定义地址：代理', customBlock: '自定义地址：拦截',
    customHint: '每行一个：域名或网段', rest: '其余流量', viaProxy: '走代理',
    skipped: '以下行不像域名或网段，已忽略：',
    result: '配置', link: '导入链接', download: '在 SKIPI 中打开', save: '复制配置', copy: '复制链接',
    qrBig: '配置过大，无法生成二维码，请使用链接。',
    links: '链接生成器', linksLead: '供服务商或分享订阅的人使用：一键添加链接和二维码。',
    url: '订阅地址', subName: '名称（用于 Clash 链接）', badUrl: '请输入以 https:// 或 http:// 开头的地址',
    httpWarn: 'Android 只接受 https 的外部链接。',
    skipiLink: 'SKIPI 链接', clashLink: 'Clash 链接（SKIPI 同样支持）',
  },
  changelog: { nav: '更新内容', metaTitle: 'SKIPI 更新内容', title: '更新内容', lead: '来自 GitHub 发布页的最近版本，文字按原文显示。', pre: '预发布', files: '发布文件', none: '暂时无法获取发布列表。', all: 'GitHub 上的全部版本' },
  notFound: { title: '页面不存在', text: '该地址没有内容，页面可能已移动。', home: '返回首页', docs: '文档' },
};

const fa: Extra = {
  dl: {
    version: 'نسخه', other: 'فایل‌های دیگر', whatsNew: 'تازه‌ها',
    helpTitle: 'اگر سیستم هنگام نصب هشدار داد',
    help: [
      { title: 'Windows SmartScreen', text: 'نصب‌کننده هنوز امضا ندارد. در پنجرهٔ «Windows protected your PC» روی «More info» و سپس «Run anyway» بزنید.' },
      { title: 'macOS Gatekeeper', text: 'این نسخه امضا و تأیید نشده است. برنامه را یک بار باز کنید، سپس در «System Settings» بخش «Privacy & Security» دکمهٔ «Open Anyway» را بزنید. اگر macOS گفت برنامه خراب است، این را در ترمینال اجرا کنید:', code: 'xattr -cr /Applications/SKIPI.app' },
      { title: 'اندروید', text: 'سیستم اجازهٔ نصب از این منبع را می‌خواهد: برای مرورگری که فایل را دانلود کرده اجازه دهید.' },
      { title: 'بررسی فایل', text: 'مقدار SHA-256 فایل دانلودشده را با مقدار بخش «فایل‌های دیگر» مقایسه کنید.', code: 'certutil -hashfile FILE SHA256   # Windows\nsha256sum FILE                   # Linux\nshasum -a 256 FILE               # macOS' },
    ],
  },
  docs: {
    search: 'جست‌وجو در مستندات', empty: 'چیزی پیدا نشد', toc: 'در این صفحه', copy: 'کپی', copied: 'کپی شد',
    edit: 'ویرایش این صفحه در GitHub', anchor: 'پیوند این بخش',
    groups: { start: 'شروع', app: 'برنامه', reference: 'کانفیگ و ارائه‌دهندگان' },
  },
  tools: {
    nav: 'ابزارها', metaTitle: 'ابزارهای SKIPI', metaDesc: 'سازندهٔ پروفایل مسیریابی و لینک برای SKIPI. همه‌چیز در مرورگر شما انجام می‌شود.',
    title: 'ابزارها', lead: 'همه‌چیز در مرورگر شما محاسبه می‌شود و نشانی‌هایی که وارد می‌کنید جایی فرستاده نمی‌شوند.',
    builder: 'سازندهٔ پروفایل', builderLead: 'مشخص کنید هر ترافیک کجا برود و پروفایل SKIPI بگیرید.',
    name: 'نام', lan: 'شبکهٔ محلی مستقیم', ads: 'مسدود کردن تبلیغات', quic: 'مسدود کردن QUIC (UDP 443)',
    torrent: 'BitTorrent', torrentOff: 'مانند بقیهٔ ترافیک', direct: 'مستقیم', block: 'مسدود',
    country: 'کشور مستقیم', none: 'هیچ‌کدام', countries: { ru: 'روسیه', cn: 'چین', ir: 'ایران' },
    customDirect: 'نشانی‌های شما: مستقیم', customProxy: 'نشانی‌های شما: پروکسی', customBlock: 'نشانی‌های شما: مسدود',
    customHint: 'هر خط یک دامنه یا زیرشبکه', rest: 'بقیهٔ ترافیک', viaProxy: 'از پروکسی',
    skipped: 'خط‌هایی که دامنه یا زیرشبکه نبودند نادیده گرفته شدند:',
    result: 'پروفایل', link: 'لینک وارد کردن', download: 'باز کردن در SKIPI', save: 'کپی پروفایل', copy: 'کپی لینک',
    qrBig: 'پروفایل برای کد QR بزرگ است. از لینک استفاده کنید.',
    links: 'سازندهٔ لینک', linksLead: 'برای سرویس‌ها و کسانی که اشتراک می‌دهند: لینک افزودن با یک کلیک و کد QR.',
    url: 'نشانی اشتراک', subName: 'نام (برای لینک Clash)', badUrl: 'نشانی‌ای وارد کنید که با https:// یا http:// شروع شود',
    httpWarn: 'اندروید لینک‌های بیرونی را فقط با https می‌پذیرد.',
    skipiLink: 'لینک SKIPI', clashLink: 'لینک Clash (SKIPI هم آن را می‌شناسد)',
  },
  changelog: { nav: 'تازه‌ها', metaTitle: 'تازه‌های SKIPI', title: 'تازه‌ها', lead: 'آخرین نسخه‌ها از ریلیزهای GitHub. متن‌ها همان‌طور که منتشر شده‌اند نمایش داده می‌شوند.', pre: 'پیش‌انتشار', files: 'فایل‌های ریلیز', none: 'فهرست ریلیزها فعلاً در دسترس نیست.', all: 'همهٔ ریلیزها در GitHub' },
  notFound: { title: 'صفحه پیدا نشد', text: 'در این نشانی چیزی نیست. شاید صفحه جابه‌جا شده باشد.', home: 'صفحهٔ اصلی', docs: 'مستندات' },
};

const all: Record<Lang, Extra> = { ru, en, zh, fa };
export const x = (lang: Lang): Extra => all[lang];
