'use client';

import { useState } from 'react';
import type { Biodata } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import BioForm from '@/components/bio-form';
import BioPreview from '@/components/bio-preview';
import Header from '@/components/header';

const initialImageUrl = PlaceHolderImages.find(img => img.id === 'profile-picture')?.imageUrl || '';

const initialBiodata: Biodata = {
  name: 'Aisha Ahmed',
  age: '28',
  occupation: 'Software Engineer',
  location: 'Kuala Lumpur, Malaysia',
  imageUrl: initialImageUrl,
  about: 'A passionate and driven individual with a strong foundation in Islamic values. I find joy in continuous learning, both in my professional life and in my faith. Seeking a partner who is kind, supportive, and shares a similar outlook on life.',
  details: [
    { key: 'Height', value: '5\' 5"' },
    { key: 'Marital Status', value: 'Never Married' },
    { key: 'Religious Practice', value: 'Prays 5 times a day' },
    { key: 'Education', value: 'M.Sc. in Computer Science' },
  ],
  fatherName: '',
  fatherOccupation: '',
  motherName: '',
  motherOccupation: '',
  siblings: [],
  sect: '',
  revert: '',
  hobbies: '',
  partnerExpectations: '',
};

export default function Home() {
  const [biodata, setBiodata] = useState<Biodata>(initialBiodata);
  const [selectedTemplate, setSelectedTemplate] = useState('template1');
  const [includeImage, setIncludeImage] = useState(true);

  const handleFormChange = (newData: Biodata) => {
    setBiodata(newData);
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="mx-auto grid max-w-screen-2xl items-start gap-8 lg:grid-cols-2 xl:grid-cols-5">
          <div className="lg:col-span-1 xl:col-span-2">
            <BioForm onFormChange={handleFormChange} initialData={biodata} />
          </div>
          <div className="lg:col-span-1 xl:col-span-3">
            <BioPreview
              data={biodata}
              template={selectedTemplate}
              onTemplateChange={setSelectedTemplate}
              includeImage={includeImage}
              onImageToggle={setIncludeImage}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
