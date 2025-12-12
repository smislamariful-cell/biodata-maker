import Image from 'next/image';
import type { TemplateProps } from './template-props';
import { User, Briefcase, MapPin, Info, Cake, Building2 } from 'lucide-react';

export default function Template2({ data, includeImage }: TemplateProps) {
  return (
    <div className="font-body bg-card text-card-foreground min-h-[29.7cm]">
      <div className="flex flex-col md:flex-row">
        <aside className="w-full md:w-1/3 bg-secondary/50 p-8 md:p-10 text-secondary-foreground">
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
          <section className="mb-10">
            <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
              <Info className="mr-3" /> About Me
            </h3>
            <p className="text-md leading-relaxed text-foreground/80">{data.about}</p>
          </section>

          <section>
            <h3 className="font-headline text-2xl font-bold text-primary border-b-2 border-accent pb-2 mb-4 flex items-center">
              <User className="mr-3" /> Additional Details
            </h3>
            <ul className="space-y-3">
              {data.details.map((detail, index) => (
                <li key={index} className="flex">
                  <span className="font-semibold w-1/3">{detail.key}</span>
                  <span className="w-2/3 text-foreground/80">{detail.value}</span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}
