
import {genkit, type Plugin} from 'genkit';
import {googleAI, type GoogleAIGeminiModel} from '@genkit-ai/googleai';
import {firebase} from '@genkit-ai/firebase';

const projectId = process.env.FIREBASE_PROJECT_ID;
const location = process.env.FIREBASE_LOCATION;
const useEmulator = process.env.USE_GENKIT_EMULATOR === 'true';

const plugins: Plugin[] = [
  googleAI({
    apiVersion: ['v1', 'v1beta'],
  }),
];

if (projectId && location) {
  plugins.push(
    firebase({
      projectId,
      location,
      flowStateStore: {
        collection: 'genkit-flows',
        databaseId: '(default)',
      },
      traceStore: {
        collection: 'genkit-traces',
        databaseId: '(default)',
      },
      // Set to true to use the Firebase Emulator Suite
      useEmulator,
    })
  );
}

const geminiPro = googleAI.model('gemini-1.5-pro-latest') as GoogleAIGeminiModel;
const geminiFlash = googleAI.model('gemini-1.5-flash-latest') as GoogleAIGeminiModel;

export const ai = genkit({
  plugins,
  flowStateStore: 'firebase',
  traceStore: 'firebase',
  enableTracing: true,
  logLevel: 'debug',
});

export {geminiPro, geminiFlash};
