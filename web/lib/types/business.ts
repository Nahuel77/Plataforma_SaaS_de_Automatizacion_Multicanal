export type Business = {
  id: string;
  name: string;
  description?: string;
  city: string;
  address?: string;
  businessHour?: string;
};

export type BusinessUpdateDTO = {
  name?: string;
  description?: string;
  city?: string;
  address?: string;
  businessHour?: string;
};
