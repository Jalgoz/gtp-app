
export const orthographyUseCase = async (inputText: string) => {
  try {
    const resp = await fetch(`${import.meta.env.VITE_GPT_API}/orthography-check`, {
     method: 'POST',
     headers: {
      'Content-Type': 'application/json',
     },
     body: JSON.stringify({ prompt: inputText })
    });

    if (!resp.ok) throw new Error('Error en la solicitud');

    const data = await resp.text();
    return {
      ok: true,
      data
    }
  } catch (error) {
    return {
      ok: false,
      data: error,
    }
  }
}