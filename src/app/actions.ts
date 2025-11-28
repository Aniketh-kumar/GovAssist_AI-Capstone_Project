'use server';

import { processQuery } from '@/ai/flows/natural-language-query-processing';
import { speechToText } from '@/ai/flows/speech-to-text';
import type { NaturalLanguageQueryInput, NaturalLanguageQueryOutput, SpeechToTextInput } from '@/ai/schemas';

type ActionResult = {
  data?: NaturalLanguageQueryOutput;
  error?: string;
};

type SpeechResult = {
  data?: { text: string };
  error?: string;
}

export async function askAI(input: NaturalLanguageQueryInput): Promise<ActionResult> {
  try {
    const result = await processQuery(input);
    if (!result || !result.answer) {
      throw new Error('Received an empty response from the AI.');
    }
    return { data: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Sorry, I encountered an issue: ${errorMessage}. Please try again later.` };
  }
}

export async function transcribeAudio(input: SpeechToTextInput): Promise<SpeechResult> {
  try {
    const result = await speechToText(input);
    if (!result || !result.text) {
      throw new Error('Could not transcribe audio.');
    }
    return { data: { text: result.text } };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { error: `Sorry, I encountered an issue with transcription: ${errorMessage}` };
  }
}
