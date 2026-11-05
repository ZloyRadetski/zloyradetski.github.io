import ru from './ru';
import en from './en';
import zh from './zh';
import fa from './fa';

export type Lang = 'ru' | 'en' | 'zh' | 'fa';
export type Dict = typeof ru;

/* пока только русский; остальные словари лежат рядом и вернутся позже */
export const LANGS: Lang[] = ['ru'];

export const META: Record<Lang, { label: string; dir: 'ltr' | 'rtl'; locale: string }> = {
  ru: { label: 'Русский', dir: 'ltr', locale: 'ru_RU' },
  en: { label: 'English', dir: 'ltr', locale: 'en_US' },
  zh: { label: '简体中文', dir: 'ltr', locale: 'zh_CN' },
  fa: { label: 'فارسی', dir: 'rtl', locale: 'fa_IR' },
};

const dicts: Record<Lang, Dict> = { ru, en, zh, fa };
export const t = (lang: Lang): Dict => dicts[lang];

/** Путь с учётом base; `path` без ведущего слэша. */
export const href = (path = ''): string => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path}`;
};
