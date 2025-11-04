import i18n from '../helpers/i18n';
import { colorsPallete } from '../theme/colors';

export interface StaticCardAboutI {
  id: string;
  text: string;
  bgColor: string;
  secondaryColor: string;
  icon: any;
  label: string;
  name?: string;
}

export const staticCardAboutContent: StaticCardAboutI[] = [
  {
    id: '1',
    text: i18n.t('about_afini_screen_cognitivo'),
    bgColor: colorsPallete.afiniBlue,
    secondaryColor: '#5ad5ff',
    icon: require('../../assets/areas/rompe-white.png'),
    label: 'about_afini_screen_cognitivo',
    name: 'cognitivo',
  },
  {
    id: '2',
    text: i18n.t('about_afini_screen_motor'),
    bgColor: colorsPallete.afiniPurple,
    secondaryColor: '#806ab5',
    icon: require('../../assets/areas/muscle-white.png'),
    label: 'about_afini_screen_motor',
    name: 'motor',
  },
  {
    id: '3',
    text: i18n.t('about_afini_screen_socio_emocional'),
    bgColor: colorsPallete.afiniPink,
    secondaryColor: '#ff97c8',
    icon: require('../../assets/areas/heart-white.png'),
    label: 'about_afini_screen_socio_emocional',
    name: 'socio emocional',
  },
  {
    id: '43',
    text: i18n.t('about_afini_screen_lenguaje'),
    bgColor: colorsPallete.afiniGreen,
    secondaryColor: '#b6db74',
    icon: require('../../assets/areas/chat-white.png'),
    label: 'about_afini_screen_lenguaje',
    name: 'lenguaje',
  },
];
