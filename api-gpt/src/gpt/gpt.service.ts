import * as path from 'path';
import * as fs from 'fs';
import { Injectable, NotFoundException } from '@nestjs/common';
import {
  audioToTextUseCase,
  imageGenerationUseCase,
  imageVariationUseCase,
  orthographyCheckUseCase,
  proConsDiscussantStreamUseCase,
  proConsDiscussantUseCase,
  textToAudioUseCase,
  translateUseCase,
} from './use-cases';
import {
  AudioToTextDto,
  ImageGenerationDto,
  ImageVariationDto,
  OrthographyDto,
  ProsConsDiscussantDto,
  TranslateDto,
} from './dtos';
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

  textToAudioGetter(fileId: string) {
    const filePath = path.resolve(
      __dirname,
      '../../generated/audios/',
      `${fileId}.mp3`,
    );

    const wasFound = fs.existsSync(filePath);

    if (!wasFound) throw new NotFoundException('Audio file not found');

    return filePath;
  }

  async audioToText(
    audioFile: Express.Multer.File,
    audioToTextDto: AudioToTextDto,
  ) {
    return await audioToTextUseCase(this.openia, {
      audioFile,
      prompt: audioToTextDto.prompt,
    });
  }

  async imageGeneration(imageGenerationDto: ImageGenerationDto) {
    return await imageGenerationUseCase(this.openia, { ...imageGenerationDto });
  }

  imageGeneratedGetter(fileId: string) {
    const filePath = path.resolve(
      __dirname,
      '../../generated/images/',
      `${fileId}`,
    );

    const wasFound = fs.existsSync(filePath);

    if (!wasFound) throw new NotFoundException('Image file not found');

    return filePath;
  }

  async imageVariation({ baseImage }: ImageVariationDto) {
    return await imageVariationUseCase(this.openia, { baseImage });
  }
}
