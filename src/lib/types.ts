export interface Biodata {
  name: string;
  age: string;
  occupation: string;
  location: string;
  imageUrl: string;
  about: string;
  details: { key: string; value: string }[];
}
