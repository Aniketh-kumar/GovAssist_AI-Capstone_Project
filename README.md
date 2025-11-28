// ...existing code...
# GovAssist AI — Capstone Project

GovAssist AI is an internal assistant that provides fact-based responses to employee queries by retrieving and synthesizing information from a company knowledge base.

## Key features
- Fact-based responses with confidence score and source links
- Modular AI flows implemented in TypeScript (ai/genkit + typed schemas)
- Placeholder document retrieval + prompt-driven generation (replace with real KB retrieval)

## Quickstart (development)
1. Install Node.js 18+ and your package manager:
   - npm install
2. Configure environment:
   - Create a `.env` with required API keys (e.g. OpenAI or other provider keys). See src/ai/dev.ts for expected variables.
3. Initialize Git (if not already):
   - git init && git checkout -b main
4. Run locally:
   - npm install
   - npm run dev

## Important files
- src/ai/flows/fact-based-responses-from-knowledge-base.ts — core flow that builds a prompt with retrieved documents and returns a fact-based response (confidence + sources).
- src/ai/genkit.ts — AI integration helpers.
- src/ai/schemas.ts — input/output TypeScript schemas for flows and prompts.
- src/ai/flows/* — other supporting AI flows (NLP, speech-to-text, summarization).

## How the fact-based flow works
1. Input: employee query + department (typed via GetFactBasedResponseInput).
2. Document retrieval: placeholder array (replace with real DB/KB retrieval).
3. Prompt: documents are injected into a prompt template.
4. Model call: ai.definePrompt / defineFlow runs the model and returns structured output (GetFactBasedResponseOutput).

## TODO / Integration steps
- Replace placeholder document retrieval with your vector store / search (e.g., Pinecone, Weaviate, or DB).
- Add authentication and RBAC for internal use.
- Add unit tests for flows and prompt schemas.
- Add CI (GitHub Actions) for linting, typechecks, and tests.

## License
This project is licensed under the MIT License.

