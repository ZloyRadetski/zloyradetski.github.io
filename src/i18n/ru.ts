export default {
  meta: {
    title: 'SKIPI — клиент для прокси и туннелей',
    description:
      'SKIPI — открытый клиент для прокси и туннелей: VLESS Reality, Hysteria 2, WireGuard, AmneziaWG. Цепочки серверов, правила маршрутизации, Android, Windows, Linux, macOS.',
  },
  nav: { features: 'Возможности', protocols: 'Протоколы', themes: 'Темы', download: 'Скачать', source: 'Исходники' },
  hero: {
    title: 'Свободный путь\nдля каждого пакета',
    lead: 'VLESS, Hysteria 2, WireGuard и AmneziaWG в одном приложении. Серверы собираются в цепочки, а правила решают, какой трафик идёт через прокси.',
    ctaPrimary: 'Скачать SKIPI',
    ctaSecondary: 'Что внутри',
  },
  protocols: {
    title: 'Семь протоколов, один клиент',
    lead: 'Серверы импортируются по ссылке или из подписки, дальше с ними работаешь одинаково, каким бы ни был протокол.',
    items: [
      { name: 'VLESS', note: 'Reality, XTLS Vision, TLS' },
      { name: 'VMess', note: 'TCP, WebSocket, gRPC, HTTP/2, mKCP' },
      { name: 'Trojan', note: 'TLS поверх TCP, WebSocket, gRPC' },
      { name: 'Shadowsocks', note: 'Шифры AEAD и SS-2022 на blake3' },
      { name: 'Hysteria 2', note: 'UDP и QUIC' },
      { name: 'WireGuard', note: 'Обычный UDP-туннель' },
      { name: 'AmneziaWG', note: 'Свои заголовки и мусорные пакеты против DPI' },
    ],
    extra: 'Также SOCKS5, HTTP и произвольные конфигурации Xray в JSON.',
  },
  chains: {
    title: 'Сервер за сервером, а выбор за группой',
    lead: 'Серверы объединяются в цепочки: трафик проходит через несколько узлов подряд. Группа сама выбирает сервер с минимальной задержкой.',
    you: 'Ты',
    hop1: 'Сервер A',
    hop2: 'Сервер B',
    site: 'Сайт',
    groupTitle: 'Группа «Авто»',
    groupNote: 'Выбирает по задержке',
    unit: 'мс',
  },
  routing: {
    rulesTitle: 'Правила',
    trafficTitle: 'Запросы',
    lanes: { DIRECT: 'Напрямую', PROXY: 'Через прокси', REJECT: 'Блок' },
    points: [
      'Формат Shadowrocket (.conf), списки доменов, GeoIP и GeoSite.',
      'Визуальный редактор, правила AND и OR.',
      'Импорт правил из v2rayNG.',
    ],
  },
  showcase: {
    title: 'Как это выглядит',
    tags: ['v2rayNG', 'Clash', 'Clash Meta', 'Base64'],
    steps: [
      { title: 'Серверы и подписки', text: 'Подписки импортируются одной ссылкой. Задержка у каждого сервера, трафик и срок подписки видны в карточке.' },
      { title: 'Правила маршрутизации', text: 'Каждый запрос проходит по списку сверху вниз и попадает под первое подходящее правило.' },
      { title: 'Внешний вид', text: 'Темы и акцентные цвета, на Android ещё и значок приложения. Нажми на цвет: так же перекрашивается приложение, и вместе с ним этот сайт.' },
      { title: 'О программе', text: 'Версия, канал обновлений и ссылки на исходники. Канал stable или nightly переключается в настройках.' },
    ],
  },
  themes: {
    names: { lime: 'Лайм', emerald: 'Изумруд', cyber: 'Кибер', nordic: 'Нордик', sunset: 'Закат', stealth: 'Стелс' },
  },
  more: {
    title: 'Что умеет кроме подключения',
    items: [
      { title: 'Только выбранные приложения', text: 'На Android через прокси идут те приложения, которые отметил ты.' },
      { title: 'TUN или системный прокси', text: 'На Windows, Linux и macOS трафик идёт через TUN-интерфейс или системный прокси. Подключаться можно из трея.' },
      { title: 'Проверки', text: 'Задержка серверов, скорость, утечки DNS и внешний IP.' },
      { title: 'Автоматизация', text: 'Включение по сети и обновление подписок и геобаз по расписанию.' },
      { title: 'Локальный прокси', text: 'SOCKS и HTTP на своих портах, у каждого свой режим авторизации.' },
      { title: 'Резервные копии', text: 'Резервное копирование и восстановление данных.' },
    ],
  },
  download: {
    title: 'Скачать SKIPI',
    lead: 'Бесплатно, без регистрации. Сборки лежат в релизах на GitHub.',
    platforms: { android: 'Android', windows: 'Windows', linux: 'Linux', macos: 'macOS' },
    notes: {
      android: 'Android 7.0 и новее',
      windows: 'TUN и системный прокси',
      linux: 'TUN и системный прокси',
      macos: 'Apple Silicon, сборка пока не подписана',
    },
    recommended: 'Для твоей системы',
    get: 'Скачать',
    channels: 'Канал stable — проверенные версии. Канал nightly — предварительные сборки.',
    releases: 'Все релизы на GitHub',
    telegram: 'Telegram-канал',
  },
  footer: {
    tagline: 'Открытый клиент для прокси и туннелей.',
    license: 'Лицензия GPL-3.0',
    rights: 'Исходный код открыт, сборки публикуются на GitHub.',
  },
};
