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
  name: 'Sadiya Sultana Akhi',
  age: '21',
  occupation: 'Pursuing L.L.B.',
  location: 'Chittagong, Bangladesh',
  imageUrl: initialImageUrl,
  about: 'I come from a close-knit and loving family that values traditions and cherishes the bonds we share. Born and brought up in Chittagong, I am proud of my cultural roots and embrace both modern and traditional values in life.',
  details: [
    { key: 'Date of Birth', value: '01 October 2002' },
    { key: 'Height', value: '160.02 cms' },
    { key: 'Complexion', value: 'Medium' },
    { key: 'Body Structure', value: 'Normal' },
    { key: 'Mother Tongue', value: 'Bengali' },
    { key: 'Contact Phone', value: '01317654893 (Guardian)' },
    { key: 'Email', value: 'sadiyasallim500@gmail.com' },
    { key: 'Address', value: 'Panch bari, Mariam nagar, Ranguniya, Chittagong' },
  ],
  education: [
    { key: 'S.S.C', value: 'Kapashgola City Corp. Girls H. School' },
    { key: 'H.S.C', value: 'S.M Nasir Uddin Girls College' },
    { key: 'Hons.', value: 'Southern University Bangladesh' },
  ],
  fatherName: 'Mohammad Salim',
  fatherOccupation: 'Businessman',
  motherName: 'Rabeya Begum',
  motherOccupation: 'Housewife',
  siblings: [
    { name: 'Mohammad Ariful Islam', relation: 'Brother', occupation: 'AI&ML Engineer' },
    { name: 'Effat Sultana Erin', relation: 'Sister', occupation: 'Pursuing Diploma at Architecture Technology' }
  ],
  sect: 'Sunni',
  revert: 'Born Muslim',
  hobbies: 'Reading, Cooking, Traveling',
  partnerExpectations: 'A person who values family bonds, respects traditions, and believes in the sanctity of marriage.',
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
