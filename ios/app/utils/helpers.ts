// app/utils/helpers.ts

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString();
};

export const generateId = (): string => {
  return Date.now().toString();
};

export const validateNotEmpty = (value: string): boolean => {
  return value.trim().length > 0;
};
