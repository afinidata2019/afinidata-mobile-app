export const formatDateMysql = (date: Date) => {
  let day = String(date.getDate());
  let month = String(date.getMonth() + 1);
  const year = date.getFullYear();

  if (day.length === 1) {
    day = '0' + day;
  }

  if (month.length === 1) {
    month = '0' + month;
  }

  return `${year}-${month}-${day}`;
};

export const formatAsNormalDate = (date: Date) => {
  let day = String(date.getDate());
  let month = String(date.getMonth() + 1);
  const year = date.getFullYear();

  if (day.length === 1) {
    day = '0' + day;
  }

  if (month.length === 1) {
    month = '0' + month;
  }

  return `${day}/${month}/${year}`;
};

export const formatDateTimeMysql = (date: Date) => {
  let day = String(date.getDate());
  let month = String(date.getMonth() + 1);
  const year = date.getFullYear();

  if (day.length === 1) {
    day = '0' + day;
  }

  if (month.length === 1) {
    month = '0' + month;
  }

  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const formatStringAsMysqlDate = (d: string, m: string, y: string) => {
  let day = d;
  let month = m;
  const year = y;

  if (day.length === 1) {
    day = '0' + day;
  }

  if (month.length === 1) {
    month = '0' + month;
  }

  return `${year}-${month}-${day}`;
};
