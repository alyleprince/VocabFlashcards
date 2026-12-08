import * as Speech from 'expo-speech';

// Cards are always spoken in Spanish, the language being learned.
export const SPOKEN_LANGUAGE = 'es-ES';

export async function speakTerm(text: string): Promise<void> {
  if (!text.trim()) return;
  // Speech.stop() tears down any in-flight utterance on the native side and
  // must be awaited - firing speak() immediately after races the previous
  // utterance's cleanup and can leave the new one using the wrong voice.
  await Speech.stop();
  Speech.speak(text, { language: SPOKEN_LANGUAGE });
}
