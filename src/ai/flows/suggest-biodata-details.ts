'use server';

/**
 * @fileOverview This file contains a Genkit flow that suggests typical biodata details suitable for a Muslim biodata.
 *
 * - suggestBiodataDetails - A function that returns biodata details suggestions.
 * - SuggestBiodataDetailsInput - The input type for the suggestBiodataDetails function.
 * - SuggestBiodataDetailsOutput - The return type for the suggestBiodataDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBiodataDetailsInputSchema = z.object({
  userInput: z
    .string()
    .describe(
      'Optional user input that can be used to customize the biodata details suggestions.'
    )
    .optional(),
});
export type SuggestBiodataDetailsInput = z.infer<typeof SuggestBiodataDetailsInputSchema>;

const SuggestBiodataDetailsOutputSchema = z.object({
  details: z
    .string()
    .describe('A list of suggested biodata details relevant for a Muslim biodata.'),
});
export type SuggestBiodataDetailsOutput = z.infer<typeof SuggestBiodataDetailsOutputSchema>;

export async function suggestBiodataDetails(
  input: SuggestBiodataDetailsInput
): Promise<SuggestBiodataDetailsOutput> {
  return suggestBiodataDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBiodataDetailsPrompt',
  input: {schema: SuggestBiodataDetailsInputSchema},
  output: {schema: SuggestBiodataDetailsOutputSchema},
  prompt: `You are a helpful AI assistant specialized in providing suggestions for Muslim biodata details.

  Based on common practices and cultural norms, suggest typical information that should be included in a Muslim biodata.

  Consider details like:
  - Personal Information (Name, Age, Location)
  - Religious Observance
  - Education and Occupation
  - Family Background
  - Expectations from a spouse

  Any user input, if available: {{{userInput}}}

  Return the details in a concise and informative manner.
  `,
});

const suggestBiodataDetailsFlow = ai.defineFlow(
  {
    name: 'suggestBiodataDetailsFlow',
    inputSchema: SuggestBiodataDetailsInputSchema,
    outputSchema: SuggestBiodataDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
