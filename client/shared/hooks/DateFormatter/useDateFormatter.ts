export const useDateFormatter = (value: string) => {
  const dateObject = new Date(value);
  const date = new Intl.DateTimeFormat("cs-CZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(dateObject);

  return date;
};
