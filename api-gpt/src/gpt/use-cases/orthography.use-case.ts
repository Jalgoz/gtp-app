import OpenAI from 'openai';
interface Options {
  prompt: string;
}

export const orthographyCheckUseCase = async (
  openai: OpenAI,
  options: Options,
) => {
  const { prompt } = options;

  const completation = await openai.chat.completions.create({
    model: 'gpt-5-nano',
    // max_completion_tokens: 200,
    temperature: 1,
    messages: [
      {
        role: 'system',
        content: `
          Eres un corrector ortográfico y gramatical. Corrige los errores en el texto proporcionado
          se amable y conciso. La corrección debe ser en español o ingles dependiendo del texto ingresado.
          Además no debes buscar una corrección perfecta, o siempre tratar de buscar errores, si el texto está bien redactado déjalo así.

          Debes de responder en formato MARKDOWN. en el siguiente formato:
          # 🧾 RESULTADO DE LA CORRECCIÓN

          ## 🟩 Score
          \`number\` (un puntaje del 0 al 100 que indique la calidad del texto)

          ## 💬 Message
          texto breve dando buenos ánimos y el texto corregido (con comas y puntuación necesarias).
          Si todo está bien, incluye felicitaciones.

          ## ❌ Errores encontrados
          | Error | Explicación |
          |--------|-------------|
          | palabra o frase | breve explicación si amerita; si no, solo la palabra corregida |

          Si no hay errores, no se necesita incluir esta sección de errores.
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
