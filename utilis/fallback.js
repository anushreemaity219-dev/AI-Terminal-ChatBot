import {callGroq} from '../services/groq.js';
import {callGemini} from '../services/gemini.js';

export async function withFallback(prompt,model){
  try {
    if (model === 'groq') {
        return await callGroq(prompt);
    } else {
        return await callGemini(prompt);
    }
}
    catch (error) {
        console.log('Primary Model failed. Switching...');
        try {
            if (model === 'groq') {
                return await callGemini(prompt);
            } else {
                return await callGroq(prompt);
            }
        } catch (fallbackError) {
            throw new Error('Both models failed: ' + fallbackError.message);
        }
    }
  }