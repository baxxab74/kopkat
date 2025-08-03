export type FieldType = 'text' | 'number' | 'date' | 'select' | 'location';

export interface CustomField {
  id: string;
  name: string;
  type: FieldType;
  options?: string[]; // для select
}

export interface Category {
  id: string;
  name: string;
  image?: string;
}

export interface Subcategory {
  id: string;
  name: string;
  image?: string;
  categoryId: string;
  fields: CustomField[];
}

export interface ItemFieldValue {
  fieldId: string;
  value: string | number | Date | { latitude: number; longitude: number };
}

export interface Item {
  id: string;
  subcategoryId: string;
  images: string[]; // пути к изображениям
  fieldValues: ItemFieldValue[];
  createdAt: string;
}
