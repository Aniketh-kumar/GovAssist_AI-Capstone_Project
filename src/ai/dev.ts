import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-documents.ts';
import '@/ai/flows/natural-language-query-processing.ts';
import '@/ai/flows/fact-based-responses-from-knowledge-base.ts';
import '@/ai/flows/speech-to-text.ts';
