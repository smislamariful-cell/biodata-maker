'use server';

/**
 * @fileOverview Generates biodata content based on user-provided details.
 *
 * - generateBiodataContent - A function that generates biodata content.
 * - GenerateBiodataContentInput - The input type for the generateBiodataContent function.
 * - GenerateBiodataContentOutput - The return type for the generateBiodataContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBiodataContentInputSchema = z.object({
  name: z.string().describe('The name of the person.'),
  age: z.number().describe('The age of the person.'),
  occupation: z.string().describe('The occupation of the person.'),
  location: z.string().describe('The location of the person.'),
  additionalDetails: z.record(z.string(), z.string()).optional().describe('Additional biodata details provided by the user as key-value pairs.'),
});
export type GenerateBiodataContentInput = z.infer<typeof GenerateBiodataContentInputSchema>;

const GenerateBiodataContentOutputSchema = z.object({
  biodataContent: z.string().describe('The generated biodata content.'),
});
export type GenerateBiodataContentOutput = z.infer<typeof GenerateBiodataContentOutputSchema>;

export async function generateBiodataContent(input: GenerateBiodataContentInput): Promise<GenerateBiodataContentOutput> {
  return generateBiodataContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBiodataContentPrompt',
  input: {schema: GenerateBiodataContentInputSchema},
  output: {schema: GenerateBiodataContentOutputSchema},
  prompt: `You are an AI assistant specializing in generating compelling biodata content, particularly for Muslim biodata. Based on the provided details, create a well-written biodata.

Here are the details:
Name: {{{name}}}
Age: {{{age}}}
Occupation: {{{occupation}}}
Location: {{{location}}}

{{#if additionalDetails}}
Additional Details:
{{#each additionalDetails}}
  {{@key}}: {{{this}}}
{{/each}}
{{/if}}

Generate a biodata using the provided information. Focus on creating content suitable for a Muslim biodata, highlighting relevant aspects.
`,
});

const generateBiodataContentFlow = ai.defineFlow(
  {
    name: 'generateBiodataContentFlow',
    inputSchema: GenerateBiodataContentInputSchema,
    outputSchema: GenerateBiodataContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
