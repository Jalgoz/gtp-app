import OpenAI from 'openai';

import * as fs from 'fs';

import { downloadImageAsPng } from 'src/helpers';

interface Options {
  baseImage: string;
}

export const imageVariationUseCase = async (
  openai: OpenAI,
  { baseImage }: Options,
) => {
  const imageFileFullPath = await downloadImageAsPng(baseImage, true);

  const response = await openai.images.createVariation({
    model: 'dall-e-2',
    image: fs.createReadStream(imageFileFullPath),
    n: 1,
    size: '1024x1024',
    response_format: 'url',
  });

  if (!response.data || !response.data[0]?.url) {
    throw new Error('Failed to generate image');
  }

  const fileName = await downloadImageAsPng(response.data[0].url);
  const url = `${process.env.SERVER_URL}/gpt/image-generation/${fileName}`;

  return {
    url,
    revised_prompt: response.data[0].revised_prompt || '',
  };
};
