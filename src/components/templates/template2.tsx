import Image from 'next/image';
import type { TemplateProps } from './template-props';
import { User, Briefcase, MapPin, Info, Cake, Building2, Home, Heart, Users, GraduationCap } from 'lucide-react';

export default function Template2({ data, includeImage }: TemplateProps) {
  const allDetails = [...data.details];
  if (data.sect) allDetails.push({ key: 'Sect', value: data.sect });
  if (data.revert) allDetails.push({ key: 'Revert/Born', value: data.revert });
  if (data.hobbies) allDetails.push({ key: 'Hobbies', value: data.hobbies });

  const hasFamilyDetails = data.fatherName || data.motherName || data.fatherOccupation || data.motherOccupation || (data.siblings && data.siblings.length > 0);
  const hasEducationDetails = data.education && data.education.length > 0;

  return (
    <div className="font-body bg-card text-card-foreground min-h-[29.7cm]">
      <div className="flex flex-col md:flex-row">
        <aside className="w-full md:w-1/3 bg-secondary/50 p-8 md:p-10 text-secondary-foreground page-break-inside-avoid">
          {includeImage && data.imageUrl && (
            <div className="mb-8 flex justify-center">
              <Image
                src={data.imageUrl}
                alt={data.name}
                width={180}
                height={180}
                className="rounded-lg object-cover shadow-lg"
                data-ai-hint="portrait professional"
              />
            </div>
          )}
          <h1 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-2 text-center md:text-left">{data.name}</h1>
          <h2 className="text-lg text-muted-foreground mb-10 text-center md:text-left">{data.occupation}</h2>
          
          <div className="space-y-5 text-sm">
            <div className="flex items-start">
              <Cake className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-muted-foreground text-xs">Age</h3>
                <p>{data.age}</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
               <div>
                <h3 className="font-semibold uppercase tracking-wider text-muted-foreground text-xs">Location</h3>
                <p>{data.location}</p>
              </div>
            </div>
             <div className="flex items-start">
              <Building2 className="w-4 h-4 mr-3 mt-1 shrink-0 text-primary" />
               <div>
                <h3 className="font-semibold uppercase tracking-wider text-muted-foreground text-xs">Occupation</h3>
                <p>{data.occupation}</p>
              </div>
            </div>
          </div>
        </aside>

        <main className="w-full md:w-2/3 p-8 md:p-12">
          <section className="mb-10 page-break-inside-avoid">
            <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
              <Info className="mr-3" /> About Me
            </h3>
            <p className="text-md leading-relaxed text-foreground/80">{data.about}</p>
          </section>

          {hasEducationDetails && (
            <section className="mb-10 page-break-inside-avoid">
              <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
                <GraduationCap className="mr-3" /> Education
              </h3>
              <ul className="space-y-3">
                {data.education?.map((edu, index) => (
                  <li key={index} className="flex">
                    <span className="font-semibold w-1/3">{edu.key}</span>
                    <span className="w-2/3 text-foreground/80">{edu.value}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {hasFamilyDetails && (
            <section className="mb-10 page-break-inside-avoid">
              <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
                <Home className="mr-3" /> Family Background
              </h3>
              <ul className="space-y-3">
                {data.fatherName && <li className="flex"><span className="font-semibold w-1/3">Father's Name</span><span className="w-2/3 text-foreground/80">{data.fatherName}</span></li>}
                {data.fatherOccupation && <li className="flex"><span className="font-semibold w-1/3">Father's Occupation</span><span className="w-2/3 text-foreground/80">{data.fatherOccupation}</span></li>}
                {data.motherName && <li className="flex"><span className="font-semibold w-1/3">Mother's Name</span><span className="w-2/3 text-foreground/80">{data.motherName}</span></li>}
                {data.motherOccupation && <li className="flex"><span className="font-semibold w-1/3">Mother's Occupation</span><span className="w-2/3 text-foreground/80">{data.motherOccupation}</span></li>}
              </ul>
              {data.siblings && data.siblings.length > 0 && (
                 <div className="mt-6">
                    <h4 className="font-headline text-lg font-bold text-primary/90 border-b border-accent/50 pb-2 mb-3 flex items-center">
                        <Users className="mr-3" /> Siblings
                    </h4>
                    <ul className="space-y-3">
                    {data.siblings.map((sibling, index) => (
                        <li key={index} className="flex">
                            <span className="font-semibold w-1/3">{sibling.relation}</span>
                            <span className="w-2/3 text-foreground/80">{sibling.name}{sibling.occupation && ` (${sibling.occupation})`}</span>
                        </li>
                    ))}
                    </ul>
                 </div>
              )}
            </section>
          )}

          <section className="page-break-inside-avoid">
            <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
              <User className="mr-3" /> Additional Details
            </h3>
            <ul className="space-y-3">
              {allDetails.map((detail, index) => (
                <li key={index} className="flex">
                  <span className="font-semibold w-1/3">{detail.key}</span>
                  <span className="w-2/3 text-foreground/80">{detail.value}</span>
                </li>
              ))}
            </ul>
          </section>
          
          {data.partnerExpectations && (
            <section className="mt-10 page-break-inside-avoid">
              <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
                <Heart className="mr-3" /> Partner Expectations
              </h3>
              <p className="text-md leading-relaxed text-foreground/80">{data.partnerExpectations}</p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
