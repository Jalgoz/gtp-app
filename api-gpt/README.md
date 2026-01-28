# api-gpt

API en NestJS que expone endpoints para tareas con OpenAI: correccion ortografica, pros/cons, traduccion, texto a audio, audio a texto, generacion de imagen y variaciones.

## Instalacion

Requisitos:
- Node.js 18+ (o 20+ recomendado)
- npm

Pasos:
1. `cd api-gpt`
2. `npm install`
3. Copia el archivo de entorno:
   - Windows: `copy .env.template .env`
   - macOS/Linux: `cp .env.template .env`
4. Completa las variables en `.env`:
   - `OPENAI_API_KEY` (obligatoria)
   - `SERVER_URL` (por defecto `http://localhost:3000`)

## Como levantarlo

Modo desarrollo (watch):
```
npm run start:dev
```

Modo produccion:
```
npm run build
npm run start:prod
```

Servidor por defecto en `http://localhost:3000` (o el `PORT` que configures).

## Que hace la app (funcionalidades)

- Correccion ortografica y gramatical en Markdown.
- Pros y contras en formato Markdown (con variante streaming).
- Traduccion a un idioma indicado.
- Texto a audio (TTS) en MP3.
- Audio a texto (transcripcion).
- Generacion de imagen por prompt (DALL-E).
- Edicion de imagen con mascara y variaciones.
- Descarga de imagen generada por id.
- Descarga de audio generado por id.

## Endpoints

Base path: `/gpt`

| Metodo | Ruta | Descripcion | Body / Params | Respuesta |
| --- | --- | --- | --- | --- |
| POST | `/gpt/orthography-check` | Corrige ortografia y gramatica | Body: `{ prompt: string, maxTokens?: number }` | Markdown con score y errores |
| POST | `/gpt/pros-cons-discussant` | Pros y contras en Markdown | Body: `{ prompt: string }` | Markdown |
| POST | `/gpt/pros-cons-discussant-stream` | Pros y contras en streaming | Body: `{ prompt: string }` | Stream `text/markdown` |
| POST | `/gpt/translate` | Traduce texto al idioma indicado | Body: `{ prompt: string, lang: string }` | Texto plano |
| POST | `/gpt/text-to-audio` | Genera audio MP3 desde texto | Body: `{ prompt: string, voice?: string }` | Archivo MP3 |
| GET | `/gpt/text-to-audio/:fileId` | Descarga MP3 generado | Params: `fileId` | Archivo MP3 |
| POST | `/gpt/audio-to-text` | Transcribe un audio | FormData: `file` (audio) + `prompt?` | JSON de transcripcion |
| POST | `/gpt/image-generation` | Genera o edita imagen | Body: `{ prompt: string, originalImage?: string, maskImage?: string }` | `{ url, revised_prompt }` |
| GET | `/gpt/image-generation/:fileId` | Descarga imagen generada | Params: `fileId` | Archivo PNG |
| POST | `/gpt/image-variation` | Variacion de imagen | Body: `{ baseImage: string }` | `{ url, revised_prompt }` |

## Notas

- `audio-to-text` usa `multipart/form-data` con `file` en el campo `file`.
- `image-generation`:
  - Si no envias `originalImage` y `maskImage`, genera una imagen nueva.
  - Si envias ambos, realiza edicion con mascara.
- `image-variation` espera una URL o data que el helper pueda descargar y convertir a PNG.
