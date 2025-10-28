import OpenAI from 'openai';

interface Options {
  openai: OpenAI;
  prompt: string;
  lang: string;
}

export const translateUseCase = async ({ lang, prompt, openai }: Options) => {
  const response = await openai.responses.create({
    model: 'gpt-5-nano',
    input: [
      {
        role: 'system',
        content: `
          Ahora serás un traductor profesional. Tu tarea será traducir el texto
          que se te proporcione, al idioma indicado. Si el idioma no es reconocido,
          responde con "Idioma no reconocido".

          Responde en formato de texto plano sin comillas ni formato adicional.
        `,
      },
      {
        role: 'user',
        content: `Traduce el siguiente texto al idioma ${lang}\n\nTexto: ${prompt}`,
      },
    ],
  });

  return response.output_text;
};
