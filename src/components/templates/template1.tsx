import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import type { TemplateProps } from './template-props';
import { User, Briefcase, MapPin, Info, Home, Heart, BookOpen, Users, GraduationCap } from 'lucide-react';

export default function Template1({ data, includeImage }: TemplateProps) {
  const allDetails = [...data.details];
  if (data.sect) allDetails.push({ key: 'Sect', value: data.sect });
  if (data.revert) allDetails.push({ key: 'Revert/Born', value: data.revert });
  if (data.hobbies) allDetails.push({ key: 'Hobbies', value: data.hobbies });

  const hasFamilyDetails = data.fatherName || data.motherName || data.fatherOccupation || data.motherOccupation || (data.siblings && data.siblings.length > 0);
  const hasEducationDetails = data.education && data.education.length > 0;

  return (
    <div className="bg-card text-card-foreground font-body p-10 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10 page-break-inside-avoid">
          {includeImage && data.imageUrl && (
            <div className="flex justify-center mb-6">
              <Image
                src={data.imageUrl}
                alt={data.name}
                width={150}
                height={150}
                className="rounded-full object-cover border-4 border-primary/20 shadow-lg"
                data-ai-hint="portrait professional"
              />
            </div>
          )}
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">{data.name}</h1>
          <p className="text-muted-foreground text-lg mt-2">{data.occupation}</p>
        </header>

        <Separator className="my-10 bg-primary/10" />

        <section className="mb-10 page-break-inside-avoid">
          <h2 className="font-headline text-2xl font-semibold text-primary mb-4 flex items-center"><Info className="mr-3 text-accent" /> About Me</h2>
          <p className="text-lg leading-relaxed text-foreground/80">{data.about}</p>
        </section>

        {hasEducationDetails && (
          <section className="mb-10 page-break-inside-avoid">
            <h2 className="font-headline text-2xl font-semibold text-primary mb-6 flex items-center"><GraduationCap className="mr-3 text-accent" /> Education</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
              {data.education?.map((edu, index) => (
                <div key={index} className="flex">
                  <span className="font-semibold w-24">{edu.key}:</span>
                  <span className="flex-1">{edu.value}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {hasFamilyDetails && (
          <section className="mb-10 page-break-inside-avoid">
            <h2 className="font-headline text-2xl font-semibold text-primary mb-6 flex items-center"><Home className="mr-3 text-accent" /> Family Background</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
              {data.fatherName && <div className="flex items-center"><span className="font-semibold w-40">Father's Name:</span> {data.fatherName}</div>}
              {data.fatherOccupation && <div className="flex items-center"><span className="font-semibold w-40">Father's Occupation:</span> {data.fatherOccupation}</div>}
              {data.motherName && <div className="flex items-center"><span className="font-semibold w-40">Mother's Name:</span> {data.motherName}</div>}
              {data.motherOccupation && <div className="flex items-center"><span className="font-semibold w-40">Mother's Occupation:</span> {data.motherOccupation}</div>}
            </div>
            {data.siblings && data.siblings.length > 0 && (
                <div className="mt-6">
                    <h3 className="font-headline text-xl font-semibold text-primary/90 mb-4 flex items-center col-span-full"><Users className="mr-3 text-accent" /> Siblings</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-lg">
                        {data.siblings.map((sibling, index) => (
                            <div key={index}><span className="font-semibold">{sibling.relation}:</span> {sibling.name}{sibling.occupation && ` (${sibling.occupation})`}</div>
                        ))}
                    </div>
                </div>
            )}
          </section>
        )}

        <section className="page-break-inside-avoid">
          <h2 className="font-headline text-2xl font-semibold text-primary mb-6 flex items-center"><User className="mr-3 text-accent" /> Personal Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-lg">
            <div className="flex items-center">
              <User className="w-5 h-5 mr-3 text-muted-foreground" />
              <div>
                <span className="font-semibold">Age:</span> {data.age}
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-3 text-muted-foreground" />
              <div>
                <span className="font-semibold">Location:</span> {data.location}
              </div>
            </div>
            {allDetails.map((detail, index) => (
              <div key={index} className="flex items-center">
                <Briefcase className="w-5 h-5 mr-3 text-muted-foreground" />
                <div>
                  <span className="font-semibold">{detail.key}:</span> {detail.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {data.partnerExpectations && (
           <section className="mt-10 page-break-inside-avoid">
            <h2 className="font-headline text-2xl font-semibold text-primary mb-4 flex items-center"><Heart className="mr-3 text-accent" /> Partner Expectations</h2>
            <p className="text-lg leading-relaxed text-foreground/80">{data.partnerExpectations}</p>
          </section>
        )}
        
        <footer className="text-center mt-16 text-muted-foreground text-sm page-break-before">
            <p>Generated with BioFlow</p>
        </footer>
      </div>
    </div>
  );
}
