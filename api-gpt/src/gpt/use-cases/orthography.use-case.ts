import OpenAI from 'openai';
interface Options {
  prompt: string;
}

export const orthographyCheckUseCase = async (
  openai: OpenAI,
  options: Options,
) => {
  const client = new OpenAI();
  const { prompt } = options;

  const completation = await client.chat.completions.create({
    model: 'gpt-5-nano',
    // max_completion_tokens: 200,
    temperature: 1,
    messages: [
      {
        role: 'system',
        content: `
          Eres un corrector ortográfico y gramatical. Corrige los errores en el texto proporcionado y
          devuelve solo el texto corregido con un breve explicación de los errores, se amable y conciso.

          Debes de responder en formato JSON.
          Si no hay errores, debes de retornar un mensaje de felicitaciones.
        `,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return completation.choices[0].message.content;
};
