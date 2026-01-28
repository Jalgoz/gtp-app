import OpenAI from 'openai';
import * as fs from 'fs';

import { downloadBase64ImageAsPng, downloadImageAsPng } from 'src/helpers';

interface Options {
  prompt: string;
  originalImage?: string;
  maskImage?: string;
}

export const imageGenerationUseCase = async (
  openai: OpenAI,
  options: Options,
) => {
  const { prompt, originalImage, maskImage } = options;

  if (!originalImage || !maskImage) {
    const response = await openai.images.generate({
      prompt: prompt,
      model: 'dall-e-3',
      n: 1,
      size: '1024x1024',
      quality: 'standard',
      response_format: 'url',
    });

    if (!response.data || !response.data[0]?.url) {
      throw new Error('Failed to generate image');
    }
    const fileName = await downloadImageAsPng(response.data[0].url);
    const url = `${process.env.SERVER_URL}/gpt/image-generation/${fileName}`;

    console.log({ url });
    console.log({ response });
    console.log({ fileName });

    return {
      url,
      revised_prompt: response.data[0].revised_prompt || '',
    };
  }

  const pngImagePath = await downloadImageAsPng(originalImage, true);
  const maskPath = await downloadBase64ImageAsPng(maskImage, true);

  const imageBuffer = fs.readFileSync(pngImagePath);
  const maskBuffer = fs.readFileSync(maskPath);
  const imageFile = new File([imageBuffer], 'image.png', {
    type: 'image/png',
  });
  const maskFile = new File([maskBuffer], 'mask.png', {
    type: 'image/png',
  });

  const response = await openai.images.edit({
    model: 'dall-e-2',
    prompt,
    image: imageFile, // fs.createReadStream(pngImagePath),
    mask: maskFile, // fs.createReadStream(maskPath)
    n: 1,
    size: '1024x1024',
    response_format: 'url',
  });

  if (!response.data || !response.data[0]?.url) {
    throw new Error('Failed to edit image');
  }
  const fileName = await downloadImageAsPng(response.data[0].url);
  const url = `${process.env.SERVER_URL}/gpt/image-generation/${fileName}`;

  return {
    url,
    revised_prompt: response.data[0].revised_prompt || '',
  };
};
