'use server';
/**
 * @fileOverview Processes natural language queries from employees to retrieve relevant information.
 *
 * - processQuery - Processes the natural language query and returns an answer.
 */

import {ai} from '@/ai/genkit';
import {
  NaturalLanguageQueryInputSchema,
  NaturalLanguageQueryOutputSchema,
  type NaturalLanguageQueryInput,
  type NaturalLanguageQueryOutput,
} from '@/ai/schemas';


export async function processQuery(
  input: NaturalLanguageQueryInput
): Promise<NaturalLanguageQueryOutput> {
  return naturalLanguageQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'naturalLanguageQueryPrompt',
  input: {schema: NaturalLanguageQueryInputSchema},
  output: {schema: NaturalLanguageQueryOutputSchema},
  prompt: `You are an AI assistant for a government agency. Your role is to answer employee questions based on your knowledge base.

  The employee is from the {{{department}}} department.
  The user's preferred language is {{{language}}}. You MUST respond in this language.

  Answer the following question:
  {{query}}

  If you are unsure of the answer, provide a fallback suggestion in the fallbackSuggestion field, such as a document link or helpdesk contact.

  It is very important that you populate the confidence field with a value between 0 and 1.
  `,
});

const naturalLanguageQueryFlow = ai.defineFlow(
  {
    name: 'naturalLanguageQueryFlow',
    inputSchema: NaturalLanguageQueryInputSchema,
    outputSchema: NaturalLanguageQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
