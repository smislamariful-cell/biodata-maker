export interface Biodata {
  name: string;
  age: string;
  occupation: string;
  location: string;
  imageUrl: string;
  about: string;
  details: { key: string; value: string }[];
  education?: { key: string; value: string }[];
  // Family
  fatherName?: string;
  fatherOccupation?: string;
  motherName?: string;
  motherOccupation?: string;
  siblings?: { name: string; relation: string; occupation?: string }[];
  // Religious & Personal
  sect?: string;
  revert?: string;
  hobbies?: string;
  // Expectations
  partnerExpectations?: string;
}
