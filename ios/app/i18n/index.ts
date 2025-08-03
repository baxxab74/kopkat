import * as Localization from 'expo-localization';
import i18n from 'i18n-js';

import ru from './ru.json';
import uk from './uk.json';
import en from './en.json';

i18n.translations = {
  ru,
  uk,
  en,
};

i18n.locale = Localization.locale || 'ru';
i18n.fallbacks = true;

export default i18n;
