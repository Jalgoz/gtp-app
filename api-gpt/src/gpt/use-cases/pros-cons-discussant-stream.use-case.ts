import OpenAI from 'openai';

interface Options {
  openai: OpenAI;
  prompt: string;
}

export const proConsDiscussantStreamUseCase = async ({
  prompt,
  openai,
}: Options) => {
  return await openai.chat.completions.create({
    stream: true,
    model: 'gpt-5-nano',
    messages: [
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
};
