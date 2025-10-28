import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { GptService } from './gpt.service';
import { OrthographyDto, ProsConsDiscussantDto, TranslateDto } from './dtos';
import type { Response } from 'express';
import { TextToAudioDto } from './dtos/text-to-audio.dto';

@Controller('gpt')
export class GptController {
  constructor(private readonly gptService: GptService) {}

  @Post('orthography-check')
  orthographyCheck(@Body() body: OrthographyDto) {
    return this.gptService.orthographyCheck(body);
  }

  @Post('pros-cons-discussant')
  prosConstDiscussant(@Body() body: ProsConsDiscussantDto) {
    return this.gptService.proConsDiscussant(body);
  }

  @Post('pros-cons-discussant-stream')
  async prosConstDiscussantStream(
    @Body() body: ProsConsDiscussantDto,
    @Res() res: Response,
  ) {
    const stream = this.gptService.proConsDiscussantStream(body);

    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.status(HttpStatus.OK);

    for await (const chunk of await stream) {
      const piece = chunk.choices[0].delta.content;

      if (piece) {
        res.write(piece);
      }
    }

    res.end();
  }

  @Post('translate')
  translate(@Body() body: TranslateDto) {
    return this.gptService.translate(body);
  }

  @Post('text-to-audio')
  textToAudio(@Body() body: TextToAudioDto) {
    return this.gptService.textToAudio(body);
  }
}
