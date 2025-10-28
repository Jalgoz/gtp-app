import { Injectable } from '@nestjs/common';
import {
  orthographyCheckUseCase,
  proConsDiscussantStreamUseCase,
  proConsDiscussantUseCase,
  textToAudioUseCase,
  translateUseCase,
} from './use-cases';
import { OrthographyDto, ProsConsDiscussantDto, TranslateDto } from './dtos';
import OpenAI from 'openai';
import { TextToAudioDto } from './dtos/text-to-audio.dto';

@Injectable()
export class GptService {
  private openia = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  // Solo va a llamar casos de uso
  async orthographyCheck(orthographyDto: OrthographyDto) {
    return await orthographyCheckUseCase(this.openia, {
      prompt: orthographyDto.prompt,
    });
  }

  async proConsDiscussant(proConsDiscussantDto: ProsConsDiscussantDto) {
    return await proConsDiscussantUseCase({
      openai: this.openia,
      prompt: proConsDiscussantDto.prompt,
    });
  }

  async proConsDiscussantStream(proConsDiscussantDto: ProsConsDiscussantDto) {
    return await proConsDiscussantStreamUseCase({
      openai: this.openia,
      prompt: proConsDiscussantDto.prompt,
    });
  }

  async translate({ prompt, lang }: TranslateDto) {
    return await translateUseCase({
      openai: this.openia,
      prompt,
      lang,
    });
  }

  async textToAudio({ prompt, voice }: TextToAudioDto) {
    const lowerCaseVoice = voice?.toLowerCase();

    return await textToAudioUseCase({
      openai: this.openia,
      prompt,
      voice: lowerCaseVoice,
    });
  }
}
