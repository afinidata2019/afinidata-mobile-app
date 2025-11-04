export interface WeekDaysI {
  id: number;
  label: string;
  icon: string;
}

export interface LangI {
  es: WeekDaysI[];
  pt: WeekDaysI[];
  en: WeekDaysI[];
}

export const WEEK_DAYS: LangI = {
  es: [
    { id: 1, label: 'LU', icon: 'grey' },
    { id: 2, label: 'MA', icon: 'green' },
    { id: 3, label: 'MI', icon: 'green' },
    { id: 4, label: 'JU', icon: 'green' },
    { id: 5, label: 'VI', icon: 'green' },
    { id: 6, label: 'SA', icon: 'grey' },
    { id: 7, label: 'DO', icon: 'grey' },
  ],
  pt: [
    { id: 1, label: 'SEG', icon: 'grey' },
    { id: 2, label: 'TER', icon: 'green' },
    { id: 3, label: 'QUA', icon: 'green' },
    { id: 4, label: 'QUI', icon: 'green' },
    { id: 5, label: 'SEX', icon: 'green' },
    { id: 6, label: 'SAB', icon: 'grey' },
    { id: 7, label: 'DOM', icon: 'grey' },
  ],
  en: [
    { id: 1, label: 'MON', icon: 'grey' },
    { id: 2, label: 'TUE', icon: 'green' },
    { id: 3, label: 'WED', icon: 'green' },
    { id: 4, label: 'THU', icon: 'green' },
    { id: 5, label: 'FRI', icon: 'green' },
    { id: 6, label: 'SAT', icon: 'grey' },
    { id: 7, label: 'SUN', icon: 'grey' },
  ],
};
