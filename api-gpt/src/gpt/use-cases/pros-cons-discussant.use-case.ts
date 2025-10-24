import OpenAI from 'openai';

interface Options {
  openai: OpenAI;
  prompt: string;
}

export const proConsDiscussantUseCase = async ({ prompt, openai }: Options) => {
  const response = await openai.responses.create({
    model: 'gpt-5-nano',
    input: [
      {
        role: 'system',
        content: `
          Se te dará una pregunta y tu tarea es dar una respuesta con pros y contras,
          la respuesta debe de ser en formato markdown,
          los pros y contras deben de estar en una lista,

          Sigue este formato ejemplo:
          **Carro**
          Pros:
            - pro 1
            ......
          Contras:
            - contra 1
            ......
          **Moto**
          .......
        `,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  return response.output_text;
};
