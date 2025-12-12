'use client';

import { useState, useEffect } from 'react';
import type { Biodata } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import BioForm from '@/components/bio-form';
import BioPreview from '@/components/bio-preview';
import Header from '@/components/header';
import { themes } from '@/lib/themes';

const initialImageUrl = PlaceHolderImages.find(img => img.id === 'profile-picture')?.imageUrl || '';

const initialBiodata: Biodata = {
  name: 'Aisha Khan',
  age: '28',
  occupation: 'Graphic Designer',
  location: 'Toronto, Canada',
  imageUrl: initialImageUrl,
  about: 'A creative and compassionate individual with a passion for art and community service. I find joy in the little things and believe in living a balanced life grounded in faith and kindness.',
  details: [
    { key: 'Date of Birth', value: '15 June 1996' },
    { key: 'Height', value: '165 cm' },
    { key: 'Complexion', value: 'Fair' },
    { key: 'Body Structure', value: 'Slim' },
    { key: 'Mother Tongue', value: 'Urdu' },
    { key: 'Contact Phone', value: '(123) 456-7890 (Guardian)' },
    { key: 'Email', value: 'aisha.k@example.com' },
    { key: 'Address', value: '123 Maple Street, Toronto, ON, Canada' },
  ],
  education: [
    { key: 'High School', value: 'Maplewood Collegiate Institute' },
    { key: 'University', value: 'OCAD University (Bachelor of Design)' },
  ],
  fatherName: 'Ibrahim Khan',
  fatherOccupation: 'Civil Engineer',
  motherName: 'Fatima Khan',
  motherOccupation: 'Homemaker',
  siblings: [
    { name: 'Omar Khan', relation: 'Elder Brother', occupation: 'Software Developer' }
  ],
  sect: 'Sunni',
  revert: 'Born Muslim',
  hobbies: 'Painting, Calligraphy, Volunteering',
  partnerExpectations: 'Looking for a practicing Muslim who is kind, understanding, and has a good sense of humor. Someone who values family, respects elders, and is supportive of my career.',
};

export default function Home() {
  const [biodata, setBiodata] = useState<Biodata>(initialBiodata);
  const [selectedTemplate, setSelectedTemplate] = useState('template1');
  const [includeImage, setIncludeImage] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState(themes[0].name);

  useEffect(() => {
    const theme = themes.find(t => t.name === selectedTheme);
    if (theme) {
      Object.entries(theme.cssVars).forEach(([key, value]) => {
        document.documentElement.style.setProperty(key, value);
      });
    }
  }, [selectedTheme]);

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
              selectedTheme={selectedTheme}
              onThemeChange={setSelectedTheme}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
