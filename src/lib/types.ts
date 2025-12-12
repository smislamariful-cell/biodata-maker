export interface Biodata {
  name: string;
  age: string;
  occupation: string;
  location: string;
  imageUrl: string;
  about: string;
  details: { key: string; value: string }[];
  // Family
  fatherName?: string;
  motherName?: string;
  siblings?: string;
  // Religious & Personal
  sect?: string;
  revert?: string;
  hobbies?: string;
  // Expectations
  partnerExpectations?: string;
}
