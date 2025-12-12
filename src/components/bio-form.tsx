'use client';

import { useEffect, useState, useTransition, ChangeEvent } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { handleGenerateContent, handleSuggestDetails } from '@/lib/actions';
import type { Biodata } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Briefcase, Info, PlusCircle, Sparkles, Trash2, User, Heart, Home, BookOpen, Upload, GraduationCap } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';

interface BioFormProps {
  onFormChange: (data: Biodata) => void;
  initialData: Biodata;
}

const biodataSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.string().refine(val => !isNaN(parseInt(val, 10)) && parseInt(val, 10) > 0, 'Must be a valid age'),
  occupation: z.string().min(2, 'Occupation must be at least 2 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  imageUrl: z.string(),
  about: z.string().min(10, 'About section is too short'),
  details: z.array(z.object({
    key: z.string().min(1, 'Key cannot be empty'),
    value: z.string().min(1, 'Value cannot be empty'),
  })),
  education: z.array(z.object({
    key: z.string().min(1, 'Key cannot be empty'),
    value: z.string().min(1, 'Value cannot be empty'),
  })).optional(),
  fatherName: z.string().optional(),
  fatherOccupation: z.string().optional(),
  motherName: z.string().optional(),
  motherOccupation: z.string().optional(),
  siblings: z.array(z.object({
    name: z.string().min(1, 'Name cannot be empty'),
    relation: z.string().min(1, 'Relation cannot be empty'),
    occupation: z.string().optional(),
  })).optional(),
  sect: z.string().optional(),
  revert: z.string().optional(),
  hobbies: z.string().optional(),
  partnerExpectations: z.string().optional(),
});

