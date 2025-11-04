import i18n from 'i18n-js';
import es from '../locale/es.json';
import en from '../locale/en.json';
import pt from '../locale/pt.json';

i18n.fallbacks = true;
i18n.defaultLocale = 'es';

const translations = {
  es,
  pt,
  en,
};

i18n.translations = {
  en: translations.en,
  pt: translations.pt,
  es: translations.es,
};

i18n.fallbacks = true;

i18n.defaultLocale = 'es';

export { translations };

export default i18n;
