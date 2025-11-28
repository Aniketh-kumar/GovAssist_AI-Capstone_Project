'use server';
/**
 * @fileOverview A flow for transcribing audio to text.
 *
 * - speechToText - A function that transcribes audio.
 */

import {ai} from '@/ai/genkit';
import {
  SpeechToTextInputSchema,
  SpeechToTextOutputSchema,
  type SpeechToTextInput,
  type SpeechToTextOutput,
} from '@/ai/schemas';

const speechToTextPrompt = ai.definePrompt({
  name: 'speechToTextPrompt',
  input: {
    schema: SpeechToTextInputSchema,
  },
  output: {
    schema: SpeechToTextOutputSchema,
  },
  prompt: `Transcribe the following audio.

Audio: {{media url=audioDataUri}}`,
});

const speechToTextFlow = ai.defineFlow(
  {
    name: 'speechToTextFlow',
    inputSchema: SpeechToTextInputSchema,
    outputSchema: SpeechToTextOutputSchema,
  },
  async input => {
    const {output} = await speechToTextPrompt(input);
    return output!;
  }
);

export async function speechToText(
  input: SpeechToTextInput
): Promise<SpeechToTextOutput> {
  return speechToTextFlow(input);
}
