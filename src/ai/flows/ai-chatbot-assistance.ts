'use server';

/**
 * @fileOverview Provides an AI chatbot to assist users with timetable queries, modifications, and clash resolution.
 *
 * - aiChatbotAssistance - A function that handles the chatbot assistance process.
 * - AIChatbotAssistanceInput - The input type for the aiChatbotAssistance function.
 * - AIChatbotAssistanceOutput - The return type for the aiChatbotAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotAssistanceInputSchema = z.object({
  query: z.string().describe('The user query related to the timetable.'),
  timetableData: z.string().describe('JSON string representing the current timetable data.'),
});
export type AIChatbotAssistanceInput = z.infer<typeof AIChatbotAssistanceInputSchema>;

const AIChatbotAssistanceOutputSchema = z.object({
  response: z.string().describe('The chatbot response to the user query.'),
});
export type AIChatbotAssistanceOutput = z.infer<typeof AIChatbotAssistanceOutputSchema>;

export async function aiChatbotAssistance(input: AIChatbotAssistanceInput): Promise<AIChatbotAssistanceOutput> {
  return aiChatbotAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiChatbotAssistancePrompt',
  input: {schema: AIChatbotAssistanceInputSchema},
  output: {schema: AIChatbotAssistanceOutputSchema},
  prompt: `You are a helpful AI chatbot assisting users with their timetable management.
  You can answer questions about the timetable, help modify it, and assist in clash resolution.

  Here is the current timetable data in JSON format:
  {{{timetableData}}}

  User query: {{{query}}}

  Based on the timetable data and the user query, provide a helpful and informative response.
  If the user asks to modify the timetable, please explain the steps they need to take to do so through the UI.
  If there are any potential clashes that you can foresee based on the changes requested, please inform the user about them.
  If the query is unrelated to the timetable, respond politely that you are unable to assist with that particular query.
  Always respond in a professional and helpful manner.
  `,
});

const aiChatbotAssistanceFlow = ai.defineFlow(
  {
    name: 'aiChatbotAssistanceFlow',
    inputSchema: AIChatbotAssistanceInputSchema,
    outputSchema: AIChatbotAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
