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
  fatherName: 'Mohammed Ahmed',
  fatherOccupation: 'Businessman',
  motherName: 'Fatima Ahmed',
  motherOccupation: 'Homemaker',
  siblings: [
    { name: 'Yusuf Ahmed', relation: 'Elder Brother', occupation: 'Doctor' }
  ],
  sect: 'Sunni',
  revert: 'Born Muslim',
  hobbies: 'Reading, Islamic History, Hiking',
  partnerExpectations: 'I am looking for a partner who is religious, family-oriented, and has a good sense of humor. Someone who is ambitious but also knows how to enjoy the simple things in life. Honesty, respect, and open communication are very important to me.',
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
