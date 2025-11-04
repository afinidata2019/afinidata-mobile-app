/**
 * Description convert number month to month name
 * @param monthNumber
 * @returns
 */
const esMontNames = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const ptMonthNames = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

const enMontNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

type LOCALET = 'es' | 'pt' | 'en';

export function toMonthName(monthNumber: number, locale?: LOCALET) {
  let data = [];

  switch (locale) {
    case 'en':
      data = enMontNames;
      break;

    case 'pt':
      data = ptMonthNames;
      break;

    default:
      data = esMontNames;
      break;
  }

  return data[monthNumber - 1];
}
