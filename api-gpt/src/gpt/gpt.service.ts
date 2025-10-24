import { Injectable } from '@nestjs/common';
import {
  orthographyCheckUseCase,
  proConsDiscussantStreamUseCase,
  proConsDiscussantUseCase,
} from './use-cases';
import { OrthographyDto, ProsConsDiscussantDto } from './dtos';
import OpenAI from 'openai';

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
}
