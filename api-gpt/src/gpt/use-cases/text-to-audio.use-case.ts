import * as path from 'path';
import * as fs from 'fs';
import OpenAI from 'openai';

interface Options {
  openai: OpenAI;
  prompt: string;
  voice?: string;
}

const voices = {
  alloy: 'alloy',
  ash: 'ash',
  ballad: 'ballad',
  coral: 'coral',
  echo: 'echo',
  sage: 'sage',
  shimmer: 'shimmer',
  verse: 'verse',
  marin: 'marin',
  cedar: 'cedar',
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
    : voices.alloy;
  const folderPath = path.resolve(__dirname, '../../../generated/audios/');
  const speechFile = path.resolve(`${folderPath}/speech-${Date.now()}.mp3`);

  fs.mkdirSync(folderPath, { recursive: true });

  const mp3File = await openai.audio.speech.create({
    model: 'gpt-4o-mini-tts',
    voice: selectedVoice,
    input: prompt,
    response_format: 'mp3',
  });

  const buffer = Buffer.from(await mp3File.arrayBuffer());
  fs.writeFileSync(speechFile, buffer);

  return speechFile;
};
