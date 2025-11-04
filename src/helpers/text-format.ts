export const formatTitle = (title: string) => {
  let text = title.toLocaleLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
};