export default function BioForm({ onFormChange, initialData }: BioFormProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [suggestedDetails, setSuggestedDetails] = useState('');

  const form = useForm<Biodata>({
    resolver: zodResolver(biodataSchema),
    defaultValues: initialData,
  });

  const { fields: detailFields, append: appendDetail, remove: removeDetail } = useFieldArray({
    control: form.control,
    name: 'details',
  });

  const { fields: educationFields, append: appendEducation, remove: removeEducation } = useFieldArray({
    control: form.control,
    name: 'education',
  });

  const { fields: siblingFields, append: appendSibling, remove: removeSibling } = useFieldArray({
    control: form.control,
    name: 'siblings',
  });

  const watchedData = form.watch();

  useEffect(() => {
    const subscription = form.watch(data => {
      onFormChange(data as Biodata);
    });
    return () => subscription.unsubscribe();
  }, [form.watch, onFormChange]);
  
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('imageUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onGenerateAbout = () => {
    startTransition(async () => {
      const result = await handleGenerateContent(watchedData);
      if (result.success && result.content) {
        form.setValue('about', result.content);
        toast({
          title: 'Content Generated',
          description: 'The "About Me" section has been updated.',
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  const onSuggestDetails = async () => {
    const result = await handleSuggestDetails();
    if(result.success && result.details) {
      setSuggestedDetails(result.details);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Biodata</CardTitle>
        <CardDescription>Fill in your details to generate your biodata.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="space-y-6">
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="personal"><User className="mr-2 h-4 w-4" />Personal</TabsTrigger>
                <TabsTrigger value="education"><GraduationCap className="mr-2 h-4 w-4" />Education</TabsTrigger>
                <TabsTrigger value="family"><Home className="mr-2 h-4 w-4" />Family</TabsTrigger>
                <TabsTrigger value="about"><Info className="mr-2 h-4 w-4" />About</TabsTrigger>
                <TabsTrigger value="details"><Briefcase className="mr-2 h-4 w-4" />Details</TabsTrigger>
                <TabsTrigger value="expectations"><Heart className="mr-2 h-4 w-4" />Partner</TabsTrigger>
              </TabsList>

              <TabsContent value="personal" className="mt-6">
                <div className="space-y-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input placeholder="e.g., Aisha Ahmed" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="age" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl><Input type="number" placeholder="e.g., 28" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={form.control} name="location" render={({ field }) => (
                      <FormItem>
                        <FormLabel>City, Country</FormLabel>
                        <FormControl><Input placeholder="e.g., Kuala Lumpur, Malaysia" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="occupation" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Occupation</FormLabel>
                      <FormControl><Input placeholder="e.g., Software Engineer" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="imageUrl" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Profile Picture</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-4">
                           <Input id="picture" type="file" className="hidden" onChange={handleImageUpload} accept="image/*" />
                           <label htmlFor="picture" className="cursor-pointer flex-1">
                            <Button type="button" asChild className="w-full">
                              <span className="flex items-center gap-2">
                                <Upload className="h-4 w-4" /> Upload Image
                              </span>
                             </Button>
                           </label>
                           {watchedData.imageUrl && (
                              <img src={watchedData.imageUrl} alt="Preview" className="h-10 w-10 rounded-full object-cover" />
                           )}
                        </div>
                      </FormControl>
                       <FormMessage />
                    </FormItem>
                  )} />
                   <FormField control={form.control} name="hobbies" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Hobbies & Interests</FormLabel>
                      <FormControl><Input placeholder="e.g., Reading, hiking, calligraphy" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </TabsContent>

              <TabsContent value="education" className="mt-6">
                 <div className="space-y-4">
                    <h3 className="text-sm font-medium">Educational Qualifications</h3>
                    {educationFields.map((field, index) => (
                      <div key={field.id} className="flex items-end gap-2">
                        <FormField control={form.control} name={`education.${index}.key`} render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className={index !== 0 ? 'sr-only' : ''}>Degree/Exam</FormLabel>
                            <FormControl><Input placeholder="e.g., Bachelor's Degree" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name={`education.${index}.value`} render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className={index !== 0 ? 'sr-only' : ''}>Institution</FormLabel>
                            <FormControl><Input placeholder="e.g., University of Malaya" {...field} /></FormControl>
                             <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(index)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={() => appendEducation({ key: '', value: '' })} className="mt-4">
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Qualification
                  </Button>
              </TabsContent>

              <TabsContent value="family" className="mt-6">
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="fatherName" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Father's Name</FormLabel>
                            <FormControl><Input placeholder="Father's full name" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="fatherOccupation" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Father's Occupation</FormLabel>
                            <FormControl><Input placeholder="e.g., Doctor" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={form.control} name="motherName" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Mother's Name</FormLabel>
                            <FormControl><Input placeholder="Mother's full name" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="motherOccupation" render={({ field }) => (
                            <FormItem>
                            <FormLabel>Mother's Occupation</FormLabel>
                            <FormControl><Input placeholder="e.g., Teacher" {...field} /></FormControl>
                            <FormMessage />
                            </FormItem>
                        )} />
                    </div>
                    <div className="space-y-4 pt-2">
                        <h3 className="text-sm font-medium">Siblings</h3>
                        {siblingFields.map((field, index) => (
                        <div key={field.id} className="grid grid-cols-3 items-end gap-2">
                            <FormField control={form.control} name={`siblings.${index}.name`} render={({ field }) => (
                            <FormItem>
                                <FormLabel className={index !== 0 ? 'sr-only' : ''}>Sibling's Name</FormLabel>
                                <FormControl><Input placeholder="e.g., Ali" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )} />
                            <FormField control={form.control} name={`siblings.${index}.relation`} render={({ field }) => (
                            <FormItem>
                                <FormLabel className={index !== 0 ? 'sr-only' : ''}>Relation</FormLabel>
                                <FormControl><Input placeholder="e.g., Elder Brother" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                            )} />
                            <div className="flex items-end gap-1">
                                <FormField control={form.control} name={`siblings.${index}.occupation`} render={({ field }) => (
                                <FormItem className="flex-1">
                                    <FormLabel className={index !== 0 ? 'sr-only' : ''}>Occupation</FormLabel>
                                    <FormControl><Input placeholder="e.g., Student" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                                )} />
                                <Button type="button" variant="ghost" size="icon" onClick={() => removeSibling(index)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </div>
                        </div>
                        ))}
                         <Button type="button" variant="outline" size="sm" onClick={() => appendSibling({ name: '', relation: '', occupation: '' })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Sibling
                        </Button>
                    </div>
                </div>
              </TabsContent>

              <TabsContent value="about" className="mt-6">
                <div className="space-y-2">
                  <FormField control={form.control} name="about" render={({ field }) => (
                    <FormItem>
                      <FormLabel>About Me</FormLabel>
                      <FormControl><Textarea placeholder="Tell us about yourself..." {...field} rows={8} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <Button type="button" variant="outline" size="sm" onClick={onGenerateAbout} disabled={isPending}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    {isPending ? 'Generating...' : 'Generate with AI'}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="details" className="mt-6">
                <div className="space-y-4">
                  <FormField control={form.control} name="sect" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Religious Sect</FormLabel>
                      <FormControl><Input placeholder="e.g., Sunni, Shia" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="revert" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Revert/Born Muslim</FormLabel>
                      <FormControl><Input placeholder="e.g., Born Muslim" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />

                  <div className="flex justify-between items-center pt-4">
                    <h3 className="text-sm font-medium">Custom Details</h3>
                    <AlertDialog>
                       <AlertDialogTrigger asChild>
                          <Button type="button" variant="outline" size="sm" onClick={onSuggestDetails}><Sparkles className="mr-2 h-4 w-4" />Suggest Details</Button>
                       </AlertDialogTrigger>
                       <AlertDialogContent>
                         <AlertDialogHeader>
                           <AlertDialogTitle>AI-Powered Suggestions</AlertDialogTitle>
                           <AlertDialogDescription className="whitespace-pre-wrap font-code">{suggestedDetails || 'Loading suggestions...'}</AlertDialogDescription>
                         </AlertDialogHeader>
                         <AlertDialogFooter>
                           <AlertDialogAction>Got it!</AlertDialogAction>
                         </AlertDialogFooter>
                       </AlertDialogContent>
                    </AlertDialog>
                  </div>
                  <div className='space-y-4'>
                    {detailFields.map((field, index) => (
                      <div key={field.id} className="flex items-end gap-2">
                        <FormField control={form.control} name={`details.${index}.key`} render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className={index !== 0 ? 'sr-only' : ''}>Field</FormLabel>
                            <FormControl><Input placeholder="e.g., Height" {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name={`details.${index}.value`} render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormLabel className={index !== 0 ? 'sr-only' : ''}>Value</FormLabel>
                            <FormControl><Input placeholder="e.g., 5' 5&quot;" {...field} /></FormControl>
                             <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeDetail(index)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Button type="button" variant="outline" size="sm" onClick={() => appendDetail({ key: '', value: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Custom Field
                  </Button>
                </div>
              </TabsContent>

               <TabsContent value="expectations" className="mt-6">
                <div className="space-y-2">
                  <FormField control={form.control} name="partnerExpectations" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expectations from a Life Partner</FormLabel>
                      <FormControl><Textarea placeholder="Describe what you are looking for in a partner..." {...field} rows={8} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
              </TabsContent>

            </Tabs>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
