'use server';

/**
 * @fileOverview This file defines a Genkit flow for resolving scheduling conflicts in the TimeWise AI application.
 *
 * The flow takes in a description of a scheduling conflict and attempts to resolve it by exploring alternate slots,
 * swapping rooms, or suggesting manual adjustments. It leverages a language model to generate potential solutions.
 *
 * @exported resolveSchedulingConflicts - A function that takes a conflict description and returns a resolution suggestion.
 * @exported ResolveSchedulingConflictsInput - The input type for the resolveSchedulingConflicts function.
 * @exported ResolveSchedulingConflictsOutput - The return type for the resolveSchedulingConflicts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResolveSchedulingConflictsInputSchema = z.object({
  conflictDescription: z
    .string()
    .describe('A detailed description of the scheduling conflict.'),
});
export type ResolveSchedulingConflictsInput = z.infer<typeof ResolveSchedulingConflictsInputSchema>;

const ResolveSchedulingConflictsOutputSchema = z.object({
  resolutionSuggestion: z
    .string()
    .describe(
      'A suggestion for resolving the scheduling conflict, including alternate slots, room swaps, or manual adjustments.'
    ),
});
export type ResolveSchedulingConflictsOutput = z.infer<typeof ResolveSchedulingConflictsOutputSchema>;

export async function resolveSchedulingConflicts(
  input: ResolveSchedulingConflictsInput
): Promise<ResolveSchedulingConflictsOutput> {
  return resolveSchedulingConflictsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'resolveSchedulingConflictsPrompt',
  input: {schema: ResolveSchedulingConflictsInputSchema},
  output: {schema: ResolveSchedulingConflictsOutputSchema},
  prompt: `You are an AI scheduling assistant tasked with resolving scheduling conflicts.

  Given the following conflict description, provide a clear and concise suggestion for resolving it.
  Consider alternate time slots, room swaps, and potential manual adjustments.

  Conflict Description: {{{conflictDescription}}}

  Resolution Suggestion:`,
});

const resolveSchedulingConflictsFlow = ai.defineFlow(
  {
    name: 'resolveSchedulingConflictsFlow',
    inputSchema: ResolveSchedulingConflictsInputSchema,
    outputSchema: ResolveSchedulingConflictsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
