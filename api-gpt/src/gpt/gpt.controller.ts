import {
  Body,
  Controller,
  FileTypeValidator,
  Get,
  HttpStatus,
  MaxFileSizeValidator,
  Param,
  ParseFilePipe,
  Post,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { GptService } from './gpt.service';
import {
  AudioToTextDto,
  ImageGenerationDto,
  ImageVariationDto,
  OrthographyDto,
  ProsConsDiscussantDto,
  TranslateDto,
} from './dtos';
import type { Response } from 'express';
import { TextToAudioDto } from './dtos/text-to-audio.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';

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
  async textToAudio(@Body() body: TextToAudioDto, @Res() res: Response) {
    const filePath = await this.gptService.textToAudio(body);

    res.setHeader('Content-Type', 'audio/mp3');
    res.status(HttpStatus.OK);
    res.sendFile(filePath);
  }

  @Get('text-to-audio/:fileId')
  textToAudioGetter(@Res() res: Response, @Param('fileId') fielId: string) {
    const filePath = this.gptService.textToAudioGetter(fielId);

    res.setHeader('Content-Type', 'audio/mp3');
    res.status(HttpStatus.OK);
    res.sendFile(filePath);
  }

  @Post('audio-to-text')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './generated/uploads',
        filename: (
          req: Express.Request,
          file: Express.Multer.File,
          callback: (error: Error | null, filename: string) => void,
        ) => {
          const fileExtension = file.originalname.split('.').pop();
          const fileName = `${Date.now()}.${fileExtension}`;
          callback(null, fileName);
        },
      }),
    }),
  )
  audioToText(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({
            maxSize: 1000 * 1024 * 5,
            message: 'file is bigger than 5mb',
          }),
          new FileTypeValidator({
            fileType: new RegExp('^audio/.+$', 'i'),
            skipMagicNumbersValidation: true,
          }),
        ],
      }),
    )
    file: Express.Multer.File,
    @Body() audioToTextDto: AudioToTextDto,
  ) {
    return this.gptService.audioToText(file, audioToTextDto);
  }

  @Post('image-generation')
  imageGeneration(@Body() imageGenerationDto: ImageGenerationDto) {
    return this.gptService.imageGeneration(imageGenerationDto);
  }

  @Get('image-generation/:fileId')
  getGeneratedImage(@Res() res: Response, @Param('fileId') fielId: string) {
    const filePath = this.gptService.imageGeneratedGetter(fielId);

    res.status(HttpStatus.OK);
    res.sendFile(filePath);
  }

  @Post('image-variation')
  imageVariation(@Body() imageVariationDto: ImageVariationDto) {
    return this.gptService.imageVariation(imageVariationDto);
  }
}
