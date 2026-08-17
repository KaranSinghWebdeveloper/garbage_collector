export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const toIsoString = (date: Date): string => {
  return date.toISOString();
};
