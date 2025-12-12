'use client';

import { useCallback } from 'react';
import { FileDown, ImageIcon, ImageOff, Paintbrush, Palette, FileImage } from 'lucide-react';
import { toPng } from 'html-to-image';
import type { Biodata } from '@/lib/types';
import { themes } from '@/lib/themes';
import { useToast } from '@/hooks/use-toast';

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
  window.print();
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
  const { toast } = useToast();

  const handleExportJpg = useCallback(() => {
    const printableArea = document.getElementById('printable-area');
    if (!printableArea) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not find the printable area.',
      });
      return;
    }

    toPng(printableArea, { cacheBust: true, pixelRatio: 2 })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `${data.name.toLowerCase().replace(/ /g, '-')}-biodata.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error(err);
        toast({
          variant: 'destructive',
          title: 'Image Export Failed',
          description: 'An error occurred while generating the image.',
        });
      });
  }, [data.name, toast]);

  return (
    <div className="sticky top-24">
      <Card className="print-hidden">
        <CardContent className="p-4 md:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 items-end">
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
            <div className="flex items-center space-x-2 pt-2">
               <Switch id="include-image" checked={includeImage} onCheckedChange={onImageToggle} />
                <Label htmlFor="include-image" className="flex items-center cursor-pointer">
                  {includeImage ? <ImageIcon className="mr-2" /> : <ImageOff className="mr-2" />}
                  Show Image
                </Label>
            </div>
             <Button onClick={handleExportJpg}>
                <FileImage className="mr-2" /> Export to JPG
              </Button>
            <Button onClick={handlePrint}>
                <FileDown className="mr-2" /> Export to PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 transform-gpu scale-[0.9] origin-top sm:scale-[1] sm:origin-center lg:scale-[0.65] xl:scale-[0.8] lg:origin-top">
        <div id="printable-container" className="w-[210mm] min-h-[297mm] h-fit mx-auto shadow-2xl">
          <Card id="printable-area" className="w-full h-full overflow-hidden shadow-none border-none rounded-none">
            <CardContent className="p-0">
              {SelectedTemplate && <SelectedTemplate data={data} includeImage={includeImage} />}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
