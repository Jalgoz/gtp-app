export const textToAudioUseCase = async (inputText: string, voice: string) => {
  try {
    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/text-to-audio`, {
     method: 'POST',
     headers: {
      'Content-Type': 'application/json',
     },
     body: JSON.stringify({ prompt: inputText, voice })
    });

    if (!resp.ok) throw new Error('No se pudo realizar la generación del audio');

    const audioFile = await resp.blob();
    const audioUrl = URL.createObjectURL(audioFile);

    console.log({ audioUrl });

    return {
      ok: true,
      data: audioUrl,
    }
  } catch (error) {
    return {
      ok: false,
      data: error,
    }
  }
}