export async function* prosConsStreamGeneratorUseCase(inputText: string, abortSignal?: AbortSignal) {
  try {
    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/pros-cons-discussant-stream`, {
     method: 'POST',
     headers: {
      'Content-Type': 'application/json',
     },
     body: JSON.stringify({ prompt: inputText }),
     // TODO: abortSignal
     signal: abortSignal,
    });

    if (!resp.ok) throw new Error('Error en la solicitud');

    const reader = resp.body?.getReader();
    if (!reader) {
      console.log('No se pudo generar el reader');
      return null;
    }

    const decoder = new TextDecoder();
    let text = '';
    let done = false;

    while (!done) {
      const { value, done: streamDone } = await reader.read();
      done = streamDone;

      if (done || !value) break;

      const decodedChunk = decoder.decode(value, { stream: true });
      text += decodedChunk;
      yield text;
    }
  } catch (error) {
    return null;
  }
}