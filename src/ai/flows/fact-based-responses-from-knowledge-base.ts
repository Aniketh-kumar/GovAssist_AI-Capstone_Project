'use server';
/**
 * @fileOverview An AI agent that provides fact-based responses from the company's knowledge base.
 *
 * - getFactBasedResponse - A function that processes employee queries and retrieves information from the knowledge base.
 */

import {ai} from '@/ai/genkit';
import {
  GetFactBasedResponseInputSchema,
  GetFactBasedResponseOutputSchema,
  type GetFactBasedResponseInput,
  type GetFactBasedResponseOutput,
} from '@/ai/schemas';

export async function getFactBasedResponse(
  input: GetFactBasedResponseInput
): Promise<GetFactBasedResponseOutput> {
  return getFactBasedResponseFlow(input);
}

const knowledgeBasePrompt = ai.definePrompt({
  name: 'knowledgeBasePrompt',
  input: {schema: GetFactBasedResponseInputSchema},
  output: {schema: GetFactBasedResponseOutputSchema},
  prompt: `You are a helpful chatbot assistant for company employees. Your job is to provide fact-based responses based on the company\'s knowledge base.

The employee is asking the following query:
{{query}}

The query is related to the following department:
{{department}}

Here are the relevant documents from the knowledge base:
{{#if documents}}
{{#each documents}}
Document Link: {{this}}
{{/each}}
{{else}}
There are no relevant documents in the knowledge base for this query.
{{/if}}

Generate a response to the employee\'s query based on the provided documents. Include the confidence level of the response (0 to 1) and a list of source document links used to generate the response.
`,
});

const getFactBasedResponseFlow = ai.defineFlow(
  {
    name: 'getFactBasedResponseFlow',
    inputSchema: GetFactBasedResponseInputSchema,
    outputSchema: GetFactBasedResponseOutputSchema,
  },
  async input => {
    // Placeholder for document retrieval from knowledge base (replace with actual implementation)
    const documents = [
      'https://example.com/document1.pdf',
      'https://example.com/document2.pdf',
    ];

    const {output} = await knowledgeBasePrompt({...input, documents});
    return output!;
  }
);
