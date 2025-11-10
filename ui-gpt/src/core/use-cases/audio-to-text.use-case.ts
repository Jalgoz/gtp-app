import { AudioToTextResponse, DataResponse } from '../../interfaces';

export const audioToTextUseCase = async (audioFile: File, inputText?: string|null): Promise<AudioToTextResponse> => {
  try {
    const formData = new FormData();
    formData.append('file', audioFile);
    formData.append('prompt', inputText ?? '')

    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/audio-to-text`, {
     method: 'POST',
     body: formData
    });

    if (!resp.ok) throw new Error('Error en la solicitud');

    const data = await resp.json() as DataResponse;

    return {
      ok: true,
      data
    }
  } catch (error) {
    console.log(error);
    return {
      ok: false,
      data: error,
    }
  }
}