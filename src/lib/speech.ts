import * as Speech from 'expo-speech';

// Cards are always spoken in Spanish, the language being learned.
export const SPOKEN_LANGUAGE = 'es-ES';

let spanishVoiceId: string | undefined;
let resolvedVoice = false;

async function resolveSpanishVoice(): Promise<string | undefined> {
  if (resolvedVoice) return spanishVoiceId;
  resolvedVoice = true;
  try {
    const voices = await Speech.getAvailableVoicesAsync();
    const exact = voices.find((v) => v.language?.toLowerCase() === 'es-es');
    const anySpanish = voices.find((v) => v.language?.toLowerCase().startsWith('es'));
    spanishVoiceId = (exact ?? anySpanish)?.identifier;
  } catch {
    spanishVoiceId = undefined;
  }
  return spanishVoiceId;
}

export async function speakTerm(text: string): Promise<void> {
  if (!text.trim()) return;
  // Speech.stop() tears down any in-flight utterance on the native side and
  // must be awaited - firing speak() immediately after races the previous
  // utterance's cleanup and can leave the new one using the wrong voice.
  await Speech.stop();
  // Pinning an explicit installed voice (when one exists) is more reliable
  // than leaving voice selection to language-string matching, which some
  // Android TTS engines handle inconsistently.
  const voice = await resolveSpanishVoice();
  Speech.speak(text, { language: SPOKEN_LANGUAGE, voice });
}
