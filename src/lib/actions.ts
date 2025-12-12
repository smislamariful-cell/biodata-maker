'use server';

import { generateBiodataContent } from '@/ai/flows/generate-biodata-content';
import { suggestBiodataDetails } from '@/ai/flows/suggest-biodata-details';
import type { Biodata } from '@/lib/types';

export async function handleGenerateContent(
  data: Pick<Biodata, 'name' | 'age' | 'occupation' | 'location' | 'details'>
) {
  try {
    const { biodataContent } = await generateBiodataContent({
      name: data.name,
      age: parseInt(data.age, 10) || 0,
      occupation: data.occupation,
      location: data.location,
      additionalDetails: data.details.reduce(
        (acc, detail) => {
          if (detail.key) {
            acc[detail.key] = detail.value;
          }
          return acc;
        },
        {} as Record<string, string>
      ),
    });
    return { success: true, content: biodataContent };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate content.' };
  }
}

export async function handleSuggestDetails() {
  try {
    const { details } = await suggestBiodataDetails({});
    return { success: true, details };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to suggest details.' };
  }
}
