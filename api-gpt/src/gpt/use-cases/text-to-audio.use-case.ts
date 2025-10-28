import OpenAI from 'openai';

interface Options {
  openai: OpenAI;
  prompt: string;
  voice?: string;
}

const voices = {
  nova: 'nova',
  alloy: 'alloy',
} as const;

type VoiceKey = keyof typeof voices;

const isVoiceKey = (v: unknown): v is VoiceKey =>
  typeof v === 'string' && v in voices;

export const textToAudioUseCase = async ({
  openai,
  prompt,
  voice = 'nova',
}: Options) => {
  const selectedVoice: (typeof voices)[VoiceKey] = isVoiceKey(voice)
    ? voices[voice]
    : voices.nova;

  return {
    prompt,
    selectedVoice,
  };
};
