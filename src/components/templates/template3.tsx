import Image from 'next/image';
import type { TemplateProps } from './template-props';

export default function Template3({ data, includeImage }: TemplateProps) {
  const allDetails = [...data.details];
  if (data.sect) allDetails.push({ key: 'Sect', value: data.sect });
  if (data.revert) allDetails.push({ key: 'Revert/Born', value: data.revert });
  if (data.hobbies) allDetails.push({ key: 'Hobbies', value: data.hobbies });

  const hasEducationDetails = data.education && data.education.length > 0;

  const familyDetails = [];
  if (data.fatherName) familyDetails.push({ key: "Father's Name", value: data.fatherName });
  if (data.fatherOccupation) familyDetails.push({ key: "Father's Occupation", value: data.fatherOccupation });
  if (data.motherName) familyDetails.push({ key: "Mother's Name", value: data.motherName });
  if (data.motherOccupation) familyDetails.push({ key: "Mother's Occupation", value: data.motherOccupation });
  
  if (data.siblings && data.siblings.length > 0) {
    data.siblings.forEach(s => familyDetails.push({ key: s.relation, value: `${s.name}${s.occupation ? ` (${s.occupation})` : ''}`}));
  }

  return (
    <div className="bg-card text-card-foreground font-body p-10 md:p-14 min-h-[29.7cm]">
      <div className="relative max-w-4xl mx-auto">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-accent rounded-full"></div>
        <div className="pl-10">
          <header className="mb-12 flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-extrabold text-primary">{data.name}</h1>
              <p className="text-muted-foreground text-lg mt-1">{data.occupation}</p>
            </div>
            {includeImage && data.imageUrl && (
              <div className="mt-4 sm:mt-0">
                <Image
                  src={data.imageUrl}
                  alt={data.name}
                  width={100}
                  height={100}
                  className="rounded-md object-cover"
                  data-ai-hint="portrait professional"
                />
              </div>
            )}
          </header>

          <section className="mb-10">
            <p className="text-xl leading-relaxed text-foreground/80 border-l-4 border-primary/10 pl-4">
              {data.about}
            </p>
          </section>
          
          <div className="h-px bg-border my-12"></div>

          {hasEducationDetails && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6">Education</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {data.education?.map((edu, index) => (
                  <div key={index} className="space-y-1">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{edu.key}</h3>
                    <p className="text-lg">{edu.value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {hasEducationDetails && <div className="h-px bg-border my-12"></div>}

          <section>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Age</h3>
                <p className="text-lg">{data.age}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Location</h3>
                <p className="text-lg">{data.location}</p>
              </div>
              {allDetails.map((detail, index) => (
                <div key={index} className="space-y-1">
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{detail.key}</h3>
                  <p className="text-lg">{detail.value}</p>
                </div>
              ))}
            </div>
          </section>

          {familyDetails.length > 0 && <div className="h-px bg-border my-12"></div>}

          {familyDetails.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-6">Family Background</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {familyDetails.map((detail, index) => (
                  <div key={index} className="space-y-1">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">{detail.key}</h3>
                    <p className="text-lg">{detail.value}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.partnerExpectations && <div className="h-px bg-border my-12"></div>}

          {data.partnerExpectations && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Partner Expectations</h2>
              <p className="text-lg leading-relaxed text-foreground/80">{data.partnerExpectations}</p>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}
