/**
 * @fileOverview This file contains the Zod schemas and TypeScript types for the AI flows.
 * By centralizing schemas here, we can avoid "use server" errors in files that
 * need to export only async functions.
 */

import {z} from 'genkit';

// Schemas for: src/ai/flows/fact-based-responses-from-knowledge-base.ts
export const GetFactBasedResponseInputSchema = z.object({
  query: z.string().describe('The employee query in natural language.'),
  department: z
    .string()
    .describe(
      'The department-specific context for the query (e.g., Procurement, HR, Finance, Implementation).'
    ),
});
export type GetFactBasedResponseInput = z.infer<typeof GetFactBasedResponseInputSchema>;

export const GetFactBasedResponseOutputSchema = z.object({
  response: z.string().describe('The fact-based response from the knowledge base.'),
  confidence: z
    .number()
    .describe('The confidence level of the response (0 to 1).'),
  sourceDocuments: z
    .array(z.string())
    .describe('A list of source document links used to generate the response.'),
});
export type GetFactBasedResponseOutput = z.infer<typeof GetFactBasedResponseOutputSchema>;


// Schemas for: src/ai/flows/natural-language-query-processing.ts
export const NaturalLanguageQueryInputSchema = z.object({
  query: z.string().describe('The natural language query from the employee.'),
  department: z
    .string()
    .describe(
      'The department the employee belongs to (Procurement, HR, Finance, Implementation).'
    ),
  language: z.string().optional().describe('The language for the response (e.g., "English", "Hindi", "Kannada"). Defaults to English if not provided.'),
});
export type NaturalLanguageQueryInput = z.infer<
  typeof NaturalLanguageQueryInputSchema
>;

export const NaturalLanguageQueryOutputSchema = z.object({
  answer: z.string().describe('The answer to the employee query.'),
  confidence: z
    .number()
    .describe(
      'The confidence level of the answer, ranging from 0 to 1. Lower values indicate lower confidence.'
    ),
  fallbackSuggestion: z
    .string()
    .optional()
    .describe(
      'A suggestion for the user if the confidence is low, such as a document link or helpdesk contact.'
    ),
});
export type NaturalLanguageQueryOutput = z.infer<
  typeof NaturalLanguageQueryOutputSchema
>;

// Schemas for: src/ai/flows/speech-to-text.ts
export const SpeechToTextInputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "Audio to be transcribed, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SpeechToTextInput = z.infer<typeof SpeechToTextInputSchema>;

export const SpeechToTextOutputSchema = z.object({
  text: z.string().describe('The transcribed text from the audio.'),
});
export type SpeechToTextOutput = z.infer<typeof SpeechToTextOutputSchema>;


// Schemas for: src/ai/flows/summarize-documents.ts
export const SummarizeDocumentInputSchema = z.object({
  documentText: z
    .string()
    .describe('The text content of the document to be summarized.'),
});
export type SummarizeDocumentInput = z.infer<typeof SummarizeDocumentInputSchema>;

export const SummarizeDocumentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the document.'),
});
export type SummarizeDocumentOutput = z.infer<typeof SummarizeDocumentOutputSchema>;
