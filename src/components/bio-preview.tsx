'use client';

import { FileDown, ImageIcon, ImageOff, Paintbrush, Palette } from 'lucide-react';
import type { Biodata } from '@/lib/types';
import { themes } from '@/lib/themes';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

import Template1 from './templates/template1';
import Template2 from './templates/template2';
import Template3 from './templates/template3';

interface BioPreviewProps {
  data: Biodata;
  template: string;
  onTemplateChange: (template: string) => void;
  includeImage: boolean;
  onImageToggle: (include: boolean) => void;
  selectedTheme: string;
  onThemeChange: (theme: string) => void;
}

const templates: { [key: string]: React.ComponentType<{ data: Biodata; includeImage: boolean }> } = {
  template1: Template1,
  template2: Template2,
  template3: Template3,
};

const handlePrint = () => {
  // Temporarily hide other elements for printing
  document.body.classList.add('printing');
  window.print();
  document.body.classList.remove('printing');
};

export default function BioPreview({
  data,
  template,
  onTemplateChange,
  includeImage,
  onImageToggle,
  selectedTheme,
  onThemeChange,
}: BioPreviewProps) {
  const SelectedTemplate = templates[template];

  return (
    <div className="sticky top-24">
      <style jsx global>{`
        @media print {
          body.printing > *:not(#printable-container) {
            display: none;
          }
          #printable-container {
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
          }
        }
      `}</style>
      <Card className="print-hidden">
        <CardContent className="p-4 md:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <div className="space-y-2">
              <Label htmlFor="theme-select">Color Theme</Label>
              <Select value={selectedTheme} onValueChange={onThemeChange}>
                <SelectTrigger id="theme-select">
                  <Palette className="mr-2" />
                  <SelectValue placeholder="Select a theme" />
                </SelectTrigger>
                <SelectContent>
                  {themes.map((theme) => (
                    <SelectItem key={theme.name} value={theme.name}>
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full" style={{ backgroundColor: `hsl(${theme.previewColor})` }} />
                        {theme.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="template-select">Template</Label>
              <Select value={template} onValueChange={onTemplateChange}>
                <SelectTrigger id="template-select">
                  <Paintbrush className="mr-2" />
                  <SelectValue placeholder="Select a template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="template1">Classic</SelectItem>
                  <SelectItem value="template2">Modern</SelectItem>
                  <SelectItem value="template3">Minimalist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end space-x-2">
               <div className="flex items-center space-x-2">
                <Switch id="include-image" checked={includeImage} onCheckedChange={onImageToggle} />
                <Label htmlFor="include-image" className="flex items-center">
                  {includeImage ? <ImageIcon className="mr-2" /> : <ImageOff className="mr-2" />}
                  Show Image
                </Label>
              </div>
            </div>
            <div className="flex items-end">
              <Button onClick={handlePrint} className="w-full">
                <FileDown className="mr-2" /> Export to PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div id="printable-container" className="mt-8">
        <Card id="printable-area" className="w-full overflow-hidden shadow-2xl">
          <CardContent className="p-0">
            {SelectedTemplate && <SelectedTemplate data={data} includeImage={includeImage} />}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
