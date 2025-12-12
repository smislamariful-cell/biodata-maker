import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import type { TemplateProps } from './template-props';
import { User, Briefcase, MapPin, Info } from 'lucide-react';

export default function Template1({ data, includeImage }: TemplateProps) {
  return (
    <div className="bg-card text-card-foreground font-body p-10 md:p-12 lg:p-16">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-10">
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

        <section className="mb-10">
          <h2 className="font-headline text-2xl font-semibold text-primary mb-4 flex items-center"><Info className="mr-3 text-accent" /> About Me</h2>
          <p className="text-lg leading-relaxed text-foreground/80">{data.about}</p>
        </section>

        <section>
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
            {data.details.map((detail, index) => (
              <div key={index} className="flex items-center">
                <Briefcase className="w-5 h-5 mr-3 text-muted-foreground" />
                <div>
                  <span className="font-semibold">{detail.key}:</span> {detail.value}
                </div>
              </div>
            ))}
          </div>
        </section>
        
        <footer className="text-center mt-16 text-muted-foreground text-sm">
            <p>Generated with BioFlow</p>
        </footer>
      </div>
    </div>
  );
}
