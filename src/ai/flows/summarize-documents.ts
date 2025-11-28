'use server';

/**
 * @fileOverview An AI agent that summarizes documents for quick understanding.
 *
 * - summarizeDocument - A function that summarizes a given document.
 */

import {ai} from '@/ai/genkit';
import {
  SummarizeDocumentInputSchema,
  SummarizeDocumentOutputSchema,
  type SummarizeDocumentInput,
  type SummarizeDocumentOutput,
} from '@/ai/schemas';


export async function summarizeDocument(input: SummarizeDocumentInput): Promise<SummarizeDocumentOutput> {
  return summarizeDocumentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeDocumentPrompt',
  input: {schema: SummarizeDocumentInputSchema},
  output: {schema: SummarizeDocumentOutputSchema},
  prompt: `You are an expert summarizer. Please provide a concise summary of the following document:

{{{documentText}}}`,
});

const summarizeDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentFlow',
    inputSchema: SummarizeDocumentInputSchema,
    outputSchema: SummarizeDocumentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
